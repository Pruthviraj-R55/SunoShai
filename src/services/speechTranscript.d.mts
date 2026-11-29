export interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [alternativeIndex: number]: { transcript: string };
    };
  };
}

export function createSpeechResultHandler(
  baseText: string,
  onTranscript: (text: string) => void,
): (event: SpeechRecognitionEventLike) => boolean;
