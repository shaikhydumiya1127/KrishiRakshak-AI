import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Bot, User, Volume2, VolumeX, Mic, MicOff, Loader2 } from 'lucide-react';
import { chatWithAssistant, speakText } from '../services/gemini';
import { translations } from '../translations';
import Markdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatbotProps {
  language: string;
}

export const Chatbot: React.FC<ChatbotProps> = ({ language }) => {
  const t = translations[language] || translations.English;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showHint, setShowHint] = useState(() => !localStorage.getItem('krishirakshak_ai_chat_hint_seen'));
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      if (showHint) {
        setShowHint(false);
        localStorage.setItem('krishirakshak_ai_chat_hint_seen', '1');
      }
    }
  }, [isOpen, showHint]);

  const handleSend = async (text?: string) => {
    const messageToSend = text || input.trim();
    if (!messageToSend || isLoading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: messageToSend }]);
    setIsLoading(true);

    try {
      const response = await chatWithAssistant(messageToSend, messages, language);
      const assistantMsg = response || "I'm sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMsg }]);

      if (!isOpen) {
        setUnreadCount(prev => prev + 1);
      }
      
      if (isVoiceEnabled) {
        await speakText(assistantMsg, language);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: t.chat.error }]);
    } finally {
      setIsLoading(false);
    }
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = getLangCode(language);
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      if (event.error === 'not-allowed') {
        alert("Microphone access was denied. Please enable microphone permissions in your browser settings to use voice input.");
      } else {
        alert(`Speech recognition error: ${event.error}`);
      }
    };
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.start();
  };

  const getLangCode = (lang: string) => {
    const codes: Record<string, string> = {
      English: 'en-US',
      Hindi: 'hi-IN',
      Telugu: 'te-IN',
      Tamil: 'ta-IN',
      Kannada: 'kn-IN',
      Bengali: 'bn-IN',
      Malayalam: 'ml-IN',
      Urdu: 'ur-PK',
      Marathi: 'mr-IN',
      Gujarati: 'gu-IN',
      Punjabi: 'pa-IN'
    };
    return codes[lang] || 'en-US';
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-[380px] h-[600px] bg-white rounded-3xl shadow-2xl border border-zinc-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-emerald-600 p-5 flex items-center justify-between text-white shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-none">{t.chat.title}</h3>
                  <span className="text-[10px] text-emerald-100 flex items-center gap-1 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                    Online & Ready
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  title={isVoiceEnabled ? "Disable Voice" : "Enable Voice"}
                >
                  {isVoiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </button>
                <button onClick={() => setIsOpen(false)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-6 bg-zinc-50/50">
              {messages.length === 0 && (
                <div className="text-center text-zinc-400 mt-20 space-y-4 px-6">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm mx-auto flex items-center justify-center">
                    <Bot className="w-8 h-8 text-emerald-600 opacity-40" />
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{t.chat.placeholder}</p>
                </div>
              )}
              
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
                      msg.role === 'user' ? 'bg-emerald-100 text-emerald-600' : 'bg-white text-zinc-400 border border-zinc-100'
                    }`}>
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-emerald-600 text-white rounded-tr-none' 
                        : 'bg-white text-zinc-800 border border-zinc-100 rounded-tl-none'
                    }`}>
                      <div className="markdown-body prose prose-sm max-w-none">
                        <Markdown>{msg.content}</Markdown>
                      </div>
                      {msg.role === 'assistant' && (
                        <button 
                          onClick={() => speakText(msg.content, language)}
                          className="mt-3 text-zinc-400 hover:text-emerald-600 transition-colors flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Replay
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[85%]">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white border border-zinc-100 flex items-center justify-center shadow-sm">
                      <Bot className="w-4 h-4 text-emerald-600 animate-pulse" />
                    </div>
                    <div className="bg-white border border-zinc-100 p-4 rounded-2xl rounded-tl-none shadow-sm">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-5 bg-white border-t border-zinc-100 space-y-4">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={t.chat.inputPlaceholder}
                    className="w-full bg-zinc-100 border-none rounded-2xl pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                  <button
                    onClick={startListening}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-colors ${
                      isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'text-zinc-400 hover:bg-zinc-200'
                    }`}
                  >
                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>
                </div>
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="bg-emerald-600 text-white p-3 rounded-2xl hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:scale-100 hover:scale-105 active:scale-95 shadow-lg shadow-emerald-100"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-white chatbot-orb-glow flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group relative"
      >
        <div className="absolute -inset-1 rounded-full border border-emerald-300/50 animate-pulse" />
        <div className="absolute -inset-2 rounded-full border border-emerald-200/40" />
        <MessageCircle className="w-8 h-8 relative z-10" />
        <div className="absolute right-2 top-2 w-2.5 h-2.5 rounded-full bg-emerald-200 border border-emerald-50 animate-pulse" />
        {isListening && (
          <div className="absolute inset-0 rounded-full border-2 border-red-300 animate-ping" />
        )}
        {unreadCount > 0 && !isOpen && (
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center shadow">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {showHint && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            className="absolute bottom-20 right-0 rounded-2xl bg-white border border-zinc-200 shadow-xl px-4 py-2.5 max-w-[220px]"
          >
            <p className="text-xs font-semibold text-zinc-700">Ask in your language</p>
            <p className="text-[11px] text-zinc-500 mt-0.5">Chat, voice, and crop help in one tap.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
