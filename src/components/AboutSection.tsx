import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Factory, FlaskConical, GraduationCap, Sparkles } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';
import { AnimatedCounter } from './ui/AnimatedCounter';

const PROFILE_HIGHLIGHTS = [
  {
    id: 'phd',
    icon: GraduationCap,
    label: 'Ph.D Researcher',
    institution: 'Anna University, Chennai',
    detail: 'Experimental analysis on temperature distribution in evaporative condensers.',
  },
  {
    id: 'me',
    icon: FlaskConical,
    label: 'M.E. Thermal Engineering',
    institution: 'GCE Salem · 79.6% (2015)',
    detail: 'Specialized in refrigerant mixture cycle modelling using CYCLE_D & IMST-ART.',
  },
  {
    id: 'be',
    icon: Award,
    label: 'B.E. Mechanical Engineering',
    institution: 'SSM College of Engineering · 82.25% (2012)',
    detail: 'Undergraduate honors with research into hybrid composite mechanical behavior.',
  },
  {
    id: 'exp',
    icon: BookOpen,
    label: 'Teaching & Research Tenure',
    institution: '3 Yrs Research · 2 Yrs 11 Mos Teaching',
    detail: 'Bridging experimental thermal research at GCE Salem with engineering education at KSRCE.',
  },
];

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'exposure'>('overview');

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-sky-500/8 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering Rigor Meets Academic Innovation"
          subtitle="Dedicated thermal engineering researcher and educator committed to advancing heat transfer systems, sustainable cooling, and engineering pedagogy."
        />

        {/* Animated Counters Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {KEY_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <TiltCard intensity={8} className="p-5 text-center h-full">
                <div className="font-display text-2xl sm:text-3xl font-bold text-metallic">
                  <AnimatedCounter
                    value={metric.value}
                    decimals={metric.decimals}
                    suffix={metric.suffix}
                  />
                </div>
                <div className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {metric.label}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Interactive Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-7 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 bg-sky-500/10 rounded-bl-full blur-xl pointer-events-none" />

              <div className="flex items-center gap-2 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all ${
                    activeTab === 'overview'
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  Research Profile
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('exposure')}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all ${
                    activeTab === 'exposure'
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  Industrial & Mission
                </button>
              </div>

              {activeTab === 'overview' ? (
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-sky-400 font-mono text-xs uppercase tracking-widest">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Academic & Research Statement</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-100 leading-snug">
                    Driven by Thermal Science, Experimental Precision & Continuous Learning
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    With a strong academic foundation from <span className="text-sky-300 font-medium">Anna University, Chennai</span> (Ph.D),{' '}
                    <span className="text-sky-300 font-medium">Government College of Engineering, Salem</span> (M.E. Thermal Engineering – 79.6%),
                    and <span className="text-sky-300 font-medium">SSM College of Engineering</span> (B.E. Mechanical – 82.25%), my work bridges
                    theoretical thermodynamics with real-world thermal systems.
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-sky-500/50 pl-4 italic">
                    “{PROFILE.objective}”
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 text-sky-400 font-mono text-xs uppercase tracking-widest">
                    <Factory className="h-3.5 w-3.5" />
                    <span>Industrial Exposure & Passion</span>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <div className="font-mono text-xs text-sky-400 uppercase tracking-wider">
                      In-Plant Training
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold text-slate-100">
                      Steel Complex Limited – Calicut
                    </div>
                    <p className="mt-1.5 text-sm text-slate-400">
                      Completed in-plant industrial training gaining firsthand exposure to large-scale
                      metallurgical thermal operations and industrial mechanical processes.
                    </p>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Passionate about engineering research and innovation — spanning low-GWP refrigerant
                    drop-in modelling, thermoelastic cooling, building thermophysics, and multi-crop
                    automated agricultural robotics (Published Patent, 2024).
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Highlight Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROFILE_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <TiltCard className="p-6 h-full">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-lg font-semibold text-slate-100">
                          {item.label}
                        </h4>
                        <div className="mt-0.5 font-mono text-xs text-sky-300">
                          {item.institution}
                        </div>
                        <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
