import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpenCheck, Check, Copy, FileText, Users } from 'lucide-react';
import { PUBLICATIONS } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

export const PublicationsSection: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [yearFilter, setYearFilter] = useState<string>('ALL');

  const years = ['ALL', '2023', '2022', '2015'];
  const filtered =
    yearFilter === 'ALL'
      ? PUBLICATIONS
      : PUBLICATIONS.filter((pub) => pub.year === yearFilter);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section id="publications" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-10 top-1/3 h-96 w-96 rounded-full bg-sky-500/8 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            index="05"
            eyebrow="Journal Publications"
            title="Peer-Reviewed Research Output"
            subtitle="Published journal articles spanning drop-in alternative refrigerants, building wall thermal performance, cycle simulation, and thermoelastic cooling."
          />

          {/* Year Filter */}
          <div className="flex items-center gap-2 self-start md:mb-16 glass-panel p-1.5 rounded-xl">
            {years.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setYearFilter(yr)}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all ${
                  yearFilter === yr
                    ? 'bg-sky-500/25 text-sky-200 border border-sky-400/40 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((pub, idx) => (
            <motion.div
              key={pub.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 border border-sky-400/30 font-mono text-xs font-bold text-sky-300">
                        {pub.index}
                      </span>
                      <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1 font-mono text-[11px] text-slate-300">
                        {pub.focusTag}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-sky-400 bg-sky-500/10 border border-sky-400/25 px-3 py-1 rounded-full">
                      {pub.year}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100 leading-snug">
                    {pub.title}
                  </h3>

                  <div className="mt-4 flex items-start gap-2 text-sm text-slate-300">
                    <Users className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{pub.authors}</span>
                  </div>

                  <div className="mt-3 flex items-start gap-2 text-sm text-sky-300/90 font-medium">
                    <BookOpenCheck className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{pub.journal}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <FileText className="h-3.5 w-3.5 text-slate-500" />
                    <span>{pub.citationMeta}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(pub.id, pub.fullCitation)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 hover:bg-sky-500/15 border border-white/10 hover:border-sky-400/40 px-3 py-1.5 font-mono text-[11px] text-slate-300 hover:text-sky-200 transition-all"
                  >
                    {copiedId === pub.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Citation Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-sky-400" />
                        <span>Copy Citation</span>
                      </>
                    )}
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
