import React from 'react';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-black/[0.08] bg-[#F5F5F3] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs font-mono text-ink/60">
          <span className="font-sans font-bold text-sm text-ink tracking-tight">
            {personal.name}
          </span>
          <span>{personal.copyrightYear} • All Rights Reserved.</span>
          <span className="hidden md:inline">Designed & Engineered with Precision.</span>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white/70 hover:bg-white text-xs font-mono uppercase tracking-wider text-ink/75 hover:text-ink transition-all shadow-sm"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
};
