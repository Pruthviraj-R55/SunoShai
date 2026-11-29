import type {
  IndicatorId,
  LanguageCode,
  MatchedIndicator,
  RiskLevel,
  ScamAnalysisResult,
} from '../types';

interface PatternRule {
  id: IndicatorId;
  weight: number;
  patterns: RegExp[];
  labels: Record<LanguageCode, string>;
  warningSigns: Record<LanguageCode, string>;
}

const PATTERN_RULES: PatternRule[] = [
  {
    id: 'otp_request',
    weight: 4,
    patterns: [
      /\b(otp|one[\s-]?time[\s-]?password|verification\s*code|6[\s-]?digit\s*code)\b/i,
      /(ओटीपी|ओ\.टी\.पी|कोड\s*बताएं|कोड\s*शेयर)/i,
    ],
    labels: {
      hi: 'OTP maanga gaya hai',
      kn: 'OTP ಕೇಳಲಾಗಿದೆ',
      en: 'OTP requested',
      ta: 'OTP கேட்கப்பட்டுள்ளது',
      te: 'OTP అడగబడింది',
    },
    warningSigns: {
      hi: 'OTP maangna — koi bhi asli bank ya sarkar kabhi OTP nahi maangti.',
      kn: 'OTP ಕೇಳುವುದು — ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರ ಎಂದಿಗೂ OTP ಕೇಳುವುದಿಲ್ಲ.',
      en: 'Asking for an OTP — real banks or government offices never ask for your OTP.',
      ta: 'OTP கேட்பது — உண்மையான வங்கி அல்லது அரசு ஒருபோதும் OTP கேட்காது.',
      te: 'OTP అడగడం — నిజమైన బ్యాంక్ లేదా ప్రభుత్వం ఎప్పుడూ OTP అడగదు.',
    },
  },
  {
    id: 'pin_cvv_password',
    weight: 4,
    patterns: [
      /\b(upi\s*pin|atm\s*pin|mpin|cvv|passcode|password|card\s*number|expiry\s*date)\b/i,
      /\bpin\b/i,
      /(पिन|सीवीवी|पासवर्ड)/i,
    ],
    labels: {
      hi: 'PIN, CVV ya password maanga gaya hai',
      kn: 'PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳಲಾಗಿದೆ',
      en: 'PIN, CVV, or password requested',
      ta: 'PIN, CVV அல்லது கடவுச்சொல் கேட்கப்பட்டுள்ளது',
      te: 'PIN, CVV లేదా పాస్‌వర్డ్ అడగబడింది',
    },
    warningSigns: {
      hi: 'PIN, CVV ya password maangna — yeh gupt jaankari kisi ko nahi deni hoti.',
      kn: 'PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದು — ಈ ರಹಸ್ಯ ಮಾಹಿತಿಯನ್ನು ಯಾರಿಗೂ ನೀಡಬಾರದು.',
      en: 'Asking for your PIN, CVV, or password — these must always stay secret.',
      ta: 'PIN, CVV அல்லது கடவுச்சொல் கேட்பது — இந்த ரகசிய விவரங்களை யாருக்கும் கொடுக்கக்கூடாது.',
      te: 'PIN, CVV లేదా పాస్‌వర్డ్ అడగడం — ఈ రహస్య వివరాలను ఎవరికీ చెప్పకూడదు.',
    },
  },
  {
    id: 'remote_access_app',
    weight: 5,
    patterns: [
      /\b(anydesk|teamviewer|quicksupport|rustdesk|screenshare|screen\s*share|airmirror)\b/i,
      /\b(install\s*(this|the)?\s*app|download\s*apk|\.apk)\b/i,
    ],
    labels: {
      hi: 'Remote-access app install karne ko kaha gaya hai',
      kn: 'ರಿಮೋಟ್-ಆಕ್ಸೆಸ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳಲಾಗಿದೆ',
      en: 'Remote-access app installation requested',
      ta: 'ரிமோட்-அணுகல் செயலி நிறுவக் கேட்கப்பட்டுள்ளது',
      te: 'రిమోట్-యాక్సెస్ యాప్ ఇన్‌స్టాల్ చేయమని అడగబడింది',
    },
    warningSigns: {
      hi: 'AnyDesk ya screen-share app install karne ko kehna — isse thag aapka phone dekh aur chala sakte hain.',
      kn: 'AnyDesk ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳುವುದು — ಇದರಿಂದ ವಂಚಕರು ನಿಮ್ಮ ಫೋನ್ ನಿಯಂತ್ರಿಸಬಹುದು.',
      en: 'Asking to install a screen-sharing or remote-access app — scammers can control your phone.',
      ta: 'AnyDesk போன்ற திரைப் பகிர்வு செயலியை நிறுவச் சொல்வது — மோசடியாளர்கள் உங்கள் போனை இயக்க முடியும்.',
      te: 'AnyDesk లేదా స్క్రీన్-షేర్ యాప్ ఇన్‌స్టాల్ చేయమని చెప్పడం — మోసగాళ్లు మీ ఫోన్‌ను నియంత్రించగలరు.',
    },
  },
  {
    id: 'upi_collect_request',
    weight: 4,
    patterns: [
      /\b(upi\s*collect|collect\s*request|accept\s*(the\s*)?request|approve\s*(the\s*)?payment|receive\s*(the\s*)?money|enter\s*(your\s*)?(upi\s*)?pin\s*to\s*receive)\b/i,
      /\b(cashback|refund).{0,45}\b(accept|approve|pin|request)\b/i,
    ],
    labels: {
      hi: 'UPI collect ya paise paane ke liye PIN daalne ko kaha hai',
      kn: 'ಹಣ ಪಡೆಯಲು UPI ವಿನಂತಿ ಅಥವಾ PIN ನಮೂದಿಸಲು ಹೇಳಲಾಗಿದೆ',
      en: 'UPI collect or PIN-to-receive trick detected',
      ta: 'பணம் பெற UPI கோரிக்கை அல்லது PIN உள்ளிடக் கேட்கப்பட்டுள்ளது',
      te: 'డబ్బు పొందడానికి UPI రిక్వెస్ట్ లేదా PIN ఎంటర్ చేయమని ఉంది',
    },
    warningSigns: {
      hi: 'Paise paane ke liye request accept karne ya PIN daalne ko kehna — UPI mein paise lene ke liye PIN nahi lagta.',
      kn: 'ಹಣ ಪಡೆಯಲು UPI ವಿನಂತಿ ಸ್ವೀಕರಿಸಲು ಅಥವಾ PIN ಹಾಕಲು ಹೇಳುವುದು — ಹಣ ಪಡೆಯಲು PIN ಅಗತ್ಯವಿಲ್ಲ.',
      en: 'Asking you to approve a request or enter your PIN to receive money — you never need a PIN to receive money.',
      ta: 'பணம் பெற கோரிக்கையை ஏற்கவோ PIN போடவோ சொல்வது — பணம் பெற PIN தேவையில்லை.',
      te: 'డబ్బు రావడానికి రిక్వెస్ట్ ఆమోదించమని లేదా PIN వేయమని చెప్పడం — డబ్బు పొందడానికి PIN అవసరం లేదు.',
    },
  },
  {
    id: 'account_block_threat',
    weight: 3,
    patterns: [
      /\b(account\s*(will\s*be\s*|is\s*)?(blocked|frozen|suspended|closed|deactivated|hold)|sim\s*(will\s*be\s*)?(blocked|deactivated)|power\s*(will\s*be\s*)?disconnected|electricity\s*disconnect)\b/i,
      /(खाता\s*बंद|अकाउंट\s*ब्लॉक|सिम\s*बंद)/i,
    ],
    labels: {
      hi: 'Account ya service band karne ki dhamki',
      kn: 'ಖಾತೆ ಅಥವಾ ಸೇವೆ ನಿಲ್ಲಿಸುವ ಬೆದರಿಕೆ',
      en: 'Threat to block account or service',
      ta: 'கணக்கு அல்லது சேவை முடக்கப்படும் மிரட்டல்',
      te: 'ఖాతా లేదా సేవ బ్లాక్ చేస్తామని బెదిరింపు',
    },
    warningSigns: {
      hi: 'Account, SIM ya bijli band karne ki dhamki dekar darana.',
      kn: 'ಖಾತೆ, ಸಿಮ್ ಅಥವಾ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸುವುದಾಗಿ ಬೆದರಿಸುವುದು.',
      en: 'Threatening to block your bank account, SIM, or service to create fear.',
      ta: 'வங்கிக் கணக்கு, சிம் அல்லது மின்சாரத்தைத் துண்டிப்பதாக மிரட்டுவது.',
      te: 'బ్యాంక్ ఖాతా, సిమ్ లేదా కరెంట్ కట్ చేస్తామని భయపెట్టడం.',
    },
  },
  {
    id: 'kyc_threat',
    weight: 3,
    patterns: [
      /\b(kyc|re-?kyc|e-?kyc|update\s*(your\s*)?(pan|aadhaar|aadhar|kyc)|pan\s*card\s*update)\b/i,
      /(केवाईसी|पैन\s*अपडेट|आधार\s*अपडेट)/i,
    ],
    labels: {
      hi: 'KYC ya PAN/Aadhaar turant update karne ka dabav',
      kn: 'KYC ಅಥವಾ PAN/ಆಧಾರ್ ತಕ್ಷಣ ಅಪ್‌ಡೇಟ್ ಮಾಡುವ ಒತ್ತಡ',
      en: 'Urgent KYC / PAN / Aadhaar update claim',
      ta: 'அவசர KYC / PAN / ஆதார் புதுப்பிப்பு கோரிக்கை',
      te: 'అత్యవసర KYC / PAN / ఆధార్ అప్‌డేట్ ఒత్తిడి',
    },
    warningSigns: {
      hi: 'Link ya phone ke zariye KYC update karwane ka jhansa.',
      kn: 'ಲಿಂಕ್ ಅಥವಾ ಫೋನ್ ಮೂಲಕ KYC ಅಪ್‌ಡೇಟ್ ಮಾಡುವ ನೆಪ.',
      en: 'Pressuring you to update KYC, PAN, or Aadhaar via a link or message.',
      ta: 'இணைப்பு மூலம் KYC, PAN அல்லது ஆதார் புதுப்பிக்கச் சொல்லி அழுத்தம் கொடுப்பது.',
      te: 'లింక్ లేదా మెసేజ్ ద్వారా KYC, PAN లేదా ఆధార్ అప్‌డేట్ చేయమని ఒత్తిడి చేయడం.',
    },
  },
  {
    id: 'suspicious_link',
    weight: 2,
    patterns: [
      /(https?:\/\/[^\s]+|www\.[^\s]+)/i,
      /\b(bit\.ly|tinyurl\.com|t\.co|rb\.gy|shorturl|is\.gd|cutt\.ly)\b/i,
      /\b(click\s*(here|this\s*link|the\s*link)|link\s*par\s*click|update\s*at)\b/i,
    ],
    labels: {
      hi: 'Anjaan ya chhota (shortened) link diya gaya hai',
      kn: 'ಅಪರಿಚಿತ ಅಥವಾ ಚಿಕ್ಕ ಲಿಂಕ್ ನೀಡಲಾಗಿದೆ',
      en: 'Unknown or shortened web link included',
      ta: 'தெரியாத அல்லது சுருக்கப்பட்ட இணைய இணைப்பு உள்ளது',
      te: 'తెలియని లేదా చిన్న వెబ్ లింక్ ఇవ్వబడింది',
    },
    warningSigns: {
      hi: 'Unknown link par click karne ka pressure — yeh nakli website par le ja sakta hai.',
      kn: 'ಅಪರಿಚಿತ ಲಿಂಕ್ ಒತ್ತಲು ಹೇಳುವುದು — ಇದು ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಕರೆದೊಯ್ಯಬಹುದು.',
      en: 'Pressuring you to tap an unfamiliar or shortened link — it may lead to a fake website.',
      ta: 'தெரியாத இணைப்பைத் தட்டச் சொல்வது — அது போலி இணையதளத்திற்கு அழைத்துச் செல்லலாம்.',
      te: 'తెలియని లింక్‌పై క్లిక్ చేయమని చెప్పడం — అది నకిలీ వెబ్‌సైట్‌కు తీసుకెళ్లవచ్చు.',
    },
  },
  {
    id: 'pay_to_receive',
    weight: 4,
    patterns: [
      /\b(processing\s*fee|registration\s*fee|tax\s*fee|customs\s*fee|clearance\s*fee|delivery\s*charge|security\s*deposit)\b/i,
      /\b(pay|send|transfer)\s*(rs\.?|inr|₹)?\s*\d+[\d,]*\s*(to\s*(claim|receive|get|unlock)|for\s*(prize|reward|parcel|lottery))\b/i,
    ],
    labels: {
      hi: 'Inam ya paise paane ke liye pehle paise bhejne ki maang',
      kn: 'ಬಹುಮಾನ ಅಥವಾ ಹಣ ಪಡೆಯಲು ಮೊದಲು ಹಣ ಪಾವತಿಸಲು ಕೇಳಲಾಗಿದೆ',
      en: 'Asking you to pay money to receive money or a prize',
      ta: 'பணம் அல்லது பரிசு பெற முதலில் கட்டணம் செலுத்தக் கேட்கப்பட்டுள்ளது',
      te: 'బహుమతి లేదా డబ్బు పొందడానికి ముందుగా డబ్బు కట్టమని అడగబడింది',
    },
    warningSigns: {
      hi: 'Inam ya refund paane ke liye pehle fee ya paise bhejne ki maang.',
      kn: 'ಬಹುಮಾನ ಪಡೆಯಲು ಮೊದಲು ಪ್ರೊಸೆಸಿಂಗ್ ಶುಲ್ಕ ಪಾವತಿಸಲು ಹೇಳುವುದು.',
      en: 'Demanding a fee or payment before you can receive a prize or refund.',
      ta: 'பரிசு அல்லது பணத்தைப் பெற முதலில் கட்டணம் செலுத்தக் கோருவது.',
      te: 'బహుమతి లేదా రీఫండ్ పొందడానికి ముందుగా ఫీజు కట్టమని అడగడం.',
    },
  },
  {
    id: 'prize_lottery',
    weight: 3,
    patterns: [
      /\b(lottery|lucky\s*draw|kbc|jackpot|bumper\s*prize|congratulations[!,\s].*(won|winner)|won\s*(rs\.?|inr|₹)?\s*\d+)\b/i,
      /(लॉटरी|इनाम\s*जीता|बंपर\s*प्राइज)/i,
    ],
    labels: {
      hi: 'Nakli lottery ya bade inam ka lalach',
      kn: 'ನಕಲಿ ಲಾಟರಿ ಅಥವಾ ದೊಡ್ಡ ಬಹುಮಾನದ ಆಸೆ',
      en: 'Unexpected prize or lottery claim',
      ta: 'எதிர்பாராத பரிசு அல்லது லாட்டரி ஆசை வார்த்தை',
      te: 'నకిలీ లాటరీ లేదా పెద్ద బహుమతి ఆశ',
    },
    warningSigns: {
      hi: 'Bina khele lottery ya bada inam jeetne ka daava.',
      kn: 'ನೀವು ಭಾಗವಹಿಸದೆಯೇ ಲಾಟರಿ ಅಥವಾ ದೊಡ್ಡ ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ ಎಂಬ ಸುಳ್ಳು ಸುದ್ದಿ.',
      en: 'Claiming you won a lottery or large cash prize you never entered.',
      ta: 'நீங்கள் பங்கேற்காத லாட்டரி அல்லது பெரிய பரிசு வென்றதாகக் கூறுவது.',
      te: 'మీరు పాల్గొనని లాటరీ లేదా పెద్ద బహుమతి గెలిచారని చెప్పడం.',
    },
  },
  {
    id: 'urgent_payment',
    weight: 2,
    patterns: [
      /\b(immediately|urgent|urgently|right\s*now|today\s*only|within\s*\d+\s*(hours?|hrs?|minutes?|mins?)|last\s*warning|legal\s*action|arrest\s*warrant|digital\s*arrest)\b/i,
      /(तुरंत|अभी\s*के\s*अभी|आखिरी\s*चेतावनी|गिरफ्तारी)/i,
    ],
    labels: {
      hi: 'Turant faisla lene ki jaldbaazi aur dar',
      kn: 'ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳುವಂತೆ ಆತುರ ಮತ್ತು ಭಯ',
      en: 'High-pressure urgency or legal threat',
      ta: 'உடனே செயல்படச் சொல்லும் அவசரமும் பயமுறுத்தலும்',
      te: 'వెంటనే చేయాలని తొందరపెట్టడం మరియు భయం',
    },
    warningSigns: {
      hi: 'Sochne ka samay na dekar turant aaj hi karne ka dabav.',
      kn: 'ಯೋಚಿಸಲು ಸಮಯ ನೀಡದೆ ಇಂದೇ ತಕ್ಷಣ ಮಾಡುವಂತೆ ಒತ್ತಡ ಹೇರುವುದು.',
      en: 'Creating artificial urgency ("today", "immediately") so you do not stop to verify.',
      ta: 'யோசிக்க நேரம் கொடுக்காமல் உடனே செய்யச் சொல்லி அவசரப்படுத்துவது.',
      te: 'ఆలోచించే సమయం ఇవ్వకుండా ఇప్పుడే చేయాలని ఒత్తిడి చేయడం.',
    },
  },
  {
    id: 'authority_impersonation',
    weight: 1,
    patterns: [
      /\b(rbi|reserve\s*bank|sbi|hdfc|icici|axis\s*bank|income\s*tax|trai|cbi|police|customs|fedex|india\s*post|courier|government|ministry)\b/i,
    ],
    labels: {
      hi: 'Bank, police ya sarkari sanstha ka naam liya gaya hai',
      kn: 'ಬ್ಯಾಂಕ್, ಪೊಲೀಸ್ ಅಥವಾ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯ ಹೆಸರು ಬಳಸಲಾಗಿದೆ',
      en: 'Uses the name of a bank, courier, police, or government body',
      ta: 'வங்கி, காவல்துறை அல்லது அரசு அமைப்பின் பெயர் பயன்படுத்தப்பட்டுள்ளது',
      te: 'బ్యాంక్, పోలీస్ లేదా ప్రభుత్వ సంస్థ పేరు ఉపయోగించబడింది',
    },
    warningSigns: {
      hi: 'Bank, police ya sarkari naam dikhakar bharosa jeetne ki koshish.',
      kn: 'ಬ್ಯಾಂಕ್, ಅಂಚೆ ಅಥವಾ ಸರ್ಕಾರಿ ಹೆಸರು ಬಳಸಿ ನಂಬಿಕೆ ಗಳಿಸುವ ಪ್ರಯತ್ನ.',
      en: 'Using a trusted bank, courier, or government name to sound official.',
      ta: 'வங்கி, கூரியர் அல்லது அரசுப் பெயரைப் பயன்படுத்தி நம்பிக்கை பெற முயற்சிப்பது.',
      te: 'బ్యాంక్, కొరియర్ లేదా ప్రభుత్వ పేరుతో నమ్మకం కలిగించే ప్రయత్నం.',
    },
  },
];

