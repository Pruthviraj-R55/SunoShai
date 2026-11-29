import type { DemoScenario } from '../types/sunosahi';

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'bank-kyc-otp',
    category: 'KYC + OTP',
    titles: {
      hi: 'Bank KYC aur OTP ki dhamki',
      kn: 'ಬ್ಯಾಂಕ್ KYC ಮತ್ತು OTP ಬೆದರಿಕೆ',
      en: 'Fake Bank KYC & OTP Request',
      ta: 'போலி வங்கி KYC & OTP மிரட்டல்',
      te: 'నకిలీ బ్యాంక్ KYC & OTP బెదిరింపు',
    },
    message:
      'Your bank account will be blocked today. Update your KYC immediately using this link http://sbi-kyc-verify.in and share your OTP with our officer.',
    expectedRisk: 'high',
  },
  {
    id: 'upi-collect',
    category: 'UPI Collect',
    titles: {
      hi: 'UPI se paise lene ka jhansa',
      kn: 'UPI ಹಣ ಸ್ವೀಕರಿಸುವ ಮೋಸ',
      en: 'Suspicious UPI Collect Request',
      ta: 'சந்தேகத்திற்குரிய UPI பணம் பெறும் கோரிக்கை',
      te: 'అనుమానాస్పద UPI కలెక్ట్ రిక్వెస్ట్',
    },
    message:
      'You have received Rs. 4,500 cashback on PhonePe. Accept the UPI collect request and enter your UPI PIN now to receive the money in your account.',
    expectedRisk: 'high',
  },
  {
    id: 'lottery-fee',
    category: 'Prize / Fee',
    titles: {
      hi: 'Lottery inam aur processing fee',
      kn: 'ಲಾಟರಿ ಬಹುಮಾನ ಮತ್ತು ಶುಲ್ಕ ವಂಚನೆ',
      en: 'Fake Prize Demanding Processing Fee',
      ta: 'பரிசு மற்றும் கட்டண மோசடி',
      te: 'నకిలీ లాటరీ బహుమతి & ఫీజు మోసం',
    },
    message:
      'Congratulations! Your mobile number won Rs. 25,00,000 in KBC lucky draw. Pay Rs. 2,500 processing fee urgently to claim your prize today.',
    expectedRisk: 'high',
  },
  {
    id: 'courier-link',
    category: 'Courier Link',
    titles: {
      hi: 'Courier delivery aur anjaan link',
      kn: 'ಕೊರಿಯರ್ ಡೆಲಿವರಿ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್',
      en: 'Courier Delivery with Suspicious Link',
      ta: 'கூரியர் டெலிவரி மற்றும் சந்தேக இணைப்பு',
      te: 'కొరియర్ డెలివరీ & అనుమానాస్పద లింక్',
    },
    message:
      'India Post: Your parcel could not be delivered due to incomplete address. Update your address within 24 hours at https://bit.ly/3xParcelUpdate or it will be returned.',
    expectedRisk: 'suspicious',
  },
  {
    id: 'normal-bank-alert',
    category: 'Normal Alert',
    titles: {
      hi: 'Aam bank transaction sandesh',
      kn: 'ಸಾಮಾನ್ಯ ಬ್ಯಾಂಕ್ ವಹಿವಾಟು ಸಂದೇಶ',
      en: 'Normal Bank Transaction Alert',
      ta: 'சாதாரண வங்கி பரிவர்த்தனை செய்தி',
      te: 'సాధారణ బ్యాంక్ లావాదేవీ సందేశం',
    },
    message:
      'Dear Customer, Rs. 500.00 has been debited from your A/c XX4321 at Apollo Pharmacy on 29-11-2026. Available balance is Rs. 14,250.00.',
    expectedRisk: 'none_detected',
  },
];
