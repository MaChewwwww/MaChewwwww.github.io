import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { assetUrl } from '../../lib/utils';

interface InteractivePortraitCardProps {
  imageSrc: string;
  name: string;
}

/**
 * Custom interactive studio portrait showcase tailored for transparent cutout photography.
 * Uses neutral softbox studio lighting, damped spring micro-tilt, and subtle architectural
 * corner registration ticks with an unobstructed full-frame portrait view.
 */
export const InteractivePortraitCard: React.FC<InteractivePortraitCardProps> = ({
  imageSrc,
  name,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [0, 1], [4, -4]);
  const imageTranslateX = useTransform(smoothX, [0, 1], [-4, 4]);
  const imageTranslateY = useTransform(smoothY, [0, 1], [-2.5, 2.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(nx);
    mouseY.set(ny);
    el.style.setProperty('--px', `${e.clientX - rect.left}px`);
    el.style.setProperty('--py', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="relative w-full [perspective:1100px]">
      {/* Subtle neutral studio halo behind frame (pure radial gradient — zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2rem] dark:hidden"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.55) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 hidden rounded-[2rem] dark:block"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.08) 0%, transparent 70%)',
        }}
      />

      <motion.div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="portrait-face group relative aspect-[4/3.75] overflow-hidden rounded-[1.75rem] border border-border-strong/75 bg-studio-portrait shadow-2xl shadow-black/15 transition-colors duration-300 hover:border-border-strong dark:shadow-black/50"
      >
        {/* Fine architectural dot texture inside studio backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-architectural-dots opacity-80 [mask-image:radial-gradient(circle_at_50%_38%,black_25%,transparent_88%)]"
        />

        {/* Pure softbox white key-light following pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(320px circle at var(--px, 50%) var(--py, 32%), rgba(255, 255, 255, 0.24), transparent 65%)',
          }}
        />

        {/* Crisp silver top specular bevel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent dark:via-white/40"
        />

        {/* Subtle four-corner architectural registration ticks */}
        <span
          aria-hidden="true"
          className="portrait-corner pointer-events-none absolute top-4 left-4 h-3.5 w-3.5 rounded-tl-[2px] border-t-2 border-l-2 border-ink/35"
        />
        <span
          aria-hidden="true"
          className="portrait-corner pointer-events-none absolute top-4 right-4 h-3.5 w-3.5 rounded-tr-[2px] border-t-2 border-r-2 border-ink/35"
        />
        <span
          aria-hidden="true"
          className="portrait-corner pointer-events-none absolute bottom-4 left-4 z-10 h-3.5 w-3.5 rounded-bl-[2px] border-b-2 border-l-2 border-ink/35"
        />
        <span
          aria-hidden="true"
          className="portrait-corner pointer-events-none absolute right-4 bottom-4 z-10 h-3.5 w-3.5 rounded-br-[2px] border-r-2 border-b-2 border-ink/35"
        />

        {/* Unobstructed Transparent Formal Cutout Portrait */}
        <motion.img
          src={assetUrl(imageSrc)}
          alt={`${name} formal studio portrait`}
          decoding="async"
          style={{ x: imageTranslateX, y: imageTranslateY }}
          className="absolute inset-x-0 bottom-0 mx-auto h-[93%] w-full object-contain object-bottom will-change-transform drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)]"
        />
      </motion.div>
    </div>
  );
};
