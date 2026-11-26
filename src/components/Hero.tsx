import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Interactive Animated Counter Component
const AnimatedCounter: React.FC<{ value: string; duration?: number }> = ({ value, duration = 1.5 }) => {
  // Extract number and suffix (e.g., "8+" -> 8 and "+")
  const numericMatch = value.match(/\d+/);
  const targetNumber = numericMatch ? parseInt(numericMatch[0], 10) : 0;
  const suffix = value.replace(/\d+/, '');

  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      // easeOutExpo easing curve
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * targetNumber));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(targetNumber);
      }
    };

    window.requestAnimationFrame(step);
  }, [targetNumber, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

export const Hero: React.FC = () => {
  const { personal, heroMetrics } = portfolioData;

  return (
    <section id="hero" className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-24 md:pt-28 pb-8">
      {/* Background Subtle Gradient Mesh / Glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-gradient-to-br from-accent-lavender/25 via-accent-mint/20 to-accent-cyan/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-1/4 w-[350px] h-[350px] bg-gradient-to-tr from-accent-mint/15 to-transparent rounded-full blur-2xl pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Subtitle, and Metrics Grid (7 Cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col z-10 pt-4 md:pt-8">
            
            {/* Top Badge: Replicating subtle editorial context */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-ink/60"
            >
              <span className="w-2 h-2 rounded-full bg-accent-mint animate-pulse" />
              <span>{personal.statusBadge}</span>
            </motion.div>

            {/* Massive Hero Typography - Exactly as reference: "Hello, / I'm Lena Park" */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-6"
            >
              <h1 className="font-sans font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-tight leading-[0.95] text-ink">
                Hello,
              </h1>
              <h2 className="font-sans font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight leading-[1] text-ink pl-6 sm:pl-12 md:pl-20 mt-1">
                I'm <span className="relative inline-block">{personal.name}</span>
              </h2>
            </motion.div>

            {/* Subtitle / Role Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="pl-6 sm:pl-12 md:pl-20 mb-12 max-w-2xl space-y-2.5"
            >
              <p className="text-sm sm:text-base md:text-lg font-semibold text-ink tracking-tight">
                {personal.role}
              </p>
              <p className="text-base sm:text-lg md:text-xl font-normal text-ink/80 leading-relaxed max-w-xl">
                {personal.headlineTagline}
              </p>
            </motion.div>

            {/* Metrics & Impact Section with Architectural Schematic Vector Lines */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative mt-2"
            >
              {/* Architectural Thin Schematic Polyline - SVG */}
              <div className="absolute inset-0 pointer-events-none -z-10 hidden sm:block">
                <svg className="w-full h-full" viewBox="0 0 600 240" fill="none">
                  {/* Subtle polygon lines matching reference schematic */}
                  <path
                    d="M 20 80 L 110 80 L 150 140 L 320 140 L 380 70 L 590 70"
                    stroke="#D4D4CE"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                    fill="none"
                  />
                  <path
                    d="M 150 140 L 230 190 L 450 190"
                    stroke="#D4D4CE"
                    strokeWidth="1"
                    fill="none"
                  />
                  {/* Small schematic nodal dots */}
                  <circle cx="150" cy="140" r="3" fill="#76E2B3" />
                  <circle cx="380" cy="70" r="3" fill="#C9B6FD" />
                  <circle cx="230" cy="190" r="2.5" fill="#72DCF0" />
                </svg>
              </div>

              {/* 2-Column Metrics Grid matching screenshot layout */}
              <div className="grid grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-10 max-w-lg">
                
                {/* Metric 1: 8+ IMPACT INITIATIVES LED */}
                {heroMetrics[0] && (
                  <div className="flex flex-col group">
                    <span className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-ink tracking-tight">
                      <AnimatedCounter value={heroMetrics[0].value} />
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-ink/75 mt-2 leading-snug">
                      {heroMetrics[0].label}
                    </span>
                  </div>
                )}

                {/* Metric 2: 25+ DESIGN SPRINTS / DELIVERIES */}
                {heroMetrics[1] && (
                  <div className="flex flex-col group">
                    <span className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-ink tracking-tight">
                      <AnimatedCounter value={heroMetrics[1].value} />
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-ink/75 mt-2 leading-snug">
                      {heroMetrics[1].label}
                    </span>
                  </div>
                )}

                {/* Metric 3: 3 CREATIVE EXCELLENCE AWARDS */}
                {heroMetrics[2] && (
                  <div className="flex flex-col group col-span-2 sm:col-span-1">
                    <span className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-ink tracking-tight">
                      <AnimatedCounter value={heroMetrics[2].value} />
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-ink/75 mt-2 leading-snug">
                      {heroMetrics[2].label}
                    </span>
                  </div>
                )}

              </div>
            </motion.div>

          </div>

          {/* Right Column: Hero Visual Portrait with Frosted Gradient Aura Card (5 Cols on desktop) */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative w-full max-w-[420px] sm:max-w-[460px] aspect-[4/5] flex items-center justify-center"
            >
              {/* Geometric Frame / Holographic Aura Card Behind Subject */}
              <div className="absolute inset-4 sm:inset-6 rounded-2xl md:rounded-3xl hero-glow-card border border-white/60 p-6 flex flex-col justify-between overflow-hidden">
                {/* Iridescent shimmer overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-mint/30 via-accent-lavender/35 to-accent-cyan/25 backdrop-blur-xl" />
                
                {/* Delicate interior border card frame */}
                <div className="relative w-full h-full border border-black/[0.06] rounded-xl flex flex-col justify-between p-4 pointer-events-none">
                  <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-ink/40">
                    <span>SYS.PORTFOLIO</span>
                    <span>v2.5</span>
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink/40 text-right">
                    <span>{personal.location}</span>
                  </div>
                </div>
              </div>

              {/* Portrait Subject Image */}
              <div className="relative z-10 w-full h-full flex items-end justify-center pointer-events-none select-none">
                <img
                  src={personal.avatarImage}
                  alt={personal.name}
                  className="w-auto h-auto max-h-[112%] object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.22)]"
                  loading="eager"
                />
              </div>

              {/* Subtle floating interactive micro-badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-2 -left-2 sm:left-2 z-20 glass-panel px-4 py-2 rounded-xl flex items-center gap-2.5 shadow-lg border border-black/5"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-accent-mint animate-ping" />
                <span className="text-xs font-medium text-ink tracking-wide">Available for Work</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Bottom Cues Bar matching the reference: "Scroll down" & "Discover More ↓" */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-8 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-ink/60">
        <a href="#about" className="hover:text-ink transition-colors flex items-center gap-1.5 group">
          <span>Scroll down</span>
        </a>

        <a
          href="#about"
          className="flex flex-col items-center gap-1 hover:text-ink transition-colors group"
        >
          <span className="flex items-center gap-1">
            Discover More
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </span>
          {/* Animated dot indicator matching reference */}
          <span className="w-1.5 h-1.5 rounded-full bg-ink/70 group-hover:bg-accent-mint transition-colors animate-bounce" />
        </a>
      </div>
    </section>
  );
};
