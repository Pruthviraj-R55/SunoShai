import { LanguageCode } from '../types';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  speechLang: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', speechLang: 'hi-IN' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', speechLang: 'kn-IN' },
  { code: 'en', nativeName: 'English', englishName: 'English', speechLang: 'en-IN' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', speechLang: 'ta-IN' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', speechLang: 'te-IN' }
];

export interface UIStrings {
  tagline: string;
  greeting: string;
  greetingSub: string;
  languageLabel: string;
  instruction: string;
  micStart: string;
  micListening: string;
  micStopHint: string;
  micUnsupported: string;
  micPermissionDenied: string;
  micErrorGeneric: string;
  inputLabel: string;
  inputPlaceholder: string;
  clearButton: string;
  checkButton: string;
  emptyInputError: string;
  demoHeading: string;
  demoSubheading: string;
  demoClickHint: string;
  resultHeading: string;
  checkedMessageLabel: string;
  riskHigh: string;
  riskSuspicious: string;
  riskNoWarnings: string;
  sectionMeaning: string;
  sectionWarnings: string;
  sectionAction: string;
  noWarningsBullet: string;
  replayAudio: string;
  stopAudio: string;
  ttsUnavailable: string;
  checkAnother: string;
  callForHelp: string;
  guidanceDisclaimer: string;
  emergencyHeading: string;
  emergencySubheading: string;
  helplineTitle: string;
  helplineDesc: string;
  call1930Button: string;
  familyHeading: string;
  familyEmpty: string;
  familyAddButton: string;
  familyEditButton: string;
  familyNameLabel: string;
  familyPhoneLabel: string;
  familySaveButton: string;
  familyCancelButton: string;
  familyCallButton: string;
  alreadySharedButton: string;
  alreadySharedTitle: string;
  alreadySharedSteps: string[];
  alreadySharedClose: string;
  offlineBadge: string;
}

