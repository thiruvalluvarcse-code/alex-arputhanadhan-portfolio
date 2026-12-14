import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 75%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.edu-card',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Education"
          title="Academic Trajectory"
          subtitle="Progressive academic excellence culminating in doctoral thermal engineering research at Anna University."
        />

        <div className="relative mt-10">
          {/* Vertical Timeline Conduit */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-slate-800/80 rounded-full overflow-hidden">
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-sky-400 via-blue-500 to-cyan-300 shadow-[0_0_16px_rgba(56,189,248,0.8)]"
            />
          </div>

          <div className="space-y-8 md:space-y-12">
            {EDUCATION.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`edu-card relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 border-2 border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.55)]">
                    <GraduationCap className="h-4 w-4 text-sky-300" />
                  </div>

                  {/* Card Slot */}
                  <div
                    className={`w-full pl-14 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <TiltCard className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                          {item.level}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-sky-400" />
                          {item.year}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-sky-300/90">
                        {item.institution}
                      </p>

                      {item.score && (
                        <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3.5 py-1.5">
                          <Award className="h-4 w-4 text-sky-400" />
                          <span className="font-mono text-xs text-slate-400">Aggregate:</span>
                          <span className="font-mono text-sm font-bold text-white">{item.score}</span>
                        </div>
                      )}

                      {item.status && (
                        <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-500/10 border border-sky-400/25 px-3.5 py-1.5">
                          <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
                          <span className="font-mono text-xs font-semibold text-sky-200">
                            {item.status}
                          </span>
                        </div>
                      )}

                      <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                        {item.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2.5 text-sm text-slate-400">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </TiltCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
