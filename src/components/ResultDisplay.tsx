import React from 'react';
import { CheckCircle2, AlertCircle, ShieldCheck, RefreshCcw, Youtube, Volume2, Loader2, Sparkles } from 'lucide-react';
import { PredictionResult, speakText } from '../services/gemini';
import { motion } from 'motion/react';
import { translations } from '../translations';

interface ResultDisplayProps {
  result: PredictionResult;
  image: string;
  onReset: () => void;
  language: string;
}

// Confetti particle component - enhanced with more variety
const ConfettiParticle: React.FC<{ delay: number; index: number }> = ({ delay, index }) => {
  const startX = Math.random() * window.innerWidth;
  const startY = Math.random() * window.innerHeight * 0.3 - 100;
  const randomX = (Math.random() - 0.5) * 600;
  const randomY = window.innerHeight + 100;
  const randomDuration = 3 + Math.random() * 2.5;
  const spin = Math.random() * 720 - 360;
  const colors = ['bg-emerald-400', 'bg-emerald-500', 'bg-emerald-600', 'bg-yellow-300', 'bg-pink-300', 'bg-purple-400', 'bg-orange-400', 'bg-red-400', 'bg-blue-400', 'bg-indigo-400'];
  const size = Math.random() > 0.7 ? '12px' : '8px';
  
  return (
    <motion.div
      initial={{ opacity: 1, x: startX, y: startY, rotate: 0, scale: 1 }}
      animate={{ opacity: 0, x: startX + randomX, y: randomY, rotate: spin, scale: 0 }}
      transition={{ duration: randomDuration, delay: delay * 0.02, ease: "easeIn" }}
      className="fixed pointer-events-none rounded-full"
      style={{ 
        width: size, 
        height: size,
        zIndex: 9999
      }}
    >
      <div className={`w-full h-full rounded-full ${colors[index % colors.length]}`} />
    </motion.div>
  );
};

// Flower blossom component - enhanced
const Blossom: React.FC<{ delay: number; index: number }> = ({ delay, index }) => {
  const startX = Math.random() * window.innerWidth;
  const startY = Math.random() * window.innerHeight * 0.2 - 80;
  const randomX = (Math.random() - 0.5) * 500;
  const randomY = window.innerHeight + 100;
  const randomDuration = 4 + Math.random() * 2;
  const spin = Math.random() * 360;
  const flowers = ['🌸', '🌺', '🌼', '🌻', '🌷', '💐', '🌹', '🏵️'];
  const size = Math.random() > 0.6 ? '2xl' : Math.random() > 0.3 ? '3xl' : 'xl';
  
  return (
    <motion.div
      initial={{ opacity: 1, x: startX, y: startY, rotate: 0, scale: 1 }}
      animate={{ opacity: 0, x: startX + randomX, y: randomY, rotate: spin + 360, scale: 0.3 }}
      transition={{ duration: randomDuration, delay: delay * 0.03, ease: "easeIn" }}
      className={`fixed pointer-events-none text-${size}`}
      style={{ zIndex: 9999 }}
    >
      {flowers[index % flowers.length]}
    </motion.div>
  );
};

