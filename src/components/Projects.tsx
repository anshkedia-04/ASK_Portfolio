import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Sparkles, Cpu } from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const { projects } = portfolioData;
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  return (
    <section id="works" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-ink/50">
                // FEATURED WORKS & CASE STUDIES
              </span>
            </div>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
              Selected Projects.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-ink/60 font-mono">
            Every project detailed in two perspectives: plain English for non-technical teams, and architecture specifics for engineers.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative flex flex-col rounded-2xl md:rounded-3xl border border-black/[0.08] bg-white/70 backdrop-blur-md overflow-hidden hover:border-black/20 hover:shadow-xl transition-all duration-300"
              >
                {/* Image Container with zoom effect */}
                <div
                  onClick={() => setActiveModalProject(project)}
                  className="relative w-full aspect-[16/10] overflow-hidden bg-black/5 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Category Pill Tag */}
                  <div className="absolute top-4 left-4 z-10 glass-pill px-3 py-1 rounded-lg text-[11px] font-mono uppercase tracking-wider text-ink font-semibold">
                    {project.category}
                  </div>

                  {/* Impact Metric Floating Badge */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 glass-panel px-3.5 py-2 rounded-xl flex items-center justify-between text-xs text-ink/90 font-medium">
                    <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-mint" />
                      {project.metrics}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-ink/60">
                      Case Study ↗
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3
                          onClick={() => setActiveModalProject(project)}
                          className="font-sans font-bold text-xl sm:text-2xl text-ink tracking-tight cursor-pointer hover:text-ink/80 transition-colors"
                        >
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-ink/60 mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      {/* Top-Right Quick Link Icon */}
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="p-2 rounded-xl border border-black/[0.08] hover:bg-black hover:text-white transition-all text-ink/70"
                        title="View Full Case Study"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* DUAL DESCRIPTION SECTIONS */}
                    <div className="mt-5 space-y-3">
                      {/* Section 1: In Layman's Terms (Non-Tech) */}
                      <div className="p-3.5 rounded-xl bg-black/[0.025] border border-black/[0.05]">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-ink/60 mb-1.5 font-bold">
                          <Sparkles className="w-3.5 h-3.5 text-accent-mint flex-shrink-0" />
                          <span>1. What It Does (Plain English)</span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink/80 leading-relaxed">
                          {project.laymanDescription}
                        </p>
                      </div>

                      {/* Section 2: Technical Architecture */}
                      <div className="p-3.5 rounded-xl bg-white/80 border border-black/[0.06]">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-ink/60 mb-1.5 font-bold">
                          <Cpu className="w-3.5 h-3.5 text-accent-lavender flex-shrink-0" />
                          <span>2. Technical Architecture & Stack</span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink/75 leading-relaxed font-mono">
                          {project.technicalDescription}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Footer: Tags & External Links */}
                  <div className="mt-6 pt-5 border-t border-black/[0.06] flex items-center justify-between flex-wrap gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-black/[0.04] text-ink/70"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono text-ink/50">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg text-ink/60 hover:text-ink hover:bg-black/5 transition-colors"
                          title="GitHub Source"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg text-ink/60 hover:text-ink hover:bg-black/5 transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Deep Dive Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
