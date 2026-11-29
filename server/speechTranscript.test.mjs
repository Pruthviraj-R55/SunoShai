import assert from 'node:assert/strict';
import test from 'node:test';
import { createSpeechResultHandler } from '../src/services/speechTranscript.mjs';

function result(transcript, isFinal = false) {
  return { isFinal, 0: { transcript } };
}

function event(...results) {
  return { resultIndex: 0, results: Object.assign(results, { length: results.length }) };
}

test('writes interim and final speech into the controlled query input value', () => {
  let queryInputValue = 'Please review this message';
  const onresult = createSpeechResultHandler(queryInputValue, (value) => {
    queryInputValue = value;
  });

  assert.equal(onresult(event(result('My bank', false))), true);
  assert.equal(queryInputValue, 'Please review this message My bank');

  assert.equal(onresult(event(result('My bank', true), result('needs my OTP', false))), true);
  assert.equal(queryInputValue, 'Please review this message My bank needs my OTP');
});

test('appends a new recognition session to existing query text', () => {
  let queryInputValue = 'First spoken phrase';
  const onresult = createSpeechResultHandler(queryInputValue, (value) => {
    queryInputValue = value;
  });

  onresult(event(result('and a second phrase', true)));
  assert.equal(queryInputValue, 'First spoken phrase and a second phrase');
});

test('does not replace existing text or submit when recognition is empty', () => {
  let queryInputValue = 'Manually typed query';
  const onresult = createSpeechResultHandler(queryInputValue, (value) => {
    queryInputValue = value;
  });

  assert.equal(onresult(event(result('   ', false))), false);
  assert.equal(queryInputValue, 'Manually typed query');
});
