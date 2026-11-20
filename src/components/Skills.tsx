import React from 'react';
import { Database, Cpu, BarChart3, Server, Cloud } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const { skills } = portfolioData;

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Database className="w-5 h-5 text-accent-lavender" />;
      case 1:
        return <Cpu className="w-5 h-5 text-accent-mint" />;
      case 2:
        return <BarChart3 className="w-5 h-5 text-accent-cyan" />;
      case 3:
        return <Server className="w-5 h-5 text-accent-mint" />;
      case 4:
        return <Cloud className="w-5 h-5 text-accent-lavender" />;
      default:
        return <Cpu className="w-5 h-5 text-ink/70" />;
    }
  };

  return (
    <section id="skills" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-ink/50">
                // TECHNICAL ARSENAL
              </span>
            </div>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
              Skills & Stack.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-ink/60 font-mono">
            A production-proven technology stack optimized for reliability, maintainability, and sub-second performance.
          </p>
        </div>

        {/* 5-Category Responsive Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, idx) => (
            <div
              key={category.title}
              className={`p-6 sm:p-7 rounded-2xl md:rounded-3xl border border-black/[0.08] bg-white/60 hover:bg-white/95 backdrop-blur-sm transition-all duration-300 hover:shadow-lg flex flex-col justify-between group ${
                idx === 1 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2.5 rounded-xl bg-black/[0.04] group-hover:bg-black/5 transition-colors">
                    {getCategoryIcon(idx)}
                  </div>
                  <span className="text-[10px] font-mono text-ink/40 uppercase">
                    SYS.0{idx + 1}
                  </span>
                </div>

                <h3 className="font-sans font-bold text-lg text-ink mb-5">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-black/[0.03] group-hover:bg-white border border-black/[0.06] text-ink/80 hover:text-ink hover:border-black/20 hover:scale-[1.02] transition-all cursor-default"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-black/[0.05] flex items-center justify-between text-[11px] font-mono text-ink/40">
                <span>{category.skills.length} Capabilities</span>
                <span className="text-accent-mint font-bold">● Active</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
