import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../src/services/scamAnalyzer.ts', import.meta.url), 'utf8');
const compiled = ts.transpile(source, {
  module: ts.ModuleKind.CommonJS,
  target: ts.ScriptTarget.ES2020,
});
const module = { exports: {} };
vm.runInNewContext(`(function (exports, module) { ${compiled}\n})(module.exports, module);`, {
  module,
  Date,
  RegExp,
  Set,
});
const { analyzeMessageOffline } = module.exports;

const noAccountBlockClaim = (result) => {
  assert.doesNotMatch(`${result.meaning} ${result.action} ${result.speechText}`, /block(?:ed|ing)? (?:your )?account|account.{0,20}block/i);
};

test('exact caller OTP question explains the real risk without inventing account blocking', () => {
  const result = analyzeMessageOffline('I was asked to give the bank OTP to a random caller. What should I do?', 'en');

  assert.equal(result.riskLevel, 'high');
  assert.match(result.meaning, /asks you to share an OTP/i);
  assert.match(result.meaning, /access your account|transactions/i);
  assert.match(result.action, /Do not share the OTP/i);
  assert.doesNotMatch(result.action, /link/i);
  noAccountBlockClaim(result);
});

test('other OTP requests without a blocking threat stay grounded in the message', () => {
  for (const message of [
    'A caller asked me to share my bank OTP. I have not shared it.',
    'The caller asked for my OTP. What should I do?',
  ]) {
    const result = analyzeMessageOffline(message, 'en');
    assert.match(result.action, /Do not share the OTP/i);
    noAccountBlockClaim(result);
  }
});

test('explicitly shared OTP and transferred money get separate urgent advice', () => {
  const shared = analyzeMessageOffline('I already shared my OTP with a caller.', 'en');
  assert.match(shared.action, /secure your account/i);
  assert.match(shared.action, /1930/);
  noAccountBlockClaim(shared);

  const transferred = analyzeMessageOffline('I transferred money after sharing my OTP.', 'en');
  assert.match(transferred.action, /bank using its official number/i);
  assert.match(transferred.action, /1930/);
});

test('OTP explanation and advice are translated for all supported languages', () => {
  const expected = {
    en: /This message asks you to share an OTP/i,
    hi: /OTP/i,
    kn: /OTP/i,
    ta: /OTP/i,
    te: /OTP/i,
  };

  for (const [language, meaningPattern] of Object.entries(expected)) {
    const result = analyzeMessageOffline('I was asked to give the bank OTP to a random caller. What should I do?', language);
    assert.match(result.meaning, meaningPattern);
    assert.match(result.action, /OTP/);
    assert.equal(result.riskLevel, 'high');
    noAccountBlockClaim(result);
  }
});
