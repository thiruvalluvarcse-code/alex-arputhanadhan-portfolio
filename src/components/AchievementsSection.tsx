import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu, FileBadge2, Landmark, Presentation, ShieldCheck } from 'lucide-react';
import { ACHIEVEMENTS, PATENT } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-10 top-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Patent & Achievements"
          title="Intellectual Property & Academic Distinctions"
          subtitle="Published Indian Patent innovation alongside national competitive qualification, IIT Kharagpur teaching assistance, and conference presentations."
        />

        {/* Featured Patent Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="mb-10"
        >
          <TiltCard
            intensity={5}
            glowColor="rgba(56, 189, 248, 0.22)"
            className="p-7 sm:p-10 border border-sky-400/35 bg-gradient-to-br from-navy-800/75 via-navy-950/90 to-obsidian"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/20 border border-sky-400/40 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-sky-300 mb-4">
                  <ShieldCheck className="h-4 w-4 text-sky-400" />
                  <span>{PATENT.status}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-metallic">
                  {PATENT.title}
                </h3>

                <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Published patent registered at the {PATENT.office}, combining mechatronic automation
                  and engineering design for multi-crop agricultural harvesting applications.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Application No.
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold text-sky-300">
                      {PATENT.applicationNo}
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Publication Date
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold text-slate-100">
                      {PATENT.publicationDate}
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Jurisdiction
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold text-slate-100">
                      {PATENT.office}
                    </div>
                  </div>
                </div>
              </div>

              {/* Patent Emblem Visual */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative flex h-48 w-48 items-center justify-center rounded-3xl bg-navy-950/90 border border-sky-400/30 shadow-[0_0_50px_rgba(14,165,233,0.18)]">
                  <div className="absolute inset-3 rounded-2xl border border-dashed border-sky-400/30 animate-spin-slow" />
                  <div className="text-center px-4">
                    <FileBadge2 className="h-12 w-12 text-sky-400 mx-auto mb-2" />
                    <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      Indian Patent
                    </div>
                    <div className="font-display text-sm font-bold text-slate-100 mt-0.5">
                      202441011222 A
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Achievements & Presentations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon =
              item.id === 'gate'
                ? Award
                : item.id === 'iit-kgp'
                ? Landmark
                : item.id.startsWith('conf')
                ? Presentation
                : Cpu;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      {item.metric ? (
                        <span className="rounded-full bg-sky-500/20 border border-sky-400/35 px-3 py-1 font-mono text-xs font-bold text-sky-300">
                          {item.metric}
                        </span>
                      ) : (
                        <span className="rounded-full bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          {item.category}
                        </span>
                      )}
                    </div>

                    <h4 className="font-display text-lg font-bold text-slate-100 leading-snug">
                      {item.title}
                    </h4>

                    {item.organization && (
                      <div className="mt-1 font-mono text-xs text-sky-300">
                        {item.organization}
                      </div>
                    )}

                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
