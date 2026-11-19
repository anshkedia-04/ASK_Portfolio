import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowUpRight, CheckCircle2, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About: React.FC = () => {
  const { about, personal } = portfolioData;

  return (
    <section id="about" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-ink/50">
            // {about.sectionHeading}
          </span>
          <div className="h-[1px] flex-1 bg-black/[0.08]" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Big Editorial Statement */}
          <div className="lg:col-span-5">
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.1] text-ink mb-8">
              {about.title}
            </h2>

            <div className="p-6 rounded-2xl glass-panel border border-black/[0.08] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-mint/20 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <Terminal className="w-5 h-5 text-ink/70" />
                <span className="text-xs font-mono uppercase tracking-wider text-ink/70">
                  Engineering Axiom
                </span>
              </div>
              <p className="text-sm font-mono text-ink/80 leading-relaxed italic">
                "Simplicity is prerequisite for reliability. High scalability is achieved not by adding complexity, but by mastering isolation, idempotency, and clean boundaries."
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={personal.resumeUrl}
                download
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-ink text-white text-xs font-medium tracking-wider uppercase hover:bg-black/85 transition-all shadow-md group"
              >
                <FileText className="w-4 h-4 text-accent-mint" />
                <span>Download Resume / CV</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Narrative & Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-6 text-base md:text-lg text-ink/75 leading-relaxed font-normal">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 pt-8 border-t border-black/[0.08]">
              {about.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-black/[0.06] bg-white/40 hover:bg-white/80 transition-colors"
                >
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink/50 mb-1 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-mint" />
                    <span>{item.label}</span>
                  </div>
                  <div className="text-sm font-semibold text-ink">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
