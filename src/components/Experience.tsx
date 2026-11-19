import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Award, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const { experiences, education, certifications } = portfolioData;

  return (
    <section id="experience" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-ink/50">
            // CAREER TIMELINE & CREDENTIALS
          </span>
          <div className="h-[1px] flex-1 bg-black/[0.08]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Work Experience Timeline (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-5 h-5 text-ink/70" />
              <h2 className="font-sans font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                Work Experience.
              </h2>
            </div>

            <div className="relative pl-6 sm:pl-8 space-y-12 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-[2px] before:bg-black/[0.08]">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline Node Point */}
                  <div className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-4 h-4 rounded-full border-2 border-[#F5F5F3] bg-ink group-hover:bg-accent-mint transition-colors shadow-sm" />

                  {/* Card Content */}
                  <div className="p-6 sm:p-7 rounded-2xl border border-black/[0.08] bg-white/60 hover:bg-white/90 backdrop-blur-sm transition-all duration-300 hover:shadow-md">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-sans font-bold text-lg sm:text-xl text-ink">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-ink/80 mt-0.5">
                          {exp.company}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-mono text-ink/50">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-ink/75 leading-relaxed">
                      {exp.description.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-mint mt-2 flex-shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="mt-5 pt-4 border-t border-black/[0.06] flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-black/[0.04] text-ink/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Certifications (5 Cols) */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Education Block */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="w-5 h-5 text-ink/70" />
                <h2 className="font-sans font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                  Education.
                </h2>
              </div>

              <div className="space-y-6">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-6 sm:p-7 rounded-2xl border border-black/[0.08] bg-white/60 hover:bg-white/90 backdrop-blur-sm transition-all shadow-sm"
                  >
                    <div className="text-xs font-mono uppercase tracking-wider text-ink/50 mb-2 flex items-center justify-between">
                      <span>{edu.period}</span>
                      {edu.grade && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-accent-mint/20 text-ink border border-accent-mint/40">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                    <h3 className="font-sans font-bold text-lg text-ink">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-ink/70 mt-1">
                      {edu.institution} • {edu.location}
                    </p>

                    {edu.achievements && edu.achievements.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-black/[0.06] space-y-1.5">
                        {edu.achievements.map((ach, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-ink/75">
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent-mint flex-shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Block */}
            {certifications && certifications.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <ShieldCheck className="w-5 h-5 text-accent-mint" />
                  <h3 className="font-sans font-bold text-xl text-ink tracking-tight">
                    Industry Certifications.
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-4 rounded-xl border border-black/[0.08] bg-white/70 hover:bg-white transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-black/[0.04] text-ink group-hover:bg-accent-mint/20 transition-colors">
                          <Award className="w-4 h-4 text-ink" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-semibold text-ink leading-snug">
                            {cert.title}
                          </h4>
                          <span className="text-[11px] font-mono text-ink/50">
                            {cert.issuer}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-ink/40">
                        {cert.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recruiter Callout Card */}
            <div className="p-6 rounded-2xl border border-accent-mint/40 bg-gradient-to-br from-accent-mint/10 via-white/50 to-accent-lavender/10 backdrop-blur-md">
              <div className="text-xs font-mono uppercase tracking-wider text-ink/60 mb-2">
                Recruiter Direct Channel
              </div>
              <h4 className="font-sans font-bold text-base text-ink mb-1.5">
                Immediate Full-Time & High-Impact Opportunities
              </h4>
              <p className="text-xs sm:text-sm text-ink/70 leading-relaxed">
                Open for Machine Learning Engineer, AI Systems Architect, and Full-Stack AI roles. Direct outreach welcome at <span className="font-semibold text-ink">anshkedia.04@gmail.com</span>.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
