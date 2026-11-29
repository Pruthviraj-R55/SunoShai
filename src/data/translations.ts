import type { LanguageCode, RiskLevel } from '../types';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  speechLang: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'hi', nativeName: 'हिन्दी / Hindi', englishName: 'Hindi', speechLang: 'hi-IN' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', speechLang: 'kn-IN' },
  { code: 'en', nativeName: 'English', englishName: 'English', speechLang: 'en-IN' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', speechLang: 'ta-IN' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', speechLang: 'te-IN' },
];

export interface UIStrings {
  tagline: string;
  greeting: string;
  instruction: string;
  micStart: string;
  micListening: string;
  micUnavailableTitle: string;
  micUnavailableBody: string;
  micPermissionDenied: string;
  micNoSpeech: string;
  micRecognitionError: string;
  inputLabel: string;
  inputPlaceholder: string;
  clearText: string;
  checkMessage: string;
  emptyInputWarning: string;
  demoHeading: string;
  demoSubheading: string;
  resultSections: {
    meaning: string;
    warningSigns: string;
    action: string;
    reasonsTitle: string;
  };
  riskLabels: Record<RiskLevel, string>;
  riskBadges: Record<RiskLevel, string>;
  replayAudio: string;
  stopAudio: string;
  ttsGenerating: string;
  ttsUnavailable: string;
  checkAnother: string;
  callForHelp: string;
  guidanceDisclaimer: string;
  emergency: {
    heading: string;
    helplineLabel: string;
    helplineDesc: string;
    call1930: string;
    familyHeading: string;
    familyDesc: string;
    familyNamePlaceholder: string;
    familyPhonePlaceholder: string;
    saveContact: string;
    editContact: string;
    callFamily: string;
    alreadySharedBtn: string;
    alreadySharedTitle: string;
    alreadySharedSteps: string[];
    closeUrgent: string;
  };
}

