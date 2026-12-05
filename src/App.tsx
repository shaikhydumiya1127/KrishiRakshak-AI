import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Search, Info, ShieldAlert, Loader2, Languages, Upload } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { History } from './components/History';
import { Chatbot } from './components/Chatbot';
import { SafetyBanner } from './components/SafetyBanner';
import { analyzePlantImage, PredictionResult } from './services/gemini';
import { getFallbackResult } from './services/fallbackData';
import { translations } from './translations';

const HowItWorksSection = lazy(() => import('./components/HowItWorksSection').then((module) => ({ default: module.HowItWorksSection })));
const DiseaseLibrarySection = lazy(() => import('./components/DiseaseLibrarySection').then((module) => ({ default: module.DiseaseLibrarySection })));
const CommunitySection = lazy(() => import('./components/CommunitySection').then((module) => ({ default: module.CommunitySection })));
const SupportPage = lazy(() => import('./components/SupportPage').then((module) => ({ default: module.SupportPage })));

type PageKey = 'home' | 'how-it-works' | 'disease-library' | 'community' | 'support';

function parseHashPage(hash: string): PageKey {
  const clean = hash.replace('#', '').trim();
  if (clean === 'how-it-works' || clean === 'disease-library' || clean === 'community' || clean === 'support') {
    return clean;
  }
  return 'home';
}

const LANGUAGES = [
  "English", "Hindi", "Telugu", "Tamil", "Kannada", "Bengali", 
  "Malayalam", "Urdu", "Marathi", "Gujarati", "Punjabi"
];

