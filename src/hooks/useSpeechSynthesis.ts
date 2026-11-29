import { useCallback, useEffect, useState } from 'react';

export function useSpeechSynthesis(speechLang: string) {
  const [isSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  const langPrefix = speechLang.split('-')[0].toLowerCase();

  const matchingVoice =
    voices.find((voice) => voice.lang.toLowerCase() === speechLang.toLowerCase()) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith(langPrefix)) ??
    null;

  // If voices have loaded and none match the requested language, mark voice unavailable.
  const isVoiceAvailable =
    isSupported && (voices.length === 0 || matchingVoice !== null);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [isSupported]);

  const speak = useCallback(
    (text: string): boolean => {
      if (!isSupported || (voices.length > 0 && !matchingVoice)) {
        return false;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = speechLang;
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }
      utterance.rate = 0.92;
      utterance.pitch = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
      return true;
    },
    [isSupported, matchingVoice, speechLang, voices.length]
  );

  return {
    isSupported,
    isVoiceAvailable,
    isSpeaking,
    speak,
    stop
  };
}
