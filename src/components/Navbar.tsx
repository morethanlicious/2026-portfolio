import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../context/CMSContext';
import { UI_COPY } from '../data/translations';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { state, language, setLanguage, updateState } = useCMS();
  const isDark = state.theme.isDarkMode;
  const copy = UI_COPY[language].nav;

  const navLinks = [
    { label: copy.about, href: '#about' },
    { label: copy.experience, href: '#experience' },
    { label: copy.contact, href: '#contact' },
  ];

  const toggleDarkMode = () => {
    updateState((prev) => ({
      ...prev,
      theme: { ...prev.theme, isDarkMode: !prev.theme.isDarkMode },
    }));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#05050A]/80">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Left: Logo */}
        <a
          href="#hero"
          className="flex items-center gap-0.5 text-xl font-extrabold tracking-tight text-[#060D14] dark:text-white"
        >
          <span>rangga</span>
          <span
            className="transition-colors duration-300"
            style={{ color: 'var(--accent)' }}
          >
            .
          </span>
        </a>

        {/* Dead-Center Desktop Nav (About, Experience, Contact Me) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:absolute md:left-1/2 md:flex md:-translate-x-1/2"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-semibold text-slate-600 transition-colors hover:text-[#060D14] dark:text-slate-300 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Language Switcher (ID | ENG) + Theme Toggle */}
        <div className="hidden items-center gap-2 md:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold dark:border-white/15 dark:bg-white/5"
          >
            <button
              type="button"
              onClick={() => setLanguage('id')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                language === 'id'
                  ? 'text-white shadow-sm'
                  : 'text-slate-500 hover:text-[#060D14] dark:text-slate-400 dark:hover:text-white'
              }`}
              style={language === 'id' ? { backgroundColor: 'var(--accent)' } : undefined}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                language === 'en'
                  ? 'text-white shadow-sm'
                  : 'text-slate-500 hover:text-[#060D14] dark:text-slate-400 dark:hover:text-white'
              }`}
              style={language === 'en' ? { backgroundColor: 'var(--accent)' } : undefined}
            >
              ENG
            </button>
          </div>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-[#060D14] dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 text-[10px] font-bold dark:border-white/15 dark:bg-white/5">
            <button
              type="button"
              onClick={() => setLanguage('id')}
              className={`rounded-full px-2 py-1 ${
                language === 'id' ? 'text-white' : 'text-slate-500 dark:text-slate-400'
              }`}
              style={language === 'id' ? { backgroundColor: 'var(--accent)' } : undefined}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-full px-2 py-1 ${
                language === 'en' ? 'text-white' : 'text-slate-500 dark:text-slate-400'
              }`}
              style={language === 'en' ? { backgroundColor: 'var(--accent)' } : undefined}
            >
              ENG
            </button>
          </div>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 dark:border-white/10 dark:bg-[#0A0B14]/95 md:hidden"
          >
            <div className="flex flex-col gap-3 px-4 py-4">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
