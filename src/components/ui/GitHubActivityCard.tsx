import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Calendar, Flame, GitCommitHorizontal, Zap } from 'lucide-react';
import { cn } from '../../lib/utils';
import { SpotlightCard } from './SpotlightCard';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

interface GitHubActivityCardProps {
  portraitReady: boolean;
  username: string;
  profileUrl: string;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatHumanDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getLevelCellClass(level: 0 | 1 | 2 | 3 | 4): string {
  switch (level) {
    case 0:
      return 'bg-[#ebedf0] ring-1 ring-inset ring-black/[0.04] dark:bg-[#161b22] dark:ring-white/[0.05]';
    case 1:
      return 'bg-[#9be9a8] ring-1 ring-inset ring-black/[0.04] dark:bg-[#0e4429] dark:ring-white/[0.04]';
    case 2:
      return 'bg-[#40c463] ring-1 ring-inset ring-black/[0.04] dark:bg-[#006d32] dark:ring-white/[0.04]';
    case 3:
      return 'bg-[#30a14e] ring-1 ring-inset ring-black/[0.04] dark:bg-[#26a641] dark:ring-white/[0.04]';
    case 4:
      return 'bg-[#216e39] ring-1 ring-inset ring-black/[0.04] dark:bg-[#39d353] dark:ring-white/[0.05]';
  }
}

/**
 * Custom GitHub Contribution Heatmap & Live Telemetry Panel.
 * Uses crisp graphite/paper surfaces with authentic GitHub emerald activity blocks
 * and high-contrast inverted stat pills.
 */
export const GitHubActivityCard: React.FC<GitHubActivityCardProps> = ({
  portraitReady,
  username,
  profileUrl,
}) => {
  const [gridVisible, setGridVisible] = useState(false);
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [totalLastYear, setTotalLastYear] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as ContributionApiResponse;
        if (!active) return;
        const list = Array.isArray(json.contributions) ? json.contributions : [];
        setDays(list);
        const total =
          json.total?.lastYear ??
          list.reduce((sum, item) => sum + (item.count || 0), 0);
        setTotalLastYear(total);
      } catch {
        if (active && !controller.signal.aborted) {
          setError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [username]);

  const { weeks, monthLabels, stats } = useMemo(() => {
    if (days.length === 0) {
      return {
        weeks: [] as (ContributionDay | null)[][],
        monthLabels: [] as { label: string; colIndex: number }[],
        stats: { total: 0, activeDays: 0, longestStreak: 0, peakDay: 0 },
      };
    }

    let activeDays = 0;
    let longestStreak = 0;
    let currentRun = 0;
    let peakDay = 0;
    let computedTotal = 0;

    for (const day of days) {
      computedTotal += day.count;
      if (day.count > 0) {
        activeDays += 1;
        currentRun += 1;
        if (currentRun > longestStreak) longestStreak = currentRun;
        if (day.count > peakDay) peakDay = day.count;
      } else {
        currentRun = 0;
      }
    }

    const firstParts = days[0].date.split('-').map(Number);
    const firstDate = new Date(firstParts[0], firstParts[1] - 1, firstParts[2]);
    const leadingNulls = firstDate.getDay();

    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: leadingNulls }, () => null),
      ...days,
    ];

