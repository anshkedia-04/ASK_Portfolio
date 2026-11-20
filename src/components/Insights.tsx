import React from 'react';
import { ArrowUpRight, FileText, BookOpen, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Insights: React.FC = () => {
  const { insights } = portfolioData;

  return (
    <section id="insights" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-ink/50">
                // RESEARCH PAPERS & TECHNICAL WRITING
              </span>
            </div>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
              Papers & Insights.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-ink/60 font-mono">
            Authored research publications, system evaluations, and engineering insights across RAG and Computer Vision.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {insights.map((item) => (
            <div
              key={item.id}
              className={`p-6 sm:p-8 rounded-2xl md:rounded-3xl border transition-all duration-300 flex flex-col justify-between group ${
                item.isPaper
                  ? 'border-accent-mint/40 bg-gradient-to-b from-white to-white/70 shadow-sm hover:shadow-xl hover:border-accent-mint'
                  : 'border-black/[0.08] bg-white/60 hover:bg-white/95 backdrop-blur-sm hover:shadow-lg'
              }`}
            >
              <div>
                {/* Top Badge & Metadata */}
                <div className="flex items-center justify-between text-xs font-mono text-ink/50 mb-5">
                  <span className={`uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md text-[10px] ${
                    item.isPaper
                      ? 'bg-accent-mint/20 text-ink border border-accent-mint/50'
                      : 'bg-black/[0.04] text-ink/60'
                  }`}>
                    {item.isPaper ? '📄 RESEARCH PAPER' : item.category}
                  </span>
                  <span>{item.date}</span>
                </div>

                {/* Title */}
                <h3 className="font-sans font-bold text-lg sm:text-xl text-ink tracking-tight group-hover:text-ink/80 transition-colors mb-3 leading-snug">
                  {item.title}
                </h3>

                {/* Excerpt / Abstract */}
                <p className="text-xs sm:text-sm text-ink/70 leading-relaxed mb-6">
                  {item.excerpt}
                </p>
              </div>

              {/* Card Footer with PDF or Link trigger */}
              <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs font-mono text-ink/60">
                {item.isPaper ? (
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[11px] font-semibold text-accent-mint bg-black px-2 py-0.5 rounded">
                      {item.badge || 'PDF Available Soon'}
                    </span>
                    <span className="flex items-center gap-1.5 text-ink/70 font-medium group-hover:text-ink">
                      <FileText className="w-4 h-4 text-accent-mint" />
                      <span>Paper Summary</span>
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full">
                    <span>{item.readTime}</span>
                    <a
                      href={item.link || '#'}
                      className="flex items-center gap-1 group-hover:text-ink transition-colors font-medium text-ink/75"
                    >
                      <span>Read Note</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
