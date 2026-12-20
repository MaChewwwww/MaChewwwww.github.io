import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Architectural studio canvas with pure neutral lighting:
 * 1. Crisp monochrome scroll telemetry hairline along the top edge
 * 2. Architectural blueprint grid with smooth radial vignette
 * 3. Soft studio daylight / silver softbox light washes (zero neon/AI colors)
 * 4. Subtle tactile paper/film grain overlay
 */
export const AmbientBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top Crisp Monochrome Scroll Progress Rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-ink/85"
      />

      {/* Fixed Studio Architectural Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Architectural Blueprint Grid */}
        <div className="absolute inset-0 bg-blueprint-grid [mask-image:radial-gradient(ellipse_92%_78%_at_50%_22%,black_30%,transparent_96%)]" />

        {/* Soft Studio Overhead Softbox Wash (Top Center-Left) */}
        <div className="animate-ambient-slow absolute -top-48 left-[8%] h-[560px] w-[560px] rounded-full bg-white/65 blur-[130px] dark:bg-zinc-200/[0.075]" />

        {/* Secondary Studio Rim Light (Top Right — lifts the portrait area) */}
        <div className="animate-ambient-slow-reverse absolute top-8 -right-28 h-[500px] w-[500px] rounded-full bg-stone-100/80 blur-[125px] dark:bg-stone-100/[0.065]" />

        {/* Mid-page Soft Daylight Band */}
        <div className="animate-ambient-slow absolute top-[46%] left-[26%] h-[540px] w-[540px] rounded-full bg-white/50 blur-[140px] dark:bg-zinc-300/[0.045]" />

        {/* Lower Soft Studio Lift */}
        <div className="animate-ambient-slow-reverse absolute -bottom-36 right-[14%] h-[440px] w-[440px] rounded-full bg-white/55 blur-[130px] dark:bg-zinc-200/[0.055]" />

        {/* Tactile Paper / Film Grain */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.028] dark:opacity-[0.038]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="portfolio-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#portfolio-grain)" />
        </svg>
      </div>
    </>
  );
};
