/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { BackgroundEffects } from './components/BackgroundEffects';
import { ArchitectureModal } from './components/ArchitectureModal';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { PORTFOLIO_OWNER, Project } from './data/portfolioData';
import { ArrowUp, Github, Linkedin, Mail, Twitter, Globe, Heart } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedArchProject, setSelectedArchProject] = useState<Project | null>(null);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Dark mode class synchronization
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleNavigate = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen relative font-sans transition-colors duration-300 ${
      isDark ? 'bg-[#040814] text-slate-100' : 'bg-slate-900 text-slate-100'
    }`}>
      {/* Scroll-Linked Cyan Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#00F5D4] via-[#3B82F6] to-[#8B5CF6] origin-left z-50 shadow-[0_0_10px_rgba(0,245,212,0.8)]"
        style={{ scaleX }}
      />

      {/* Cybernetic Ambient & Node Background */}
      <BackgroundEffects />

      {/* Floating 3-Zone Navigation Bar */}
      <Navbar
        activePage={activePage}
        setActivePage={handleNavigate}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Area with Page Transitions */}
      <main className="relative z-10 min-h-[calc(100vh-140px)]">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Home
                onNavigate={handleNavigate}
                onInspectArchitecture={(proj) => setSelectedArchProject(proj)}
              />
            </motion.div>
          )}

          {activePage === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Projects
                onInspectArchitecture={(proj) => setSelectedArchProject(proj)}
                onNavigate={handleNavigate}
              />
            </motion.div>
          )}

          {activePage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <About onNavigate={handleNavigate} />
            </motion.div>
          )}

          {activePage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Architecture Deep Dive Modal */}
      <ArchitectureModal
        project={selectedArchProject}
        onClose={() => setSelectedArchProject(null)}
      />

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#111D4A] bg-[#0A1128]/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            
            {/* Brand & Tagline */}
            <div className="text-center sm:text-left space-y-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="font-bold text-slate-100">{PORTFOLIO_OWNER.name}</span>
                <span className="text-slate-500">·</span>
                <span className="text-xs font-mono text-[#00F5D4]">Available for Freelance</span>
              </div>
              <p className="text-xs text-slate-400">
                AI Systems, Data Science & Production Web Engineering.
              </p>
            </div>

            {/* Quick Page Links */}
            <div className="flex items-center gap-5 text-xs font-mono text-slate-400">
              <button
                onClick={() => handleNavigate('home')}
                className="hover:text-[#00F5D4] transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => handleNavigate('projects')}
                className="hover:text-[#00F5D4] transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => handleNavigate('about')}
                className="hover:text-[#00F5D4] transition-colors"
              >
                About
              </button>
              <button
                onClick={() => handleNavigate('contact')}
                className="hover:text-[#00F5D4] transition-colors"
              >
                Contact
              </button>
            </div>

            {/* Back to top button */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-2 rounded-xl bg-[#111D4A] hover:bg-[#00F5D4] text-[#00F5D4] hover:text-[#040814] transition-colors"
              title="Scroll to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-[#111D4A]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
            <div>
              © {new Date().getFullYear()} {PORTFOLIO_OWNER.name}. All rights reserved.
            </div>
            <div className="flex items-center gap-1">
              <span>Engineered with React 19, TypeScript & Tailwind CSS</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
