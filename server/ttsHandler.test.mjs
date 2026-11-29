import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import test from 'node:test';
import { createTtsHandler, MAX_TEXT_LENGTH, VOICES } from './ttsHandler.mjs';

async function withServer(options, run) {
  const handler = createTtsHandler(options);
  const server = createServer((req, res) => void handler(req, res));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address();
  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    server.close();
    await once(server, 'close');
  }
}

const configured = { AZURE_SPEECH_KEY: 'test-key', AZURE_SPEECH_REGION: 'eastus' };

test('returns audio for all supported locales and keeps credentials upstream only', async () => {
  const sampleAudio = Buffer.from([0xff, 0xfb, 0x90, 0x64]);
  const seen = [];
  await withServer({
    env: configured,
    fetchImpl: async (url, options) => {
      seen.push({ url, options });
      return new Response(sampleAudio, { headers: { 'content-type': 'audio/mpeg' } });
    },
  }, async (base) => {
    for (const [language, voice] of Object.entries(VOICES)) {
      const response = await fetch(`${base}/api/tts`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ language, text: '<test & audio>' }),
      });
      assert.equal(response.status, 200);
      assert.match(response.headers.get('content-type'), /^audio\/mpeg/);
      assert.deepEqual(Buffer.from(await response.arrayBuffer()), sampleAudio);
      assert.match(seen.at(-1).options.body, new RegExp(`<voice name="${voice.voice}">`));
      assert.match(seen.at(-1).options.body, /&lt;test &amp; audio&gt;/);
      assert.equal(seen.at(-1).options.headers['Ocp-Apim-Subscription-Key'], 'test-key');
      assert.ok(!response.headers.has('Ocp-Apim-Subscription-Key'));
    }
  });
});

test('reports missing credentials without preventing app startup', async () => {
  await withServer({ env: {} }, async (base) => {
    const response = await fetch(`${base}/api/tts`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ language: 'kn', text: 'ನಮಸ್ಕಾರ' }),
    });
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { error: 'tts_not_configured' });
  });
});

test('returns safe errors for upstream network failure and invalid audio response', async () => {
  await withServer({ env: configured, fetchImpl: async () => { throw new Error('network'); } }, async (base) => {
    const response = await fetch(`${base}/api/tts`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ language: 'en', text: 'Hello' }),
    });
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { error: 'tts_network_error' });
  });
  await withServer({ env: configured, fetchImpl: async () => new Response('{"error":"bad"}', {
    headers: { 'content-type': 'application/json' },
  }) }, async (base) => {
    const response = await fetch(`${base}/api/tts`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ language: 'ta', text: 'வணக்கம்' }),
    });
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { error: 'tts_provider_error' });
  });
});

test('rejects invalid languages, long text, wrong methods, and oversized bodies', async () => {
  await withServer({ env: configured, fetchImpl: async () => { throw new Error('should not call'); } }, async (base) => {
    const tooLong = await fetch(`${base}/api/tts`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ language: 'te', text: 'a'.repeat(MAX_TEXT_LENGTH + 1) }),
    });
    assert.equal(tooLong.status, 400);

    const invalidLocale = await fetch(`${base}/api/tts`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ language: 'en-US', text: 'Hello' }),
    });
    assert.equal(invalidLocale.status, 400);

    const wrongMethod = await fetch(`${base}/api/tts`);
    assert.equal(wrongMethod.status, 405);

    const oversized = await fetch(`${base}/api/tts`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: `{"text":"${'x'.repeat(17_000)}","language":"en"}`,
    });
    assert.equal(oversized.status, 413);
  });
});

test('supports repeated requests without sharing audio response state', async () => {
  let calls = 0;
  await withServer({ env: configured, fetchImpl: async () => {
    calls += 1;
    return new Response(Buffer.from([1, 2, calls]), { headers: { 'content-type': 'audio/mpeg' } });
  } }, async (base) => {
    for (let index = 1; index <= 3; index += 1) {
      const response = await fetch(`${base}/api/tts`, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ language: 'hi', text: 'नमस्ते' }),
      });
      assert.equal(response.status, 200);
      assert.equal((await response.arrayBuffer()).byteLength, 3);
    }
    assert.equal(calls, 3);
  });
});
