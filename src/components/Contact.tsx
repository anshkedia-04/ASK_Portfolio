import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const { personal } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-ink/50">
            // INITIATE COLLABORATION
          </span>
          <div className="h-[1px] flex-1 bg-black/[0.08]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Info & Social Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink mb-6">
                Let's Build Something Exceptional.
              </h2>
              <p className="text-base text-ink/75 leading-relaxed mb-8">
                Whether you have an upcoming project, an engineering role to fill, or want to discuss system architecture, I'd love to connect.
              </p>

              {/* Contact Pills */}
              <div className="space-y-4">
                {/* Email Pill with 1-click Copy */}
                <div className="p-4 rounded-2xl border border-black/[0.08] bg-white/70 backdrop-blur-sm flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-accent-mint/20 text-ink">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-ink/50">Email Address</div>
                      <a href={`mailto:${personal.email}`} className="text-sm font-semibold text-ink hover:underline">
                        {personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg text-ink/50 hover:text-ink hover:bg-black/5 transition-colors"
                    title="Copy Email"
                  >
                    {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-accent-mint" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Pill */}
                <div className="p-4 rounded-2xl border border-black/[0.08] bg-white/70 backdrop-blur-sm flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-accent-cyan/20 text-ink">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-ink/50">Phone Number</div>
                      <a href={`tel:${personal.phone}`} className="text-sm font-semibold text-ink hover:underline">
                        {personal.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Location Pill */}
                <div className="p-4 rounded-2xl border border-black/[0.08] bg-white/70 backdrop-blur-sm flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-accent-lavender/20 text-ink">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-ink/50">Location</div>
                    <div className="text-sm font-semibold text-ink">{personal.location}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 pt-8 border-t border-black/[0.08]">
              <div className="text-xs font-mono uppercase tracking-widest text-ink/50 mb-4">
                Verified Profiles
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl border border-black/[0.08] bg-white hover:bg-black hover:text-white transition-all text-xs font-mono flex items-center gap-2"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-ink/40" />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl border border-black/[0.08] bg-white hover:bg-black hover:text-white transition-all text-xs font-mono flex items-center gap-2"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-ink/40" />
                </a>
                <a
                  href={personal.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl border border-black/[0.08] bg-white hover:bg-black hover:text-white transition-all text-xs font-mono flex items-center gap-2"
                >
                  <Twitter className="w-3.5 h-3.5" />
                  <span>Twitter</span>
                  <ArrowUpRight className="w-3 h-3 text-ink/40" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Messaging Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl border border-black/[0.08] bg-white/70 backdrop-blur-md shadow-lg relative overflow-hidden">
              <h3 className="font-sans font-bold text-xl sm:text-2xl text-ink mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-ink/60 mb-8 font-mono">
                Average response time: &lt; 24 hours.
              </p>

              {formSubmitted ? (
                <div className="p-8 rounded-2xl bg-accent-mint/20 border border-accent-mint/40 text-center animate-in fade-in duration-300">
                  <CheckCircle2 className="w-12 h-12 text-ink mx-auto mb-3" />
                  <h4 className="font-sans font-bold text-lg text-ink">Message Transmitted!</h4>
                  <p className="text-xs sm:text-sm text-ink/70 mt-1">
                    Thank you for reaching out. I will review your message and reply promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-ink/60 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-3 rounded-xl border border-black/10 bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-mint text-sm text-ink transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-ink/60 mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-black/10 bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-mint text-sm text-ink transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ink/60 mb-2">
                      Subject / Topic
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Role Opportunity / Project Consulting"
                      className="w-full px-4 py-3 rounded-xl border border-black/10 bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-mint text-sm text-ink transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ink/60 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Ansh, I reviewed your portfolio and would like to connect regarding..."
                      className="w-full px-4 py-3 rounded-xl border border-black/10 bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-mint text-sm text-ink transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-ink text-white font-medium text-xs sm:text-sm tracking-wider uppercase hover:bg-black/90 transition-all shadow-md flex items-center justify-center gap-2 group"
                  >
                    <span>Transmit Message</span>
                    <Send className="w-4 h-4 text-accent-mint transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
