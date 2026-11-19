import React from 'react';
import { Compass, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Process: React.FC = () => {
  const { processSteps } = portfolioData;

  return (
    <section id="process" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-ink/50">
                // METHODOLOGY & WORKFLOW
              </span>
            </div>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
              The Engineering Process.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-ink/60 font-mono">
            How I transform ambiguous problem statements into production-ready software systems with predictable velocity.
          </p>
        </div>

        {/* 4-Column Step Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="p-6 sm:p-7 rounded-2xl md:rounded-3xl border border-black/[0.08] bg-white/60 hover:bg-white/95 backdrop-blur-sm transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
            >
              <div>
                {/* Step Number Display */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-sans font-bold text-3xl sm:text-4xl text-ink/30 group-hover:text-ink transition-colors">
                    {step.number}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-mint/60 group-hover:bg-accent-mint group-hover:scale-125 transition-all" />
                </div>

                <h3 className="font-sans font-bold text-lg sm:text-xl text-ink mb-3">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-ink/70 leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Sub-steps */}
              <div className="pt-4 border-t border-black/[0.06] space-y-2">
                {step.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-mono text-ink/75">
                    <span className="w-1.5 h-1.5 rounded-full bg-black/30" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