export const UI_STRINGS: Record<LanguageCode, UIStrings> = {
  en: {
    tagline: 'Samajhkar Suniye. Surakshit Rahiye.',
    greeting: 'Namaste! Aaj main aapki kya madad kar sakta hoon?',
    greetingSub: 'Share any suspicious message, SMS, or WhatsApp text below to check it safely.',
    languageLabel: 'Choose your language',
    instruction: 'Message boliye ya yahan paste kijiye.',
    micStart: 'Tap to Speak Message',
    micListening: 'Listening... Tap to Stop',
    micStopHint: 'Speak clearly. You can edit the text after speaking.',
    micUnsupported:
      'Voice typing is not supported in this browser. Please type or paste the message in the box below.',
    micPermissionDenied:
      'Microphone permission was denied. You can allow microphone access in your browser settings, or simply type or paste the message below.',
    micErrorGeneric:
      'Could not hear clearly. Please try again or type/paste the message in the box below.',
    inputLabel: 'Suspicious message text',
    inputPlaceholder: 'Paste or type the SMS, WhatsApp message, or call details here...',
    clearButton: 'Clear',
    checkButton: 'Check Message',
    emptyInputError: 'Please speak, type, or paste a message first.',
    demoHeading: 'Try an Example Message',
    demoSubheading: 'Tap any example below to test how SunoSahi checks messages.',
    demoClickHint: 'Tap to load',
    resultHeading: 'Safety Check Result',
    checkedMessageLabel: 'Message checked:',
    riskHigh: 'HIGH RISK',
    riskSuspicious: 'SUSPICIOUS',
    riskNoWarnings: 'NO OBVIOUS WARNING SIGNS DETECTED',
    sectionMeaning: '1. Iska matlab (What this means)',
    sectionWarnings: '2. Khatre ke sanket (Warning signs)',
    sectionAction: '3. Aapko kya karna chahiye (What you should do)',
    noWarningsBullet: 'No common scam patterns (OTP, suspicious links, or urgent threats) were found.',
    replayAudio: 'Listen to Result',
    stopAudio: 'Stop Audio',
    ttsUnavailable:
      'Audio playback for this language is not available on this device. Please read the written guidance above.',
    checkAnother: 'Check Another Message',
    callForHelp: 'Call for Help (1930)',
    guidanceDisclaimer:
      'Important: This check provides safety guidance based on common scam patterns. It is not a guarantee. When in doubt, never share OTPs, PINs, or money.',
    emergencyHeading: 'Emergency Help & Support',
    emergencySubheading: 'Quick help if you feel pressured or suspect financial fraud.',
    helplineTitle: 'National Cybercrime Helpline: 1930',
    helplineDesc:
      'For suspected financial fraud, call 1930 immediately. Quick reporting helps freeze stolen money.',
    call1930Button: 'Call 1930 Now',
    familyHeading: 'Trusted Family Contact',
    familyEmpty: 'Save a family member’s number so you can call them with one tap.',
    familyAddButton: 'Add Family Contact',
    familyEditButton: 'Edit Contact',
    familyNameLabel: 'Name (e.g., Son, Daughter)',
    familyPhoneLabel: 'Phone Number',
    familySaveButton: 'Save Contact',
    familyCancelButton: 'Cancel',
    familyCallButton: 'Call',
    alreadySharedButton: 'I already shared an OTP or sent money',
    alreadySharedTitle: 'Urgent Steps — Act Immediately',
    alreadySharedSteps: [
      'Contact your bank immediately using its official customer care number (written on your passbook or card).',
      'Report financial cyber fraud right away by calling 1930.',
      'Do not share any additional OTP, PIN, CVV, or password with anyone.',
      'Inform a trusted family member immediately so they can help you.'
    ],
    alreadySharedClose: 'Hide urgent steps',
    offlineBadge: 'Works Offline • No API Key Needed'
  },
  hi: {
    tagline: 'समझकर सुनिए। सुरक्षित रहिए।',
    greeting: 'नमस्ते! आज मैं आपकी क्या मदद कर सकता हूँ?',
    greetingSub: 'कोई भी संदिग्ध SMS, WhatsApp संदेश या कॉल की बात यहाँ बोलें या लिखें।',
    languageLabel: 'अपनी भाषा चुनें',
    instruction: 'मैसेज बोलिए या यहाँ पेस्ट कीजिए।',
    micStart: 'बोलने के लिए दबाएं',
    micListening: 'सुन रहा हूँ... रोकने के लिए दबाएं',
    micStopHint: 'आराम से बोलें। बोलने के बाद आप लिखा हुआ संदेश बदल भी सकते हैं।',
    micUnsupported:
      'इस ब्राउज़र में बोलकर लिखने की सुविधा उपलब्ध नहीं है। कृपया नीचे दिए गए बॉक्स में संदेश टाइप या पेस्ट करें।',
    micPermissionDenied:
      'माइक्रोफ़ोन की अनुमति नहीं मिली। आप ब्राउज़र सेटिंग से अनुमति दे सकते हैं, या नीचे बॉक्स में संदेश पेस्ट कर सकते हैं।',
    micErrorGeneric:
      'आवाज़ साफ़ सुनाई नहीं दी। कृपया फिर कोशिश करें या नीचे बॉक्स में संदेश लिखें।',
    inputLabel: 'संदिग्ध संदेश यहाँ लिखें',
    inputPlaceholder: 'अपना SMS या WhatsApp संदेश यहाँ पेस्ट करें या लिखें...',
    clearButton: 'साफ़ करें',
    checkButton: 'मैसेज जांचें',
    emptyInputError: 'कृपया पहले कोई संदेश बोलें, लिखें या पेस्ट करें।',
    demoHeading: 'उदाहरण संदेश आज़माएं',
    demoSubheading: 'नीचे दिए किसी भी उदाहरण पर टैप करके देखें कि SunoSahi कैसे जांच करता है।',
    demoClickHint: 'जांचने के लिए टैप करें',
    resultHeading: 'सुरक्षा जांच का परिणाम',
    checkedMessageLabel: 'जांचा गया संदेश:',
    riskHigh: 'अधिक खतरा (HIGH RISK)',
    riskSuspicious: 'संदिग्ध (SUSPICIOUS)',
    riskNoWarnings: 'कोई स्पष्ट खतरे का संकेत नहीं मिला',
    sectionMeaning: '1. इसका मतलब',
    sectionWarnings: '2. खतरे के संकेत',
    sectionAction: '3. आपको क्या करना चाहिए',
    noWarningsBullet: 'इस संदेश में OTP, संदिग्ध लिंक या डराने वाली भाषा जैसे आम धोखाधड़ी के संकेत नहीं मिले।',
    replayAudio: 'आवाज़ में सुनें',
    stopAudio: 'आवाज़ रोकें',
    ttsUnavailable:
      'इस डिवाइस पर इस भाषा की आवाज़ उपलब्ध नहीं है। कृपया ऊपर लिखी सलाह पढ़ें।',
    checkAnother: 'दूसरा मैसेज जांचें',
    callForHelp: 'मदद के लिए कॉल करें (1930)',
    guidanceDisclaimer:
      'महत्वपूर्ण: यह जांच आम धोखाधड़ी के संकेतों पर आधारित सलाह है, किसी बात की पक्की गारंटी नहीं। शक होने पर कभी OTP, PIN या पैसे न भेजें।',
    emergencyHeading: 'आपातकालीन मदद और सहायता',
    emergencySubheading: 'पैसे या धोखाधड़ी से जुड़ी किसी भी परेशानी में तुरंत मदद लें।',
    helplineTitle: 'राष्ट्रीय साइबर क्राइम हेल्पलाइन: 1930',
    helplineDesc:
      'ऑनलाइन पैसों की धोखाधड़ी होने पर तुरंत 1930 पर कॉल करें। जल्दी शिकायत करने से पैसे रुक सकते हैं।',
    call1930Button: 'अभी 1930 पर कॉल करें',
    familyHeading: 'परिवार का भरोसेमंद नंबर',
    familyEmpty: 'अपने परिवार के किसी सदस्य का नंबर यहाँ सेव करें ताकि एक टैप में कॉल कर सकें।',
    familyAddButton: 'परिवार का नंबर जोड़ें',
    familyEditButton: 'नंबर बदलें',
    familyNameLabel: 'नाम (जैसे: बेटा, बेटी)',
    familyPhoneLabel: 'फ़ोन नंबर',
    familySaveButton: 'नंबर सेव करें',
    familyCancelButton: 'रद्द करें',
    familyCallButton: 'कॉल करें',
    alreadySharedButton: 'मैंने गलती से OTP बता दिया या पैसे भेज दिए हैं',
    alreadySharedTitle: 'तुरंत करें — ज़रूरी कदम',
    alreadySharedSteps: [
      'तुरंत अपने बैंक के आधिकारिक कस्टमर केयर नंबर (पासबुक या कार्ड पर लिखे नंबर) पर कॉल करें।',
      'पैसे की धोखाधड़ी की शिकायत के लिए तुरंत 1930 पर कॉल करें।',
      'किसी को भी कोई और OTP, PIN, CVV या पासवर्ड बिल्कुल न बताएं।',
      'अपने परिवार के किसी भरोसेमंद सदस्य को तुरंत जानकारी दें।'
    ],
    alreadySharedClose: 'यह जानकारी छुपाएं',
    offlineBadge: 'बिना इंटरनेट / बिना API Key के काम करता है'
  },
  kn: {
    tagline: 'ಅರ್ಥಮಾಡಿಕೊಂಡು ಕೇಳಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ.',
    greeting: 'ನಮಸ್ಕಾರ! ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
    greetingSub: 'ಯಾವುದೇ ಅನುಮಾನಾಸ್ಪದ SMS ಅಥವಾ WhatsApp ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ.',
    languageLabel: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    instruction: 'ಸಂದೇಶವನ್ನು ಹೇಳಿ ಅಥವಾ ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ.',
    micStart: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
    micListening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ... ನಿಲ್ಲಿಸಲು ಒತ್ತಿರಿ',
    micStopHint: 'ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ. ಮಾತನಾಡಿದ ನಂತರ ಬರಹವನ್ನು ಸರಿಪಡಿಸಬಹುದು.',
    micUnsupported:
      'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಟೈಪಿಂಗ್ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡಿ.',
    micPermissionDenied:
      'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗೆ ಸಂದೇಶವನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ.',
    micErrorGeneric:
      'ಧ್ವನಿ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    inputLabel: 'ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ',
    inputPlaceholder: 'ನಿಮ್ಮ SMS ಅಥವಾ WhatsApp ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ...',
    clearButton: 'ಅಳಿಸಿ',
    checkButton: 'ಸಂದೇಶ ಪರೀಕ್ಷಿಸಿ',
    emptyInputError: 'ದಯವಿಟ್ಟು ಮೊದಲು ಸಂದೇಶವನ್ನು ಹೇಳಿ, ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡಿ.',
    demoHeading: 'ಉದಾಹರಣೆ ಸಂದೇಶಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ',
    demoSubheading: 'SunoSahi ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂದು ನೋಡಲು ಕೆಳಗಿನ ಉದಾಹರಣೆಯನ್ನು ಒತ್ತಿರಿ.',
    demoClickHint: 'ಪರೀಕ್ಷಿಸಲು ಒತ್ತಿರಿ',
    resultHeading: 'ಸುರಕ್ಷತಾ ಪರೀಕ್ಷೆಯ ಫಲಿತಾಂಶ',
    checkedMessageLabel: 'ಪರೀಕ್ಷಿಸಿದ ಸಂದೇಶ:',
    riskHigh: 'ಹೆಚ್ಚಿನ ಅಪಾಯ (HIGH RISK)',
    riskSuspicious: 'ಅನುಮಾನಾಸ್ಪದ (SUSPICIOUS)',
    riskNoWarnings: 'ಸ್ಪಷ್ಟ ಅಪಾಯದ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    sectionMeaning: '1. ಇದರ ಅರ್ಥ',
    sectionWarnings: '2. ಅಪಾಯದ ಸೂಚನೆಗಳು',
    sectionAction: '3. ನೀವು ಏನು ಮಾಡಬೇಕು',
    noWarningsBullet: 'ಈ ಸಂದೇಶದಲ್ಲಿ OTP, ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಅಥವಾ ಬೆದರಿಕೆಯಂತಹ ಸಾಮಾನ್ಯ ವಂಚನೆ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    replayAudio: 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ',
    stopAudio: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    ttsUnavailable:
      'ಈ ಸಾಧನದಲ್ಲಿ ಈ ಭಾಷೆಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲೆ ಬರೆದಿರುವ ಸಲಹೆಯನ್ನು ಓದಿ.',
    checkAnother: 'ಮತ್ತೊಂದು ಸಂದೇಶ ಪರೀಕ್ಷಿಸಿ',
    callForHelp: 'ಸಹಾಯಕ್ಕಾಗಿ ಕರೆ ಮಾಡಿ (1930)',
    guidanceDisclaimer:
      'ಗಮನಿಸಿ: ಇದು ಸಾಮಾನ್ಯ ವಂಚನೆ ಲಕ್ಷಣಗಳ ಆಧಾರದ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ, ಖಾತರಿಯಲ್ಲ. ಅನುಮಾನವಿದ್ದರೆ OTP, PIN ಅಥವಾ ಹಣವನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    emergencyHeading: 'ತುರ್ತು ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ',
    emergencySubheading: 'ಹಣದ ವಂಚನೆ ಅಥವಾ ಒತ್ತಡ ಎದುರಾದರೆ ತಕ್ಷಣ ಸಹಾಯ ಪಡೆಯಿರಿ.',
    helplineTitle: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಮ್ ಸಹಾಯವಾಣಿ: 1930',
    helplineDesc:
      'ಹಣಕಾಸು ವಂಚನೆಯ ಅನುಮಾನವಿದ್ದರೆ ತಕ್ಷಣ 1930 ಕ್ಕೆ ಕರೆ ಮಾಡಿ.',
    call1930Button: 'ಈಗಲೇ 1930 ಕ್ಕೆ ಕರೆ ಮಾಡಿ',
    familyHeading: 'ಕುಟುಂಬದ ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕ',
    familyEmpty: 'ಒಂದೇ ಒತ್ತಿನಲ್ಲಿ ಕರೆ ಮಾಡಲು ನಿಮ್ಮ ಕುಟುಂಬದವರ ಸಂಖ್ಯೆಯನ್ನು ಇಲ್ಲಿ ಉಳಿಸಿ.',
    familyAddButton: 'ಸಂಪರ್ಕ ಸೇರಿಸಿ',
    familyEditButton: 'ಸಂಪರ್ಕ ಬದಲಿಸಿ',
    familyNameLabel: 'ಹೆಸರು (ಉದಾ: ಮಗ, ಮಗಳು)',
    familyPhoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    familySaveButton: 'ಉಳಿಸಿ',
    familyCancelButton: 'ರದ್ದುಮಾಡಿ',
    familyCallButton: 'ಕರೆ ಮಾಡಿ',
    alreadySharedButton: 'ನಾನು ಈಗಾಗಲೇ OTP ಹಂಚಿಕೊಂಡಿದ್ದೇನೆ ಅಥವಾ ಹಣ ಕಳುಹಿಸಿದ್ದೇನೆ',
    alreadySharedTitle: 'ತುರ್ತು ಕ್ರಮಗಳು — ತಕ್ಷಣ ಮಾಡಿ',
    alreadySharedSteps: [
      'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ.',
      'ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆಯನ್ನು ವರದಿ ಮಾಡಲು ತಕ್ಷಣ 1930 ಕ್ಕೆ ಕರೆ ಮಾಡಿ.',
      'ಇನ್ನು ಮುಂದೆ ಯಾವುದೇ OTP, PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರಿಗೂ ನೀಡಬೇಡಿ.',
      'ನಿಮ್ಮ ಕುಟುಂಬದ ನಂಬಿಕಸ್ಥ ಸದಸ್ಯರಿಗೆ ತಕ್ಷಣ ತಿಳಿಸಿ.'
    ],
    alreadySharedClose: 'ಮುಚ್ಚಿ',
    offlineBadge: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ'
  },
  ta: {
    tagline: 'புரிந்து கேளுங்கள். பாதுகாப்பாக இருங்கள்.',
    greeting: 'வணக்கம்! இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
    greetingSub: 'சந்தேகத்திற்குரிய SMS அல்லது WhatsApp செய்தியை இங்கே சரிபார்க்கவும்.',
    languageLabel: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    instruction: 'செய்தியைப் பேசுங்கள் அல்லது இங்கே ஒட்டவும்.',
    micStart: 'பேச அழுத்தவும்',
    micListening: 'கேட்கிறேன்... நிறுத்த அழுத்தவும்',
    micStopHint: 'தெளிவாகப் பேசுங்கள். பேசிய பிறகு எழுத்தை மாற்றலாம்.',
    micUnsupported:
      'இந்த உலாவியில் குரல் தட்டச்சு ஆதரிக்கப்படவில்லை. கீழே உள்ள பெட்டியில் செய்தியைத் தட்டச்சு அல்லது ஒட்டவும்.',
    micPermissionDenied:
      'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதிக்கவும் அல்லது கீழே செய்தியை ஒட்டவும்.',
    micErrorGeneric:
      'தெளிவாகக் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
    inputLabel: 'சந்தேகத்திற்குரிய செய்தி',
    inputPlaceholder: 'உங்கள் SMS அல்லது WhatsApp செய்தியை இங்கே ஒட்டவும்...',
    clearButton: 'அழி',
    checkButton: 'செய்தியைச் சரிபார்',
    emptyInputError: 'முதலில் செய்தியைப் பேசவும், தட்டச்சு செய்யவும் அல்லது ஒட்டவும்.',
    demoHeading: 'உதாரண செய்திகளை முயற்சிக்கவும்',
    demoSubheading: 'SunoSahi எப்படிச் செயல்படுகிறது என்பதைப் பார்க்க கீழே உள்ள உதாரணத்தைத் தட்டவும்.',
    demoClickHint: 'சரிபார்க்கத் தட்டவும்',
    resultHeading: 'பாதுகாப்பு சோதனை முடிவு',
    checkedMessageLabel: 'சரிபார்க்கப்பட்ட செய்தி:',
    riskHigh: 'அதிக ஆபத்து (HIGH RISK)',
    riskSuspicious: 'சந்தேகத்திற்குரியது (SUSPICIOUS)',
    riskNoWarnings: 'தெளிவான ஆபத்து அறிகுறிகள் இல்லை',
    sectionMeaning: '1. இதன் அர்த்தம்',
    sectionWarnings: '2. ஆபத்து அறிகுறிகள்',
    sectionAction: '3. நீங்கள் என்ன செய்ய வேண்டும்',
    noWarningsBullet: 'OTP, சந்தேக லிங்க் அல்லது மிரட்டல் போன்ற பொதுவான மோசடி அறிகுறிகள் எதுவும் இல்லை.',
    replayAudio: 'குரலில் கேட்கவும்',
    stopAudio: 'ஒலியை நிறுத்து',
    ttsUnavailable:
      'இந்தச் சாதனத்தில் இந்த மொழிக்கான குரல் வசதி இல்லை. மேலே உள்ள எழுத்து வழிகாட்டலைப் படிக்கவும்.',
    checkAnother: 'மற்றொரு செய்தியைச் சரிபார்',
    callForHelp: 'உதவிக்கு அழைக்கவும் (1930)',
    guidanceDisclaimer:
      'முக்கியம்: இது பொதுவான மோசடி அறிகுறிகளின் அடிப்படையிலான வழிகாட்டுதல் மட்டுமே, உத்தரவாதம் அல்ல. சந்தேகம் இருந்தால் OTP, PIN அல்லது பணத்தை ஒருபோதும் பகிர வேண்டாம்.',
    emergencyHeading: 'அவசர உதவி மற்றும் ஆதரவு',
    emergencySubheading: 'பண மோசடி அல்லது அழுத்தம் இருந்தால் உடனடியாக உதவி பெறுங்கள்.',
    helplineTitle: 'தேசிய சைபர் கிரைம் உதவி எண்: 1930',
    helplineDesc:
      'பண மோசடி எனச் சந்தேகித்தால் உடனே 1930 என்ற எண்ணை அழைக்கவும்.',
    call1930Button: 'இப்போதே 1930-க்கு அழைக்கவும்',
    familyHeading: 'நம்பகமான குடும்பத் தொடர்பு',
    familyEmpty: 'ஒரு தட்டலில் அழைக்க உங்கள் குடும்ப உறுப்பினரின் எண்ணை இங்கே சேமிக்கவும்.',
    familyAddButton: 'குடும்ப எண்ணைச் சேர்',
    familyEditButton: 'எண்ணை மாற்று',
    familyNameLabel: 'பெயர் (எ.கா: மகன், மகள்)',
    familyPhoneLabel: 'தொலைபேசி எண்',
    familySaveButton: 'சேமி',
    familyCancelButton: 'ரத்து செய்',
    familyCallButton: 'அழை',
    alreadySharedButton: 'நான் ஏற்கனவே OTP பகிர்ந்தேன் அல்லது பணம் அனுப்பினேன்',
    alreadySharedTitle: 'அவசர நடவடிக்கைகள் — உடனே செய்யவும்',
    alreadySharedSteps: [
      'உங்கள் வங்கி பாஸ்புக் அல்லது கார்டில் உள்ள அதிகாரப்பூர்வ எண்ணை உடனடியாகத் தொடர்பு கொள்ளவும்.',
      'பண மோசடியைப் புகாரளிக்க உடனே 1930-க்கு அழைக்கவும்.',
      'வேறு எந்த OTP, PIN, CVV அல்லது கடவுச்சொல்லையும் யாருக்கும் கொடுக்க வேண்டாம்.',
      'நம்பகமான குடும்ப உறுப்பினரிடம் உடனடியாகத் தெரிவிக்கவும்.'
    ],
    alreadySharedClose: 'மூடு',
    offlineBadge: 'இணையம் இல்லாமலும் செயல்படும்'
  },
  te: {
    tagline: 'అర్థం చేసుకుని వినండి. సురక్షితంగా ఉండండి.',
    greeting: 'నమస్కారం! ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?',
    greetingSub: 'అనుమానాస్పద SMS లేదా WhatsApp సందేశాన్ని ఇక్కడ సురక్షితంగా తనిఖీ చేయండి.',
    languageLabel: 'మీ భాషను ఎంచుకోండి',
    instruction: 'సందేశాన్ని మాట్లాడండి లేదా ఇక్కడ పేస్ట్ చేయండి.',
    micStart: 'మాట్లాడటానికి నొక్కండి',
    micListening: 'వింటున్నాను... ఆపడానికి నొక్కండి',
    micStopHint: 'స్పష్టంగా మాట్లాడండి. మాట్లాడిన తర్వాత టెక్స్ట్‌ను మార్చవచ్చు.',
    micUnsupported:
      'ఈ బ్రౌజర్‌లో వాయిస్ టైపింగ్ అందుబాటులో లేదు. దయచేసి కింది బాక్స్‌లో సందేశాన్ని టైప్ లేదా పేస్ట్ చేయండి.',
    micPermissionDenied:
      'మైక్రోఫోన్ అనుమతి ఇవ్వబడలేదు. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతి ఇవ్వండి లేదా కింద సందేశాన్ని పేస్ట్ చేయండి.',
    micErrorGeneric:
      'మాట స్పష్టంగా వినిపించలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి లేదా కింద టైప్ చేయండి.',
    inputLabel: 'అనుమానాస్పద సందేశం',
    inputPlaceholder: 'మీ SMS లేదా WhatsApp సందేశాన్ని ఇక్కడ పేస్ట్ చేయండి...',
    clearButton: 'తుడిచివేయి',
    checkButton: 'సందేశాన్ని తనిఖీ చేయండి',
    emptyInputError: 'దయచేసి ముందుగా సందేశాన్ని మాట్లాడండి, టైప్ చేయండి లేదా పేస్ట్ చేయండి.',
    demoHeading: 'ఉదాహరణ సందేశాలను ప్రయత్నించండి',
    demoSubheading: 'SunoSahi ఎలా పనిచేస్తుందో చూడటానికి కింది ఉదాహరణను నొక్కండి.',
    demoClickHint: 'తనిఖీ చేయడానికి నొక్కండి',
    resultHeading: 'భద్రతా తనిఖీ ఫలితం',
    checkedMessageLabel: 'తనిఖీ చేసిన సందేశం:',
    riskHigh: 'అధిక ప్రమాదం (HIGH RISK)',
    riskSuspicious: 'అనుమానాస్పదం (SUSPICIOUS)',
    riskNoWarnings: 'స్పష్టమైన ప్రమాద సంకేతాలు కనిపించలేదు',
    sectionMeaning: '1. దీని అర్థం',
    sectionWarnings: '2. ప్రమాద సంకేతాలు',
    sectionAction: '3. మీరు ఏమి చేయాలి',
    noWarningsBullet: 'ఈ సందేశంలో OTP, అనుమానాస్పద లింక్ లేదా బెదిరింపు వంటి సాధారణ మోసపు సంకేతాలు కనిపించలేదు.',
    replayAudio: 'వాయిస్‌లో వినండి',
    stopAudio: 'ఆడియో ఆపండి',
    ttsUnavailable:
      'ఈ పరికరంలో ఈ భాషకు వాయిస్ అందుబాటులో లేదు. దయచేసి పైన రాసిన సూచనలను చదవండి.',
    checkAnother: 'మరో సందేశాన్ని తనిఖీ చేయండి',
    callForHelp: 'సహాయం కోసం కాల్ చేయండి (1930)',
    guidanceDisclaimer:
      'ముఖ్య గమనిక: ఇది సాధారణ మోసాల ఆధారంగా ఇచ్చే మార్గదర్శకత్వం మాత్రమే, హామీ కాదు. అనుమానం ఉంటే OTP, PIN లేదా డబ్బు ఎవరికీ పంపకండి.',
    emergencyHeading: 'అత్యవసర సహాయం & మద్దతు',
    emergencySubheading: 'ఆర్థిక మోసం లేదా ఒత్తిడి అనిపిస్తే వెంటనే సహాయం తీసుకోండి.',
    helplineTitle: 'జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్: 1930',
    helplineDesc:
      'డబ్బు మోసం జరిగిందని అనుమానం వస్తే వెంటనే 1930 కి కాల్ చేయండి.',
    call1930Button: 'ఇప్పుడే 1930 కి కాల్ చేయండి',
    familyHeading: 'నమ్మకమైన కుటుంబ సభ్యుని నంబర్',
    familyEmpty: 'ఒకే ట్యాప్‌తో కాల్ చేయడానికి మీ కుటుంబ సభ్యుని నంబర్‌ను సేవ్ చేయండి.',
    familyAddButton: 'కుటుంబ నంబర్ జోడించండి',
    familyEditButton: 'నంబర్ మార్చండి',
    familyNameLabel: 'పేరు (ఉదా: కుమారుడు, కుమార్తె)',
    familyPhoneLabel: 'ఫోన్ నంబర్',
    familySaveButton: 'సేవ్ చేయండి',
    familyCancelButton: 'రద్దు చేయండి',
    familyCallButton: 'కాల్ చేయండి',
    alreadySharedButton: 'నేను ఇప్పటికే OTP చెప్పాను లేదా డబ్బు పంపాను',
    alreadySharedTitle: 'అత్యవసర చర్యలు — వెంటనే చేయండి',
    alreadySharedSteps: [
      'మీ బ్యాంక్ పాస్‌బుక్ లేదా కార్డ్‌పై ఉన్న అధికారిక నంబర్‌కు వెంటనే కాల్ చేయండి.',
      'ఆర్థిక సైబర్ మోసాన్ని నివేదించడానికి వెంటనే 1930 కి కాల్ చేయండి.',
      'ఇంకెవరికీ ఎటువంటి OTP, PIN, CVV లేదా పాస్‌వర్డ్ చెప్పకండి.',
      'మీ కుటుంబంలోని నమ్మకమైన వ్యక్తికి వెంటనే తెలియజేయండి.'
    ],
    alreadySharedClose: 'మూసివేయి',
    offlineBadge: 'ఆఫ్‌లైన్‌లో పనిచేస్తుంది'
  }
};
