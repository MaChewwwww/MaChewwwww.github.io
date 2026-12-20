import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { getTechLogo } from '../../data/techLogos';
import { cn } from '../../lib/utils';

interface TechBadgeListProps {
  technologies: string[];
  maxRows?: number;
}

const GAP_PX = 6; // Tailwind gap-1.5

function fitsWithinRows(
  widths: number[],
  containerWidth: number,
  maxRows: number
): boolean {
  let row = 1;
  let x = 0;

  for (const width of widths) {
    if (x === 0) {
      x = width;
    } else if (x + GAP_PX + width <= containerWidth + 0.5) {
      x += GAP_PX + width;
    } else {
      row += 1;
      if (row > maxRows) return false;
      x = width;
    }
  }

  return true;
}

const TechPill: React.FC<{ tech: string }> = ({ tech }) => {
  const logo = getTechLogo(tech);

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border-hairline bg-surface-subtle/85 px-2 py-1 text-[11px] font-medium text-ink-secondary">
      {logo && (
        <img
          src={logo.src}
          alt=""
          aria-hidden="true"
          className={cn(
            'h-3.5 w-3.5 shrink-0 object-contain',
            logo.invertInDark && 'dark:invert'
          )}
        />
      )}
      <span className="max-w-[96px] truncate">{tech}</span>
    </span>
  );
};

/**
 * Dynamically packs the maximum number of technology badges into `maxRows`
 * (default 2) plus an exact `+N` overflow badge so cards stay visually uniform
 * and never spill onto a third row across any viewport width.
 */
export const TechBadgeList: React.FC<TechBadgeListProps> = ({
  technologies,
  maxRows = 2,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    Math.min(5, technologies.length)
  );

  const recalculate = useCallback(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const containerWidth = container.clientWidth;
    if (containerWidth <= 0) return;

    const children = Array.from(measure.children) as HTMLElement[];
    if (children.length < technologies.length + 1) return;

    const itemWidths = children
      .slice(0, technologies.length)
      .map((el) => el.getBoundingClientRect().width);
    const overflowWidth =
      children[technologies.length].getBoundingClientRect().width;

    if (fitsWithinRows(itemWidths, containerWidth, maxRows)) {
      setVisibleCount(technologies.length);
      return;
    }

    let best = 1;
    for (let k = technologies.length - 1; k >= 1; k--) {
      if (
        fitsWithinRows(
          [...itemWidths.slice(0, k), overflowWidth],
          containerWidth,
          maxRows
        )
      ) {
        best = k;
        break;
      }
    }
    setVisibleCount(best);
  }, [technologies.length, maxRows]);

  useLayoutEffect(() => {
    recalculate();

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) recalculate();
    });

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      return () => {
        cancelled = true;
      };
    }

    const observer = new ResizeObserver(() => {
      recalculate();
    });
    observer.observe(container);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [recalculate]);

  const visibleTechs = technologies.slice(0, visibleCount);
  const overflowCount = Math.max(0, technologies.length - visibleCount);

  return (
    <div ref={containerRef} className="relative mt-4 w-full overflow-hidden">
      {/* Offscreen single-row width measurer (exact pill fonts/padding) */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 flex flex-nowrap items-center gap-1.5"
      >
        {technologies.map((tech) => (
          <TechPill key={`m-${tech}`} tech={tech} />
        ))}
        <span className="inline-flex shrink-0 items-center rounded-md border border-border-strong/70 bg-surface px-2 py-1 font-mono text-[10px] font-medium text-ink-secondary">
          +{technologies.length}
        </span>
      </div>

      {/* Rendered 2-row capped badge strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        {visibleTechs.map((tech) => (
          <TechPill key={tech} tech={tech} />
        ))}
        {overflowCount > 0 && (
          <span className="inline-flex shrink-0 items-center rounded-md border border-border-strong/70 bg-surface px-2 py-1 font-mono text-[10px] font-medium text-ink-secondary">
            +{overflowCount}
          </span>
        )}
      </div>
    </div>
  );
};