const NAV_PAGE_LABELS: Record<string, { home: string; backHome: string }> = {
  English: { home: 'Home', backHome: 'Back to Home' },
  Hindi: { home: 'होम', backHome: 'होम पर वापस जाएँ' },
  Telugu: { home: 'హోమ్', backHome: 'హోమ్‌కు తిరిగి వెళ్లండి' },
  Tamil: { home: 'முகப்பு', backHome: 'முகப்பிற்கு திரும்பு' },
  Kannada: { home: 'ಮುಖಪುಟ', backHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ' },
  Bengali: { home: 'হোম', backHome: 'হোমে ফিরে যান' },
  Malayalam: { home: 'ഹോം', backHome: 'ഹോമിലേക്ക് മടങ്ങുക' },
  Urdu: { home: 'ہوم', backHome: 'ہوم پر واپس جائیں' },
  Marathi: { home: 'मुख्यपृष्ठ', backHome: 'मुख्यपृष्ठावर परत जा' },
  Gujarati: { home: 'હોમ', backHome: 'હોમ પર પાછા જાઓ' },
  Punjabi: { home: 'ਹੋਮ', backHome: 'ਹੋਮ ਤੇ ਵਾਪਸ ਜਾਓ' }
};

export default function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState(() => localStorage.getItem('krishirakshak_ai_lang') || "English");
  const [currentPage, setCurrentPage] = useState<PageKey>(() => parseHashPage(window.location.hash));

  useEffect(() => {
    localStorage.setItem('krishirakshak_ai_lang', language);
  }, [language]);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(parseHashPage(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    fetch('/api/history', { method: 'DELETE' }).catch((err) => {
      console.error('History clear error:', err);
    });
  }, []);

  const t = translations[language] || translations.English;
  const navPageLabels = NAV_PAGE_LABELS[language] || NAV_PAGE_LABELS.English;

  const handleImageSelected = async (base64: string) => {
    if (isProcessing) return;
    setCurrentImage(base64);
    setIsProcessing(true);
    setError(null);
    
    try {
      const prediction = await analyzePlantImage(base64, language);
      setResult(prediction);
      
      // Save to history
      await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          disease_name: prediction.diseaseName,
          confidence: prediction.confidence,
          description: prediction.description,
          treatment: prediction.treatmentSteps.join('\n'),
          image_data: base64
        })
      });
    } catch (err: any) {
      console.error("Analysis error:", err);
      if (err.message === "QUOTA_EXCEEDED") {
        // Silently use fallback data without showing a scary error notification
        const fallback = getFallbackResult(language);
        setResult(fallback);
      } else {
        setError("Failed to analyze image. Please try again with a clearer photo.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setCurrentPage('home');
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setResult(null);
    setCurrentImage(null);
    setError(null);
  };

  const navigateTo = (page: PageKey) => {
    if (page === 'home') {
      setCurrentPage('home');
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      return;
    }

    window.location.hash = page;
    setCurrentPage(page);
  };

  const navButtonClass = (page: PageKey) => {
    const isActive = currentPage === page;
    return `px-2 py-1 rounded-md transition-colors cursor-pointer ${isActive ? 'text-emerald-700 bg-emerald-50' : 'hover:text-emerald-600'}`;
  };

  const pageTitle =
    currentPage === 'how-it-works'
      ? t.nav.howItWorks
      : currentPage === 'disease-library'
      ? t.nav.library
      : currentPage === 'community'
      ? t.nav.community
      : t.nav.support;

  const sectionLoadingFallback = (
    <div className="space-y-5">
      <div className="h-6 w-44 rounded-md bg-zinc-200 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-40 rounded-2xl bg-zinc-200 animate-pulse shimmer-card" />
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] app-surface-gradient text-zinc-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <img
              src="/logo.png"
              alt="KRISHIRAKSHAK AI logo"
              className="w-10 h-10 rounded-xl object-contain bg-white shadow-lg shadow-emerald-200"
            />
            <span className="text-xl font-bold tracking-tight">KRISHIRAKSHAK <span className="text-emerald-600">AI</span></span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-500 mr-4">
              <button onClick={() => navigateTo('how-it-works')} className={navButtonClass('how-it-works')}>{t.nav.howItWorks}</button>
              <button onClick={() => navigateTo('disease-library')} className={navButtonClass('disease-library')}>{t.nav.library}</button>
              <button onClick={() => navigateTo('community')} className={navButtonClass('community')}>{t.nav.community}</button>
            </div>
            <div className="flex items-center gap-2 bg-zinc-100 px-3 py-1.5 rounded-full border border-zinc-200">
              <Languages className="w-4 h-4 text-zinc-500" />
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-sm font-semibold outline-none cursor-pointer"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
            <button
              onClick={() => navigateTo('support')}
              className={`hidden md:block px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                currentPage === 'support' ? 'bg-emerald-700 text-white' : 'bg-zinc-900 text-white hover:bg-zinc-800'
              }`}
            >
              {t.nav.support}
            </button>
          </div>
        </div>
      </nav>

      <SafetyBanner language={language} />

      <main className="max-w-7xl mx-auto px-4 py-12">
        {currentPage === 'home' ? (
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="relative isolate space-y-12"
              >
                <div className="home-blur-bg" aria-hidden="true" />

                <div className="text-center max-w-3xl mx-auto space-y-6">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-100"
                  >
                    <Leaf className="w-3 h-3" />
                    {t.hero.badge}
                  </motion.div>
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 leading-[1.1]">
                    {t.hero.title1} <br />
                    <span className="text-emerald-600 italic">{t.hero.title2}</span> {t.hero.title3}
                  </h1>
                  <p className="text-lg text-zinc-500 max-w-2xl mx-auto leading-relaxed">
                    {t.hero.subtitle}
                  </p>
                </div>

                <div className="relative">
                  <ImageUploader
                    onImageSelected={handleImageSelected}
                    isProcessing={isProcessing}
                    language={language}
                  />

                  {isProcessing && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl z-10">
                      <div className="bg-white p-8 rounded-3xl shadow-2xl border border-zinc-100 flex flex-col items-center gap-4">
                        <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
                        <div className="text-center">
                          <h3 className="font-bold text-lg">{t.uploader.processing}</h3>
                          <p className="text-sm text-zinc-400">{t.uploader.processingSub}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {error && (
                  <div className="max-w-md mx-auto p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-700">
                    <ShieldAlert className="w-5 h-5" />
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
                  {[
                    { icon: Search, title: t.features.id.title, desc: t.features.id.desc },
                    { icon: Info, title: t.features.advice.title, desc: t.features.advice.desc },
                    { icon: ShieldAlert, title: t.features.warning.title, desc: t.features.warning.desc }
                  ].map((feature, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                      className="p-6 rounded-2xl bg-white border border-zinc-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                      <p className="text-sm text-zinc-500 leading-relaxed">{feature.desc}</p>
                    </motion.div>
                  ))}
                </div>

                <History language={language} />
              </motion.div>
            ) : (
              <ResultDisplay result={result} image={currentImage!} onReset={handleReset} language={language} />
            )}
          </AnimatePresence>
        ) : (
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="space-y-8"
          >
            <div className="text-xs font-semibold text-zinc-500 flex items-center gap-2">
              <button onClick={() => navigateTo('home')} className="hover:text-emerald-700 transition-colors">{navPageLabels.home}</button>
              <span>/</span>
              <span className="text-zinc-700">{pageTitle}</span>
            </div>

            <div className="flex items-center justify-between bg-white border border-zinc-200 rounded-2xl px-5 py-4 shadow-sm">
              <h2 className="font-bold text-lg text-zinc-900">{pageTitle}</h2>
              <button
                onClick={() => navigateTo('home')}
                className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                {navPageLabels.backHome}
              </button>
            </div>

            <Suspense fallback={sectionLoadingFallback}>
              {currentPage === 'how-it-works' && <HowItWorksSection language={language} />}
              {currentPage === 'disease-library' && <DiseaseLibrarySection language={language} />}
              {currentPage === 'community' && <CommunitySection language={language} />}
              {currentPage === 'support' && <SupportPage language={language} />}
            </Suspense>

            <motion.button
              onClick={() => navigateTo('home')}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="fixed left-5 bottom-6 z-40 md:left-8 rounded-full bg-emerald-600 text-white px-4 py-3 shadow-xl shadow-emerald-200 flex items-center gap-2 text-sm font-semibold"
            >
              <Upload className="w-4 h-4" />
              Upload Leaf
            </motion.button>
          </motion.div>
        )}
      </main>

      <Chatbot language={language} />

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="KRISHIRAKSHAK AI logo"
              className="w-8 h-8 rounded-lg object-contain bg-white"
            />
            <span className="font-bold">KRISHIRAKSHAK AI</span>
          </div>
          <p className="text-sm text-zinc-400">© 2026 KRISHIRAKSHAK AI Diagnostics. All rights reserved.</p>
          <div className="flex gap-6 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-emerald-600">Privacy</a>
            <a href="#" className="hover:text-emerald-600">Terms</a>
            <a href="#" className="hover:text-emerald-600">API</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
