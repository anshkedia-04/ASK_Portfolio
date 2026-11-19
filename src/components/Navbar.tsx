import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  onOpenCollaborate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCollaborate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['about', 'works', 'process', 'insights', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
      if (window.scrollY < 300) {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'WORKS', href: '#works' },
    { name: 'PROCESS', href: '#process' },
    { name: 'INSIGHTS', href: '#insights' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F5F5F3]/85 backdrop-blur-md py-4 border-b border-black/5 shadow-[0_4px_20px_rgba(0,0,0,0.03)]'
          : 'bg-transparent py-6 md:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left Side: Brand Logo or First Nav Link depending on layout */}
        <div className="flex items-center gap-8 md:gap-12">
          {/* Subtle Mobile Brand Link */}
          <a
            href="#"
            className="md:hidden font-display font-bold text-lg tracking-tight text-ink flex items-center gap-2"
          >
            <span>{portfolioData.personal.firstName}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent-mint inline-block" />
          </a>

          {/* Desktop Nav Links - Exactly matching reference navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase font-medium tracking-[0.2em] transition-all duration-200 relative group ${
                    isActive ? 'text-ink font-semibold' : 'text-ink/65 hover:text-ink'
                  }`}
                >
                  {link.name}
                  {/* Subtle active / hover accent line */}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[2px] bg-accent-mint transition-all duration-300 rounded-full ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right CTA Button: "Let's Collaborate ↗" matching reference pill */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenCollaborate}
            className="relative group overflow-hidden px-5 py-2.5 rounded-lg md:rounded-xl text-xs md:text-sm font-medium tracking-wide border border-black/15 bg-white/70 hover:bg-white text-ink shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_18px_rgba(118,226,179,0.25)] transition-all duration-300 flex items-center gap-2"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-accent-mint/20 via-accent-lavender/20 to-accent-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <span className="relative flex items-center gap-1.5">
              Let's Collaborate
              <ArrowUpRight className="w-4 h-4 text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </button>

          {/* Mobile hamburger menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-ink/80 hover:text-ink transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[70px] bg-[#F5F5F3]/95 backdrop-blur-xl border-b border-black/10 px-6 py-8 shadow-2xl transition-all">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base uppercase tracking-widest font-medium text-ink/80 hover:text-ink flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-xs text-ink/40">↗</span>
              </a>
            ))}
            <div className="pt-4 border-t border-black/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCollaborate();
                }}
                className="w-full py-3 rounded-xl border border-black/20 bg-ink text-white font-medium text-sm flex items-center justify-center gap-2"
              >
                <span>Let's Collaborate</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
