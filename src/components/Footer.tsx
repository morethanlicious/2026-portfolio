import React from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { UI_COPY } from '../data/translations';

export const Footer: React.FC = () => {
  const { state, language } = useCMS();
  const profile = state.profile;
  const copy = UI_COPY[language].footer;
  const isDark = state.theme.isDarkMode;

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-slate-200 bg-white/85 pb-28 pt-16 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#05050A]/90"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="rounded-3xl border border-slate-200 p-8 shadow-sm transition-colors duration-300 dark:border-white/10 sm:p-12"
          style={{
            background: isDark
              ? 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(10,11,20,0.95) 55%, var(--accent-soft) 100%)'
              : 'linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 55%, var(--accent-soft) 100%)',
          }}
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span
                className="text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--accent)' }}
              >
                {copy.sectionLabel}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                {copy.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {copy.subtitle}
              </p>
            </div>

            {/* Aligned Single-Row Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap lg:shrink-0">
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-5 text-sm font-bold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--accent)',
                  boxShadow: '0 10px 26px rgba(var(--accent-rgb), 0.3)',
                }}
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/30 dark:hover:bg-white/10"
              >
                <Mail className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-300" />
                <span>{copy.sendEmail}</span>
              </a>

              <a
                href="/CV_Rangga_2026.pdf"
                download="CV_Rangga_Syah_Ghani_Ashari_2026.pdf"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>{copy.downloadCv}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row">
            <p>© 2026 {profile.fullName}. {copy.rights}</p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
              >
                <ArrowDownRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <Linkedin className="h-3.5 w-3.5" />
                <span>Let&apos;s Connect!</span>
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{profile.instagramHandle}</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