function determineRiskLevel(matched: MatchedIndicator[], totalScore: number): RiskLevel {
  const ids = new Set(matched.map((m) => m.id));
  const hasCredentialAsk = ids.has('otp_request') || ids.has('pin_cvv_password');
  const hasRemoteApp = ids.has('remote_access_app');
  const hasUpiCollect = ids.has('upi_collect_request');
  const hasPayToReceive = ids.has('pay_to_receive');

  if (
    hasRemoteApp ||
    (hasCredentialAsk && matched.length >= 2) ||
    (hasUpiCollect &&
      (ids.has('urgent_payment') ||
        ids.has('prize_lottery') ||
        ids.has('pin_cvv_password') ||
        totalScore >= 4)) ||
    (hasPayToReceive && (ids.has('prize_lottery') || ids.has('urgent_payment'))) ||
    totalScore >= 5 ||
    matched.length >= 3
  ) {
    return 'high';
  }

  if (hasCredentialAsk) return 'high';

  // Single authority impersonation alone (normal bank debit SMS) = no warning
  if (matched.length === 1 && ids.has('authority_impersonation')) return 'none_detected';

  if (totalScore >= 2 || matched.length >= 2) return 'suspicious';

  return 'none_detected';
}

function buildMeaning(
  riskLevel: RiskLevel,
  matched: MatchedIndicator[],
  lang: LanguageCode,
): string {
  const ids = new Set(matched.map((m) => m.id));

  if (riskLevel === 'none_detected') {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Is message mein koi seedha dhokhadhadi ka sanket nahi dikha. Yeh ek aam jankari ya bank alert jaisa lagta hai, phir bhi savdhani zaroori hai.',
      kn: 'ಈ ಸಂದೇಶದಲ್ಲಿ ನೇರ ವಂಚನೆಯ ಸ್ಪಷ್ಟ ಸೂಚನೆ ಕಂಡುಬಂದಿಲ್ಲ. ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಂದೇಶದಂತೆ ಕಾಣುತ್ತದೆ, ಆದರೂ ಎಚ್ಚರಿಕೆ ಅಗತ್ಯ.',
      en: 'This message does not show common scam warning signs. It looks like a regular notification, though you should still stay cautious.',
      ta: 'இந்தச் செய்தியில் வெளிப்படையான மோசடி அறிகுறிகள் இல்லை. இது சாதாரண அறிவிப்பு போல் தெரிகிறது, ஆனாலும் கவனமாக இருக்கவும்.',
      te: 'ఈ సందేశంలో స్పష్టమైన మోసపూరిత సంకేతాలు కనిపించలేదు. ఇది సాధారణ సమాచారంలా ఉంది, అయినా జాగ్రత్తగా ఉండండి.',
    };
    return msgs[lang];
  }

  if (ids.has('upi_collect_request')) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Koi aapse paise bhejne ke bahane UPI request accept karwane ya PIN dalwane ki koshish kar raha hai. Isse paise aate nahi, balki aapke khate se kat jaate hain.',
      kn: 'ಹಣ ಕಳುಹಿಸುವ ನೆಪದಲ್ಲಿ ಯಾರೋ ನಿಮ್ಮಿಂದ UPI ವಿನಂತಿ ಸ್ವೀಕರಿಸಲು ಅಥವಾ PIN ಹಾಕಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದಾರೆ. ಇದರಿಂದ ಹಣ ಬರುವುದಿಲ್ಲ, ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ.',
      en: 'Someone is trying to trick you into approving a UPI payment or entering your PIN by claiming you will receive money. Entering a PIN sends money out of your account.',
      ta: 'பணம் அனுப்புவதாகக் கூறி உங்களை UPI கோரிக்கையை ஏற்கவோ PIN போடவோ வைக்க முயற்சிக்கிறார்கள். PIN போட்டால் உங்கள் கணக்கிலிருந்து பணம் போய்விடும்.',
      te: 'డబ్బు పంపిస్తామని చెప్పి మీతో UPI రిక్వెస్ట్ ఆమోదింపజేయడానికి లేదా PIN ఎంటర్ చేయించడానికి ప్రయత్నిస్తున్నారు. PIN వేస్తే మీ ఖాతా నుండి డబ్బు కట్ అవుతుంది.',
    };
    return msgs[lang];
  }

  if (ids.has('otp_request')) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Yeh sandesh aapse OTP maangta hai. OTP share karne se koi aapke account tak pahunch sakta hai ya aapke naam par transaction kar sakta hai.',
      kn: 'ಈ ಸಂದೇಶವು ನಿಮ್ಮ OTP ಕೇಳುತ್ತದೆ. OTP ಹಂಚಿಕೊಂಡರೆ ಯಾರಾದರೂ ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಪ್ರವೇಶಿಸಬಹುದು ಅಥವಾ ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ವಹಿವಾಟು ಮಾಡಬಹುದು.',
      en: 'This message asks you to share an OTP. Sharing it can let someone access your account or approve transactions in your name.',
      ta: 'இந்தச் செய்தி OTP பகிரச் சொல்கிறது. OTP-ஐ பகிர்ந்தால் யாராவது உங்கள் கணக்கை அணுகவோ உங்கள் பெயரில் பணப்பரிவர்த்தனை செய்யவோ முடியும்.',
      te: 'ఈ సందేశం OTP పంచుకోమని అడుగుతోంది. దాన్ని పంచుకుంటే ఎవరో మీ ఖాతాలోకి ప్రవేశించవచ్చు లేదా మీ పేరుతో లావాదేవీలు చేయవచ్చు.',
    };
    return msgs[lang];
  }

  if (ids.has('account_block_threat')) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Yeh sandesh aapke account ya service band karne ki dhamki deta hai.',
      kn: 'ಈ ಸಂದೇಶವು ನಿಮ್ಮ ಖಾತೆ ಅಥವಾ ಸೇವೆಯನ್ನು ನಿಲ್ಲಿಸುವುದಾಗಿ ಬೆದರಿಸುತ್ತದೆ.',
      en: 'This message threatens to block your account or stop a service.',
      ta: 'இந்தச் செய்தி உங்கள் கணக்கை முடக்குவதாக அல்லது சேவையை நிறுத்துவதாக மிரட்டுகிறது.',
      te: 'ఈ సందేశం మీ ఖాతాను బ్లాక్ చేస్తామని లేదా సేవను నిలిపేస్తామని బెదిరిస్తోంది.',
    };
    return msgs[lang];
  }

  if (ids.has('kyc_threat')) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Yeh sandesh aapse KYC, PAN ya Aadhaar ki jaankari update karne ko kehta hai.',
      kn: 'ಈ ಸಂದೇಶವು KYC, PAN ಅಥವಾ ಆಧಾರ್ ಮಾಹಿತಿಯನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ಕೇಳುತ್ತದೆ.',
      en: 'This message asks you to update KYC, PAN, or Aadhaar information.',
      ta: 'இந்தச் செய்தி KYC, PAN அல்லது ஆதார் விவரங்களைப் புதுப்பிக்கச் சொல்கிறது.',
      te: 'ఈ సందేశం KYC, PAN లేదా ఆధార్ వివరాలను అప్‌డేట్ చేయమని అడుగుతోంది.',
    };
    return msgs[lang];
  }

  if (ids.has('prize_lottery') || ids.has('pay_to_receive')) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Koi aapko nakli inam ya lottery ka lalach dekar aapse paise ya jaankari lene ki koshish kar raha hai.',
      kn: 'ಯಾರೋ ನಿಮಗೆ ನಕಲಿ ಬಹುಮಾನ ಅಥವಾ ಲಾಟರಿಯ ಆಸೆ ತೋರಿಸಿ ನಿಮ್ಮಿಂದ ಹಣ ಅಥವಾ ಮಾಹಿತಿ ಪಡೆಯಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದಾರೆ.',
      en: 'Someone is tempting you with a fake prize or lottery to get money or personal details from you.',
      ta: 'போலி பரிசு அல்லது லாட்டரி ஆசை காட்டி உங்களிடம் பணம் அல்லது தகவல்களைப் பெற முயற்சிக்கிறார்கள்.',
      te: 'నకిలీ బహుమతి లేదా లాటరీ ఆశ చూపి మీ నుండి డబ్బు లేదా వివరాలు తీసుకోవడానికి ప్రయత్నిస్తున్నారు.',
    };
    return msgs[lang];
  }

  if (ids.has('remote_access_app')) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Koi aapse ek aisa app install karwana chahta hai jisse woh aapke phone ki screen dekh sake aur paise nikal sake.',
      kn: 'ನಿಮ್ಮ ಫೋನ್ ಪರದೆಯನ್ನು ನೋಡಿ ಹಣ ತೆಗೆದುಕೊಳ್ಳಲು ಯಾರೋ ನಿಮ್ಮಿಂದ ರಿಮೋಟ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿಸಲು ನೋಡುತ್ತಿದ್ದಾರೆ.',
      en: 'Someone is asking you to install an app that lets them see and control your phone screen, which can let them steal money.',
      ta: 'உங்கள் போன் திரையைப் பார்த்து பணத்தை எடுக்க உதவும் செயலியை நிறுவச் சொல்கிறார்கள்.',
      te: 'మీ ఫోన్ స్క్రీన్‌ను చూసి డబ్బు తీసుకోవడానికి వీలయ్యే యాప్‌ను ఇన్‌స్టాల్ చేయమని అడుగుతున్నారు.',
    };
    return msgs[lang];
  }

  const fallback: Record<LanguageCode, string> = {
    hi: 'Is sandesh mein yeh sanket mile: {signs}.',
    kn: 'ಈ ಸಂದೇಶದಲ್ಲಿ ಈ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿವೆ: {signs}.',
    en: 'This message contains these warning signs: {signs}.',
    ta: 'இந்தச் செய்தியில் இந்த எச்சரிக்கை அறிகுறிகள் உள்ளன: {signs}.',
    te: 'ఈ సందేశంలో ఈ హెచ్చరిక సంకేతాలు ఉన్నాయి: {signs}.',
  };
  return fallback[lang].replace('{signs}', matched.map((indicator) => indicator.label).join(', '));
}

