import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SidebarRail } from './components/SidebarRail';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Process } from './components/Process';
import { Insights } from './components/Insights';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CollaborateModal } from './components/CollaborateModal';

export const App: React.FC = () => {
  const [collaborateModalOpen, setCollaborateModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F5F5F3] text-ink selection:bg-accent-lavender/40 selection:text-ink">
      {/* Pinned Left Vertical Editorial Sidebar Rail matching screenshot */}
      <SidebarRail />

      {/* Main Content Area offset for the rail on large screens */}
      <div className="lg:pl-16 xl:pl-20 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar onOpenCollaborate={() => setCollaborateModalOpen(true)} />

        {/* Hero Section matching reference layout */}
        <Hero />

        {/* Extended Portfolio Sections */}
        <main>
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Process />
          <Insights />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* "Let's Collaborate" Modal Pop-Up */}
      <CollaborateModal
        isOpen={collaborateModalOpen}
        onClose={() => setCollaborateModalOpen(false)}
      />
    </div>
  );
};

export default App;
