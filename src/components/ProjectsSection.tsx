import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Camera, Code2, Layers, Palette, PenTool, Pipette, Share2 } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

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

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
    >
      {/* Interactive Floating Graphic Design & Creative Assets (echoing Cover LinkedIn) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <motion.div
          drag
          dragConstraints={sectionRef}
          dragElastic={0.15}
          whileDrag={{ scale: 1.1, zIndex: 30 }}
          className="pointer-events-auto absolute left-4 top-24 cursor-grab select-none active:cursor-grabbing"
        >
          <img
            src="/asterisk-17.png"
            alt=""
            draggable={false}
            className="h-12 w-12 drop-shadow-[0_10px_18px_rgba(var(--accent-rgb),0.25)] transition-all duration-300"
            style={{ filter: 'var(--asterisk-filter)' }}
          />
        </motion.div>

        <motion.div
          drag
          dragConstraints={sectionRef}
          dragElastic={0.15}
          whileDrag={{ scale: 1.08, zIndex: 30 }}
          className="pointer-events-auto absolute right-6 top-28 flex cursor-grab select-none items-center gap-2 rounded-xl border border-slate-800 bg-[#18181B] px-3 py-2 text-xs font-semibold text-white shadow-xl active:cursor-grabbing"
        >
          <PenTool className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          <span>Pen Tool</span>
          <span className="font-light text-slate-400">P</span>
        </motion.div>

        <motion.div
          drag
          dragConstraints={sectionRef}
          dragElastic={0.15}
          whileDrag={{ scale: 1.08, zIndex: 30 }}
          className="pointer-events-auto absolute bottom-20 left-8 flex cursor-grab select-none items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur-md active:cursor-grabbing"
        >
          <Pipette className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          <span>Eyedropper</span>
        </motion.div>

        <motion.div
          drag
          dragConstraints={sectionRef}
          dragElastic={0.15}
          whileDrag={{ scale: 1.1, zIndex: 30 }}
          className="pointer-events-auto absolute bottom-16 right-8 cursor-grab select-none active:cursor-grabbing"
        >
          <img
            src="/asterisk-16.png"
            alt=""
            draggable={false}
            className="h-16 w-16 opacity-80 transition-all duration-300"
            style={{ filter: 'var(--asterisk-filter)' }}
          />
        </motion.div>
      </div>

      {/* Centered Header matching featured-creative-references.png */}
      <div className="relative z-10 mx-auto mb-12 max-w-2xl text-center">
        <span
          className="text-xs font-bold uppercase tracking-[0.22em]"
          style={{ color: 'var(--accent)' }}
        >
          02. Featured Works
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#060D14] sm:text-4xl">
          Featured Creative Works
        </h2>
        <p className="mt-3 text-sm font-light text-slate-600 sm:text-base">
          Pilihan proyek desain grafis, website, fotografi, dan manajemen media sosial. Klik kartu untuk detail atau geser aset kreatif di sekitar kanvas.
        </p>

        {/* Centered Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="mt-7 flex flex-wrap items-center justify-center gap-2"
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
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#060D14]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center Vertical Timeline Layout matching featured-creative-references.png */}
      <div className="relative mx-auto max-w-4xl">
        {/* Vertical Center Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-4 top-4 w-px bg-slate-200 md:left-1/2 md:-translate-x-1/2"
        />

        <motion.div layout className="space-y-8 md:space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const CategoryIcon = getCategoryIcon(project.category);
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="relative grid grid-cols-1 items-center pl-10 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Timeline Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[11px] top-8 z-10 h-3 w-3 rounded-full border-2 border-white shadow-sm md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />

                  {/* Card Slot (alternating Left / Right on desktop) */}
                  <div
                    className={
                      isLeft
                        ? 'md:col-start-1 md:text-right'
                        : 'md:col-start-2 md:text-left'
                    }
                  >
                    <article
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
                      className="group cursor-pointer rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.09)]"
                    >
                      <div
                        className={`mb-2 flex items-center gap-2 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span
                          className="text-base font-extrabold"
                          style={{ color: 'var(--accent)' }}
                        >
                          {project.year}
                        </span>
                        <span className="text-xs font-medium text-slate-400">•</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                          <CategoryIcon className="h-3 w-3" />
                          {project.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold leading-snug text-[#060D14] transition-colors group-hover:text-[var(--accent)]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm font-normal leading-relaxed text-slate-600">
                        {project.shortDesc}
                      </p>

                      <div
                        className={`mt-4 flex flex-wrap items-center gap-1.5 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        {project.tools.slice(0, 3).map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                          >
                            {tool}
                          </span>
                        ))}
                        <span
                          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white"
                          style={{ backgroundColor: 'var(--accent)' }}
                        >
                          Detail <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
