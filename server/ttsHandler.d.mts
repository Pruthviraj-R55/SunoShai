import type { IncomingMessage, ServerResponse } from 'node:http';

export function createTtsHandler(options?: {
  env?: NodeJS.ProcessEnv;
  fetchImpl?: typeof fetch;
}): (req: IncomingMessage, res: ServerResponse) => Promise<boolean>;
export const MAX_TEXT_LENGTH: number;
export const VOICES: Readonly<Record<string, { locale: string; voice: string }>>;
