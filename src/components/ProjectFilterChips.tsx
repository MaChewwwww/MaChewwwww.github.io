import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Globe,
  GraduationCap,
  LayoutGrid,
  RotateCcw,
  Terminal,
  Trophy,
} from 'lucide-react';
import { type Project, type ProjectCategory } from '../data/projects';
import { cn } from '../lib/utils';

export interface CategoryVisualConfig {
  label: ProjectCategory;
  shortLabel: string;
  axis: 'origin' | 'status';
  icon: React.ComponentType<{ className?: string }>;
  activeClass: string;
  activeCountClass: string;
  badgeClass: string;
  hasLivePulse?: boolean;
}

const CATEGORY_VISUALS: Record<ProjectCategory, CategoryVisualConfig> = {
  'Academic & Research': {
    label: 'Academic & Research',
    shortLabel: 'Academic & Research',
    axis: 'origin',
    icon: GraduationCap,
    activeClass:
      'border-ink bg-ink text-canvas shadow-sm',
    activeCountClass:
      'bg-canvas/20 text-canvas',
    badgeClass:
      'border-border-strong/70 bg-surface-subtle text-ink',
  },
  Hackathon: {
    label: 'Hackathon',
    shortLabel: 'Hackathon',
    axis: 'origin',
    icon: Trophy,
    activeClass:
      'border-cyan-600/60 bg-cyan-500/14 text-cyan-950 dark:border-cyan-300/55 dark:bg-cyan-400/15 dark:text-cyan-200',
    activeCountClass:
      'bg-cyan-600/15 text-cyan-950 dark:bg-cyan-300/20 dark:text-cyan-100',
    badgeClass:
      'border-cyan-600/25 bg-cyan-500/10 text-cyan-950 dark:border-cyan-300/25 dark:bg-cyan-400/10 dark:text-cyan-200',
  },
  Freelance: {
    label: 'Freelance',
    shortLabel: 'Freelance',
    axis: 'origin',
    icon: Briefcase,
    activeClass:
      'border-amber-600/60 bg-amber-500/14 text-amber-900 dark:border-amber-300/55 dark:bg-amber-400/15 dark:text-amber-200',
    activeCountClass:
      'bg-amber-600/15 text-amber-900 dark:bg-amber-300/20 dark:text-amber-100',
    badgeClass:
      'border-amber-600/25 bg-amber-500/10 text-amber-900 dark:border-amber-300/25 dark:bg-amber-400/10 dark:text-amber-200',
  },
  Deployed: {
    label: 'Deployed',
    shortLabel: 'Deployed',
    axis: 'status',
    icon: Globe,
    activeClass:
      'border-emerald-600/60 bg-emerald-500/14 text-emerald-900 dark:border-emerald-400/55 dark:bg-emerald-400/15 dark:text-emerald-200',
    activeCountClass:
      'bg-emerald-600/15 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-100',
    badgeClass:
      'border-emerald-600/25 bg-emerald-500/10 text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300',
    hasLivePulse: true,
  },
  Local: {
    label: 'Local',
    shortLabel: 'Local',
    axis: 'status',
    icon: Terminal,
    activeClass:
      'border-zinc-500/70 bg-zinc-500/16 text-ink dark:border-zinc-300/55 dark:bg-zinc-200/15 dark:text-white',
    activeCountClass:
      'bg-ink/12 text-ink dark:bg-white/20 dark:text-white',
    badgeClass:
      'border-border-hairline bg-surface-subtle text-ink-secondary',
  },
};

export const CategoryBadge: React.FC<{
  category: ProjectCategory;
  onClick?: (e: React.MouseEvent) => void;
  active?: boolean;
}> = ({ category, onClick, active }) => {
  const meta = CATEGORY_VISUALS[category];
  const Icon = meta.icon;

  const content = (
    <>
      {meta.hasLivePulse ? (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
      ) : (
        <Icon className="h-3 w-3 shrink-0 opacity-85" />
      )}
      <span>{meta.shortLabel}</span>
    </>
  );

  const classes = cn(
    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-tight transition-all duration-150',
    active ? meta.activeClass : meta.badgeClass,
    onClick && 'cursor-pointer hover:brightness-110'
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }

  return <span className={classes}>{content}</span>;
};

interface ProjectFilterChipsProps {
  projects: Project[];
  selectedCategories: ProjectCategory[];
  filteredCount: number;
  onToggleCategory: (category: ProjectCategory) => void;
  onReset: () => void;
}

