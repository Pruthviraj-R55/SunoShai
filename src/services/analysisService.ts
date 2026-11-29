import { analyzeMessageOffline } from './scamAnalyzer';
import type { LanguageCode, ScamAnalysisResult, ScamAnalysisService } from '../types/sunosahi';

/**
 * Primary offline rule-based implementation of ScamAnalysisService.
 * Works 100% offline with zero API keys or external dependencies.
 */
class OfflineScamAnalysisService implements ScamAnalysisService {
  async analyzeMessage(message: string, language: LanguageCode): Promise<ScamAnalysisResult> {
    return analyzeMessageOffline(message, language);
  }
}

/**
 * Optional backend-proxy AI wrapper (only active if VITE_AI_PROXY_URL is configured).
 * Never stores API keys in frontend code and always falls back to the offline engine.
 */
class HybridScamAnalysisService implements ScamAnalysisService {
  private readonly offlineService = new OfflineScamAnalysisService();
  private readonly proxyUrl = import.meta.env.VITE_AI_PROXY_URL as string | undefined;

  async analyzeMessage(message: string, language: LanguageCode): Promise<ScamAnalysisResult> {
    if (!this.proxyUrl) {
      return this.offlineService.analyzeMessage(message, language);
    }

    try {
      const response = await fetch(this.proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language }),
      });

      if (!response.ok) {
        return this.offlineService.analyzeMessage(message, language);
      }

      const data = (await response.json()) as ScamAnalysisResult;
      if (!data || !data.meaning || !data.action || !Array.isArray(data.warningSigns)) {
        return this.offlineService.analyzeMessage(message, language);
      }

      return data;
    } catch {
      return this.offlineService.analyzeMessage(message, language);
    }
  }
}

export const scamAnalysisService: ScamAnalysisService = new HybridScamAnalysisService();