function saysOtpWasShared(message: string): boolean {
  if (/\b(?:not|never|haven't|have not|didn't|did not)\b.{0,35}\b(?:shared|gave|told|provided|sent)\b.{0,35}\b(?:my\s+)?(?:bank\s+)?otp\b|\b(?:my\s+)?(?:bank\s+)?otp\b.{0,35}\b(?:not|never)\s+(?:shared|given|told|provided|sent)\b/i.test(message) ||
    /\botp\b.{0,35}\b(?:nahi|nahin)\b.{0,20}\b(?:diya|bataya|share kiya)\b|\b(?:nahi|nahin)\b.{0,25}\botp\b.{0,20}\b(?:diya|bataya|share kiya)\b/i.test(message)) return false;

  return /\b(?:i|we)\s+(?:have\s+)?(?:already\s+)?(?:shared|gave|told|provided|sent)\b.{0,40}\b(?:my\s+)?(?:bank\s+)?otp\b|\botp\b.{0,40}\b(?:shared|gave|told|provided|sent)\b/i.test(message) ||
    /\bmaine\b.{0,40}\botp\b.{0,30}\b(?:de\s*diya|bata\s*diya|share\s*kiya)\b|\b(?:otp|ओटीपी)\b.{0,30}(?:दे दिया|बता दिया|शेयर कर दिया)/i.test(message) ||
    /(?:OTP).{0,30}(?:ಹೇಳಿದೆ|ಕೊಟ್ಟೆ|ಹಂಚಿದೆ)|(?:ಹೇಳಿದೆ|ಕೊಟ್ಟೆ|ಹಂಚಿದೆ).{0,30}OTP/i.test(message) ||
    /(?:OTP).{0,30}(?:சொன்னேன்|கொடுத்தேன்|பகிர்ந்தேன்)|(?:சொன்னேன்|கொடுத்தேன்|பகிர்ந்தேன்).{0,30}OTP/i.test(message) ||
    /(?:OTP).{0,30}(?:చెప్పాను|ఇచ్చాను|పంచుకున్నాను)|(?:చెప్పాను|ఇచ్చాను|పంచుకున్నాను).{0,30}OTP/i.test(message);
}

