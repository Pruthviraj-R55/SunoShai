import { analyzeMessageOffline } from './scamAnalyzer';
import type { LanguageCode, ScamAnalysisResult, ScamAnalysisService } from '../types';

class OfflineScamAnalysisService implements ScamAnalysisService {
  async analyzeMessage(message: string, language: LanguageCode): Promise<ScamAnalysisResult> {
    return analyzeMessageOffline(message, language);
  }
}

class HybridScamAnalysisService implements ScamAnalysisService {
  private readonly offline = new OfflineScamAnalysisService();
  private readonly proxyUrl = import.meta.env.VITE_AI_PROXY_URL as string | undefined;

  async analyzeMessage(message: string, language: LanguageCode): Promise<ScamAnalysisResult> {
    if (!this.proxyUrl) return this.offline.analyzeMessage(message, language);

    try {
      const response = await fetch(this.proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language }),
      });
      if (!response.ok) return this.offline.analyzeMessage(message, language);
      const data = (await response.json()) as ScamAnalysisResult;
      if (!data?.meaning || !data?.action || !Array.isArray(data.warningSigns)) {
        return this.offline.analyzeMessage(message, language);
      }
      return data;
    } catch {
      return this.offline.analyzeMessage(message, language);
    }
  }
}

export const scamAnalysisService: ScamAnalysisService = new HybridScamAnalysisService();
