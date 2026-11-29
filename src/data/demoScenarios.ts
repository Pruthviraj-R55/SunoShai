import { DemoScenario } from '../types';

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'fake-bank-kyc-otp',
    title: {
      en: 'Fake Bank KYC & OTP Request',
      hi: 'नकली बैंक KYC और OTP की मांग',
      kn: 'ನಕಲಿ ಬ್ಯಾಂಕ್ KYC ಮತ್ತು OTP ಕೇಳುವಿಕೆ',
      ta: 'போலி வங்கி KYC மற்றும் OTP கோரிக்கை',
      te: 'నకిలీ బ్యాంక్ KYC మరియు OTP అభ్యర్థన'
    },
    category: {
      en: 'Bank Impersonation',
      hi: 'बैंक के नाम पर धोखाधड़ी',
      kn: 'ಬ್ಯಾಂಕ್ ಹೆಸರಿನಲ್ಲಿ ವಂಚನೆ',
      ta: 'வங்கி ஆள்மாறாட்டம்',
      te: 'బ్యాంక్ పేరుతో మోసం'
    },
    message:
      'Your bank account will be blocked today. Update your KYC immediately using this link http://kyc-update-bank.xyz and share your OTP.',
    expectedRisk: 'high'
  },
  {
    id: 'suspicious-upi-collect',
    title: {
      en: 'Suspicious UPI Collect Request',
      hi: 'संदिग्ध UPI पेमेंट रिक्वेस्ट',
      kn: 'ಸಂಶಯಾಸ್ಪದ UPI ಹಣ ಪಡೆಯುವ ವಿನಂತಿ',
      ta: 'சந்தேகத்திற்கிடமான UPI பணம் கோரிக்கை',
      te: 'అనుమానాస్పద UPI డబ్బు అభ్యర్థన'
    },
    category: {
      en: 'UPI Scam',
      hi: 'UPI धोखाधड़ी',
      kn: 'UPI ವಂಚನೆ',
      ta: 'UPI மோசடி',
      te: 'UPI మోసం'
    },
    message:
      'You have received a cashback of Rs. 2,500. Approve the UPI collect request and enter your UPI PIN to receive the money in your bank account.',
    expectedRisk: 'high'
  },
  {
    id: 'fake-prize-fee',
    title: {
      en: 'Fake Prize Demanding Processing Fee',
      hi: 'इनाम के नाम पर प्रोसेसिंग फीस की मांग',
      kn: 'ಬಹುಮಾನದ ಹೆಸರಿನಲ್ಲಿ ಶುಲ್ಕ ಕೇಳುವಿಕೆ',
      ta: 'பரிசுக்காக கட்டணம் கேட்கும் மோசடி',
      te: 'బహుమతి పేరుతో ఫీజు అడిగే మోసం'
    },
    category: {
      en: 'Lottery / Prize Scam',
      hi: 'लॉटरी / इनाम धोखाधड़ी',
      kn: 'ಲಾಟರಿ / ಬಹುಮಾನ ವಂಚನೆ',
      ta: 'லாட்டரி / பரிசு மோசடி',
      te: 'లాటరీ / బహుమతి మోసం'
    },
    message:
      'Congratulations! You won Rs. 5,00,000 in the KBC Lucky Draw. Pay Rs. 1,500 processing fee urgently today to claim your prize money.',
    expectedRisk: 'high'
  },
  {
    id: 'courier-suspicious-link',
    title: {
      en: 'Courier Delivery with Suspicious Link',
      hi: 'कूरियर डिलीवरी और संदिग्ध लिंक',
      kn: 'ಕೊರಿಯರ್ ಡೆಲಿವರಿ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್',
      ta: 'கூரியர் டெலிவரி மற்றும் சந்தேக லிங்க்',
      te: 'కొరియర్ డెలివరీ మరియు అనుమానాస్పద లింక్'
    },
    category: {
      en: 'Delivery Link Scam',
      hi: 'फर्जी डिलीवरी लिंक',
      kn: 'ನಕಲಿ ಡೆಲಿವರಿ ಲಿಂಕ್',
      ta: 'போலி டெலிவரி லிங்க்',
      te: 'నకిలీ డెలివరీ లింక్'
    },
    message:
      'Your parcel could not be delivered due to incomplete address. Click this link https://bit.ly/parcel-track-99 immediately to update address and avoid return.',
    expectedRisk: 'suspicious'
  },
  {
    id: 'normal-bank-alert',
    title: {
      en: 'Normal Bank Transaction Alert',
      hi: 'सामान्य बैंक लेनदेन की सूचना',
      kn: 'ಸಾಮಾನ್ಯ ಬ್ಯಾಂಕ್ ವಹಿವಾಟು ಸಂದೇಶ',
      ta: 'சாதாரண வங்கி பரிவர்த்தனை தகவல்',
      te: 'సాధారణ బ్యాంక్ లావాదేవీ సందేశం'
    },
    category: {
      en: 'Routine Alert',
      hi: 'सामान्य अलर्ट',
      kn: 'ಸಾಮಾನ್ಯ ಸೂಚನೆ',
      ta: 'வழக்கமான தகவல்',
      te: 'సాధారణ అలర్ట్'
    },
    message:
      'Rs. 450.00 debited from A/c XX4821 on 29-Nov-26 via UPI Ref 633412890. Available balance Rs. 18,240.50. Never share OTP or PIN with anyone.',
    expectedRisk: 'no_obvious_warnings'
  }
];
