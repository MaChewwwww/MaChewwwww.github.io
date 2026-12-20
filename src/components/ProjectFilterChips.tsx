import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Check,
  Globe,
  GraduationCap,
  LayoutGrid,
  RotateCcw,
  Terminal,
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
  dotClass: string;
  hasLivePulse?: boolean;
}

const CATEGORY_VISUALS: Record<ProjectCategory, CategoryVisualConfig> = {
  'Academic & Research': {
    label: 'Academic & Research',
    shortLabel: 'Academic & Research',
    axis: 'origin',
    icon: GraduationCap,
    activeClass:
      'border-indigo-500/55 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/45 dark:bg-indigo-500/15 dark:text-indigo-200 shadow-[0_0_24px_-8px_rgba(99,102,241,0.55)]',
    activeCountClass:
      'bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-200',
    badgeClass:
      'border-indigo-500/25 bg-indigo-500/8 text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/12 dark:text-indigo-300',
    dotClass: 'bg-indigo-500 dark:bg-indigo-400',
  },
  Freelance: {
    label: 'Freelance',
    shortLabel: 'Freelance',
    axis: 'origin',
    icon: Briefcase,
    activeClass:
      'border-amber-500/55 bg-amber-500/10 text-amber-800 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200 shadow-[0_0_24px_-8px_rgba(245,158,11,0.55)]',
    activeCountClass:
      'bg-amber-500/15 text-amber-800 dark:bg-amber-400/20 dark:text-amber-200',
    badgeClass:
      'border-amber-500/25 bg-amber-500/8 text-amber-800 dark:border-amber-400/25 dark:bg-amber-500/12 dark:text-amber-300',
    dotClass: 'bg-amber-500 dark:bg-amber-400',
  },
  Deployed: {
    label: 'Deployed',
    shortLabel: 'Deployed',
    axis: 'status',
    icon: Globe,
    activeClass:
      'border-emerald-500/55 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-200 shadow-[0_0_24px_-8px_rgba(16,185,129,0.55)]',
    activeCountClass:
      'bg-emerald-500/15 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200',
    badgeClass:
      'border-emerald-500/25 bg-emerald-500/8 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/12 dark:text-emerald-300',
    dotClass: 'bg-emerald-500 dark:bg-emerald-400',
    hasLivePulse: true,
  },
  Local: {
    label: 'Local',
    shortLabel: 'Local',
    axis: 'status',
    icon: Terminal,
    activeClass:
      'border-sky-500/55 bg-sky-500/10 text-sky-800 dark:border-sky-400/45 dark:bg-sky-500/15 dark:text-sky-200 shadow-[0_0_24px_-8px_rgba(14,165,233,0.55)]',
    activeCountClass:
      'bg-sky-500/15 text-sky-800 dark:bg-sky-400/20 dark:text-sky-200',
    badgeClass:
      'border-sky-500/25 bg-sky-500/8 text-sky-800 dark:border-sky-400/25 dark:bg-sky-500/12 dark:text-sky-300',
    dotClass: 'bg-sky-500 dark:bg-sky-400',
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

const ORIGIN_CATEGORIES: ProjectCategory[] = ['Academic & Research', 'Freelance'];
const STATUS_CATEGORIES: ProjectCategory[] = ['Deployed', 'Local'];

export const ProjectFilterChips: React.FC<ProjectFilterChipsProps> = ({
  projects,
  selectedCategories,
  filteredCount,
  onToggleCategory,
  onReset,
}) => {
  const isAllActive = selectedCategories.length === 0;

  // Compute live combinable match counts for every chip
  const getChipCount = (category: ProjectCategory): number => {
    const isSelected = selectedCategories.includes(category);
    if (isSelected) {
      return filteredCount;
    }
    const hypothetical = [...selectedCategories, category];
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
            : 'border-border-hairline bg-surface text-ink-secondary hover:border-border-strong hover:bg-surface-subtle hover:text-ink',
          isZeroPreview && 'opacity-50 hover:opacity-80'
        )}
      >
        {/* Status Indicator / Icon */}
        <span className="relative flex items-center justify-center">
          {meta.hasLivePulse ? (
            <span className="relative flex h-2 w-2">
              <span
                className={cn(
                  'absolute inline-flex h-full w-full rounded-full bg-emerald-400',
                  isSelected ? 'animate-pulse-ring' : 'opacity-40'
                )}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
          ) : (
            <Icon className="h-3.5 w-3.5 shrink-0" />
          )}
        </span>

        <span>{meta.label}</span>

        {/* Live Match Count Pill */}
        <span
          className={cn(
            'inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums transition-colors',
            isSelected
              ? meta.activeCountClass
              : 'bg-surface-subtle text-ink-muted group-hover:text-ink-secondary'
          )}
        >
          {count}
        </span>

        {/* Active Checkmark Micro-Badge */}
        <AnimatePresence initial={false}>
          {isSelected && (
            <motion.span
              initial={{ width: 0, opacity: 0, scale: 0.6 }}
              animate={{ width: 'auto', opacity: 1, scale: 1 }}
              exit={{ width: 0, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.16 }}
              className="flex items-center overflow-hidden"
            >
              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Main Interactive Chip Rail */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        {/* All Chip */}
        <motion.button
          type="button"
          onClick={onReset}
          aria-pressed={isAllActive}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={cn(
            'inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 cursor-pointer select-none sm:text-[13px]',
            isAllActive
              ? 'border-ink bg-ink text-canvas shadow-sm'
              : 'border-border-hairline bg-surface text-ink-secondary hover:border-border-strong hover:bg-surface-subtle hover:text-ink'
          )}
        >
          <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
          <span>All</span>
          <span
            className={cn(
              'inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums',
              isAllActive
                ? 'bg-canvas/20 text-canvas'
                : 'bg-surface-subtle text-ink-muted'
            )}
          >
            {projects.length}
          </span>
        </motion.button>

        {/* Subtle divider */}
        <span
          aria-hidden="true"
          className="mx-0.5 hidden h-5 w-px bg-border-hairline sm:block"
        />

        {/* Origin Axis Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {ORIGIN_CATEGORIES.map(renderChip)}
        </div>

        {/* Subtle divider */}
        <span
          aria-hidden="true"
          className="mx-0.5 hidden h-5 w-px bg-border-hairline sm:block"
        />

        {/* Deployment Status Axis Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_CATEGORIES.map(renderChip)}
        </div>
      </div>

      {/* Helper Hint / Active Multi-Select Summary */}
      <div className="flex min-h-[28px] flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <AnimatePresence mode="wait">
          {isAllActive ? (
            <motion.p
              key="hint"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="font-mono text-[11px]"
            >
              Tip: Select multiple chips to combine filters (e.g. Freelance + Deployed).
            </motion.p>
          ) : (
            <motion.div
              key="active-summary"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="font-mono text-[11px] text-ink-secondary tabular-nums">
                Showing <strong className="text-ink">{filteredCount}</strong> of{' '}
                {projects.length} projects matching{' '}
                <span className="text-ink">
                  {selectedCategories.join(' + ')}
                </span>
              </span>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 rounded-lg border border-border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
