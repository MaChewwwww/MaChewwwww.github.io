import React, { useRef } from 'react';
import { cn } from '../../lib/utils';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'contrast' | 'subtle';
  interactive?: boolean;
}

/**
 * Custom architectural card primitive featuring a crisp top inner bevel highlight,
 * corner reticle on hover, and a pure studio-light specular spotlight that tracks
 * the cursor across matte graphite & crisp paper surfaces without backdrop-blur lag.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className,
  variant = 'default',
  interactive = true,
  onMouseMove,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interactive && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      cardRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      cardRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        'group/spot relative overflow-hidden rounded-2xl border transition-[border-color,box-shadow,transform] duration-300',
        variant === 'default' &&
          'border-border-hairline bg-surface shadow-sm shadow-black/[0.04] dark:shadow-black/25',
        variant === 'subtle' &&
          'border-border-hairline bg-surface-subtle/90',
        variant === 'contrast' &&
          'border-zinc-300/80 bg-[#f4f4f0] text-[#141417] shadow-lg shadow-black/15 dark:border-white/20 dark:bg-[#ecece7] dark:text-[#141417]',
        interactive &&
          variant !== 'contrast' &&
          'hover:border-border-strong hover:shadow-xl hover:shadow-black/[0.07] dark:hover:shadow-black/40',
        className
      )}
      {...rest}
    >
      {/* Crisp neutral top bevel specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-65 transition-opacity duration-300 group-hover/spot:opacity-100 dark:via-white/25"
      />

      {/* Pure studio-light cursor spotlight wash (desktop pointer only) */}
      {interactive && variant !== 'contrast' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 sm:block group-hover/spot:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), var(--spotlight-surface), transparent 65%)',
          }}
        />
      )}

      {/* Subtle architectural corner reticle on hover */}
      {interactive && variant !== 'contrast' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-ink/0 transition-colors duration-300 group-hover/spot:border-ink/35"
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
