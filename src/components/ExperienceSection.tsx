import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, FlaskConical, Factory, Building2, Clock } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

export const ExperienceSection: React.FC = () => {
  const getIcon = (category: string) => {
    if (category === 'Research') return FlaskConical;
    if (category === 'Teaching') return Briefcase;
    return Factory;
  };

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Academic, Research & Industrial Experience"
          subtitle="Combining three years of institutional research with nearly three years of engineering teaching and hands-on industrial exposure."
        />

        <div className="relative space-y-6 before:absolute before:left-6 md:before:left-8 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-sky-400 before:via-blue-600/60 before:to-transparent">
          {EXPERIENCE.map((exp, idx) => {
            const Icon = getIcon(exp.category);
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Node Marker */}
                <div className="absolute left-1.5 md:left-3.5 top-7 flex h-9 w-9 items-center justify-center rounded-full bg-navy-950 border-2 border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.45)]">
                  <Icon className="h-4 w-4 text-sky-300" />
                </div>

                <TiltCard intensity={6} className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-2.5">
                        {exp.category}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-sm sm:text-base font-medium text-sky-300/90">
                        <Building2 className="h-4 w-4 text-sky-400 shrink-0" />
                        <span>{exp.organization}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start md:self-center rounded-xl bg-white/5 border border-white/10 px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-slate-200">
                      <Clock className="h-4 w-4 text-sky-400" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 border-t border-white/10 pt-4">
                    {exp.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
