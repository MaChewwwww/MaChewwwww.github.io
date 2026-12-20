import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Cpu,
  Eye,
  FolderOpen,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  projectsData,
  type Project,
  type ProjectCategory,
} from '../data/projects';
import { assetUrl } from '../lib/utils';
import { CategoryBadge, ProjectFilterChips } from './ProjectFilterChips';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';
import { TechBadgeList } from './ui/TechBadgeList';

const STATUS_CATEGORIES: ProjectCategory[] = ['Deployed', 'Local'];

export const ProjectsSection: React.FC = () => {
  const [selectedCategories, setSelectedCategories] = useState<ProjectCategory[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const toggleCategory = (category: ProjectCategory) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((item) => item !== category);
      }
      if (STATUS_CATEGORIES.includes(category)) {
        const withoutStatus = prev.filter(
          (item) => !STATUS_CATEGORIES.includes(item)
        );
        return [...withoutStatus, category];
      }
      return [...prev, category];
    });
  };

  const resetFilters = () => setSelectedCategories([]);

  const filteredProjects = useMemo(() => {
    if (selectedCategories.length === 0) return projectsData;
    return projectsData.filter((project) =>
      selectedCategories.every((cat) => project.categories.includes(cat))
    );
  }, [selectedCategories]);

  return (
    <section
      id="projects"
      className="relative bg-canvas-alt/70 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="section-accent-divider absolute inset-x-0 top-0 h-px"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          eyebrow="Development Experience"
          title="Projects & engineering case studies."
          mutedWord="case studies."
          description="Explore deployed production apps, academic & research platforms, client freelance builds, and local architectural systems."
        />

        {/* Customized Category Multi-Select Chip Dock */}
        <div className="mb-8">
          <ProjectFilterChips
            projects={projectsData}
            selectedCategories={selectedCategories}
            filteredCount={filteredProjects.length}
            onToggleCategory={toggleCategory}
            onReset={resetFilters}
          />
        </div>

        {/* Project Grid or Graceful Empty State (GPU-composited transitions, zero layout thrash) */}
        <AnimatePresence mode="wait">
          {filteredProjects.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-16 text-center"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-canvas">
                <FolderOpen className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold text-ink">
                No projects match this filter combination
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-ink-secondary">
                No single project belongs to all of{' '}
                <span className="font-medium text-ink">
                  {selectedCategories.join(' + ')}
                </span>{' '}
                simultaneously.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-opacity hover:opacity-90 active:scale-95 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Show all {projectsData.length} projects</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={selectedCategories.join('|') || 'all'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project, idx) => {
                const coverImage = project.images[0];

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min((idx % 3) * 0.05, 0.12),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => setActiveProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    className="group h-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/50"
                  >
                    <SpotlightCard className="flex h-full flex-col transition-transform duration-300 group-hover:-translate-y-1">
                      {/* Custom Architectural Chrome Header Strip */}
                      <div className="flex items-center justify-between border-b border-border-hairline bg-surface-subtle/65 px-3.5 py-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-blue-700/75 dark:text-blue-200/70">
                          <Calendar className="h-3 w-3 shrink-0" />
                          <span>{project.date}</span>
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted">
                          {project.images.length > 0
                            ? `${project.images.length} ${project.images.length === 1 ? 'Image' : 'Images'}`
                            : `${project.technologies.length} Tech`}
                        </span>
                      </div>

                      {/* 16:9 Media Preview */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-hairline bg-surface-subtle">
                        {coverImage ? (
                          <img
                            src={assetUrl(coverImage)}
                            alt={`${project.name} preview`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="relative flex h-full w-full flex-col items-center justify-center bg-studio-portrait p-6 text-center">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-architectural-dots opacity-80"
                            />
                            <div className="relative z-10 flex items-center gap-2 rounded-xl border border-border-strong bg-surface/90 px-3.5 py-2 text-ink">
                              <ShieldCheck className="h-4 w-4" />
                              <Cpu className="h-4 w-4" />
                            </div>
                            <p className="relative z-10 mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
                              System Architecture Case Study
                            </p>
                          </div>
                        )}

                        {/* Hover Eye Affordance Overlay */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        >
                          <span className="inline-flex h-10 w-10 scale-90 items-center justify-center rounded-full border border-white/25 bg-[#141417]/85 text-white shadow-lg transition-transform duration-200 group-hover:scale-100">
                            <Eye className="h-4 w-4" />
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="flex flex-1 flex-col p-5">
                        {/* Clickable Category Chips */}
                        <div className="mb-3 flex flex-wrap items-center gap-1.5">
                          {project.categories.map((cat) => (
                            <CategoryBadge
                              key={cat}
                              category={cat}
                              active={selectedCategories.includes(cat)}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleCategory(cat);
                              }}
                            />
                          ))}
                        </div>

                        {/* Title & Summary */}
                        <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-ink line-clamp-2">
                          {project.name}
                        </h3>

                        <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-secondary sm:text-[13px] line-clamp-3">
                          {project.description}
                        </p>

                        {/* Tech Stack Mini-Logo Strip (strictly capped to 2 rows max) */}
                        <TechBadgeList technologies={project.technologies} maxRows={2} />
                      </div>
                    </SpotlightCard>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Case Study Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onCategoryClick={(cat) => {
          toggleCategory(cat);
          setActiveProject(null);
        }}
      />
    </section>
  );
};