export const UI_STRINGS: Record<LanguageCode, UIStrings> = {
  hi: {
    tagline: 'Samajhkar Suniye. Surakshit Rahiye.',
    greeting: 'Namaste! Aaj main aapki kya madad kar sakta hoon?',
    instruction: 'Message boliye ya yahan paste kijiye.',
    micStart: 'Bolkar Batayein',
    micListening: 'Sun raha hoon... Bolna band karne ke liye dabayein',
    micUnavailableTitle: 'Is browser mein voice typing uplabdh nahi hai',
    micUnavailableBody: 'Koi baat nahi. Aap neeche diye gaye box mein message paste ya type kar sakte hain.',
    micPermissionDenied: 'Microphone ki anumati nahi mili. Kripya browser settings mein mic allow karein ya neeche message paste karein.',
    micNoSpeech: 'Aawaz sunai nahi di. Phir se koshish karein ya message type karein.',
    micRecognitionError: 'Aawaz pehchaan nahi paayi. Microphone check karke phir koshish karein, ya message type karein.',
    inputLabel: 'Sandehjanak message (SMS, WhatsApp ya call ki baat):',
    inputPlaceholder: 'Yahan message paste karein ya mic dabakar bolein...',
    clearText: 'Saaf Karein',
    checkMessage: 'Check Message',
    emptyInputWarning: 'Kripya pehle koi message bolein ya paste karein.',
    demoHeading: 'Udaharan (Try Demo Messages)',
    demoSubheading: 'Kisi bhi ek udaharan par tap karke turant jaanch karein:',
    resultSections: {
      meaning: 'Iska matlab',
      warningSigns: 'Khatre ke sanket',
      action: 'Aapko kya karna chahiye',
      reasonsTitle: 'Yeh nateeja kyun aaya',
    },
    riskLabels: {
      high: 'HIGH RISK — Khatarnak Ho Sakta Hai',
      suspicious: 'SUSPICIOUS — Sandehjanak Message',
      none_detected: 'Koi Seedha Khatra Nahi Dikha',
    },
    riskBadges: {
      high: 'HIGH RISK',
      suspicious: 'SUSPICIOUS',
      none_detected: 'NO OBVIOUS WARNING SIGNS',
    },
    replayAudio: 'Aawaz Mein Sunein',
    stopAudio: 'Aawaz Rokein',
    ttsGenerating: 'Aawaz taiyar ho rahi hai…',
    ttsUnavailable: 'Aawaz abhi nahi chal paayi. Upar di gayi likhit salah padhein.',
    checkAnother: 'Doosra Message Check Karein',
    callForHelp: 'Madad Ke Liye Call Karein',
    guidanceDisclaimer: 'Dhyan dein: Yeh jaanch sirf aapki madad aur margdarshan ke liye hai, kisi baat ki 100% guarantee nahi hai. Shak ho toh apne bank ya parivaar se poochein.',
    emergency: {
      heading: 'Aapatkalin Madad (Emergency Help)',
      helplineLabel: 'Rashtriya Cyber Crime Helpline: 1930',
      helplineDesc: 'Agar paise kat gaye hain ya dhokhadhadi hui hai, turant 1930 par call karein.',
      call1930: '1930 Par Call Karein',
      familyHeading: 'Parivaar Ka Bharosemand Number',
      familyDesc: 'Kisi parivaar ke sadasya ka number save karein taaki zaroorat par turant call kar sakein.',
      familyNamePlaceholder: 'Naam (jaise: Beta, Beti)',
      familyPhonePlaceholder: 'Phone number (10 ank)',
      saveContact: 'Number Save Karein',
      editContact: 'Badlein',
      callFamily: 'Ko Call Karein',
      alreadySharedBtn: 'Maine OTP ya Paisa Bhej Diya Hai — Turant Madad',
      alreadySharedTitle: 'Ghabrayein Nahi — Turant Yeh 4 Kadam Uthayein:',
      alreadySharedSteps: [
        'Turant apne bank ke official helpline number par call karke account ya card block karwayein.',
        'Financial cyber fraud ki report karne ke liye turant 1930 par call karein.',
        'Ab koi bhi naya OTP, PIN, CVV ya password kisi ko bilkul na batayein.',
        'Apne kisi bharosemand parivaar ke sadasya ko turant iski jaankari dein.',
      ],
      closeUrgent: 'Band Karein',
    },
  },
  kn: {
    tagline: 'ಅರ್ಥಮಾಡಿಕೊಂಡು ಕೇಳಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ.',
    greeting: 'ನಮಸ್ಕಾರ! ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
    instruction: 'ಸಂದೇಶವನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ.',
    micStart: 'ಮಾತನಾಡಿ ತಿಳಿಸಿ',
    micListening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ... ನಿಲ್ಲಿಸಲು ಒತ್ತಿರಿ',
    micUnavailableTitle: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಟೈಪಿಂಗ್ ಲಭ್ಯವಿಲ್ಲ',
    micUnavailableBody: 'ಚಿಂತಿಸಬೇಡಿ. ಕೆಳಗಿನ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಸಂದೇಶವನ್ನು ಪೇಸ್ಟ್ ಅಥವಾ ಟೈಪ್ ಮಾಡಬಹುದು.',
    micPermissionDenied: 'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗೆ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ.',
    micNoSpeech: 'ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ.',
    micRecognitionError: 'ಧ್ವನಿಯನ್ನು ಗುರುತಿಸಲಾಗಲಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ.',
    inputLabel: 'ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ (SMS, WhatsApp ಅಥವಾ ಕರೆ ವಿವರ):',
    inputPlaceholder: 'ಇಲ್ಲಿ ಸಂದೇಶವನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ ಅಥವಾ ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ...',
    clearText: 'ಅಳಿಸಿ',
    checkMessage: 'ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ',
    emptyInputWarning: 'ದಯವಿಟ್ಟು ಮೊದಲು ಸಂದೇಶವನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡಿ.',
    demoHeading: 'ಉದಾಹರಣೆಗಳು (Demo Messages)',
    demoSubheading: 'ತಕ್ಷಣ ಪರಿಶೀಲಿಸಲು ಕೆಳಗಿನ ಯಾವುದಾದರೂ ಉದಾಹರಣೆಯನ್ನು ಒತ್ತಿರಿ:',
    resultSections: {
      meaning: 'ಇದರ ಅರ್ಥ',
      warningSigns: 'ಅಪಾಯದ ಸೂಚನೆಗಳು',
      action: 'ನೀವು ಏನು ಮಾಡಬೇಕು',
      reasonsTitle: 'ಈ ಫಲಿತಾಂಶ ಏಕೆ ಬಂದಿದೆ',
    },
    riskLabels: {
      high: 'ಹೆಚ್ಚು ಅಪಾಯ — ವಂಚನೆ ಇರಬಹುದು',
      suspicious: 'ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ',
      none_detected: 'ಸ್ಪಷ್ಟ ಅಪಾಯದ ಸೂಚನೆ ಕಂಡುಬಂದಿಲ್ಲ',
    },
    riskBadges: {
      high: 'HIGH RISK',
      suspicious: 'SUSPICIOUS',
      none_detected: 'NO OBVIOUS WARNING SIGNS',
    },
    replayAudio: 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ',
    stopAudio: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    ttsGenerating: 'ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…',
    ttsUnavailable: 'ಈಗ ಧ್ವನಿ ಪ್ಲೇ ಆಗಲಿಲ್ಲ. ಮೇಲಿನ ಸಲಹೆಯನ್ನು ಓದಿರಿ.',
    checkAnother: 'ಮತ್ತೊಂದು ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ',
    callForHelp: 'ಸಹಾಯಕ್ಕಾಗಿ ಕರೆ ಮಾಡಿ',
    guidanceDisclaimer: 'ಗಮನಿಸಿ: ಈ ಪರಿಶೀಲನೆಯು ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ, 100% ಖಾತರಿಯಲ್ಲ. ಅನುಮಾನವಿದ್ದರೆ ಬ್ಯಾಂಕ್ ಅಥವಾ ಕುಟುಂಬದವರನ್ನು ಕೇಳಿ.',
    emergency: {
      heading: 'ತುರ್ತು ಸಹಾಯ (Emergency Help)',
      helplineLabel: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಮ್ ಸಹಾಯವಾಣಿ: 1930',
      helplineDesc: 'ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ ಅಥವಾ ವಂಚನೆ ನಡೆದಿದ್ದರೆ ತಕ್ಷಣ 1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ.',
      call1930: '1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ',
      familyHeading: 'ಕುಟುಂಬದ ನಂಬಿಕಸ್ಥ ಸಂಖ್ಯೆ',
      familyDesc: 'ತುರ್ತು ಸಮಯದಲ್ಲಿ ತಕ್ಷಣ ಕರೆ ಮಾಡಲು ಕುಟುಂಬದವರ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿ.',
      familyNamePlaceholder: 'ಹೆಸರು (ಉದಾ: ಮಗ, ಮಗಳು)',
      familyPhonePlaceholder: 'ಫೋನ್ ಸಂಖ್ಯೆ',
      saveContact: 'ಸಂಖ್ಯೆ ಉಳಿಸಿ',
      editContact: 'ಬದಲಿಸಿ',
      callFamily: 'ಅವರಿಗೆ ಕರೆ ಮಾಡಿ',
      alreadySharedBtn: 'ನಾನು OTP ಅಥವಾ ಹಣ ಕಳುಹಿಸಿದ್ದೇನೆ — ತುರ್ತು ಸಹಾಯ',
      alreadySharedTitle: 'ಗಾಬರಿಯಾಗಬೇಡಿ — ತಕ್ಷಣ ಈ 4 ಕ್ರಮಗಳನ್ನು ಕೈಗೊಳ್ಳಿ:',
      alreadySharedSteps: [
        'ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಾತೆ ಅಥವಾ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಮಾಡಿಸಿ.',
        'ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ ದೂರು ನೀಡಲು ತಕ್ಷಣ 1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ.',
        'ಇನ್ನು ಮುಂದೆ ಯಾವುದೇ ಹೊಸ OTP, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಯಾರಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
        'ನಿಮ್ಮ ಕುಟುಂಬದ ನಂಬಿಕಸ್ಥ ಸದಸ್ಯರಿಗೆ ತಕ್ಷಣ ವಿಷಯ ತಿಳಿಸಿ.',
      ],
      closeUrgent: 'ಮುಚ್ಚಿ',
    },
  },
  en: {
    tagline: 'Listen with Clarity. Stay Safe.',
    greeting: 'Namaste! How can I help you today?',
    instruction: 'Speak the message or paste it here.',
    micStart: 'Speak Message',
    micListening: 'Listening... Tap to stop',
    micUnavailableTitle: 'Voice input is not supported in this browser',
    micUnavailableBody: 'No problem. You can paste or type the suspicious message in the box below.',
    micPermissionDenied: 'Microphone permission was denied. Please allow mic access in browser settings or paste the message below.',
    micNoSpeech: 'No speech was heard. Please try again or type the message.',
    micRecognitionError: 'Speech recognition could not start. Check your microphone and try again, or type the message.',
    inputLabel: 'Suspicious message (SMS, WhatsApp, or what a caller said):',
    inputPlaceholder: 'Paste the message here or tap the microphone to speak...',
    clearText: 'Clear',
    checkMessage: 'Check Message',
    emptyInputWarning: 'Please speak or paste a message first.',
    demoHeading: 'Try Example Messages',
    demoSubheading: 'Tap any example below to test it right away:',
    resultSections: {
      meaning: 'What this means',
      warningSigns: 'Warning signs found',
      action: 'What you should do',
      reasonsTitle: 'Why this result was shown',
    },
    riskLabels: {
      high: 'HIGH RISK — Likely a Scam',
      suspicious: 'SUSPICIOUS — Be Very Careful',
      none_detected: 'No Obvious Warning Signs Detected',
    },
    riskBadges: {
      high: 'HIGH RISK',
      suspicious: 'SUSPICIOUS',
      none_detected: 'NO OBVIOUS WARNING SIGNS',
    },
    replayAudio: 'Listen to Result',
    stopAudio: 'Stop Audio',
    ttsGenerating: 'Preparing audio…',
    ttsUnavailable: 'Audio could not be played right now. Please read the written guidance above.',
    checkAnother: 'Check Another Message',
    callForHelp: 'Call for Help',
    guidanceDisclaimer: 'Please note: This check provides safety guidance, not a guarantee. When in doubt, verify with your bank or a trusted family member.',
    emergency: {
      heading: 'Emergency Help',
      helplineLabel: 'National Cybercrime Helpline: 1930',
      helplineDesc: 'If money was taken or you suspect financial fraud, call 1930 right away.',
      call1930: 'Call 1930 Now',
      familyHeading: 'Trusted Family Contact',
      familyDesc: 'Save a family member\'s phone number so you can call them with one tap.',
      familyNamePlaceholder: 'Name (e.g., Son, Daughter)',
      familyPhonePlaceholder: 'Phone number',
      saveContact: 'Save Contact',
      editContact: 'Edit',
      callFamily: 'Call',
      alreadySharedBtn: 'I Already Shared an OTP or Sent Money',
      alreadySharedTitle: 'Stay Calm — Take These 4 Urgent Steps Now:',
      alreadySharedSteps: [
        'Contact your bank immediately using its official helpline number to freeze your account or card.',
        'Report financial cyber fraud right away by calling 1930.',
        'Do not share any additional OTP, PIN, CVV, or password with anyone.',
        'Inform a trusted family member immediately so they can help you.',
      ],
      closeUrgent: 'Close',
    },
  },
  ta: {
    tagline: 'புரிந்து கேளுங்கள். பாதுகாப்பாக இருங்கள்.',
    greeting: 'வணக்கம்! இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
    instruction: 'செய்தியைப் பேசுங்கள் அல்லது இங்கே ஒட்டுங்கள்.',
    micStart: 'பேசிச் சொல்லுங்கள்',
    micListening: 'கேட்டுக்கொண்டிருக்கிறேன்... நிறுத்த அழுத்தவும்',
    micUnavailableTitle: 'இந்த உலாவியில் குரல் உள்ளீடு இல்லை',
    micUnavailableBody: 'கவலை வேண்டாம். கீழே உள்ள பெட்டியில் செய்தியை ஒட்டலாம் அல்லது தட்டச்சு செய்யலாம்.',
    micPermissionDenied: 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதி அளிக்கவும் அல்லது கீழே செய்தியை ஒட்டவும்.',
    micNoSpeech: 'குரல் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.',
    micRecognitionError: 'குரலை அடையாளம் காண முடியவில்லை. மைக்ரோஃபோனைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.',
    inputLabel: 'சந்தேகத்திற்குரிய செய்தி (SMS, WhatsApp அல்லது அழைப்பு தகவல்):',
    inputPlaceholder: 'இங்கே செய்தியை ஒட்டவும் அல்லது மைக்கை அழுத்திப் பேசவும்...',
    clearText: 'அழி',
    checkMessage: 'செய்தியைச் சரிபார்',
    emptyInputWarning: 'முதலில் ஒரு செய்தியைப் பேசவும் அல்லது ஒட்டவும்.',
    demoHeading: 'மாதிரி செய்திகள் (Demo)',
    demoSubheading: 'உடனே சோதிக்க கீழே உள்ள ஒரு உதாரணத்தைத் தட்டவும்:',
    resultSections: {
      meaning: 'இதன் பொருள்',
      warningSigns: 'அபாய அறிகுறிகள்',
      action: 'நீங்கள் செய்ய வேண்டியது',
      reasonsTitle: 'இந்த முடிவு ஏன் வந்தது',
    },
    riskLabels: {
      high: 'அதிக அபாயம் — மோசடியாக இருக்கலாம்',
      suspicious: 'சந்தேகத்திற்குரிய செய்தி',
      none_detected: 'வெளிப்படையான அபாய அறிகுறி இல்லை',
    },
    riskBadges: {
      high: 'HIGH RISK',
      suspicious: 'SUSPICIOUS',
      none_detected: 'NO OBVIOUS WARNING SIGNS',
    },
    replayAudio: 'ஒலியில் கேளுங்கள்',
    stopAudio: 'ஒலியை நிறுத்து',
    ttsGenerating: 'குரல் தயாராகிறது…',
    ttsUnavailable: 'இப்போது ஒலியை இயக்க முடியவில்லை. மேலே உள்ள எழுத்து வழிகாட்டுதலைப் படிக்கவும்.',
    checkAnother: 'மற்றொரு செய்தியைச் சரிபார்',
    callForHelp: 'உதவிக்கு அழைக்கவும்',
    guidanceDisclaimer: 'கவனிக்கவும்: இந்தப் பரிசோதனை வழிகாட்டுதலுக்கு மட்டுமே, 100% உத்தரவாதம் அல்ல. சந்தேகம் இருந்தால் வங்கி அல்லது குடும்பத்தினரிடம் கேட்கவும்.',
    emergency: {
      heading: 'அவசர உதவி (Emergency Help)',
      helplineLabel: 'தேசிய சைபர் கிரைம் உதவி எண்: 1930',
      helplineDesc: 'பணம் இழந்திருந்தால் அல்லது மோசடி நடந்திருந்தால் உடனே 1930க்கு அழைக்கவும்.',
      call1930: '1930க்கு அழைக்கவும்',
      familyHeading: 'நம்பகமான குடும்ப எண்',
      familyDesc: 'அவசரத்தில் உடனே அழைக்க குடும்ப உறுப்பினர் எண்ணைச் சேமிக்கவும்.',
      familyNamePlaceholder: 'பெயர் (எ.கா. மகன், மகள்)',
      familyPhonePlaceholder: 'தொலைபேசி எண்',
      saveContact: 'எண்ணைச் சேமி',
      editContact: 'மாற்று',
      callFamily: 'அழைக்கவும்',
      alreadySharedBtn: 'நான் OTP அல்லது பணம் அனுப்பிவிட்டேன் — உடனடி உதவி',
      alreadySharedTitle: 'பதற வேண்டாம் — உடனே இந்த 4 படிகளைச் செய்யுங்கள்:',
      alreadySharedSteps: [
        'உங்கள் வங்கியின் அதிகாரப்பூர்வ எண்ணை உடனே அழைத்து கணக்கு அல்லது கார்டை முடக்கவும்.',
        'நிதி சைபர் மோசடியைப் புகாரளிக்க உடனே 1930க்கு அழைக்கவும்.',
        'இனி எந்தவொரு புதிய OTP, PIN அல்லது கடவுச்சொல்லையும் யாருக்கும் சொல்லாதீர்கள்.',
        'நம்பகமான குடும்ப உறுப்பினரிடம் உடனே தெரிவிக்கவும்.',
      ],
      closeUrgent: 'மூடு',
    },
  },
  te: {
    tagline: 'అర్థం చేసుకుని వినండి. సురక్షితంగా ఉండండి.',
    greeting: 'నమస్కారం! ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?',
    instruction: 'సందేశాన్ని మాట్లాడండి లేదా ఇక్కడ పేస్ట్ చేయండి.',
    micStart: 'మాట్లాడి చెప్పండి',
    micListening: 'వింటున్నాను... ఆపడానికి నొక్కండి',
    micUnavailableTitle: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు',
    micUnavailableBody: 'పర్వాలేదు. కింది బాక్స్‌లో సందేశాన్ని పేస్ట్ చేయవచ్చు లేదా టైప్ చేయవచ్చు.',
    micPermissionDenied: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్‌లలో అనుమతి ఇవ్వండి లేదా కింద టైప్ చేయండి.',
    micNoSpeech: 'మాట వినిపించలేదు. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.',
    micRecognitionError: 'మాటను గుర్తించలేకపోయింది. మైక్రోఫోన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.',
    inputLabel: 'అనుమానాస్పద సందేశం (SMS, WhatsApp లేదా కాల్ వివరాలు):',
    inputPlaceholder: 'ఇక్కడ సందేశాన్ని పేస్ట్ చేయండి లేదా మైక్ నొక్కి మాట్లాడండి...',
    clearText: 'తుడువు',
    checkMessage: 'సందేశాన్ని తనిఖీ చేయండి',
    emptyInputWarning: 'దయచేసి ముందుగా సందేశాన్ని మాట్లాడండి లేదా పేస్ట్ చేయండి.',
    demoHeading: 'ఉదాహరణ సందేశాలు (Demo)',
    demoSubheading: 'వెంటనే పరీక్షించడానికి కింది ఏదైనా ఉదాహరణపై నొక్కండి:',
    resultSections: {
      meaning: 'దీని అర్థం',
      warningSigns: 'ప్రమాద సంకేతాలు',
      action: 'మీరు ఏమి చేయాలి',
      reasonsTitle: 'ఈ ఫలితం ఎందుకు వచ్చింది',
    },
    riskLabels: {
      high: 'అధిక ప్రమాదం — మోసం కావచ్చు',
      suspicious: 'అనుమానాస్పద సందేశం',
      none_detected: 'స్పష్టమైన ప్రమాద సంకేతాలు కనిపించలేదు',
    },
    riskBadges: {
      high: 'HIGH RISK',
      suspicious: 'SUSPICIOUS',
      none_detected: 'NO OBVIOUS WARNING SIGNS',
    },
    replayAudio: 'వాయిస్‌లో వినండి',
    stopAudio: 'వాయిస్ ఆపండి',
    ttsGenerating: 'వాయిస్ సిద్ధమవుతోంది…',
    ttsUnavailable: 'ఇప్పుడు ఆడియో ప్లే కాలేదు. దయచేసి పైన ఉన్న సూచనలను చదవండి.',
    checkAnother: 'మరొక సందేశాన్ని తనిఖీ చేయండి',
    callForHelp: 'సహాయం కోసం కాల్ చేయండి',
    guidanceDisclaimer: 'గమనిక: ఈ తనిఖీ మీ మార్గదర్శకత్వం కోసం మాత్రమే, 100% హామీ కాదు. సందేహం ఉంటే మీ బ్యాంక్ లేదా కుటుంబ సభ్యులను అడగండి.',
    emergency: {
      heading: 'అత్యవసర సహాయం (Emergency Help)',
      helplineLabel: 'జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్: 1930',
      helplineDesc: 'డబ్బు కట్ అయితే లేదా మోసం జరిగితే వెంటనే 1930కు కాల్ చేయండి.',
      call1930: '1930కు కాల్ చేయండి',
      familyHeading: 'కుటుంబ నమ్మకమైన నంబర్',
      familyDesc: 'అవసరమైనప్పుడు వెంటనే కాల్ చేయడానికి కుటుంబ సభ్యుల నంబర్ సేవ్ చేయండి.',
      familyNamePlaceholder: 'పేరు (ఉదా: కొడుకు, కూతురు)',
      familyPhonePlaceholder: 'ఫోన్ నంబర్',
      saveContact: 'నంబర్ సేవ్ చేయండి',
      editContact: 'మార్చండి',
      callFamily: 'కు కాల్ చేయండి',
      alreadySharedBtn: 'నేను OTP లేదా డబ్బు పంపాను — అత్యవసర సహాయం',
      alreadySharedTitle: 'భయపడకండి — వెంటనే ఈ 4 చర్యలు తీసుకోండి:',
      alreadySharedSteps: [
        'వెంటనే మీ బ్యాంక్ అధికారిక నంబర్‌కు కాల్ చేసి ఖాతా లేదా కార్డును బ్లాక్ చేయించండి.',
        'ఆర్థిక సైబర్ మోసాన్ని నివేదించడానికి వెంటనే 1930కు కాల్ చేయండి.',
        'ఇకపై ఎలాంటి కొత్త OTP, PIN లేదా పాస్‌వర్డ్ ఎవరితోనూ పంచుకోవద్దు.',
        'మీ నమ్మకమైన కుటుంబ సభ్యులకు వెంటనే తెలియజేయండి.',
      ],
      closeUrgent: 'మూసివేయండి',
    },
  },
};

