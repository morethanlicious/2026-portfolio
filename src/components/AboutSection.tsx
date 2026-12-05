import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Network,
  Server,
  Terminal,
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { UI_COPY } from '../data/translations';
import { InteractiveIDCard3D } from './InteractiveIDCard3D';

interface AboutSectionProps {
  onCopyEmail: () => void;
}

const SkillLogo: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'Adobe Photoshop':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#001E36] text-[10px] font-extrabold text-[#31A8FF]">
          Ps
        </span>
      );
    case 'Illustrator':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#330000] text-[10px] font-extrabold text-[#FF9A00]">
          Ai
        </span>
      );
    case 'Figma':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white">
          <svg width="11" height="15" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
            <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
            <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
            <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
            <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
          </svg>
        </span>
      );
    case 'Canva':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#00C4CC] to-[#2563EB] text-[10px] font-extrabold text-white">
          C
        </span>
      );
    case 'Affinity':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#2DD4BF] text-xs font-extrabold text-[#060D14]">
          a
        </span>
      );
    case 'HTML':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E34F26] text-[9px] font-extrabold text-white">
          5
        </span>
      );
    case 'CSS':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1572B6] text-[9px] font-extrabold text-white">
          3
        </span>
      );
    case 'JavaScript':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F7DF1E] text-[10px] font-extrabold text-[#060D14]">
          JS
        </span>
      );
    case 'WordPress':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#21759B] text-white">
          <Globe className="h-3.5 w-3.5" />
        </span>
      );
    case 'Mikrotik':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-900 text-white">
          <Network className="h-3.5 w-3.5" />
        </span>
      );
    case 'Cisco':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#049FD9] text-white">
          <Server className="h-3.5 w-3.5" />
        </span>
      );
    case 'Linux':
      return (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#18181B] text-[#FACC15]">
          <Terminal className="h-3.5 w-3.5" />
        </span>
      );
    default:
      return null;
  }
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onCopyEmail }) => {
  const { state, language } = useCMS();
  const profile = state.profile;
  const hardSkills = state.hardSkills;
  const copy = UI_COPY[language].about;

  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-3 py-16 sm:px-6 sm:py-24">
      {/* Section Header */}
      <div className="mb-12 flex items-center gap-3">
        <span
          className="text-xs font-bold uppercase tracking-[0.22em]"
          style={{ color: 'var(--accent)' }}
        >
          {copy.sectionLabel}
        </span>
        <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="grid w-full items-center gap-8 overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-4 shadow-[0_14px_44px_rgba(6,13,20,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0A0B14]/85 sm:gap-10 sm:p-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left Column: 3D Interactive Hanging ID Card */}
        <div className="flex w-full min-w-0 flex-col items-center lg:col-span-5">
          <InteractiveIDCard3D
            portraitUrl={profile.portraitUrl}
            fullName={profile.fullName}
            role={profile.aboutRole}
            flipHint={copy.flipHint}
          />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--accent)',
                boxShadow: '0 10px 26px rgba(var(--accent-rgb), 0.3)',
              }}
            >
              <span>{copy.bookCall}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="flex items-center gap-2">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Rangga Syah Ghani Ashari"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-[#060D14] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/25 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @syahghani.psd"
                title={profile.instagramHandle}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-[#060D14] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/25 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email address"
                title="Copy Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-[#060D14] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/25 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex w-full min-w-0 flex-col justify-between gap-7 lg:col-span-7">
          <div>
            <div className="mb-4 flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full transition-colors duration-300"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span
                className="h-2 w-2 rounded-full transition-colors duration-300"
                style={{ backgroundColor: 'var(--accent-secondary)' }}
              />
              <span className="h-2 w-2 rounded-full bg-slate-200 dark:bg-white/20" />
            </div>

            <span
              className="inline-block rounded-full px-5 py-1.5 text-sm font-semibold text-white shadow-md transition-all duration-300"
              style={{
                background:
                  'linear-gradient(90deg, var(--accent) 0%, var(--accent-light) 65%, var(--accent-secondary) 100%)',
              }}
            >
              {profile.aboutPill}
            </span>

            <h2 className="mt-5 text-2xl font-extrabold leading-[1.15] tracking-tight text-[#060D14] dark:text-white sm:text-4xl">
              <span className="font-light text-slate-600 dark:text-slate-400">
                {copy.headingPrefix}
              </span>
              <span
                className="bg-clip-text text-transparent transition-all duration-300"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, var(--accent) 0%, var(--accent-secondary) 100%)',
                }}
              >
                {copy.headingHighlight1}
              </span>{' '}
              <span className="font-light text-slate-600 dark:text-slate-400">
                {copy.headingMiddle}
              </span>
              <span
                className="bg-clip-text text-transparent transition-all duration-300"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, var(--accent) 0%, var(--accent-dark) 100%)',
                }}
              >
                {copy.headingHighlight2}
              </span>
            </h2>

            <p className="mt-5 text-sm font-normal leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {copy.bio}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {copy.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`min-w-0 rounded-2xl border border-slate-200/80 p-3 text-center transition-colors duration-300 dark:border-white/10 sm:p-3.5 sm:text-left ${
                  idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                }`}
                style={{ backgroundColor: 'var(--accent-soft)' }}
              >
                <div className="text-sm font-extrabold leading-tight text-[#060D14] dark:text-white sm:text-lg">
                  {stat.value}
                </div>
                <div
                  className="mt-1 text-[11px] font-semibold transition-colors duration-300 dark:text-slate-300 sm:text-xs"
                  style={{ color: 'var(--accent-dark)' }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.skillsTitle}
              </span>
              <span className="text-[11px] font-light tracking-wider text-slate-400">
                {hardSkills.length} {copy.toolsSuffix}
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {hardSkills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[var(--accent)] hover:bg-white hover:text-[#060D14] dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <SkillLogo name={skill.name} />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
