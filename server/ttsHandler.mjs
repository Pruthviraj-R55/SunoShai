const VOICES = Object.freeze({
  en: { locale: 'en-IN', voice: 'en-IN-NeerjaNeural' },
  hi: { locale: 'hi-IN', voice: 'hi-IN-SwaraNeural' },
  kn: { locale: 'kn-IN', voice: 'kn-IN-SapnaNeural' },
  ta: { locale: 'ta-IN', voice: 'ta-IN-PallaviNeural' },
  te: { locale: 'te-IN', voice: 'te-IN-ShrutiNeural' },
});

const MAX_TEXT_LENGTH = 3000;
const MAX_BODY_BYTES = 16_000;
const MAX_AUDIO_BYTES = 5_000_000;
const REQUEST_TIMEOUT_MS = 20_000;
const WINDOW_MS = 60_000;
const REQUESTS_PER_WINDOW = 20;
const ipRequests = new Map();

function json(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(body));
}

function escapeXml(value) {
  return value.replace(/[<>&'\"]/g, (char) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  })[char]);
}

function rateLimited(req) {
  const now = Date.now();
  const address = req.socket?.remoteAddress ?? 'unknown';
  const recent = (ipRequests.get(address) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= REQUESTS_PER_WINDOW) {
    ipRequests.set(address, recent);
    return true;
  }
  recent.push(now);
  ipRequests.set(address, recent);
  if (ipRequests.size > 1000) {
    for (const [key, times] of ipRequests) {
      if (times.every((time) => now - time >= WINDOW_MS)) ipRequests.delete(key);
    }
  }
  return false;
}

async function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let oversized = false;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        oversized = true;
        chunks.length = 0;
        return;
      }
      if (!oversized) chunks.push(chunk);
    });
    req.on('end', () => {
      if (oversized) {
        reject(new Error('body_too_large'));
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('invalid_json'));
      }
    });
    req.on('error', reject);
  });
}

export function createTtsHandler({ env = process.env, fetchImpl = fetch } = {}) {
  return async function handleTts(req, res) {
    if (req.url?.split('?')[0] !== '/api/tts') return false;
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      json(res, 405, { error: 'method_not_allowed' });
      return true;
    }
    if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) {
      json(res, 415, { error: 'content_type_must_be_json' });
      return true;
    }
    if (rateLimited(req)) {
      json(res, 429, { error: 'rate_limited' });
      return true;
    }

    let input;
    try {
      input = await readJson(req);
    } catch (error) {
      const code = error.message === 'body_too_large' ? 'request_too_large' : 'invalid_json';
      json(res, code === 'request_too_large' ? 413 : 400, { error: code });
      return true;
    }

    const text = typeof input?.text === 'string' ? input.text.trim() : '';
    const voice = typeof input?.language === 'string' ? VOICES[input.language] : null;
    if (!voice || !text || [...text].length > MAX_TEXT_LENGTH) {
      json(res, 400, {
        error: 'invalid_request',
        maxCharacters: MAX_TEXT_LENGTH,
      });
      return true;
    }

    const key = env.AZURE_SPEECH_KEY?.trim();
    const region = env.AZURE_SPEECH_REGION?.trim();
    if (!key || !region || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(region)) {
      json(res, 503, { error: 'tts_not_configured' });
      return true;
    }

    const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${voice.locale}"><voice name="${voice.voice}">${escapeXml(text)}</voice></speak>`;
    let upstream;
    try {
      upstream = await fetchImpl(
        `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`,
        {
          method: 'POST',
          headers: {
            'Ocp-Apim-Subscription-Key': key,
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
          },
          body: ssml,
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
          redirect: 'error',
        },
      );
    } catch {
      json(res, 502, { error: 'tts_network_error' });
      return true;
    }

    const contentType = upstream.headers.get('content-type')?.toLowerCase() ?? '';
    const declaredSize = Number(upstream.headers.get('content-length') ?? 0);
    if (!upstream.ok || !contentType.startsWith('audio/') || declaredSize > MAX_AUDIO_BYTES) {
      json(res, 502, { error: 'tts_provider_error' });
      return true;
    }

    let audio;
    try {
      audio = Buffer.from(await upstream.arrayBuffer());
    } catch {
      json(res, 502, { error: 'tts_invalid_response' });
      return true;
    }
    if (!audio.length || audio.length > MAX_AUDIO_BYTES) {
      json(res, 502, { error: 'tts_invalid_response' });
      return true;
    }

    res.writeHead(200, {
      'Content-Type': 'audio/mpeg',
      'Content-Length': audio.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(audio);
    return true;
  };
}

export { MAX_TEXT_LENGTH, VOICES };