    const groupedWeeks: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      groupedWeeks.push(slice);
    }

    const labels: { label: string; colIndex: number }[] = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, colIndex) => {
      const firstReal = week.find(Boolean);
      if (!firstReal) return;
      const monthIndex = Number(firstReal.date.split('-')[1]) - 1;
      if (monthIndex !== lastMonth) {
        if (labels.length > 0 && colIndex - labels[labels.length - 1].colIndex < 3) {
          labels[labels.length - 1] = { label: MONTH_NAMES[monthIndex], colIndex };
        } else {
          labels.push({ label: MONTH_NAMES[monthIndex], colIndex });
        }
        lastMonth = monthIndex;
      }
    });

    return {
      weeks: groupedWeeks,
      monthLabels: labels,
      stats: {
        total: totalLastYear ?? computedTotal,
        activeDays,
        longestStreak,
        peakDay,
      },
    };
  }, [days, totalLastYear]);

  const statPills = [
    {
      label: 'Contributions',
      value: loading ? '--' : stats.total.toLocaleString(),
      icon: GitCommitHorizontal,
      highlight: true,
    },
    {
      label: 'Active Days',
      value: loading ? '--' : String(stats.activeDays),
      icon: Calendar,
      highlight: false,
    },
    {
      label: 'Best Streak',
      value: loading ? '--' : `${stats.longestStreak}d`,
      icon: Flame,
      highlight: false,
    },
    {
      label: 'Peak Day',
      value: loading ? '--' : `${stats.peakDay}`,
      icon: Zap,
      highlight: false,
    },
  ];

  return (
    <SpotlightCard className="p-5 sm:p-6">
      {/* Header Row: Title + Live Hover Telemetry + Stats */}
      <div className="mb-5 flex flex-col items-center gap-4 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
        <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:items-center sm:gap-3">
          {/* High-contrast inverted GitHub mark badge */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-canvas shadow-xs">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <h2 className="font-display text-sm font-semibold tracking-tight text-ink sm:text-[15px]">
                GitHub Activity
              </h2>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 rounded-full border border-border-strong/70 bg-surface-subtle px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                <span>@{username}</span>
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
              {hoveredDay ? (
                <span className="text-ink">
                  <strong className="font-semibold">
                    {hoveredDay.count} {hoveredDay.count === 1 ? 'contribution' : 'contributions'}
                  </strong>{' '}
                  on {formatHumanDate(hoveredDay.date)}
                </span>
              ) : (
                <span>12-Months commit telemetry | Hover any cell to inspect</span>
              )}
            </p>
          </div>
        </div>

        {/* Computed Live Stats Ribbon (First tile inverted for crisp light/dark variety) */}
        <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4 lg:w-auto">
          {statPills.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={cn(
                  'flex items-center justify-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-transform duration-200 hover:-translate-y-0.5 sm:justify-start',
                  item.highlight
                    ? 'border-ink bg-ink text-canvas shadow-xs'
                    : 'border-border-hairline bg-surface-subtle/85 text-ink'
                )}
              >
                <Icon
                  className={cn(
                    'h-3.5 w-3.5 shrink-0',
                    item.highlight ? 'text-canvas/80' : 'text-ink-secondary'
                  )}
                />
                <div className="min-w-0 leading-tight">
                  <p className="font-mono text-xs font-semibold tabular-nums">
                    {item.value}
                  </p>
                  <p
                    className={cn(
                      'truncate text-[10px]',
                      item.highlight ? 'text-canvas/70' : 'text-ink-muted'
                    )}
                  >
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Heatmap Matrix */}
      {error ? (
        <div className="flex items-center justify-between rounded-xl border border-border-hairline bg-surface-subtle px-4 py-5 text-xs text-ink-secondary">
          <span>Unable to reach live GitHub contributions feed right now.</span>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-ink underline underline-offset-4"
          >
            <span>Open GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      ) : loading ? (
        <div className="h-[116px] w-full animate-pulse rounded-xl bg-surface-subtle" />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-x-auto pb-1 thin-scrollbar"
          data-portrait-ready={portraitReady}
          viewport={{ once: true, amount: 0.35 }}
          data-grid-visible={gridVisible}
          onViewportEnter={() => setGridVisible(true)}
        >
          <div className="mx-auto w-max">
            {/* Month Labels */}
            <div className="mb-1.5 flex pl-7">
              <div
                className="relative h-3.5"
                style={{ width: `${weeks.length * 15}px` }}
              >
                {monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.colIndex}`}
                    style={{ left: `${m.colIndex * 15}px` }}
                    className="absolute top-0 font-mono text-[10px] text-ink-muted"
                  >
                    {m.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Grid: Weekday Axis + 53-Week Columns */}
            <div className="flex items-start gap-2">
              <div className="grid grid-rows-7 gap-[3px] pt-[1px] font-mono text-[9px] text-ink-muted select-none">
                <span className="h-[12px] leading-[12px]" />
                <span className="h-[12px] leading-[12px]">Mon</span>
                <span className="h-[12px] leading-[12px]" />
                <span className="h-[12px] leading-[12px]">Wed</span>
                <span className="h-[12px] leading-[12px]" />
                <span className="h-[12px] leading-[12px]">Fri</span>
                <span className="h-[12px] leading-[12px]" />
              </div>

              <div
                className="flex gap-[3px]"
                onMouseLeave={() => setHoveredDay(null)}
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                    {week.map((day, dIdx) => {
                      if (!day) {
                        return <span key={dIdx} className="h-[12px] w-[12px]" />;
                      }
                      const isHovered = hoveredDay?.date === day.date;
                      return (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setHoveredDay(day)}
                          onFocus={() => setHoveredDay(day)}
                          aria-label={`${day.count} contributions on ${formatHumanDate(day.date)}`}
                          className={cn(
                            'h-[12px] w-[12px] rounded-[3px] transition-all duration-150 cursor-pointer focus:outline-none',
                            getLevelCellClass(0),
                            isHovered &&
                              'scale-125 ring-2 ring-ink dark:ring-white z-10'
                          )}
                        >
                          {day.level > 0 && (
                            <span
                              aria-hidden="true"
                              className={cn('contribution-fill block size-full rounded-[3px]', getLevelCellClass(day.level))}
                              style={{ animationDelay: `${wIdx * 32 + dIdx * 16}ms` }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Bottom Legend Row */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-border-hairline pt-3.5 text-[11px] text-ink-muted sm:justify-between">
        <span className="font-mono text-[10px] tracking-wider">
          Live Sync | GitHub Contributions
        </span>
        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={cn('h-2.5 w-2.5 rounded-[2.5px]', getLevelCellClass(lvl))}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </SpotlightCard>
  );
};
