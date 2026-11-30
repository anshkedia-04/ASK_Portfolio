import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [modalTab, setModalTab] = useState<'what-it-does' | 'technical'>('what-it-does');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setModalTab('what-it-does');
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#F5F5F3] border border-black/10 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.08] bg-white/70">
          <div className="flex items-center gap-2.5 flex-wrap">
            {project.isMinor && (
              <span className="text-[11px] font-mono uppercase tracking-widest text-ink/70 bg-black/[0.08] px-2.5 py-1 rounded-md font-semibold">
                Minor Project
              </span>
            )}
            <span className="text-[11px] font-mono uppercase tracking-widest text-ink/50 bg-black/[0.05] px-2.5 py-1 rounded-md">
              {project.category}
            </span>
            <span className="text-xs font-semibold text-accent-mint bg-black px-2 py-0.5 rounded">
              {project.metrics}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/10 text-ink/70 hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-6">
          
          {/* Project Image Banner */}
          <div className="relative w-full h-56 sm:h-72 rounded-xl overflow-hidden border border-black/10 bg-black/5">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title & Subtitle */}
          <div>
            <h3 className="font-sans font-bold text-2xl sm:text-3xl text-ink tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base font-medium text-ink/60 mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* 2 Options Switcher */}
          <div>
            <div className="flex items-center gap-2 mb-3 p-1 bg-black/[0.04] rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setModalTab('what-it-does')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                  modalTab === 'what-it-does'
                    ? 'bg-white text-ink font-semibold shadow-sm'
                    : 'text-ink/60 hover:text-ink'
                }`}
              >
                What it does
              </button>
              <button
                type="button"
                onClick={() => setModalTab('technical')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                  modalTab === 'technical'
                    ? 'bg-white text-ink font-semibold shadow-sm'
                    : 'text-ink/60 hover:text-ink'
                }`}
              >
                Technical
              </button>
            </div>

            {/* Description Text */}
            <div className="p-5 rounded-2xl bg-white border border-black/[0.06] shadow-sm">
              <p className={`text-sm sm:text-base leading-relaxed ${
                modalTab === 'technical' ? 'font-mono text-ink/80' : 'text-ink/80'
              }`}>
                {modalTab === 'what-it-does' ? project.laymanDescription : project.technicalDescription}
              </p>
            </div>
          </div>

          {/* Key Deliverables */}
          {project.deliverables && project.deliverables.length > 0 && (
            <div className="pt-4 border-t border-black/[0.08]">
              <h4 className="text-xs font-mono uppercase tracking-widest text-ink/50 mb-3">
                Key Architectural Deliverables
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-ink/80">
                    <CheckCircle2 className="w-4 h-4 text-accent-mint flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="pt-4 border-t border-black/[0.08]">
            <h4 className="text-xs font-mono uppercase tracking-widest text-ink/50 mb-3">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-white border border-black/[0.08] text-ink/80 shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-6 border-t border-black/[0.08] flex flex-wrap gap-4 items-center">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-ink text-white text-xs font-medium tracking-wider uppercase hover:bg-black/85 transition-all flex items-center gap-2"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4 text-accent-mint" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl border border-black/15 bg-white text-ink text-xs font-medium tracking-wider uppercase hover:bg-black/5 transition-all flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