function saysMoneyWasTransferred(message: string): boolean {
  return /\b(?:i|we)\s+(?:have\s+)?(?:already\s+)?(?:sent|transferred|paid)\s+(?:the\s+)?(?:money|amount|payment)\b|\b(?:money|payment)\s+(?:has\s+been\s+)?(?:sent|transferred|paid)\b|\b(?:i|we)\s+(?:have\s+)?(?:already\s+)?(?:sent|transferred|paid)\s+(?:₹|rs\.?|inr)\s*[\d,.]+/i.test(message) ||
    /\bmaine\b.{0,35}\b(?:paise|rakam)\b.{0,20}\b(?:bhej|transfer|pay|de)\w*/i.test(message) ||
    /ನಾನು.{0,30}(?:ಹಣ|ಮೊತ್ತ).{0,20}(?:ಕಳುಹಿ|ವರ್ಗಾಯಿಸಿ|ಪಾವತಿ)/i.test(message) ||
    /நான்.{0,30}(?:பணம்|தொகை).{0,20}(?:அனுப்பி|மாற்றி|செலுத்தி)/i.test(message) ||
    /నేను.{0,30}(?:డబ్బు|మొత్తం).{0,20}(?:పంపి|బదిలీ|చెల్లించి)/i.test(message);
}