// Sparkle effect component
const Sparkle: React.FC<{ delay: number }> = ({ delay }) => {
  const startX = Math.random() * window.innerWidth;
  const startY = Math.random() * window.innerHeight * 0.4;
  const duration = 2 + Math.random() * 1.5;
  
  return (
    <motion.div
      initial={{ opacity: 1, x: startX, y: startY, scale: 1 }}
      animate={{ opacity: 0, y: startY + 300, scale: 0 }}
      transition={{ duration, delay, ease: "easeOut" }}
      className="fixed pointer-events-none"
      style={{ zIndex: 9999 }}
    >
      ✨
    </motion.div>
  );
};

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, image, onReset, language }) => {
  const t = translations[language] || translations.English;
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const isHealthy = result.diseaseName.toLowerCase().includes('healthy');
  const confidencePercent = Math.round(result.confidence * 100);

  const handleSpeak = async () => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    
    const labels = t.results.reportLabels;
    const structuredText = `
      ${labels.disease}: ${result.diseaseName}.
      ${labels.description}: ${result.description}.
      ${labels.cause}: ${result.structuredInfo?.cause || 'Environmental factors'}.
      ${labels.spread}: ${result.structuredInfo?.spread || 'Varies by condition'}.
      ${labels.prevention}: ${result.structuredInfo?.prevention || 'Maintain good hygiene'}.
      ${labels.treatment}: ${result.treatmentSteps.join('. ')}.
    `;

    try {
      await speakText(structuredText, language);
    } catch (err) {
      console.error("TTS Error:", err);
    } finally {
      setIsSpeaking(false);
    }
  };

  return (
    <>
      {isHealthy && (
        <>
          {/* Massive confetti burst */}
          {Array.from({ length: 150 }).map((_, i) => (
            <ConfettiParticle key={`confetti-${i}`} delay={i} index={i} />
          ))}
          {/* Abundant flower blossoms */}
          {Array.from({ length: 80 }).map((_, i) => (
            <Blossom key={`blossom-${i}`} delay={i} index={i} />
          ))}
          {/* Sparkle effects */}
          {Array.from({ length: 60 }).map((_, i) => (
            <Sparkle key={`sparkle-${i}`} delay={i * 0.04} />
          ))}
        </>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 p-6"
      >
        {isHealthy ? (
          // Healthy plant celebration view
          <div className="lg:col-span-2 flex flex-col items-center justify-center py-20 space-y-8">
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative"
            >
              <div className="absolute inset-0 bg-emerald-400 rounded-full blur-3xl opacity-20 animate-pulse" />
              <CheckCircle2 className="w-24 h-24 text-emerald-500 relative z-10" />
            </motion.div>

            <div className="text-center space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-6xl font-bold text-emerald-600"
              >
                {t.results.healthy ? t.results.healthy : 'Plant is Healthy!'}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-zinc-600 max-w-2xl"
              >
                Great news! Your {result.diseaseName.toLowerCase()} is in excellent condition.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="text-6xl"
              >
                🎉 🌿 🌱
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl">
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <Sparkles className="w-6 h-6 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-emerald-900">Perfect Health</h3>
                <p className="text-sm text-emerald-700">{confidencePercent}% confidence</p>
              </div>
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-emerald-900">No Issues</h3>
                <p className="text-sm text-emerald-700">Plant is thriving</p>
              </div>
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <Sparkles className="w-6 h-6 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-emerald-900">Keep Caring</h3>
                <p className="text-sm text-emerald-700">Maintain good habits</p>
              </div>
            </div>

            <motion.button
              onClick={onReset}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 py-4 px-8 rounded-xl bg-emerald-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-lg"
            >
              <RefreshCcw className="w-5 h-5" />
              Scan Another Plant
            </motion.button>
          </div>
        ) : (
          // Disease detected view (original)
          <>
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-sm bg-white">
                <img src={image} alt="Analyzed plant" className="w-full aspect-square object-cover" />
                <div className="p-4 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Input Image (224x224)</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-medium text-emerald-600">Analyzed</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={onReset}
                  className="py-4 px-6 rounded-xl bg-zinc-900 text-white font-medium flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors shadow-lg"
                >
                  <RefreshCcw className="w-5 h-5" />
                  {t.results.tryAnother}
                </button>
                <button
                  onClick={handleSpeak}
                  disabled={isSpeaking}
                  className="py-4 px-6 rounded-xl bg-emerald-600 text-white font-medium flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-lg disabled:opacity-50"
                >
                  {isSpeaking ? <Loader2 className="w-5 h-5 animate-spin" /> : <Volume2 className="w-5 h-5" />}
                  {t.results.listen}
                </button>
              </div>

              {/* YouTube Suggestion */}
              <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-red-600">
                    <Youtube className="w-6 h-6" />
                    <h3 className="font-bold">{t.results.youtube}</h3>
                  </div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Educational</span>
                </div>
                
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-100">
                    <h4 className="text-sm font-bold text-zinc-800 line-clamp-2">
                      How to treat {result.diseaseName} plant disease
                    </h4>
                    <p className="text-xs text-zinc-500 mt-1">
                      Watch this video to understand prevention and treatment methods.
                    </p>
                  </div>

                  <div className="aspect-video rounded-xl overflow-hidden bg-black border border-zinc-200 shadow-inner group relative">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(`How to treat ${result.diseaseName} plant disease`)}`}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>
                  
                  <a 
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`How to treat ${result.diseaseName} plant disease`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-red-200 text-red-600 text-sm font-bold hover:bg-red-50 transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                    Open in YouTube
                  </a>
                  
                  <p className="text-[10px] text-zinc-400 text-center italic">
                    {t.results.youtubeSub} {result.diseaseName}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <header className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-amber-500" />
                  <span className="text-amber-600 font-semibold">
                    {t.results.detected}
                  </span>
                </div>
                <h2 className="text-4xl font-bold tracking-tight text-zinc-900">{result.diseaseName}</h2>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${confidencePercent}%` }}
                      className="h-full bg-amber-500"
                    />
                  </div>
                  <span className="text-sm font-mono font-bold text-zinc-600">{confidencePercent}% {t.results.confidence}</span>
                </div>
              </header>

              <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Cause</h4>
                  <p className="text-xs text-zinc-600 font-medium">{result.structuredInfo?.cause || 'N/A'}</p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Spread</h4>
                  <p className="text-xs text-zinc-600 font-medium">{result.structuredInfo?.spread || 'N/A'}</p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Prevention</h4>
                  <p className="text-xs text-zinc-600 font-medium">{result.structuredInfo?.prevention || 'N/A'}</p>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">{t.results.description}</h3>
                <p className="text-zinc-600 leading-relaxed">{result.description}</p>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">{t.results.treatment}</h3>
                <div className="space-y-3">
                  {result.treatmentSteps.map((step, idx) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-xl bg-white border border-zinc-100 shadow-sm">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs font-bold">
                        {idx + 1}
                      </div>
                      <p className="text-sm text-zinc-700">{step}</p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5" />
                <p className="text-xs text-emerald-800 leading-relaxed">
                  {t.results.disclaimer}
                </p>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </>
  );
};
