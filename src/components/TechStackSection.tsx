import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { profileData } from '../data/profile';
import { getTechLogo } from '../data/techLogos';
import { cn } from '../lib/utils';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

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
      label:
        cat.id === 'ai-tools'
          ? 'AI Tooling'
          : cat.id === 'ai-ml'
            ? 'AI & ML'
            : cat.label,
      count: cat.items.length,
    })),
  ];

  return (
    <section id="stack" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="section-accent-divider absolute inset-x-0 top-0 h-px"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02"
          eyebrow="Tech Stack"
          title="Tools & technologies I build with."
          mutedWord="I build with."
          description="Spanning backend services, relational & vector databases, cloud observability, computer vision, and AI-assisted engineering workflows."
        />

        {/* Crisp Inverted Monochrome Segmented Tab Dock */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 -mx-4 flex justify-start overflow-x-auto px-4 hide-scrollbar sm:mx-0 sm:px-0 lg:justify-start"
        >
          <div
            role="tablist"
            aria-label="Tech stack categories"
            className="mx-auto inline-flex items-center gap-1 rounded-2xl border border-border-hairline bg-surface p-1.5 shadow-xs lg:mx-0"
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
                    'relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    isActive
                      ? 'text-canvas'
                      : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stack-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-0 rounded-xl bg-ink shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                  <span
                    className={cn(
                      'relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] tabular-nums',
                      isActive
                        ? 'bg-canvas/20 text-canvas'
                        : 'bg-surface-subtle text-ink-muted'
                    )}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Visual Logo Matrix inside Architectural Spotlight Containers */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {visibleCategories.map((category, categoryIdx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(categoryIdx * 0.04, 0.16),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="p-4 sm:p-6">
                  <div className="mb-4 flex items-center justify-between border-b border-border-hairline pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[10px] font-semibold text-canvas">
                        {String(categoryIdx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-sm font-semibold tracking-tight text-ink sm:text-base">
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
                          className="group/tile flex items-center gap-2.5 rounded-xl border border-border-hairline bg-surface-subtle/75 px-2.5 py-2.5 transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/30"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-hairline bg-surface p-1.5 transition-transform duration-200 group-hover/tile:scale-105">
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
                          <span className="truncate text-xs font-medium text-ink">
                            {tech}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