function buildAction(riskLevel: RiskLevel, matched: MatchedIndicator[], lang: LanguageCode, message: string): string {
  const ids = new Set(matched.map((m) => m.id));

  if (saysMoneyWasTransferred(message)) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Paise transfer ho gaye hain to abhi apne bank ke official number par call karein aur 1930 par report karein. Transaction ki jaankari sambhal kar rakhein.',
      kn: 'ಹಣ ವರ್ಗಾವಣೆಯಾಗಿದ್ದರೆ ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು 1930ಕ್ಕೆ ವರದಿ ಮಾಡಿ. ವಹಿವಾಟಿನ ವಿವರಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ.',
      en: 'If you transferred money, call your bank using its official number and report it to 1930 now. Keep the transaction details.',
      ta: 'பணம் அனுப்பியிருந்தால் உடனே வங்கியின் அதிகாரப்பூர்வ எண்ணை அழைத்து 1930-ல் புகாரளிக்கவும். பரிவர்த்தனை விவரங்களை வைத்திருங்கள்.',
      te: 'మీరు డబ్బు బదిలీ చేసి ఉంటే వెంటనే బ్యాంక్ అధికారిక నంబర్‌కు కాల్ చేసి 1930కు ఫిర్యాదు చేయండి. లావాదేవీ వివరాలను భద్రపరచండి.',
    };
    return msgs[lang];
  }

  if (ids.has('otp_request')) {
    if (saysOtpWasShared(message)) {
      const msgs: Record<LanguageCode, string> = {
        hi: 'Agar aapne OTP share kar diya hai, abhi apne bank ke official number par call karke account surakshit karwayein. 1930 par bhi turant report karein.',
        kn: 'ನೀವು OTP ಹಂಚಿಕೊಂಡಿದ್ದರೆ ತಕ್ಷಣ ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಾತೆಯನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಿ. 1930ಕ್ಕೂ ಕೂಡಲೇ ವರದಿ ಮಾಡಿ.',
        en: 'If you already shared the OTP, call your bank’s official number now to secure your account and report it to 1930 right away.',
        ta: 'OTP-ஐ ஏற்கனவே பகிர்ந்திருந்தால், கணக்கைப் பாதுகாக்க உடனே வங்கியின் அதிகாரப்பூர்வ எண்ணை அழைத்து 1930-ல் புகாரளிக்கவும்.',
        te: 'మీరు ఇప్పటికే OTP పంచుకుంటే, ఖాతాను సురక్షితం చేయడానికి వెంటనే బ్యాంక్ అధికారిక నంబర్‌కు కాల్ చేసి 1930కు ఫిర్యాదు చేయండి.',
      };
      return msgs[lang];
    }

    const msgs: Record<LanguageCode, string> = {
      hi: 'OTP kisi ko na batayein. Isse koi aapke account tak pahunch sakta hai ya transaction kar sakta hai. Bank se sirf official number par khud sampark karein.',
      kn: 'OTP ಅನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. ಇದರಿಂದ ಯಾರಾದರೂ ನಿಮ್ಮ ಖಾತೆ ಪ್ರವೇಶಿಸಬಹುದು ಅಥವಾ ವಹಿವಾಟು ಮಾಡಬಹುದು. ಬ್ಯಾಂಕನ್ನು ಅದರ ಅಧಿಕೃತ ಸಂಖ್ಯೆಯಲ್ಲೇ ಸಂಪರ್ಕಿಸಿ.',
      en: 'Do not share the OTP. It can let someone access your account or make transactions. Contact your bank yourself using its official number.',
      ta: 'OTP-ஐ யாரிடமும் பகிர வேண்டாம். அது உங்கள் கணக்கை அணுகவோ பரிவர்த்தனை செய்யவோ உதவலாம். வங்கியின் அதிகாரப்பூர்வ எண்ணை நீங்களே அழைத்து சரிபார்க்கவும்.',
      te: 'OTPని ఎవరికీ చెప్పకండి. దానితో ఎవరో మీ ఖాతాలోకి వెళ్లవచ్చు లేదా లావాదేవీలు చేయవచ్చు. బ్యాంక్ అధికారిక నంబర్‌కు మీరే కాల్ చేసి నిర్ధారించుకోండి.',
    };
    return msgs[lang];
  }

  if (riskLevel === 'none_detected') {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Koi jaldi na karein. Agar aapne yeh kharch nahi kiya hai ya shak hai, toh apne bank ke official number par call karke confirm karein.',
      kn: 'ಯಾವುದೇ ಆತುರ ಬೇಡ. ಈ ವಹಿವಾಟು ನೀವು ಮಾಡದಿದ್ದರೆ ಅಥವಾ ಅನುಮಾನವಿದ್ದರೆ, ನಿಮ್ಮ ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      en: 'No immediate action is needed. If you do not recognize this activity or feel unsure, call your bank on its official number to confirm.',
      ta: 'அவசரப்பட வேண்டாம். இந்தப் பரிவர்த்தனை உங்களுக்குத் தெரியவில்லை என்றால், வங்கியின் அதிகாரப்பூர்வ எண்ணை அழைத்து உறுதிப்படுத்தவும்.',
      te: 'తొందరపడకండి. ఈ లావాదేవీ మీకు తెలియకపోతే లేదా సందేహం ఉంటే, మీ బ్యాంక్ అధికారిక నంబర్‌కు కాల్ చేసి నిర్ధారించుకోండి.',
    };
    return msgs[lang];
  }

  if (ids.has('upi_collect_request')) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'UPI request accept mat kijiye aur PIN bilkul mat daaliye. Is message ko delete karein aur bhejne wale ko block karein.',
      kn: 'UPI ವಿನಂತಿಯನ್ನು ಸ್ವೀಕರಿಸಬೇಡಿ ಮತ್ತು PIN ಹಾಕಲೇಬೇಡಿ. ಈ ಸಂದೇಶವನ್ನು ಅಳಿಸಿ ಮತ್ತು ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ.',
      en: 'Do not accept the UPI request and never enter your UPI PIN. Ignore the message and block the sender.',
      ta: 'UPI கோரிக்கையை ஏற்காதீர்கள், PIN போடவே போடாதீர்கள். இந்தச் செய்தியை நீக்கி அனுப்பியவரைத் தடுக்கவும்.',
      te: 'UPI రిక్వెస్ట్ ఆమోదించకండి మరియు PIN అస్సలు వేయకండి. ఈ సందేశాన్ని తొలగించి పంపినవారిని బ్లాక్ చేయండి.',
    };
    return msgs[lang];
  }

  if (ids.has('remote_access_app')) {
    const msgs: Record<LanguageCode, string> = {
      hi: 'Koi bhi naya app install mat kijiye aur phone ka call turant kaat dijiye. Zaroorat ho toh apne parivaar ya bank se poochein.',
      kn: 'ಯಾವುದೇ ಹೊಸ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ ಮತ್ತು ಕರೆಯನ್ನು ತಕ್ಷಣ ಕಟ್ ಮಾಡಿ. ಅಗತ್ಯವಿದ್ದರೆ ಕುಟುಂಬದವರನ್ನು ಕೇಳಿ.',
      en: 'Do not install any app and end the call immediately. Ask a trusted family member or your bank directly.',
      ta: 'எந்தப் புதிய செயலியையும் நிறுவாதீர்கள், அழைப்பை உடனே துண்டிக்கவும். குடும்பத்தினர் அல்லது வங்கியிடம் கேளுங்கள்.',
      te: 'ఎలాంటి కొత్త యాప్ ఇన్‌స్టాల్ చేయకండి, కాల్ వెంటనే కట్ చేయండి. కుటుంబ సభ్యులను లేదా బ్యాంక్‌ను అడగండి.',
    };
    return msgs[lang];
  }

  if (riskLevel === 'high') {
    const msgs: Record<LanguageCode, string> = {
      hi: 'OTP, PIN ya paise bilkul na bhejein. Apne bank ke official number par khud sampark karke message ki jaanch karein.',
      kn: 'OTP, PIN ಅಥವಾ ಹಣವನ್ನು ಹಂಚಬೇಡಿ. ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ನೀವೇ ಕರೆ ಮಾಡಿ ಸಂದೇಶವನ್ನು ಪರಿಶೀಲಿಸಿ.',
      en: 'Do not share an OTP or PIN, or send money. Check the message by contacting your bank using its official number.',
      ta: 'OTP, PIN அல்லது பணத்தைப் பகிர வேண்டாம். வங்கியின் அதிகாரப்பூர்வ எண்ணை நீங்களே அழைத்து செய்தியைச் சரிபார்க்கவும்.',
      te: 'OTP, PIN లేదా డబ్బు పంచకండి. బ్యాంక్ అధికారిక నంబర్‌కు మీరే కాల్ చేసి సందేశాన్ని తనిఖీ చేయండి.',
    };
    return msgs[lang];
  }

  const msgs: Record<LanguageCode, string> = {
    hi: 'Aage badhne se pehle official app ya website par khud jaanch karein, ya parivaar ke kisi bharosemand sadasya se poochein.',
    kn: 'ಮುಂದುವರಿಯುವ ಮೊದಲು ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕುಟುಂಬದ ನಂಬಿಕೆಯ ವ್ಯಕ್ತಿಯನ್ನು ಕೇಳಿ.',
    en: 'Before taking action, verify through the official website/app or ask a trusted family member.',
    ta: 'செயல்படுவதற்கு முன் அதிகாரப்பூர்வ இணையதளம்/செயலியில் சரிபார்க்கவும் அல்லது நம்பகமான குடும்பத்தினரிடம் கேட்கவும்.',
    te: 'చర్య తీసుకునే ముందు అధికారిక యాప్ లేదా వెబ్‌సైట్‌లో తనిఖీ చేయండి లేదా నమ్మకమైన కుటుంబ సభ్యుడిని అడగండి.',
  };
  return msgs[lang];
}

