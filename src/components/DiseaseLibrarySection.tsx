import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import { getDiseases, getSectionCopy } from '../sectionContent';

interface DiseaseLibrarySectionProps {
  language: string;
}

export const DiseaseLibrarySection: React.FC<DiseaseLibrarySectionProps> = ({ language }) => {
  const copy = getSectionCopy(language).diseaseLibrary;
  const diseases = getDiseases(language);
  const [query, setQuery] = useState('');

  const filteredDiseases = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return diseases;

    return diseases.filter((disease) => {
      return [disease.name, disease.description, disease.symptoms, disease.treatment]
        .join(' ')
        .toLowerCase()
        .includes(normalized);
    });
  }, [query, diseases]);

  return (
    <section id="disease-library" className="scroll-mt-36 space-y-6">
      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider">
          {copy.badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">{copy.title}</h2>
        <p className="text-zinc-500 max-w-3xl">{copy.subtitle}</p>
      </div>

      <div className="relative max-w-xl">
        <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={copy.searchPlaceholder}
          className="w-full rounded-xl border border-zinc-200 bg-white pl-11 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredDiseases.map((disease, index) => (
          <motion.article
            key={disease.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, delay: index * 0.04 }}
            className="rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            <img src={disease.image} alt={disease.name} className="w-full h-44 object-cover" />
            <div className="p-5 space-y-3">
              <h3 className="font-bold text-lg text-zinc-900">{disease.name}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed"><span className="font-semibold text-zinc-800">{copy.descriptionLabel}: </span>{disease.description}</p>
              <p className="text-sm text-zinc-600 leading-relaxed"><span className="font-semibold text-zinc-800">{copy.symptomsLabel}: </span>{disease.symptoms}</p>
              <p className="text-sm text-zinc-600 leading-relaxed"><span className="font-semibold text-zinc-800">{copy.treatmentLabel}: </span>{disease.treatment}</p>
            </div>
          </motion.article>
        ))}
      </div>

      {filteredDiseases.length === 0 && (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-500">{copy.noResults}</div>
      )}
    </section>
  );
};
