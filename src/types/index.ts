export type LanguageCode = 'hi' | 'kn' | 'en' | 'ta' | 'te';

export type RiskLevel = 'high' | 'suspicious' | 'none_detected';

export type IndicatorId =
  | 'otp_request'
  | 'pin_cvv_password'
  | 'kyc_threat'
  | 'account_block_threat'
  | 'suspicious_link'
  | 'upi_collect_request'
  | 'remote_access_app'
  | 'prize_lottery'
  | 'urgent_payment'
  | 'pay_to_receive'
  | 'authority_impersonation';

export interface MatchedIndicator {
  id: IndicatorId;
  weight: number;
  label: string;
}

export interface ScamAnalysisResult {
  riskLevel: RiskLevel;
  score: number;
  meaning: string;
  warningSigns: string[];
  action: string;
  reasons: string[];
  matchedIndicators: MatchedIndicator[];
  speechText: string;
  analyzedAt: string;
  engine: 'offline-rules' | 'ai-fallback';
}

export interface ScamAnalysisService {
  analyzeMessage(message: string, language: LanguageCode): Promise<ScamAnalysisResult>;
}

export interface DemoScenario {
  id: string;
  category: string;
  titles: Record<LanguageCode, string>;
  message: string;
  expectedRisk: RiskLevel;
}

export interface FamilyContact {
  name: string;
  phone: string;
}