const ORIGIN_CATEGORIES: ProjectCategory[] = [
  'Academic & Research',
  'Hackathon',
  'Freelance',
];
const STATUS_CATEGORIES: ProjectCategory[] = ['Deployed', 'Local'];

export const ProjectFilterChips: React.FC<ProjectFilterChipsProps> = ({
  projects,
  selectedCategories,
  filteredCount,
  onToggleCategory,
  onReset,
}) => {
  const isAllActive = selectedCategories.length === 0;

  const getChipCount = (category: ProjectCategory): number => {
    const isSelected = selectedCategories.includes(category);
    if (isSelected) {
      return filteredCount;
    }
    const base = STATUS_CATEGORIES.includes(category)
      ? selectedCategories.filter((item) => !STATUS_CATEGORIES.includes(item))
      : selectedCategories;
    const hypothetical = [...base, category];
    return projects.filter((project) =>
      hypothetical.every((cat) => project.categories.includes(cat))
    ).length;
  };

  const renderChip = (category: ProjectCategory) => {
    const meta = CATEGORY_VISUALS[category];
    const Icon = meta.icon;
    const isSelected = selectedCategories.includes(category);
    const count = getChipCount(category);
    const isZeroPreview = !isSelected && count === 0;

    return (
      <motion.button
        key={category}
        type="button"
        onClick={() => onToggleCategory(category)}
        aria-pressed={isSelected}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className={cn(
          'group relative inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer select-none sm:text-[13px]',
          isSelected
            ? meta.activeClass
            : 'border-border-hairline bg-surface-subtle/75 text-ink-secondary hover:border-border-strong hover:bg-surface hover:text-ink',
          isZeroPreview && 'opacity-45 hover:opacity-80'
        )}
      >
        <span className="relative flex items-center justify-center">
          {meta.hasLivePulse ? (
            <span className="relative flex h-2 w-2">
              <span
                className={cn(
                  'absolute inline-flex h-full w-full rounded-full bg-emerald-400',
                  isSelected ? 'animate-pulse-ring' : 'opacity-45'
                )}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
          ) : (
            <Icon className="h-3.5 w-3.5 shrink-0" />
          )}
        </span>

        <span>{meta.label}</span>

        <span
          className={cn(
            'inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums transition-colors',
            isSelected
              ? meta.activeCountClass
              : 'bg-surface text-ink-muted group-hover:text-ink-secondary'
          )}
        >
          {count}
        </span>
      </motion.button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-wrap items-center justify-center gap-3 lg:justify-start"
    >
      {/* Custom Tactile Filter Dock */}
      <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl border border-border-hairline bg-surface p-2 shadow-xs sm:justify-start sm:gap-2.5 sm:p-2.5">
        {/* All Chip — Crisp Inverted Monochrome Pill */}
        <motion.button
          type="button"
          onClick={onReset}
          aria-pressed={isAllActive}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={cn(
            'inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer select-none sm:text-[13px]',
            isAllActive
              ? 'border-ink bg-ink text-canvas shadow-xs'
              : 'border-border-hairline bg-surface-subtle/75 text-ink-secondary hover:border-border-strong hover:bg-surface hover:text-ink'
          )}
        >
          <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
          <span>All</span>
          <span
            className={cn(
              'inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums',
              isAllActive
                ? 'bg-canvas/20 text-canvas'
                : 'bg-surface text-ink-muted'
            )}
          >
            {projects.length}
          </span>
        </motion.button>

        <span
          aria-hidden="true"
          className="mx-0.5 hidden h-5 w-px bg-border-hairline sm:block"
        />

        {/* Origin Axis Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          {ORIGIN_CATEGORIES.map(renderChip)}
        </div>

        <span
          aria-hidden="true"
          className="mx-0.5 hidden h-5 w-px bg-border-hairline sm:block"
        />

        {/* Deployment Status Axis Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          {STATUS_CATEGORIES.map(renderChip)}
        </div>
      </div>

      {/* Inline Reset Button (appears beside the filter dock when filters are active) */}
      <AnimatePresence>
        {!isAllActive && (
          <motion.button
            key="reset-filters"
            type="button"
            onClick={onReset}
            initial={{ opacity: 0, x: -6, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -6, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong/75 bg-surface px-3.5 py-2.5 font-mono text-xs font-medium text-ink shadow-xs transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-canvas active:scale-95 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
