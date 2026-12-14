import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronDown, Building2, Layers } from 'lucide-react';
import { FDP_PROGRAMMES, FDPItem } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

const CATEGORIES: Array<'All' | FDPItem['category']> = [
  'All',
  'Thermal & Energy',
  'Manufacturing & EV',
  'IP & Research',
  'Pedagogy & Computing',
];

export const FdpSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FDPItem['category']>('All');
  const [expandedSno, setExpandedSno] = useState<number | null>(1);

  const visibleFdps =
    selectedCategory === 'All'
      ? FDP_PROGRAMMES
      : FDP_PROGRAMMES.filter((item) => item.category === selectedCategory);

  return (
    <section id="fdp" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="FDP & Workshops"
          title="Faculty Development Programmes (10)"
          subtitle="Continuous academic and technical upskilling across Patent Drafting, Renewable Energy, Electric Vehicles, Additive Manufacturing, NEP 2020, ATAL Manufacturing, Blockchain, OBE, and MATLAB EXPO."
        />

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-mono text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-sky-500/20 text-sky-200 border border-sky-400/45 shadow-[0_0_20px_rgba(56,189,248,0.18)]'
                  : 'glass-panel text-slate-400 hover:text-slate-200 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Expandable Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {visibleFdps.map((fdp, idx) => {
              const isExpanded = expandedSno === fdp.sno;
              return (
                <motion.div
                  key={fdp.sno}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  className="glass-panel glass-panel-hover rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedSno(isExpanded ? null : fdp.sno)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 font-mono text-xs font-bold text-sky-300">
                        {String(fdp.sno).padStart(2, '0')}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                            {fdp.category}
                          </span>
                          <span className="text-slate-600">•</span>
                          <span className="font-mono text-[11px] text-slate-400">{fdp.year}</span>
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-semibold text-slate-100 leading-snug">
                          {fdp.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-400">{fdp.institute}</p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 mt-1 ${
                        isExpanded ? 'rotate-180 text-sky-400' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/10 bg-white/[0.02] flex flex-col gap-2 text-xs sm:text-sm text-slate-300">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-sky-400 shrink-0" />
                            <span>
                              <strong className="text-slate-200 font-medium">Organizing Institute:</strong>{' '}
                              {fdp.institute}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-sky-400 shrink-0" />
                            <span>
                              <strong className="text-slate-200 font-medium">Duration:</strong>{' '}
                              {fdp.duration}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Layers className="h-4 w-4 text-sky-400 shrink-0" />
                            <span>
                              <strong className="text-slate-200 font-medium">Programme Index:</strong>{' '}
                              FDP #{fdp.sno} of 10
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
