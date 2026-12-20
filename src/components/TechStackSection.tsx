import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { profileData } from '../data/profile';
import { getTechLogo } from '../data/techLogos';
import { cn } from '../lib/utils';

export const TechStackSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const totalCount = useMemo(
    () => profileData.skillCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    []
  );

  const visibleCategories = useMemo(() => {
    if (activeCategory === 'all') return profileData.skillCategories;
    return profileData.skillCategories.filter((cat) => cat.id === activeCategory);
  }, [activeCategory]);

  const filterOptions = [
    { id: 'all', label: 'All Stack', count: totalCount },
    ...profileData.skillCategories.map((cat) => ({
      id: cat.id,
      label: cat.label,
      count: cat.items.length,
    })),
  ];

  return (
    <section
      id="stack"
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
              02 / Tech Stack
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Tools & technologies I build with.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            Spanning backend services, relational & vector databases, cloud observability,
            computer vision, and AI-assisted engineering workflows.
          </p>
        </motion.div>

        {/* Minimalist Segmented Category Filter */}
        <div className="mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto hide-scrollbar">
          <div
            role="tablist"
            aria-label="Tech stack categories"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-border-hairline bg-surface p-1.5"
          >
            {filterOptions.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(option.id)}
                  className={cn(
                    'relative inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer',
                    isActive ? 'text-canvas' : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stack-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-0 rounded-xl bg-ink"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                  <span
                    className={cn(
                      'relative z-10 font-mono text-[10px] tabular-nums',
                      isActive ? 'text-canvas/70' : 'text-ink-muted'
                    )}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Logo Matrix */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-10"
          >
            {visibleCategories.map((category, categoryIdx) => (
              <div key={category.id} className="space-y-4">
                <div className="flex items-center justify-between border-b border-border-hairline pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {String(categoryIdx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-sm font-semibold tracking-tight text-ink">
                      {category.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {category.items.length} tools
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {category.items.map((tech) => {
                    const logo = getTechLogo(tech);
                    return (
                      <div
                        key={tech}
                        className="group flex items-center gap-3 rounded-xl border border-border-hairline bg-surface px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-subtle"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-hairline/70 bg-surface-subtle p-1.5 transition-transform duration-200 group-hover:scale-105">
                          {logo ? (
                            <img
                              src={logo.src}
                              alt={`${tech} logo`}
                              loading="lazy"
                              className={cn(
                                'h-full w-full object-contain',
                                logo.invertInDark && 'dark:invert'
                              )}
                            />
                          ) : (
                            <span className="font-mono text-[10px] font-semibold text-ink-muted">
                              {tech.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <span className="truncate text-xs font-medium text-ink sm:text-[13px]">
                          {tech}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