function buildSpeechText(
  riskLevel: RiskLevel,
  meaning: string,
  warningSigns: string[],
  action: string,
  lang: LanguageCode,
): string {
  if (lang === 'hi') {
    const riskHindi =
      riskLevel === 'high'
        ? 'चेतावनी: यह संदेश बहुत खतरनाक हो सकता है।'
        : riskLevel === 'suspicious'
          ? 'सावधान: यह संदेश संदेहजनक है।'
          : 'इस संदेश में कोई सीधा खतरा नहीं दिखा।';
    return `${riskHindi} इसका मतलब: ${meaning} ${warningSigns.length > 0 ? `खतरे के संकेत: ${warningSigns.join(' ')}` : ''} आपको क्या करना चाहिए: ${action}`;
  }

  const riskPrefix: Record<RiskLevel, Record<Exclude<LanguageCode, 'hi'>, string>> = {
    high: {
      kn: 'ಎಚ್ಚರಿಕೆ: ಇದು ಹೆಚ್ಚು ಅಪಾಯಕಾರಿ ಸಂದೇಶ.',
      en: 'Warning: High risk detected.',
      ta: 'எச்சரிக்கை: இது அதிக அபாயம் உள்ள செய்தி.',
      te: 'హెచ్చరిక: ఇది అధిక ప్రమాదకర సందేశం.',
    },
    suspicious: {
      kn: 'ಜಾಗ್ರತೆ: ಇದು ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ.',
      en: 'Caution: This message looks suspicious.',
      ta: 'கவனம்: இது சந்தேகத்திற்குரிய செய்தி.',
      te: 'జాగ్రత్త: ఇది అనుమానాస్పద సందేశం.',
    },
    none_detected: {
      kn: 'ಸ್ಪಷ್ಟ ಅಪಾಯದ ಸೂಚನೆ ಕಂಡುಬಂದಿಲ್ಲ.',
      en: 'No obvious warning signs detected.',
      ta: 'வெளிப்படையான அபாய அறிகுறி இல்லை.',
      te: 'స్పష్టమైన ప్రమాద సంకేతాలు కనిపించలేదు.',
    },
  };

  const signsPart = warningSigns.length > 0 ? warningSigns.join(' ') : '';
  return `${riskPrefix[riskLevel][lang]} ${meaning} ${signsPart} ${action}`.trim();
}

