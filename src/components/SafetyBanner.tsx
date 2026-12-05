import React, { useEffect, useMemo, useState } from 'react';
import { Siren, ShieldAlert } from 'lucide-react';

interface SafetyBannerProps {
  language: string;
}

const SAFETY_QUOTES: Record<string, string[]> = {
  English: [
    '⚠️ Life-Saving Alert: Wear gloves, mask, goggles, and full-sleeve clothing while spraying pesticides.',
    '⚠️ Keep children, elderly people, and animals away from sprayed fields until safe re-entry time is complete.',
    '⚠️ Prefer safer technology: use calibrated drone spraying to reduce direct pesticide exposure.',
    '⚠️ Never spray against wind direction. Spray with wind at your back to avoid inhalation risk.',
    '⚠️ Store pesticides in original labeled containers and keep them locked away from food and water.'
  ],
  Hindi: [
    '⚠️ जीवन रक्षक चेतावनी: कीटनाशक छिड़काव करते समय दस्ताने, मास्क, चश्मा और पूरे कपड़े पहनें।',
    '⚠️ बच्चों, बुजुर्गों और पशुओं को सुरक्षित पुनः प्रवेश समय तक खेत से दूर रखें।',
    '⚠️ सुरक्षित तकनीक अपनाएं: सीधे संपर्क कम करने के लिए कैलिब्रेटेड ड्रोन स्प्रे का उपयोग करें।'
  ],
  Telugu: [
    '⚠️ ప్రాణ రక్షణ హెచ్చరిక: పురుగుమందులు పిచికారీ చేస్తూ గ్లౌవ్స్, మాస్క్, కళ్లద్దాలు, పూర్తి దుస్తులు ధరించండి.',
    '⚠️ పిల్లలు, వృద్ధులు, పశువులను సురక్షిత సమయం పూర్తయ్యే వరకు పొలం నుండి దూరంగా ఉంచండి.',
    '⚠️ సురక్షిత సాంకేతికతను వాడండి: నేరుగా ప్రభావం తగ్గించడానికి కేలిబ్రేట్ చేసిన డ్రోన్ స్ప్రే ఉపయోగించండి.'
  ],
  Tamil: [
    '⚠️ உயிர் காக்கும் எச்சரிக்கை: பூச்சிமருந்து தெளிக்கும் போது கையுறை, முககவசம், கண்ணாடி, முழு கை உடை அணியுங்கள்.',
    '⚠️ தெளித்த புலத்திற்கு குழந்தைகள், முதியவர்கள், கால்நடைகள் பாதுகாப்பு நேரம் முடியும் வரை செல்ல வேண்டாம்.',
    '⚠️ பாதுகாப்பான தொழில்நுட்பம் பயன்படுத்துங்கள்: நேரடி மருந்து தாக்கத்தை குறைக்க துல்லியமாக ஒத்திசைக்கப்பட்ட ட்ரோன் தெளிப்பை பயன்படுத்துங்கள்.'
  ],
  Kannada: [
    '⚠️ ಜೀವ ರಕ್ಷಕ ಎಚ್ಚರಿಕೆ: ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸುವಾಗ ಗ್ಲೌವ್ಸ್, ಮಾಸ್ಕ್, ಕಣ್ಣಿನ ಕವಚ ಮತ್ತು ಪೂರ್ಣಬಾಹು ಉಡುಪು ಧರಿಸಿ.',
    '⚠️ ಸುರಕ್ಷಿತ ಮರುಪ್ರವೇಶ ಸಮಯ ಮುಗಿಯುವವರೆಗೆ ಮಕ್ಕಳು, ವಯೋವೃದ್ಧರು ಮತ್ತು ಪಶುಗಳನ್ನು ಹೊಲದಿಂದ ದೂರ ಇಡಿ.',
    '⚠️ ಸುರಕ್ಷಿತ ತಂತ್ರಜ್ಞಾನ ಬಳಸಿ: ನೇರ ಕೀಟನಾಶಕ ಸಂಪರ್ಕ ಕಡಿಮೆ ಮಾಡಲು ಸರಿಯಾಗಿ ಕ್ಯಾಲಿಬ್ರೇಟ್ ಮಾಡಿದ ಡ್ರೋನ್ ಸಿಂಪಡಣೆ ಬಳಸಿ.'
  ],
  Bengali: [
    '⚠️ জীবনরক্ষাকারী সতর্কতা: কীটনাশক স্প্রে করার সময় গ্লাভস, মাস্ক, চশমা এবং পুরো হাতা পোশাক পরুন।',
    '⚠️ নিরাপদ পুনঃপ্রবেশ সময় শেষ না হওয়া পর্যন্ত শিশু, বয়স্ক ও প্রাণীদের স্প্রে করা জমি থেকে দূরে রাখুন।',
    '⚠️ নিরাপদ প্রযুক্তি ব্যবহার করুন: সরাসরি এক্সপোজার কমাতে ক্যালিব্রেটেড ড্রোন স্প্রে বেছে নিন।'
  ],
  Malayalam: [
    '⚠️ ജീവൻ രക്ഷിക്കുന്ന മുന്നറിയിപ്പ്: കീടനാശിനി തളിക്കുമ്പോൾ കൈയ്യുറ, മാസ്ക്, കണ്ണ് സംരക്ഷണം, മുഴുവൻ കൈയ്യുള്ള വസ്ത്രം ധരിക്കുക.',
    '⚠️ സുരക്ഷിത തിരിച്ചുകയറ്റ സമയം കഴിയുന്നതുവരെ കുട്ടികൾ, വയോധികർ, മൃഗങ്ങൾ എന്നിവരെ തളിച്ച വയലിൽ നിന്ന് അകറ്റി നിർത്തുക.',
    '⚠️ സുരക്ഷിത സാങ്കേതികവിദ്യ തിരഞ്ഞെടുക്കുക: നേരിട്ടുള്ള കീടനാശിനി സമ്പർക്കം കുറയ്ക്കാൻ കൃത്യമായി കലിബ്രേറ്റ് ചെയ്ത ഡ്രോൺ സ്പ്രേയിംഗ് ഉപയോഗിക്കുക.'
  ],
  Urdu: [
    '⚠️ جان بچانے والی تنبیہ: اسپرے کرتے وقت دستانے، ماسک، چشمہ اور مکمل آستین والے کپڑے پہنیں۔',
    '⚠️ محفوظ دوبارہ داخلے کے وقت تک بچوں، بزرگوں اور جانوروں کو اسپرے شدہ کھیت سے دور رکھیں۔',
    '⚠️ محفوظ ٹیکنالوجی اپنائیں: براہِ راست زہر کے اثر کو کم کرنے کے لیے کیلِبریٹڈ ڈرون اسپرے استعمال کریں۔'
  ],
  Marathi: [
    '⚠️ जीव वाचवणारी सूचना: कीटकनाशक फवारणी करताना हातमोजे, मास्क, गॉगल्स आणि पूर्ण बाह्यांचे कपडे घाला.',
    '⚠️ सुरक्षित पुनःप्रवेश वेळ पूर्ण होईपर्यंत मुले, ज्येष्ठ नागरिक आणि जनावरे फवारलेल्या शेतापासून दूर ठेवा.',
    '⚠️ सुरक्षित तंत्रज्ञान वापरा: थेट कीटकनाशक संपर्क कमी करण्यासाठी कॅलिब्रेटेड ड्रोन फवारणी वापरा.'
  ],
  Gujarati: [
    '⚠️ જીવ બચાવતી ચેતવણી: કીટનાશક છાંટતી વખતે હાથમોજાં, માસ્ક, ચશ્માં અને સંપૂર્ણ હાથવાળા કપડાં પહેરો.',
    '⚠️ સુરક્ષિત પુનઃપ્રવેશ સમય પૂરો ન થાય ત્યાં સુધી બાળકો, વૃદ્ધો અને પશુઓને છાંટેલા ખેતરથી દૂર રાખો.',
    '⚠️ સુરક્ષિત ટેક્નોલોજી અપનાવો: સીધો કીટનાશક સંપર્ક ઓછો કરવા માટે કેલિબ્રેટેડ ડ્રોન સ્પ્રેનો ઉપયોગ કરો.'
  ],
  Punjabi: [
    '⚠️ ਜ਼ਿੰਦਗੀ ਬਚਾਉਣ ਵਾਲੀ ਚੇਤਾਵਨੀ: ਕੀਟਨਾਸ਼ਕ ਛਿੜਕਾਅ ਸਮੇਂ ਦਸਤਾਨੇ, ਮਾਸਕ, ਚਸ਼ਮਾ ਅਤੇ ਪੂਰੀ ਬਾਂਹ ਵਾਲੇ ਕੱਪੜੇ ਪਾਓ।',
    '⚠️ ਸੁਰੱਖਿਅਤ ਦੁਬਾਰਾ ਦਾਖਲਾ ਸਮਾਂ ਮੁੱਕਣ ਤੱਕ ਬੱਚਿਆਂ, ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਪਸ਼ੂਆਂ ਨੂੰ ਛਿੜਕੇ ਹੋਏ ਖੇਤ ਤੋਂ ਦੂਰ ਰੱਖੋ।',
    '⚠️ ਸੁਰੱਖਿਅਤ ਤਕਨਾਲੋਜੀ ਵਰਤੋ: ਸਿੱਧੇ ਜ਼ਹਿਰੀਲੇ ਸੰਪਰਕ ਨੂੰ ਘਟਾਉਣ ਲਈ ਕੈਲੀਬ੍ਰੇਟ ਕੀਤਾ ਡ੍ਰੋਨ ਸਪ੍ਰੇ ਵਰਤੋ।'
  ]
};

export const SafetyBanner: React.FC<SafetyBannerProps> = ({ language }) => {
  const messages = useMemo(() => {
    return SAFETY_QUOTES[language] || SAFETY_QUOTES.English;
  }, [language]);

  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    setMessageIndex(0);
  }, [language]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [messages]);

  return (
    <div className="sticky top-16 z-40 border-b border-amber-200 bg-amber-50/95 backdrop-blur-sm animate-pulse">
      <div className="max-w-7xl mx-auto px-4 py-2.5 grid grid-cols-[auto_1fr_auto] items-center gap-3 text-amber-900">
        <div className="flex items-center gap-1.5 shrink-0">
          <Siren className="w-4 h-4" />
          <ShieldAlert className="w-4 h-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">Safety Alert</span>
        </div>
        <p className="text-xs md:text-sm font-semibold leading-relaxed text-center">{messages[messageIndex]}</p>
        <div className="flex items-center gap-1.5 shrink-0 opacity-0" aria-hidden="true">
          <Siren className="w-4 h-4" />
          <ShieldAlert className="w-4 h-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">Safety Alert</span>
        </div>
      </div>
    </div>
  );
};
