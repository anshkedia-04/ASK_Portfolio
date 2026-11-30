import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

// Shared switcher for What it does vs Technical description
const ProjectViewToggle: React.FC<{
  viewOption: 'what-it-does' | 'technical';
  onChange: (value: 'what-it-does' | 'technical') => void;
  className?: string;
}> = ({ viewOption, onChange, className = 'mt-5 mb-3' }) => (
  <div className={`flex items-center gap-1.5 p-1 bg-black/[0.04] rounded-xl w-fit ${className}`}>
    <button
      type="button"
      onClick={() => onChange('what-it-does')}
      className={`px-3 py-1 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-all ${
        viewOption === 'what-it-does'
          ? 'bg-white text-ink font-semibold shadow-sm'
          : 'text-ink/60 hover:text-ink'
      }`}
    >
      What it does
    </button>
    <button
      type="button"
      onClick={() => onChange('technical')}
      className={`px-3 py-1 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-all ${
        viewOption === 'technical'
          ? 'bg-white text-ink font-semibold shadow-sm'
          : 'text-ink/60 hover:text-ink'
      }`}
    >
      Technical
    </button>
  </div>
);

// Shared footer for project tags and external repository/demo links
const ProjectCardFooter: React.FC<{
  project: ProjectItem;
  compact?: boolean;
}> = ({ project, compact = false }) => (
  <div
    className={`${
      compact ? 'mt-5 pt-4 gap-3' : 'mt-6 pt-5 gap-4'
    } border-t border-black/[0.06] flex items-center justify-between flex-wrap`}
  >
    <div className="flex flex-wrap gap-1.5">
      {project.tags.slice(0, 3).map((tag) => (
        <span
          key={tag}
          className={`${
            compact ? 'px-2 text-[10px] text-ink/65' : 'px-2.5 text-[11px] text-ink/70'
          } py-0.5 rounded-md font-mono bg-black/[0.04]`}
        >
          {tag}
        </span>
      ))}
      {project.tags.length > 3 && (
        <span
          className={`${
            compact ? 'px-1.5 text-[10px]' : 'px-2 text-[11px]'
          } py-0.5 rounded-md font-mono text-ink/50`}
        >
          +{project.tags.length - 3}
        </span>
      )}
    </div>

    <div className={`flex items-center ${compact ? 'gap-2' : 'gap-3'}`}>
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
);

// Individual Project Card with 2-option switcher
const ProjectCard: React.FC<{
  project: ProjectItem;
  index: number;
  onOpenModal: (project: ProjectItem) => void;
}> = ({ project, index, onOpenModal }) => {
  const [viewOption, setViewOption] = useState<'what-it-does' | 'technical'>('what-it-does');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative flex flex-col rounded-2xl md:rounded-3xl border border-black/[0.08] bg-white/70 backdrop-blur-md overflow-hidden hover:border-black/20 hover:shadow-xl transition-all duration-300"
    >
      {/* Image Container with zoom effect */}
      <div
        onClick={() => onOpenModal(project)}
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
                onClick={() => onOpenModal(project)}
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
              onClick={() => onOpenModal(project)}
              className="p-2 rounded-xl border border-black/[0.08] hover:bg-black hover:text-white transition-all text-ink/70"
              title="View Full Case Study"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* 2 Options Switcher: What it does (Default) vs Technical */}
          <ProjectViewToggle viewOption={viewOption} onChange={setViewOption} />

          {/* Description Paragraph (earlier format) */}
          <p className="text-sm text-ink/75 leading-relaxed min-h-[4.5rem]">
            {viewOption === 'what-it-does' ? project.laymanDescription : project.technicalDescription}
          </p>
        </div>

        {/* Footer: Tags & External Links */}
        <ProjectCardFooter project={project} />
      </div>
    </motion.div>
  );
};

// Compact Card for Minor / Prototype Projects
const MinorProjectCard: React.FC<{
  project: ProjectItem;
  index: number;
  onOpenModal: (project: ProjectItem) => void;
}> = ({ project, index, onOpenModal }) => {
  const [viewOption, setViewOption] = useState<'what-it-does' | 'technical'>('what-it-does');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="group flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white/60 backdrop-blur-sm p-5 sm:p-6 hover:bg-white/85 hover:border-black/20 hover:shadow-lg transition-all duration-300"
    >
      <div>
        {/* Top Row: Thumbnail + Header + Quick Link */}
        <div className="flex items-start gap-4">
          <div
            onClick={() => onOpenModal(project)}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-black/[0.08] bg-black/5 flex-shrink-0 cursor-pointer"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider bg-black/[0.06] text-ink/70 font-semibold">
                  Minor
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider bg-black/[0.04] text-ink/60">
                  {project.category}
                </span>
              </div>
              <button
                onClick={() => onOpenModal(project)}
                className="p-1.5 rounded-lg border border-black/[0.08] hover:bg-black hover:text-white transition-all text-ink/70 flex-shrink-0"
                title="View Details"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <h4
              onClick={() => onOpenModal(project)}
              className="font-sans font-bold text-lg sm:text-xl text-ink tracking-tight cursor-pointer hover:text-ink/80 transition-colors mt-1.5"
            >
              {project.title}
            </h4>
            <p className="text-xs text-ink/60 font-medium truncate">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Metric Pill */}
        <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/[0.03] border border-black/[0.05] text-[11px] font-mono text-ink/80">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-mint flex-shrink-0" />
          <span>{project.metrics}</span>
        </div>

        {/* 2 Options Switcher */}
        <ProjectViewToggle viewOption={viewOption} onChange={setViewOption} className="mt-4 mb-2.5" />

        {/* Concise Description */}
        <p className="text-xs sm:text-sm text-ink/70 leading-relaxed line-clamp-3">
          {viewOption === 'what-it-does' ? project.laymanDescription : project.technicalDescription}
        </p>
      </div>

      {/* Compact Footer */}
      <ProjectCardFooter project={project} compact />
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  const { projects } = portfolioData;
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const majorProjects = projects.filter((p) => !p.isMinor);
  const minorProjects = projects.filter((p) => p.isMinor);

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
            Explore key AI systems with direct toggles between project functionality and technical architecture.
          </p>
        </div>

        {/* Major Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {majorProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpenModal={(p) => setActiveModalProject(p)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Minor Projects & Utility Builds */}
        {minorProjects.length > 0 && (
          <div className="mt-16 pt-12 border-t border-black/[0.06]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-ink/50">
                  // MINOR PROJECTS & HCI PROTOTYPES
                </span>
                <h3 className="font-sans font-bold text-xl sm:text-2xl tracking-tight text-ink mt-1.5">
                  Minor & Utility Builds.
                </h3>
              </div>
              <p className="max-w-sm text-xs font-mono text-ink/55">
                Compact computer vision utilities and touchless human-computer interaction experiments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {minorProjects.map((project, index) => (
                <MinorProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpenModal={(p) => setActiveModalProject(p)}
                />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Deep Dive Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
