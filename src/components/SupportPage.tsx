import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Building2, MapPinned, Phone, Mail, UserRound, BadgeInfo, ExternalLink } from 'lucide-react';
import { REGION_SUPPORT_DATA } from '../services/supportContacts';

interface SupportPageProps {
  language: string;
}

const LABELS: Record<string, any> = {
  English: {
    badge: 'Get Support',
    title: 'Find agriculture officer contacts by region',
    subtitle: 'Select your region to see available Agriculture Officer, Village Agriculture Officer, and other support contacts.',
    selectRegion: 'Select Region',
    dataSource: 'Data source',
    role: 'Role',
    name: 'Officer / Desk Name',
    phone: 'Phone',
    email: 'Email',
    office: 'Office',
    note: 'Note',
    extracted: 'Auto-extracted candidates',
    verification: 'Verification',
    pending: 'Pending verification',
    sourceNote: 'Web-sourced starter dataset. Please verify before urgent decisions.',
    openSource: 'Open Source'
  },
  Hindi: {
    badge: 'सहायता प्राप्त करें',
    title: 'क्षेत्र के अनुसार कृषि अधिकारी संपर्क खोजें',
    subtitle: 'अपना क्षेत्र चुनें और कृषि अधिकारी, ग्राम कृषि अधिकारी तथा अन्य सहायता संपर्क देखें।',
    selectRegion: 'क्षेत्र चुनें',
    dataSource: 'डेटा स्रोत',
    role: 'भूमिका',
    name: 'अधिकारी / डेस्क नाम',
    phone: 'फ़ोन',
    email: 'ईमेल',
    office: 'कार्यालय',
    note: 'टिप्पणी',
    extracted: 'स्वतः निकाले गए संपर्क',
    verification: 'सत्यापन',
    pending: 'सत्यापन लंबित',
    sourceNote: 'वेब से प्राप्त प्रारंभिक डेटा। जरूरी निर्णय से पहले सत्यापन करें।',
    openSource: 'स्रोत खोलें'
  },
  Telugu: {
    badge: 'మద్దతు పొందండి',
    title: 'ప్రాంతం ఆధారంగా వ్యవసాయ అధికారి సంప్రదింపులు',
    subtitle: 'మీ ప్రాంతాన్ని ఎంచుకొని వ్యవసాయ అధికారి, గ్రామ వ్యవసాయ అధికారి మరియు ఇతర మద్దతు వివరాలను చూడండి.',
    selectRegion: 'ప్రాంతాన్ని ఎంచుకోండి',
    dataSource: 'డేటా మూలం',
    role: 'పాత్ర',
    name: 'అధికారి / డెస్క్ పేరు',
    phone: 'ఫోన్',
    email: 'ఇమెయిల్',
    office: 'కార్యాలయం',
    note: 'గమనిక',
    extracted: 'ఆటో-ఎక్స్‌ట్రాక్ట్ చేసిన వివరాలు',
    verification: 'ధృవీకరణ',
    pending: 'ధృవీకరణ పెండింగ్',
    sourceNote: 'వెబ్ నుంచి సేకరించిన ప్రారంభ డేటా. అత్యవసర నిర్ణయాలకు ముందు ధృవీకరించండి.',
    openSource: 'మూలాన్ని తెరువు'
  },
  Tamil: {
    badge: 'ஆதரவு பெறுங்கள்',
    title: 'பகுதி அடிப்படையில் வேளாண்மை அதிகாரி தொடர்புகள்',
    subtitle: 'உங்கள் பகுதியை தேர்வு செய்து வேளாண்மை அதிகாரி, கிராம வேளாண்மை அதிகாரி மற்றும் பிற தொடர்புகளைப் பாருங்கள்.',
    selectRegion: 'பகுதியைத் தேர்ந்தெடுக்கவும்',
    dataSource: 'தரவு மூலம்',
    role: 'பங்கு',
    name: 'அதிகாரி / டெஸ்க் பெயர்',
    phone: 'தொலைபேசி',
    email: 'மின்னஞ்சல்',
    office: 'அலுவலகம்',
    note: 'குறிப்பு',
    sourceNote: 'இது இணையத்திலிருந்து சேகரிக்கப்பட்ட தொடக்க தரவு. அவசர முடிவுகளுக்கு முன் சரிபார்க்கவும்.',
    openSource: 'மூலத்தைத் திறக்கவும்'
  },
  Kannada: {
    badge: 'ಬೆಂಬಲ ಪಡೆಯಿರಿ',
    title: 'ಪ್ರದೇಶ ಆಧಾರಿತ ಕೃಷಿ ಅಧಿಕಾರಿಗಳ ಸಂಪರ್ಕಗಳು',
    subtitle: 'ನಿಮ್ಮ ಪ್ರದೇಶ ಆಯ್ಕೆ ಮಾಡಿ ಕೃಷಿ ಅಧಿಕಾರಿ, ಗ್ರಾಮ ಕೃಷಿ ಅಧಿಕಾರಿ ಮತ್ತು ಇತರ ಸಂಪರ್ಕಗಳನ್ನು ನೋಡಿ.',
    selectRegion: 'ಪ್ರದೇಶ ಆಯ್ಕೆಮಾಡಿ',
    dataSource: 'ಡೇಟಾ ಮೂಲ',
    role: 'ಪಾತ್ರ',
    name: 'ಅಧಿಕಾರಿ / ಡೆಸ್ಕ್ ಹೆಸರು',
    phone: 'ಫೋನ್',
    email: 'ಇಮೇಲ್',
    office: 'ಕಚೇರಿ',
    note: 'ಸೂಚನೆ',
    sourceNote: 'ವೆಬ್‌ನಿಂದ ಸಂಗ್ರಹಿಸಿದ ಪ್ರಾರಂಭಿಕ ಡೇಟಾ. ತುರ್ತು ನಿರ್ಧಾರಕ್ಕೂ ಮುಂಚೆ ಪರಿಶೀಲಿಸಿ.',
    openSource: 'ಮೂಲ ತೆರೆ'
  },
  Bengali: {
    badge: 'সহায়তা নিন',
    title: 'অঞ্চলভিত্তিক কৃষি কর্মকর্তা যোগাযোগ',
    subtitle: 'আপনার অঞ্চল নির্বাচন করে কৃষি কর্মকর্তা, গ্রাম কৃষি কর্মকর্তা এবং অন্যান্য যোগাযোগ দেখুন।',
    selectRegion: 'অঞ্চল নির্বাচন করুন',
    dataSource: 'তথ্যের উৎস',
    role: 'ভূমিকা',
    name: 'কর্মকর্তা / ডেস্ক নাম',
    phone: 'ফোন',
    email: 'ইমেইল',
    office: 'অফিস',
    note: 'নোট',
    sourceNote: 'ওয়েব থেকে সংগৃহীত প্রাথমিক তথ্য। জরুরি সিদ্ধান্তের আগে যাচাই করুন।',
    openSource: 'উৎস খুলুন'
  },
  Malayalam: {
    badge: 'സഹായം നേടുക',
    title: 'പ്രദേശത്തിന്റെ അടിസ്ഥാനത്തിൽ കാർഷിക ഓഫീസർ ബന്ധങ്ങൾ',
    subtitle: 'നിങ്ങളുടെ പ്രദേശം തിരഞ്ഞെടുത്ത് കാർഷിക ഓഫീസർ, ഗ്രാമ കാർഷിക ഓഫീസർ തുടങ്ങിയ ബന്ധങ്ങൾ കാണുക.',
    selectRegion: 'പ്രദേശം തിരഞ്ഞെടുക്കുക',
    dataSource: 'ഡാറ്റ ഉറവിടം',
    role: 'പങ്ക്',
    name: 'ഓഫീസർ / ഡെസ്ക് പേര്',
    phone: 'ഫോൺ',
    email: 'ഇമെയിൽ',
    office: 'ഓഫീസ്',
    note: 'കുറിപ്പ്',
    sourceNote: 'വെബിൽ നിന്ന് ശേഖരിച്ച പ്രാരംഭ ഡാറ്റ. അടിയന്തര തീരുമാനങ്ങൾക്ക് മുമ്പ് പരിശോധിക്കുക.',
    openSource: 'ഉറവിടം തുറക്കുക'
  },
  Urdu: {
    badge: 'مدد حاصل کریں',
    title: 'علاقے کے مطابق زرعی افسر کے رابطے',
    subtitle: 'اپنا علاقہ منتخب کریں اور زرعی افسر، گاؤں زرعی افسر اور دیگر رابطے دیکھیں۔',
    selectRegion: 'علاقہ منتخب کریں',
    dataSource: 'ڈیٹا ماخذ',
    role: 'کردار',
    name: 'افسر / ڈیسک نام',
    phone: 'فون',
    email: 'ای میل',
    office: 'دفتر',
    note: 'نوٹ',
    sourceNote: 'ویب سے حاصل کردہ ابتدائی ڈیٹا۔ ہنگامی فیصلوں سے پہلے تصدیق کریں۔',
    openSource: 'ماخذ کھولیں'
  },
  Marathi: {
    badge: 'मदत घ्या',
    title: 'प्रदेशानुसार कृषी अधिकारी संपर्क',
    subtitle: 'तुमचा प्रदेश निवडा आणि कृषी अधिकारी, ग्राम कृषी अधिकारी व इतर संपर्क पहा.',
    selectRegion: 'प्रदेश निवडा',
    dataSource: 'डेटा स्रोत',
    role: 'भूमिका',
    name: 'अधिकारी / डेस्क नाव',
    phone: 'फोन',
    email: 'ईमेल',
    office: 'कार्यालय',
    note: 'नोंद',
    sourceNote: 'वेबवरून मिळालेला प्रारंभिक डेटा. तातडीच्या निर्णयांपूर्वी पडताळणी करा.',
    openSource: 'स्रोत उघडा'
  },
  Gujarati: {
    badge: 'મદદ મેળવો',
    title: 'પ્રદેશ મુજબ કૃષિ અધિકારી સંપર્ક',
    subtitle: 'તમારો પ્રદેશ પસંદ કરો અને કૃષિ અધિકારી, ગામ કૃષિ અધિકારી તથા અન્ય સંપર્ક જુઓ.',
    selectRegion: 'પ્રદેશ પસંદ કરો',
    dataSource: 'ડેટા સ્રોત',
    role: 'ભૂમિકા',
    name: 'અધિકારી / ડેસ્ક નામ',
    phone: 'ફોન',
    email: 'ઈમેલ',
    office: 'કચેરી',
    note: 'નોંધ',
    sourceNote: 'વેબ પરથી મેળવાયેલ પ્રારંભિક ડેટા. તાત્કાલિક નિર્ણય પહેલાં ચકાસો.',
    openSource: 'સ્રોત ખોલો'
  },
  Punjabi: {
    badge: 'ਸਹਾਇਤਾ ਲਵੋ',
    title: 'ਇਲਾਕੇ ਅਨੁਸਾਰ ਖੇਤੀ ਅਧਿਕਾਰੀ ਸੰਪਰਕ',
    subtitle: 'ਆਪਣਾ ਇਲਾਕਾ ਚੁਣੋ ਅਤੇ ਖੇਤੀ ਅਧਿਕਾਰੀ, ਪਿੰਡ ਖੇਤੀ ਅਧਿਕਾਰੀ ਅਤੇ ਹੋਰ ਸੰਪਰਕ ਵੇਖੋ।',
    selectRegion: 'ਇਲਾਕਾ ਚੁਣੋ',
    dataSource: 'ਡਾਟਾ ਸਰੋਤ',
    role: 'ਭੂਮਿਕਾ',
    name: 'ਅਧਿਕਾਰੀ / ਡੈਸਕ ਨਾਮ',
    phone: 'ਫੋਨ',
    email: 'ਈਮੇਲ',
    office: 'ਦਫ਼ਤਰ',
    note: 'ਨੋਟ',
    sourceNote: 'ਵੈੱਬ ਤੋਂ ਇਕੱਠਾ ਕੀਤਾ ਸ਼ੁਰੂਆਤੀ ਡਾਟਾ। ਤੁਰੰਤ ਫੈਸਲਿਆਂ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚ ਕਰੋ।',
    openSource: 'ਸਰੋਤ ਖੋਲ੍ਹੋ'
  }
};

