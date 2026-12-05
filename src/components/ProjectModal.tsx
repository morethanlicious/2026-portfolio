import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { useCMS } from '../context/CMSContext';
import { UI_COPY } from '../data/translations';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { language } = useCMS();
  const copy = UI_COPY[language].modal;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIdx(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedIdx !== null) setSelectedIdx(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, selectedIdx]);

  if (typeof document === 'undefined') return null;

  const gallery = project?.gallery ?? [];

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[calc(100dvh-3rem)] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/15 dark:bg-[#0B0C16] sm:p-6"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal proyek"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Compact Header Banner */}
            <div
              className={`relative mb-5 flex h-28 flex-col justify-end overflow-hidden rounded-2xl bg-slate-900 bg-gradient-to-br ${project.accentGradient} p-4 sm:h-32 sm:p-5`}
            >
              {project.bannerImage && (
                <>
                  <img
                    src={project.bannerImage}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
                </>
              )}
              <div className="relative z-10 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-black/55 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {project.category}
                </span>
                <span className="rounded-md bg-black/55 px-2.5 py-0.5 text-[10px] font-light text-slate-200">
                  {project.year}
                </span>
              </div>
              <p className="relative z-10 mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/85">
                {project.client}
              </p>
            </div>

            <h3
              id="project-modal-title"
              className="text-lg font-extrabold leading-snug text-slate-950 dark:text-white sm:text-xl"
            >
              {project.title}
            </h3>

            <p className="mt-1 text-xs font-semibold sm:text-sm" style={{ color: 'var(--accent)' }}>
              {copy.rolePrefix}: {project.role}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.fullDesc}
            </p>

            {/* Project Gallery */}
            <div className="mt-5">
              <h4 className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.galleryTitle} ({gallery.length})
              </h4>

              {gallery.length > 0 ? (
                <>
                  {selectedIdx !== null && gallery[selectedIdx] ? (
                    <div className="relative mb-3 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 dark:border-white/10">
                      <img
                        src={gallery[selectedIdx]}
                        alt={`${project.title} preview ${selectedIdx + 1}`}
                        className="max-h-64 w-full object-contain"
                      />
                      {gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedIdx((selectedIdx - 1 + gallery.length) % gallery.length)
                            }
                            aria-label="Foto sebelumnya"
                            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedIdx((selectedIdx + 1) % gallery.length)}
                            aria-label="Foto berikutnya"
                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(null)}
                        className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white hover:bg-black/80"
                      >
                        {copy.close}
                      </button>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {gallery.map((imgUrl, idx) => (
                      <button
                        key={`${project.id}-modal-gal-${idx}`}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={`group relative aspect-video overflow-hidden rounded-xl border transition-all ${
                          selectedIdx === idx
                            ? 'ring-2 ring-[var(--accent)] ring-offset-1'
                            : 'border-slate-200 hover:opacity-90 dark:border-white/10'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${project.title} ${idx + 1}`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-5 text-center text-xs text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
                  {copy.emptyGallery}
                </div>
              )}
            </div>

            {/* Deliverables */}
            <div className="mt-5">
              <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.deliverables}
              </h4>
              <ul className="space-y-1.5">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200 sm:text-sm">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="mt-5">
              <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.tools}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.discussPrompt}
              </span>
              <a
                href={PROFILE_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <span>{copy.discussCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
