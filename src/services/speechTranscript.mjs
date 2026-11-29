/**
 * Build the complete input value for one Web Speech recognition session.
 * The browser result list contains stable final segments and a replaceable
 * interim segment, so always render that list over the session's input prefix.
 */
export function createSpeechResultHandler(baseText, onTranscript) {
  const prefix = baseText.trim();

  return (event) => {
    const segments = [];
    for (let index = 0; index < event.results.length; index += 1) {
      const transcript = event.results[index]?.[0]?.transcript?.trim();
      if (transcript) segments.push(transcript);
    }

    const recognizedText = segments.join(' ');
    if (!recognizedText) return false;

    const completeText = [prefix, recognizedText].filter(Boolean).join(' ');
    onTranscript(completeText);
    return true;
  };
}