export const SupportPage: React.FC<SupportPageProps> = ({ language }) => {
  const labels = LABELS[language] || LABELS.English;
  const [regionKey, setRegionKey] = useState(REGION_SUPPORT_DATA[0].key);

  const selectedRegion = useMemo(() => {
    return REGION_SUPPORT_DATA.find((region) => region.key === regionKey) || REGION_SUPPORT_DATA[0];
  }, [regionKey]);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider">
          {labels.badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">{labels.title}</h2>
        <p className="text-zinc-500 max-w-3xl">{labels.subtitle}</p>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-5 md:p-6 shadow-sm space-y-4">
        <label className="text-sm font-semibold text-zinc-700 flex items-center gap-2">
          <MapPinned className="w-4 h-4 text-emerald-600" />
          {labels.selectRegion}
        </label>
        <select
          value={regionKey}
          onChange={(e) => setRegionKey(e.target.value)}
          className="w-full md:w-[420px] rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        >
          {REGION_SUPPORT_DATA.map((region) => (
            <option key={region.key} value={region.key}>
              {region.regionName}
            </option>
          ))}
        </select>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 text-xs text-emerald-800 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-start gap-2">
            <BadgeInfo className="w-4 h-4 mt-0.5" />
            <span>{labels.sourceNote}</span>
          </div>
          <a
            href={selectedRegion.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold hover:underline"
          >
            {labels.openSource}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-5 md:p-6 shadow-sm space-y-3">
        <p className="text-xs uppercase tracking-widest text-zinc-400 font-bold">{labels.dataSource}</p>
        <p className="text-sm font-semibold text-zinc-700">{selectedRegion.sourceLabel}</p>
        {selectedRegion.sourceStatus && (
          <p className="text-xs text-zinc-500">{selectedRegion.sourceStatus}</p>
        )}
      </div>

      {(selectedRegion.extractedCandidates?.phones?.length || selectedRegion.extractedCandidates?.emails?.length) ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 md:p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs uppercase tracking-widest text-amber-800 font-bold">{labels.extracted || 'Auto-extracted candidates'}</p>
            <span className="text-[11px] font-bold text-amber-900 bg-amber-100 border border-amber-200 rounded-full px-2.5 py-1">
              {(labels.pending || 'Pending verification')}
            </span>
          </div>

          {selectedRegion.extractedCandidates?.phones?.length ? (
            <div className="space-y-1">
              {selectedRegion.extractedCandidates.phones.map((phone) => (
                <p key={phone} className="text-sm text-zinc-700 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-zinc-500" />
                  <span>{phone}</span>
                </p>
              ))}
            </div>
          ) : null}

          {selectedRegion.extractedCandidates?.emails?.length ? (
            <div className="space-y-1">
              {selectedRegion.extractedCandidates.emails.map((email) => (
                <p key={email} className="text-sm text-zinc-700 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-zinc-500" />
                  <span>{email}</span>
                </p>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {selectedRegion.contacts.map((contact, index) => (
          <motion.article
            key={`${contact.role}-${index}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, delay: index * 0.06 }}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm space-y-4"
          >
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-widest text-zinc-400 font-bold">{labels.role}</p>
              <h3 className="font-bold text-zinc-900 flex items-start gap-2">
                <Building2 className="w-4 h-4 text-emerald-600 mt-0.5" />
                <span>{contact.role}</span>
              </h3>
            </div>

            <div className="space-y-2 text-sm text-zinc-700">
              <p className="flex items-start gap-2">
                <UserRound className="w-4 h-4 text-zinc-500 mt-0.5" />
                <span><span className="font-semibold">{labels.name}:</span> {contact.officerName}</span>
              </p>
              {contact.phone && (
                <p className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-zinc-500 mt-0.5" />
                  <span><span className="font-semibold">{labels.phone}:</span> {contact.phone}</span>
                </p>
              )}
              {contact.email && (
                <p className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-zinc-500 mt-0.5" />
                  <span><span className="font-semibold">{labels.email}:</span> {contact.email}</span>
                </p>
              )}
              {contact.office && (
                <p><span className="font-semibold">{labels.office}:</span> {contact.office}</p>
              )}
              {contact.note && (
                <p className="text-xs text-zinc-500"><span className="font-semibold">{labels.note}:</span> {contact.note}</p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
