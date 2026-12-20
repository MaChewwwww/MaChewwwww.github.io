import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/**
 * High-performance architectural studio canvas (60fps GPU-only):
 * 1. Crisp monochrome scroll telemetry hairline along the top edge
 * 2. Architectural blueprint grid with smooth radial vignette
 * 3. Pure radial-gradient softbox light washes (zero heavy CSS blur() or feTurbulence filters)
 */
export const AmbientBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top Crisp Monochrome Scroll Progress Rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-ink/85 will-change-transform"
      />

      {/* Fixed Studio Architectural Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [contain:strict]"
      >
        {/* Architectural Blueprint Grid */}
        <div className="absolute inset-0 bg-blueprint-grid [mask-image:radial-gradient(ellipse_92%_78%_at_50%_22%,black_30%,transparent_96%)]" />

        {/* Soft Studio Overhead Softbox Wash (zero blur() cost — pure radial gradient) */}
        <div
          className="animate-ambient-slow absolute -top-44 left-[4%] h-[620px] w-[620px] rounded-full will-change-transform dark:hidden"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.18) 42%, transparent 72%)',
          }}
        />
        <div
          className="animate-ambient-slow absolute -top-44 left-[4%] hidden h-[620px] w-[620px] rounded-full will-change-transform dark:block"
          style={{
            background:
              'radial-gradient(circle, rgba(228,228,231,0.085) 0%, rgba(228,228,231,0.025) 45%, transparent 72%)',
          }}
        />

        {/* Secondary Studio Rim Light (Top Right — lifts the portrait area) */}
        <div
          className="animate-ambient-slow-reverse absolute top-4 -right-24 h-[560px] w-[560px] rounded-full will-change-transform dark:hidden"
          style={{
            background:
              'radial-gradient(circle, rgba(245,245,244,0.75) 0%, rgba(245,245,244,0.22) 42%, transparent 72%)',
          }}
        />
        <div
          className="animate-ambient-slow-reverse absolute top-4 -right-24 hidden h-[560px] w-[560px] rounded-full will-change-transform dark:block"
          style={{
            background:
              'radial-gradient(circle, rgba(245,245,244,0.07) 0%, rgba(245,245,244,0.02) 45%, transparent 72%)',
          }}
        />

        {/* Lower Soft Studio Lift */}
        <div
          className="animate-ambient-slow-reverse absolute -bottom-40 right-[12%] h-[520px] w-[520px] rounded-full will-change-transform dark:hidden"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 42%, transparent 72%)',
          }}
        />
        <div
          className="animate-ambient-slow-reverse absolute -bottom-40 right-[12%] hidden h-[520px] w-[520px] rounded-full will-change-transform dark:block"
          style={{
            background:
              'radial-gradient(circle, rgba(228,228,231,0.06) 0%, rgba(228,228,231,0.015) 45%, transparent 72%)',
          }}
        />
      </div>
    </>
  );
};
