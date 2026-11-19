import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const SidebarRail: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-16 xl:w-20 z-30 flex-col justify-between items-center py-10 border-r border-black/[0.07] bg-[#F5F5F3]/80 backdrop-blur-sm pointer-events-none select-none">
      {/* Top subtle emblem / symbol */}
      <div className="w-6 h-6 flex items-center justify-center text-ink/40 pointer-events-auto">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18M3 12h18" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* Middle Vertical Text: "REIMAGINING THE DIGITAL LANDSCAPE" */}
      <div className="flex-1 flex items-center justify-center my-8">
        <div className="writing-mode-vertical text-[10px] xl:text-[11px] font-mono tracking-[0.28em] uppercase text-ink/50 whitespace-nowrap">
          {personal.sidebarBadge}
        </div>
      </div>

      {/* Bottom Year / Copyright: "© 2024" */}
      <div className="text-[11px] font-mono tracking-wider text-ink/50 writing-mode-vertical">
        {personal.copyrightYear}
      </div>
    </aside>
  );
};
