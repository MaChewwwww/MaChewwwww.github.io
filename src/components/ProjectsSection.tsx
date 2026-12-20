import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Cpu,
  FolderOpen,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { GitHubCalendar } from 'react-github-calendar';
import {
  projectsData,
  type Project,
  type ProjectCategory,
} from '../data/projects';
import { profileData } from '../data/profile';
import { getTechLogo } from '../data/techLogos';
import { useTheme } from '../context/useTheme';
import { assetUrl, cn } from '../lib/utils';
import { CategoryBadge, ProjectFilterChips } from './ProjectFilterChips';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const { theme } = useTheme();
  const [selectedCategories, setSelectedCategories] = useState<ProjectCategory[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const toggleCategory = (category: ProjectCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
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
      className="border-t border-border-hairline py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              03 / Selected Work
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Projects & engineering case studies.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            Explore deployed production apps, academic & research platforms, client
            freelance builds, and local architectural systems.
          </p>
        </motion.div>

        {/* Customized Category Multi-Select Chip Tabs */}
        <div className="mb-8">
          <ProjectFilterChips
            projects={projectsData}
            selectedCategories={selectedCategories}
            filteredCount={filteredProjects.length}
            onToggleCategory={toggleCategory}
            onReset={resetFilters}
          />
        </div>

        {/* Project Grid or Graceful Empty State */}
        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface/60 px-6 py-16 text-center"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-border-hairline bg-surface-subtle text-ink-muted">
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
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Show all {projectsData.length} projects</span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const coverImage = project.images[0];
                const visibleTechs = project.technologies.slice(0, 4);
                const overflowCount = Math.max(
                  0,
                  project.technologies.length - visibleTechs.length
                );

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setActiveProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border-hairline bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/35 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
                  >
                    {/* 16:9 Media Preview */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-hairline bg-surface-subtle">
                      {coverImage ? (
                        <img
                          src={assetUrl(coverImage)}
                          alt={`${project.name} preview`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        /* Architectural minimalist fallback for projects without screenshots */
                        <div className="relative flex h-full w-full flex-col items-center justify-center bg-studio-portrait p-6 text-center">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-architectural-dots opacity-80"
                          />
                          <div className="relative z-10 flex items-center gap-2 rounded-xl border border-border-hairline bg-surface/85 px-3.5 py-2 backdrop-blur-sm">
                            <ShieldCheck className="h-4 w-4 text-ink-secondary" />
                            <Cpu className="h-4 w-4 text-ink-secondary" />
                          </div>
                          <p className="relative z-10 mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                            System Architecture Case Study
                          </p>
                        </div>
                      )}

                      {/* Subtle screenshot count chip when gallery has > 1 image */}
                      {project.images.length > 1 && (
                        <span className="absolute right-3 bottom-3 rounded-lg border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white/90 backdrop-blur-md">
                          {project.images.length} shots
                        </span>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-5">
                      {/* Date + Category Chips */}
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-ink-muted">
                          {project.date}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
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
                      </div>

                      {/* Title & Summary */}
                      <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400 line-clamp-2">
                        {project.name}
                      </h3>

                      <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-secondary sm:text-[13px] line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tech Stack Mini-Logo Strip */}
                      <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {visibleTechs.map((tech) => {
                          const logo = getTechLogo(tech);
                          return (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 rounded-md border border-border-hairline bg-surface-subtle px-2 py-1 text-[11px] font-medium text-ink-secondary"
                            >
                              {logo && (
                                <img
                                  src={logo.src}
                                  alt=""
                                  aria-hidden="true"
                                  className={cn(
                                    'h-3.5 w-3.5 object-contain',
                                    logo.invertInDark && 'dark:invert'
                                  )}
                                />
                              )}
                              <span className="max-w-[96px] truncate">{tech}</span>
                            </span>
                          );
                        })}
                        {overflowCount > 0 && (
                          <span className="inline-flex items-center rounded-md border border-border-hairline bg-surface px-2 py-1 font-mono text-[10px] text-ink-muted">
                            +{overflowCount}
                          </span>
                        )}
                      </div>

                      {/* Footer Action Bar */}
                      <div className="mt-5 flex items-center justify-between border-t border-border-hairline pt-3.5">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-ink transition-transform duration-200 group-hover:translate-x-0.5">
                          <span>Inspect case study</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-colors group-hover:text-ink" />
                        </span>

                        {project.showLiveDemo && project.liveDemo && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* GitHub Contributions Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mt-14 rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                GitHub Activity
              </h3>
              <p className="text-xs text-ink-secondary">
                Open-source commits and daily engineering consistency.
              </p>
            </div>
            <a
              href={profileData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-border-hairline bg-surface-subtle px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
            >
              <span>@{profileData.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="w-full overflow-x-auto pb-2 thin-scrollbar">
            <div className="mx-auto w-fit">
              <GitHubCalendar
                username={profileData.githubUsername}
                colorScheme={theme}
                theme={{
                  light: ['#f4f4f2', '#bbf7d0', '#4ade80', '#16a34a', '#166534'],
                  dark: ['#18181c', '#064e3b', '#047857', '#10b981', '#34d399'],
                }}
                fontSize={12}
                blockSize={11}
                blockMargin={4}
              />
            </div>
          </div>
        </motion.div>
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
