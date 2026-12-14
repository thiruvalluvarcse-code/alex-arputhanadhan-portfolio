import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Snowflake, ThermometerSun, Wind } from 'lucide-react';
import { AREAS_OF_INTEREST } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

const ICONS = {
  thermodynamics: Flame,
  'heat-mass-transfer': ThermometerSun,
  rac: Snowflake,
  'thermal-engineering': Wind,
};

export const InterestsSection: React.FC = () => {
  return (
    <section id="interests" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 bottom-10 h-96 w-96 rounded-full bg-sky-500/8 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Areas of Interest"
          title="Core Thermal Engineering Domains"
          subtitle="Specialized teaching and research competencies grounded in thermodynamic principles, heat transport, and refrigeration systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AREAS_OF_INTEREST.map((area, idx) => {
            const Icon = ICONS[area.id as keyof typeof ICONS] || Flame;
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <TiltCard className="p-7 h-full">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <div className="relative flex h-13 w-13 h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-blue-700/20 border border-sky-400/35 text-sky-400">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-widest text-sky-400">
                          {area.code}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
                          {area.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-sky-300/90 mb-2">{area.subtitle}</div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {area.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {area.concepts.map((concept) => (
                      <span
                        key={concept}
                        className="rounded-lg bg-white/5 border border-white/10 px-3 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {concept}
                      </span>
                    ))}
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
