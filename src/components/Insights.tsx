import React from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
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
                // ARCHITECTURAL NOTES & THOUGHTS
              </span>
            </div>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
              Insights & Writing.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-ink/60 font-mono">
            Reflections on high-throughput systems, developer ergonomics, frontend architecture, and type ergonomics.
          </p>
        </div>

        {/* 3-Column Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {insights.map((item) => (
            <a
              key={item.id}
              href={item.link || '#'}
              className="p-6 sm:p-8 rounded-2xl md:rounded-3xl border border-black/[0.08] bg-white/60 hover:bg-white/95 backdrop-blur-sm transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-ink/50 mb-5">
                  <span className="uppercase tracking-wider">{item.category}</span>
                  <span>{item.date}</span>
                </div>

                <h3 className="font-sans font-bold text-lg sm:text-xl text-ink tracking-tight group-hover:text-ink/80 transition-colors mb-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-ink/70 leading-relaxed">
                  {item.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs font-mono text-ink/60">
                <span>{item.readTime}</span>
                <span className="flex items-center gap-1 group-hover:text-ink transition-colors font-medium">
                  Read Note
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
