import React from 'react';
import { ArrowUp, Flame } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#02040a]/90 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30">
            <Flame className="h-4 w-4 text-sky-400" />
          </div>
          <div>
            <div className="font-display text-sm font-bold tracking-wider text-slate-100">
              {PROFILE.name}
            </div>
            <div className="font-mono text-[11px] text-slate-400">
              M.E. Thermal Engineering · {PROFILE.location}
            </div>
          </div>
        </div>

        <div className="text-center sm:text-right flex flex-col sm:flex-row items-center gap-4">
          <p className="font-mono text-xs text-slate-400">
            © {new Date().getFullYear()} {PROFILE.shortName}. All Rights Reserved.
          </p>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:border-sky-400/50 hover:text-sky-300 transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
