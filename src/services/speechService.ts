import { SUPPORTED_LANGUAGES } from '../data/translations';
import type { LanguageCode } from '../types';

export interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

export function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function getSpeechLangTag(language: LanguageCode): string {
  const found = SUPPORTED_LANGUAGES.find((l) => l.code === language);
  return found ? found.speechLang : 'en-IN';
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function findVoiceForLanguage(language: LanguageCode): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const targetTag = getSpeechLangTag(language).toLowerCase();
  const baseLang = targetTag.split('-')[0];

  const exactMatch = voices.find((v) => v.lang.toLowerCase() === targetTag);
  if (exactMatch) return exactMatch;

  const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(baseLang));
  return prefixMatch ?? null;
}

export function hasSpeechVoiceForLanguage(language: LanguageCode): boolean {
  return findVoiceForLanguage(language) !== null;
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) window.speechSynthesis.cancel();
}

export interface SpeakOptions {
  text: string;
  language: LanguageCode;
  onStart?: () => void;
  onEnd?: () => void;
  onUnavailable?: () => void;
}

export function speakText({ text, language, onStart, onEnd, onUnavailable }: SpeakOptions): boolean {
  if (!isSpeechSynthesisSupported()) {
    onUnavailable?.();
    return false;
  }

  const voices = window.speechSynthesis.getVoices();
  const matchedVoice = findVoiceForLanguage(language);

  // Do not let the browser silently substitute its default (often English)
  // when no voice matching the selected language is installed.
  if (!matchedVoice) {
    onUnavailable?.();
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getSpeechLangTag(language);
  if (matchedVoice) utterance.voice = matchedVoice;
  utterance.rate = 0.92;
  utterance.pitch = 1.0;
  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => {
    onEnd?.();
    onUnavailable?.();
  };
  window.speechSynthesis.speak(utterance);
  return true;
}

