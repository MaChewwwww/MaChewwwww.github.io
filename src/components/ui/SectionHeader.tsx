import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  mutedWord?: string;
  description?: string;
}

/**
 * Custom Swiss-architectural section header using high-contrast inverted index tags
 * (white-on-graphite / graphite-on-white) and refined typographic tonal contrast.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  mutedWord,
  description,
}) => {
  const renderTitle = () => {
    if (!mutedWord || !title.includes(mutedWord)) {
      return title;
    }
    const [before, after] = title.split(mutedWord);
    return (
      <>
        {before}
        <span className="text-ink-muted">{mutedWord}</span>
        {after}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left"
    >
      <div className="flex flex-col items-center space-y-3.5 md:items-start">
        <div className="inline-flex items-center gap-2.5">
          {/* High-contrast inverted pill: crisp white index badge + matte surface label */}
          <span className="inline-flex items-center overflow-hidden rounded-full border border-border-strong/70 bg-surface font-mono text-[11px] uppercase tracking-[0.14em] shadow-xs">
            <span className="bg-ink px-2.5 py-1 font-semibold text-canvas">
              {index}
            </span>
            <span className="px-3 py-1 font-medium text-ink-secondary">
              {eyebrow}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-border-strong md:block"
          />
        </div>

        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
          {renderTitle()}
        </h2>
      </div>

      {description && (
        <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
          {description}
        </p>
      )}
    </motion.div>
  );
};
