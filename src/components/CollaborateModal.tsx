import React, { useState, useEffect } from 'react';
import { X, Mail, Send, CheckCircle2, Copy, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface CollaborateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CollaborateModal: React.FC<CollaborateModalProps> = ({ isOpen, onClose }) => {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-[#F5F5F3] border border-black/10 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 p-6 sm:p-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.08] mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-mint animate-pulse" />
            <h3 className="font-sans font-bold text-xl text-ink">Let's Collaborate</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/10 text-ink/70 hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Email Copy Bar */}
        <div className="mb-6 p-3.5 rounded-xl border border-black/[0.08] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-accent-mint" />
            <span className="text-xs sm:text-sm font-mono text-ink font-semibold">
              {personal.email}
            </span>
          </div>
          <button
            onClick={handleCopy}
            className="px-3 py-1 rounded-lg text-xs font-mono uppercase bg-black/[0.05] hover:bg-black/10 text-ink/80 transition-colors flex items-center gap-1.5"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-accent-mint" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Form */}
        {sent ? (
          <div className="py-12 text-center">
            <CheckCircle2 className="w-12 h-12 text-accent-mint mx-auto mb-3" />
            <h4 className="font-bold text-lg text-ink">Inquiry Received</h4>
            <p className="text-xs text-ink/60 mt-1">I will get back to you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/60 mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-accent-mint text-xs sm:text-sm text-ink"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/60 mb-1.5">
                Your Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-accent-mint text-xs sm:text-sm text-ink"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/60 mb-1.5">
                Message / Brief
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Details about your team, role, or project..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-accent-mint text-xs sm:text-sm text-ink resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-ink text-white font-medium text-xs uppercase tracking-wider hover:bg-black/90 transition-all flex items-center justify-center gap-2"
            >
              <span>Send Message</span>
              <Send className="w-3.5 h-3.5 text-accent-mint" />
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
