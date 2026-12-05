import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Camera,
  Code2,
  Layers,
  Palette,
  PenTool,
  Pipette,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react';
import { FloatingDraggableAsset } from './FloatingDraggableAsset';
import { PROJECT_CATEGORIES } from '../data/portfolioData';
import { ExperienceItem, ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { useCMS } from '../context/CMSContext';
import {
  CERT_TRANSLATIONS_EN,
  EXPERIENCE_TRANSLATIONS_EN,
  PROJECT_TRANSLATIONS_EN,
  UI_COPY,
} from '../data/translations';

type ExperienceTab = 'works' | 'work' | 'organizations' | 'certifications';

const TABS: {
  key: ExperienceTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'works', label: 'Featured Creative Work', icon: Sparkles },
  { key: 'work', label: 'Work Experience', icon: Briefcase },
  { key: 'organizations', label: 'Organization & Events', icon: Users },
  { key: 'certifications', label: 'Certifications', icon: Award },
];

const getCategoryIcon = (category: ProjectItem['category']) => {
  switch (category) {
    case 'Graphic Design':
      return Palette;
    case 'Web Dev':
      return Code2;
    case 'Photography':
      return Camera;
    case 'Social Media':
      return Share2;
    default:
      return Layers;
  }
};

const ExperienceTimeline: React.FC<{ items: ExperienceItem[] }> = ({ items }) => (
  <div className="relative mx-auto max-w-4xl">
    <div
      aria-hidden="true"
      className="absolute bottom-4 left-4 top-4 w-px bg-slate-200 md:left-1/2 md:-translate-x-1/2"
    />

    <div className="space-y-8 md:space-y-10">
      {items.map((item, index) => {
        const isLeft = index % 2 === 0;
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: index * 0.05 }}
            className="relative grid grid-cols-1 items-center pl-10 md:grid-cols-2 md:gap-12 md:pl-0"
          >
            <span
              aria-hidden="true"
              className="absolute left-[11px] top-8 z-10 h-3 w-3 rounded-full border-2 border-white shadow-sm md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
              style={{ backgroundColor: 'var(--accent)' }}
            />

            <div
              className={
                isLeft
                  ? 'md:col-start-1 md:text-right'
                  : 'md:col-start-2 md:text-left'
              }
            >
              <div className="group rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#0A0B14]/90 dark:hover:border-white/25">
                <div
                  className={`mb-2 flex flex-wrap items-center gap-2 ${
                    isLeft ? 'md:justify-end' : 'md:justify-start'
                  }`}
                >
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    {item.period}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {item.type}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#060D14] transition-colors group-hover:text-[var(--accent)] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{item.organization}</p>

                <p className="mt-2.5 text-sm font-normal leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>

                <div
                  className={`mt-4 flex flex-wrap gap-1.5 ${
                    isLeft ? 'md:justify-end' : 'md:justify-start'
                  }`}
                >
                  {item.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>
);

export const ExperienceSection: React.FC<{ dragResetKey: number }> = ({
  dragResetKey,
}) => {
  const { state, language } = useCMS();
  const copy = UI_COPY[language].experience;
  const [activeTab, setActiveTab] = useState<ExperienceTab>('works');
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const shuffleOffsets = useMemo(() => {
    if (dragResetKey % 2 === 0) {
      return [
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 },
      ];
    }
    return Array.from({ length: 4 }, () => ({
      x: Math.round((Math.random() - 0.5) * 80),
      y: Math.round((Math.random() - 0.5) * 60),
    }));
  }, [dragResetKey]);

  const filteredProjects = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? state.projects
        : state.projects.filter((project) => project.category === selectedCategory);
    if (language === 'id') return base;
    return base.map((p) => {
      const tr = PROJECT_TRANSLATIONS_EN[p.id];
      return tr ? { ...p, shortDesc: tr.shortDesc, fullDesc: tr.fullDesc, role: tr.role } : p;
    });
  }, [selectedCategory, state.projects, language]);

  const localizedWork = useMemo(() => {
    if (language === 'id') return state.workExperience;
    return state.workExperience.map((item) => {
      const tr = EXPERIENCE_TRANSLATIONS_EN[item.id];
      return tr ? { ...item, ...tr } : item;
    });
  }, [state.workExperience, language]);

  const localizedOrgs = useMemo(() => {
    if (language === 'id') return state.organizations;
    return state.organizations.map((item) => {
      const tr = EXPERIENCE_TRANSLATIONS_EN[item.id];
      return tr ? { ...item, ...tr } : item;
    });
  }, [state.organizations, language]);

  const localizedCerts = useMemo(() => {
    if (language === 'id') return state.certifications;
    return state.certifications.map((item) => {
      const tr = CERT_TRANSLATIONS_EN[item.id];
      return tr ? { ...item, ...tr } : item;
    });
  }, [state.certifications, language]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
    >
      {/* Single Consistent Floating Asset Set (shuffleable via toolbar, stable across tab switches) */}
      <div className="pointer-events-none absolute inset-0 z-30 hidden lg:block">
        <FloatingDraggableAsset
          key={`exp-ast17-${dragResetKey}`}
          constraintsRef={sectionRef}
          baseX={shuffleOffsets[0].x}
          baseY={shuffleOffsets[0].y}
          orbitRadiusX={10}
          orbitRadiusY={8}
          floatDuration={5.4}
          className="absolute left-4 top-20"
        >
          <img
            src="/asterisk-17.png"
            alt=""
            draggable={false}
            className="h-12 w-12 drop-shadow-[0_10px_18px_rgba(var(--accent-rgb),0.25)] transition-all duration-300"
            style={{ filter: 'var(--asterisk-filter)' }}
          />
        </FloatingDraggableAsset>

        <FloatingDraggableAsset
          key={`exp-pentool-${dragResetKey}`}
          constraintsRef={sectionRef}
          baseX={shuffleOffsets[1].x}
          baseY={shuffleOffsets[1].y}
          orbitRadiusX={-10}
          orbitRadiusY={10}
          floatDuration={5.8}
          floatDelay={0.3}
          className="absolute right-6 top-24"
        >
          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#18181B] px-3 py-2 text-xs font-semibold text-white shadow-xl">
            <PenTool className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>Pen Tool</span>
            <span className="font-light text-slate-400">P</span>
          </div>
        </FloatingDraggableAsset>

        <FloatingDraggableAsset
          key={`exp-eyedrop-${dragResetKey}`}
          constraintsRef={sectionRef}
          baseX={shuffleOffsets[2].x}
          baseY={shuffleOffsets[2].y}
          orbitRadiusX={12}
          orbitRadiusY={-8}
          floatDuration={6.0}
          floatDelay={0.6}
          className="absolute bottom-16 left-8"
        >
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0D0E1A]/90 dark:text-slate-100">
            <Pipette className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>Eyedropper</span>
          </div>
        </FloatingDraggableAsset>

        <FloatingDraggableAsset
          key={`exp-ast16-${dragResetKey}`}
          constraintsRef={sectionRef}
          baseX={shuffleOffsets[3].x}
          baseY={shuffleOffsets[3].y}
          orbitRadiusX={-10}
          orbitRadiusY={-10}
          floatDuration={6.4}
          floatDelay={0.9}
          className="absolute bottom-14 right-8"
        >
          <img
            src="/asterisk-16.png"
            alt=""
            draggable={false}
            className="h-16 w-16 opacity-80 transition-all duration-300"
            style={{ filter: 'var(--asterisk-filter)' }}
          />
        </FloatingDraggableAsset>
      </div>

      {/* Centered Section Heading */}
      <div className="relative z-10 mx-auto mb-10 max-w-2xl text-center">
        <span
          className="text-xs font-bold uppercase tracking-[0.22em]"
          style={{ color: 'var(--accent)' }}
        >
          {copy.sectionLabel}
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#060D14] dark:text-white sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-3 text-sm font-light text-slate-600 dark:text-slate-300 sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      {/* Centered Eye-Catching Animated Menu Switcher */}
      <div className="relative z-10 mb-12 flex justify-center">
        <div
          role="tablist"
          aria-label="Experience categories"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white/90 p-1.5 shadow-[0_12px_34px_rgba(15,23,42,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0A0B14]/90"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                  isActive ? 'text-white' : 'text-slate-600 hover:text-[#060D14] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="experienceMasterTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-xl"
                    style={{
                      backgroundColor: 'var(--accent)',
                      boxShadow: '0 8px 22px rgba(var(--accent-rgb), 0.35)',
                    }}
                  />
                )}
                <motion.span
                  animate={isActive ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 flex items-center"
                >
                  <Icon className="h-4 w-4" />
                </motion.span>
                <span className="relative z-10">{copy.tabs[tab.key]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'works' && (
            <motion.div
              key="works"
              role="tabpanel"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <div
                role="tablist"
                aria-label="Filter kategori proyek"
                className="mb-8 flex flex-wrap items-center justify-center gap-2"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#060D14] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="projectFilterPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>

              {selectedCategory === 'All' ? (
                <div className="carousel-wrapper relative -my-8 overflow-x-hidden py-10 dark:[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
                  <div className="animate-carousel-loop flex w-max gap-6">
                    {[...filteredProjects, ...filteredProjects].map((project, idx) => {
                      const CategoryIcon = getCategoryIcon(project.category);
                      return (
                        <article
                          key={`${project.id}-carousel-${idx}`}
                          onClick={() => setActiveProject(project)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveProject(project);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label={`Lihat detail proyek ${project.title}`}
                          className="group flex w-[310px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_20px_44px_rgba(15,23,42,0.1)] dark:border-white/10 dark:bg-[#0A0B14]/90 dark:hover:border-white/25 sm:w-[350px]"
                        >
                          <div
                            className={`relative flex h-44 flex-col justify-between overflow-hidden bg-slate-900 bg-gradient-to-br ${project.accentGradient} p-5`}
                          >
                            {project.bannerImage && (
                              <>
                                <img
                                  src={project.bannerImage}
                                  alt={project.title}
                                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
                              </>
                            )}
                            <div
                              className="pointer-events-none absolute inset-0 opacity-25"
                              style={{
                                backgroundImage:
                                  'radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)',
                                backgroundSize: '18px 18px',
                              }}
                            />

                            <div className="relative z-10 flex items-center justify-between">
                              <span className="rounded-md border border-white/20 bg-black/45 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
                                {project.badgeText}
                              </span>
                              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-transform duration-300 group-hover:rotate-12">
                                <CategoryIcon className="h-4 w-4" />
                              </span>
                            </div>

                            <div className="relative z-10 flex items-end justify-between">
                              <div>
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
                                  {project.client}
                                </span>
                                <div className="text-xs font-light text-white/95">{project.year}</div>
                              </div>
                              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-950 shadow-md transition-transform duration-300 group-hover:scale-110">
                                <ArrowUpRight className="h-4 w-4" />
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="mb-2 flex items-center gap-2">
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: 'var(--accent)' }}
                                />
                                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                  {project.category}
                                </span>
                              </div>
                              <h3 className="text-lg font-bold leading-snug text-[#060D14] transition-colors group-hover:text-[var(--accent)] dark:text-white">
                                {project.title}
                              </h3>
                              <p className="mt-2.5 line-clamp-2 text-sm font-normal leading-relaxed text-slate-600 dark:text-slate-300">
                                {project.shortDesc}
                              </p>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-white/10">
                              {project.tools.slice(0, 3).map((tool) => (
                                <span
                                  key={tool}
                                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-300"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => {
                      const CategoryIcon = getCategoryIcon(project.category);
                      return (
                        <motion.article
                          key={project.id}
                          layout
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.94 }}
                          transition={{ duration: 0.25 }}
                          whileHover={{ y: -6 }}
                          onClick={() => setActiveProject(project)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveProject(project);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label={`Lihat detail proyek ${project.title}`}
                          className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:border-slate-300 hover:shadow-[0_20px_44px_rgba(15,23,42,0.1)] dark:border-white/10 dark:bg-[#0A0B14]/90 dark:hover:border-white/25"
                        >
                          <div
                            className={`relative flex h-44 flex-col justify-between overflow-hidden bg-slate-900 bg-gradient-to-br ${project.accentGradient} p-5`}
                          >
                            {project.bannerImage && (
                              <>
                                <img
                                  src={project.bannerImage}
                                  alt={project.title}
                                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
                              </>
                            )}
                            <div
                              className="pointer-events-none absolute inset-0 opacity-25"
                              style={{
                                backgroundImage:
                                  'radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)',
                                backgroundSize: '18px 18px',
                              }}
                            />

                            <div className="relative z-10 flex items-center justify-between">
                              <span className="rounded-md border border-white/20 bg-black/45 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
                                {project.badgeText}
                              </span>
                              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-transform duration-300 group-hover:rotate-12">
                                <CategoryIcon className="h-4 w-4" />
                              </span>
                            </div>

                            <div className="relative z-10 flex items-end justify-between">
                              <div>
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
                                  {project.client}
                                </span>
                                <div className="text-xs font-light text-white/95">{project.year}</div>
                              </div>
                              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-950 shadow-md transition-transform duration-300 group-hover:scale-110">
                                <ArrowUpRight className="h-4 w-4" />
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="mb-2 flex items-center gap-2">
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: 'var(--accent)' }}
                                />
                                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                  {project.category}
                                </span>
                              </div>
                              <h3 className="text-lg font-bold leading-snug text-[#060D14] transition-colors group-hover:text-[var(--accent)] dark:text-white">
                                {project.title}
                              </h3>
                              <p className="mt-2.5 line-clamp-2 text-sm font-normal leading-relaxed text-slate-600 dark:text-slate-300">
                                {project.shortDesc}
                              </p>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-white/10">
                              {project.tools.slice(0, 3).map((tool) => (
                                <span
                                  key={tool}
                                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-300"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeTab === 'work' && (
            <motion.div
              key="work"
              role="tabpanel"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <ExperienceTimeline items={localizedWork} />
            </motion.div>
          )}

          {activeTab === 'organizations' && (
            <motion.div
              key="organizations"
              role="tabpanel"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <ExperienceTimeline items={localizedOrgs} />
            </motion.div>
          )}

          {activeTab === 'certifications' && (
            <motion.div
              key="certifications"
              role="tabpanel"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2"
            >
              {localizedCerts.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm transition-all hover:border-slate-300 hover:shadow-md dark:border-white/10 dark:bg-[#0A0B14]/90 dark:hover:border-white/25"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5"
                        style={{ color: 'var(--accent)' }}
                      >
                        <Award className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                        {cert.period}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#060D14] dark:text-white">{cert.title}</h3>
                    <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                      {cert.issuer}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
                    {cert.credentialNote}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