export function analyzeMessageOffline(rawMessage: string, language: LanguageCode): ScamAnalysisResult {
  const message = rawMessage.trim();
  const matchedRules: PatternRule[] = [];

  for (const rule of PATTERN_RULES) {
    if (rule.patterns.some((regex) => regex.test(message))) {
      matchedRules.push(rule);
    }
  }

  matchedRules.sort((a, b) => b.weight - a.weight);

  const totalScore = matchedRules.reduce((sum, rule) => sum + rule.weight, 0);
  const matchedIndicators: MatchedIndicator[] = matchedRules.map((r) => ({
    id: r.id,
    weight: r.weight,
    label: r.labels[language],
  }));

  const riskLevel = determineRiskLevel(matchedIndicators, totalScore);
  const meaning = buildMeaning(riskLevel, matchedIndicators, language);

  let warningSigns = matchedRules
    .filter((r) => !(riskLevel === 'none_detected' && r.id === 'authority_impersonation'))
    .slice(0, 3)
    .map((r) => r.warningSigns[language]);

  if (warningSigns.length === 0) {
    const noSigns: Record<LanguageCode, string[]> = {
      hi: ['Is message mein OTP, PIN, unknown link ya dhamki jaisa koi sanket nahi mila.'],
      kn: ['ಈ ಸಂದೇಶದಲ್ಲಿ OTP, PIN, ಅಪರಿಚಿತ ಲಿಂಕ್ ಅಥವಾ ಬೆದರಿಕೆ ಕಂಡುಬಂದಿಲ್ಲ.'],
      en: ['No OTP/PIN request, suspicious link, or threat was found in this message.'],
      ta: ['இந்தச் செய்தியில் OTP, PIN, சந்தேக இணைப்பு அல்லது மிரட்டல் எதுவும் காணப்படவில்லை.'],
      te: ['ఈ సందేశంలో OTP, PIN, అనుమానాస్పద లింక్ లేదా బెదిరింపు కనిపించలేదు.'],
    };
    warningSigns = noSigns[language];
  }

  const action = buildAction(riskLevel, matchedIndicators, language, message);
  const reasons = matchedIndicators.length > 0 ? matchedIndicators.map((m) => m.label) : warningSigns;
  const speechText = buildSpeechText(riskLevel, meaning, warningSigns, action, language);

  return {
    riskLevel,
    score: totalScore,
    meaning,
    warningSigns,
    action,
    reasons,
    matchedIndicators,
    speechText,
    analyzedAt: new Date().toISOString(),
    engine: 'offline-rules',
  };
}
