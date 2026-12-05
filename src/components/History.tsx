import React, { useEffect, useState } from 'react';
import { Clock, ChevronRight } from 'lucide-react';
import { translations } from '../translations';

interface HistoryItem {
  id: number;
  disease_name: string;
  confidence: number;
  timestamp: string;
  image_data: string;
}

interface HistoryProps {
  language: string;
}

export const History: React.FC<HistoryProps> = ({ language }) => {
  const t = translations[language] || translations.English;
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    fetch('/api/history')
      .then(res => res.json())
      .then(data => setHistory(data))
      .catch(err => console.error("History fetch error:", err));
  }, []);

  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 space-y-6">
      <div className="flex items-center justify-between px-4">
        <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-zinc-400" />
          {t.history.title}
        </h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
        {history.map((item) => (
          <div key={item.id} className="group bg-white rounded-xl border border-zinc-200 overflow-hidden hover:shadow-md transition-all">
            <div className="aspect-video relative overflow-hidden">
              <img src={item.image_data} alt={item.disease_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-2 right-2 px-2 py-1 rounded bg-black/60 backdrop-blur-sm text-[10px] font-bold text-white uppercase">
                {Math.round(item.confidence * 100)}% {t.history.match}
              </div>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-bold text-zinc-900 truncate">{item.disease_name}</h4>
              <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">
                {new Date(item.timestamp).toLocaleDateString()} • {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
