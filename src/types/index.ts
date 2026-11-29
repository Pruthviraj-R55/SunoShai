export type LanguageCode = 'hi' | 'kn' | 'en' | 'ta' | 'te';

export type RiskLevel = 'high' | 'suspicious' | 'no_obvious_warnings';

export type WarningIndicatorId =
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

export interface AnalysisResult {
  riskLevel: RiskLevel;
  score: number;
  matchedIndicators: WarningIndicatorId[];
  meaning: string;
  warningSigns: string[];
  action: string;
  isOfflineResult: boolean;
}

export interface AnalysisService {
  analyzeMessage(message: string, language: LanguageCode): Promise<AnalysisResult>;
}

export interface DemoScenario {
  id: string;
  title: Record<LanguageCode, string>;
  category: Record<LanguageCode, string>;
  message: string;
  expectedRisk: RiskLevel;
}

export interface FamilyContact {
  name: string;
  phone: string;
}
