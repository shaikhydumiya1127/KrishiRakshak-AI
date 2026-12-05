import React from 'react';
import { Camera, Cpu, FileCheck2, ShieldPlus, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { getSectionCopy } from '../sectionContent';

interface HowItWorksSectionProps {
  language: string;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ language }) => {
  const copy = getSectionCopy(language).howItWorks;

  const steps = [
    {
      icon: Camera,
      title: `${copy.stepLabel} 1`,
      detail: copy.steps[0]
    },
    {
      icon: Cpu,
      title: `${copy.stepLabel} 2`,
      detail: copy.steps[1]
    },
    {
      icon: FileCheck2,
      title: `${copy.stepLabel} 3`,
      detail: copy.steps[2]
    },
    {
      icon: ShieldPlus,
      title: `${copy.stepLabel} 4`,
      detail: copy.steps[3]
    },
    {
      icon: Volume2,
      title: `${copy.stepLabel} 5`,
      detail: copy.steps[4]
    }
  ];

  return (
    <section id="how-it-works" className="scroll-mt-36 space-y-6">
      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider">
          {copy.badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">{copy.title}</h2>
        <p className="text-zinc-500 max-w-3xl">{copy.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {steps.map((step, index) => (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -5, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, delay: index * 0.06 }}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <step.icon className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-800 uppercase tracking-wider">{step.title}</h3>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{step.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
