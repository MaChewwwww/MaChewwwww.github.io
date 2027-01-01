import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import { type Project, type ProjectCategory } from '../data/projects';
import { getTechLogo } from '../data/techLogos';
import { assetUrl, cn } from '../lib/utils';
import { CategoryBadge } from './ProjectFilterChips';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onCategoryClick?: (category: ProjectCategory) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onCategoryClick,
}) => {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (project.images.length > 1 && e.key === 'ArrowRight') {
        setImageIndex((prev) => (prev + 1) % project.images.length);
      } else if (project.images.length > 1 && e.key === 'ArrowLeft') {
        setImageIndex(
          (prev) => (prev - 1 + project.images.length) % project.images.length
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border-strong/80 bg-surface shadow-2xl"
          >
            {/* Subtle silver top bevel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

            {/* Top Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-hairline bg-surface/95 px-5 py-4 backdrop-blur-md sm:px-7 sm:py-5">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-600/30 bg-blue-500/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-900 dark:border-blue-400/30 dark:bg-blue-400/12 dark:text-blue-200">
                    <Calendar className="h-3 w-3 shrink-0 opacity-85" />
                    <span>{project.date}</span>
                  </span>
                  {project.categories.map((cat) => (
                    <CategoryBadge
                      key={cat}
                      category={cat}
                      onClick={
                        onCategoryClick ? () => onCategoryClick(cat) : undefined
                      }
                    />
                  ))}
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl"
                >
                  {project.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-hairline bg-surface-subtle text-ink-secondary transition-colors hover:border-border-strong hover:bg-ink hover:text-canvas cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto thin-scrollbar">
              {/* Media Gallery */}
              {project.images.length > 0 ? (
                <div className="border-b border-border-hairline bg-surface-subtle/55 p-4 sm:p-6">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border-hairline bg-canvas">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={project.images[imageIndex]}
                        src={assetUrl(project.images[imageIndex])}
                        alt={`${project.name} screenshot ${imageIndex + 1}`}
                        initial={{ opacity: 0.4 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ duration: 0.18 }}
                        className="h-full w-full object-contain"
                      />
                    </AnimatePresence>

                    {project.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setImageIndex(
                              (prev) =>
                                (prev - 1 + project.images.length) %
                                project.images.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/80 cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setImageIndex(
                              (prev) => (prev + 1) % project.images.length
                            )
                          }
                          aria-label="Next screenshot"
                          className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/80 cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>

                        <span className="absolute right-3 bottom-3 rounded-lg border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white tabular-nums backdrop-blur-md">
                          {imageIndex + 1} / {project.images.length}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Thumbnail Rail */}
                  {project.images.length > 1 && (
                    <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 thin-scrollbar">
                      {project.images.map((img, idx) => (
                        <button
                          key={img}
                          type="button"
                          onClick={() => setImageIndex(idx)}
                          aria-label={`View screenshot ${idx + 1}`}
                          className={cn(
                            'relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer',
                            idx === imageIndex
                              ? 'border-ink ring-2 ring-ink/35'
                              : 'border-border-hairline opacity-60 hover:opacity-100'
                          )}
                        >
                          <img
                            src={assetUrl(img)}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative flex h-44 flex-col items-center justify-center border-b border-border-hairline bg-studio-portrait px-6 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-architectural-dots opacity-75"
                  />
                  <div className="relative z-10 flex items-center gap-2.5 rounded-xl border border-border-strong bg-surface/90 px-4 py-2 text-ink backdrop-blur-sm">
                    <ShieldCheck className="h-4 w-4" />
                    <Cpu className="h-4 w-4" />
                  </div>
                  <p className="relative z-10 mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
                    Backend & Systems Case Study — Visual Preview Pending
                  </p>
                </div>
              )}

              {/* Content Breakdown */}
              <div className="space-y-8 p-5 sm:p-7">
                {/* Role + Actions Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-6">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      My Role
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.role.map((role) => (
                        <span
                          key={role}
                          className="rounded-lg border border-border-strong/70 bg-surface-subtle px-2.5 py-1 text-xs font-medium text-ink"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.showLiveDemo && project.liveDemo ? (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-canvas shadow-sm transition-opacity hover:opacity-90"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-border-hairline bg-surface-subtle px-3.5 py-2 text-xs font-medium text-ink-muted">
                        <Lock className="h-3.5 w-3.5" />
                        <span>Local / Private</span>
                      </span>
                    )}

                    {[
                      { label: 'Promotional Video', href: project.promotionalVideo },
                      { label: 'Source Code', href: project.showGithub && project.github },
                    ].map(({ label, href }) =>
                      href ? (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong/70 bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
                        >
                          <span>{label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null
                    )}
                  </div>
                </div>

                {/* Overview */}
                <div className="space-y-2.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Overview
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px] sm:leading-7">
                    {project.longDescription || project.description}
                  </p>
                </div>

                {/* Tech Stack with Visual Logos */}
                <div className="space-y-3">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Tech Stack ({project.technologies.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => {
                      const logo = getTechLogo(tech);
                      return (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-2 rounded-xl border border-border-hairline bg-surface-subtle/85 px-3 py-1.5 text-xs font-medium text-ink"
                        >
                          {logo && (
                            <img
                              src={logo.src}
                              alt=""
                              aria-hidden="true"
                              className={cn(
                                'h-4 w-4 object-contain',
                                logo.invertInDark && 'dark:invert'
                              )}
                            />
                          )}
                          <span>{tech}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Features & Contributions 2-Col Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {project.features.length > 0 && (
                    <div className="rounded-2xl border border-border-hairline bg-surface-subtle/50 p-5">
                      <h3 className="mb-4 font-mono text-[11px] uppercase tracking-wider text-ink">
                        Key Features
                      </h3>
                      <ul className="space-y-2.5">
                        {project.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-[13px]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.challenges.length > 0 && (
                    <div className="rounded-2xl border border-border-hairline bg-surface-subtle/50 p-5">
                      <h3 className="mb-4 font-mono text-[11px] uppercase tracking-wider text-ink">
                        Engineering Contributions
                      </h3>
                      <ul className="space-y-2.5">
                        {project.challenges.map((challenge, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-[13px]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/70" />
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
