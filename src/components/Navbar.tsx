import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  isDark,
  toggleTheme
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-3.5 transition-all duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="relative flex items-center justify-between gap-8 px-5 py-2.5 rounded-2xl bg-[#0A1128]/80 backdrop-blur-xl border border-[#111D4A] shadow-[0_10px_35px_rgba(4,8,20,0.7)]">
          
          {/* Zone 1: Single Text Element Brand Wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group shrink-0 focus-visible:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#111D4A] to-[#0A1128] border border-[#00F5D4]/40 flex items-center justify-center text-[#00F5D4] font-mono text-xs font-bold shadow-[0_0_15px_rgba(0,245,212,0.25)] group-hover:scale-105 transition-transform duration-200">
              AS
            </div>
            <span className="font-semibold tracking-tight text-slate-100 group-hover:text-[#00F5D4] transition-colors whitespace-nowrap text-sm sm:text-base">
              {PORTFOLIO_OWNER.name}
            </span>
          </button>

          {/* Zone 2: 4 Nav Links with Framer Motion layoutId pill */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-xl bg-[#040814]/60 border border-[#111D4A]/60">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-1.5 text-xs font-medium tracking-wide rounded-lg transition-colors whitespace-nowrap shrink-0 z-10 ${
                    isActive ? 'text-[#00F5D4] font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 rounded-lg bg-[#111D4A]/90 border border-[#00F5D4]/30 shadow-[0_0_12px_rgba(0,245,212,0.2)] -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle visual theme"
              className="p-2 rounded-lg text-slate-400 hover:text-[#00F5D4] hover:bg-[#111D4A]/50 transition-colors border border-transparent hover:border-[#111D4A]"
              title={isDark ? "Switch to high-contrast palette" : "Switch to analytical dark mode"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Primary Action Button */}
            <button
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#040814] bg-[#00F5D4] rounded-lg hover:bg-[#00F5D4]/90 transition-all font-mono shadow-[0_0_15px_rgba(0,245,212,0.35)] hover:shadow-[0_0_22px_rgba(0,245,212,0.55)] whitespace-nowrap shrink-0"
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-[#111D4A]/50 transition-colors"
              aria-label="Open Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 p-4 rounded-2xl bg-[#0A1128]/95 backdrop-blur-2xl border border-[#111D4A] shadow-2xl max-w-6xl mx-auto"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-2.5 text-sm rounded-xl font-medium transition-colors ${
                    activePage === item.id
                      ? 'bg-[#111D4A] text-[#00F5D4] border border-[#00F5D4]/30'
                      : 'text-slate-300 hover:bg-[#111D4A]/40'
                  }`}
                >
                  <span>{item.label}</span>
                  {activePage === item.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4]" />
                  )}
                </button>
              ))}

              <div className="pt-2 border-t border-[#111D4A] flex items-center justify-between mt-2">
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-mono font-medium text-[#040814] bg-[#00F5D4] rounded-xl shadow-lg"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
