import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useTheme } from '../../context/useTheme';

interface HeroIdentityProps {
  name: string;
  role: string;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_';

/**
 * Custom 3D kinetic identity header:
 * - Single-row desktop display lockup with true multi-layer 3D extruded depth
 * - Zero-jank GPU-composited cursor tilt + shadow parallax (no React re-renders on pointer move)
 * - Staggered 3D entrance animation + subtle brushed metallic specular sweep
 * - Clean icon-free elevated role pill with mechanical character-decode reveal
 */
export const HeroIdentity: React.FC<HeroIdentityProps> = ({ name, role }) => {
  const { theme } = useTheme();
  const stageRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);
  const rotateX = useTransform(smoothY, [0, 1], [4, -4]);

  // Update 3D extruded shadow vector directly via CSS custom properties (0 re-renders)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    pointerX.set(nx);
    pointerY.set(ny);

    const sx = (0.5 - nx) * 2.2 + 0.7;
    const sy = (0.5 - ny) * 1.6 + 1.0;
    el.style.setProperty('--sx', `${sx.toFixed(2)}px`);
    el.style.setProperty('--sy', `${sy.toFixed(2)}px`);
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
    const el = stageRef.current;
    if (el) {
      el.style.setProperty('--sx', '0.8px');
      el.style.setProperty('--sy', '1.0px');
    }
  };

  // Mechanical character-decode animation for the role label
  const [decodedRole, setDecodedRole] = useState(role);
  const decodeIntervalRef = useRef<number | null>(null);

  const runDecode = useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDecodedRole(role);
      return;
    }

    if (decodeIntervalRef.current) {
      window.clearInterval(decodeIntervalRef.current);
    }

    let iteration = 0;
    decodeIntervalRef.current = window.setInterval(() => {
      setDecodedRole(
        role
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return role[index];
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('')
      );

      iteration += 0.7;
      if (iteration >= role.length) {
        setDecodedRole(role);
        if (decodeIntervalRef.current) {
          window.clearInterval(decodeIntervalRef.current);
          decodeIntervalRef.current = null;
        }
      }
    }, 24);
  }, [role]);

  useEffect(() => {
    const timeout = window.setTimeout(runDecode, 220);
    return () => {
      window.clearTimeout(timeout);
      if (decodeIntervalRef.current) {
        window.clearInterval(decodeIntervalRef.current);
      }
    };
  }, [runDecode]);

  // CSS calc()-powered 5-layer machined 3D extrusion driven purely by --sx / --sy
  const extrusionShadow =
    theme === 'dark'
      ? [
          'calc(var(--sx, 0.8px) * 1) calc(var(--sy, 1px) * 1) 0 #44444e',
          'calc(var(--sx, 0.8px) * 2) calc(var(--sy, 1px) * 2) 0 #383842',
          'calc(var(--sx, 0.8px) * 3) calc(var(--sy, 1px) * 3) 0 #2d2d35',
          'calc(var(--sx, 0.8px) * 4) calc(var(--sy, 1px) * 4) 0 #23232a',
          'calc(var(--sx, 0.8px) * 5) calc(var(--sy, 1px) * 5) 0 #1a1a20',
          'calc(var(--sx, 0.8px) * 7) calc(var(--sy, 1px) * 8) 20px rgba(0,0,0,0.6)',
        ].join(', ')
      : [
          'calc(var(--sx, 0.8px) * 1) calc(var(--sy, 1px) * 1) 0 #b8b8c0',
          'calc(var(--sx, 0.8px) * 2) calc(var(--sy, 1px) * 2) 0 #c6c6cd',
          'calc(var(--sx, 0.8px) * 3) calc(var(--sy, 1px) * 3) 0 #d3d3d9',
          'calc(var(--sx, 0.8px) * 4) calc(var(--sy, 1px) * 4) 0 #dedee3',
          'calc(var(--sx, 0.8px) * 5) calc(var(--sy, 1px) * 5) 0 #e7e7eb',
          'calc(var(--sx, 0.8px) * 6) calc(var(--sy, 1px) * 7) 16px rgba(15,15,20,0.16)',
        ].join(', ');

  const words = name.split(' ');

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="space-y-4 [perspective:1000px]"
    >
      {/* Single-Row Desktop 3D Extruded Kinetic Name */}
      <motion.h1
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        aria-label={name}
        className="select-none text-center font-display text-[2.15rem] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[2.85rem] lg:whitespace-nowrap lg:text-left lg:text-[2.9rem] xl:text-[3.35rem]"
      >
        {words.map((word, wordIdx) => (
          <React.Fragment key={`${word}-${wordIdx}`}>
            <motion.span
              initial={{ y: 26, rotateX: -65, opacity: 0 }}
              animate={{ y: 0, rotateX: 0, opacity: 1 }}
              transition={{
                duration: 0.58,
                delay: wordIdx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative inline-block will-change-transform"
            >
              {/* 3D Extruded Depth Backing Layer */}
              <span
                aria-hidden="true"
                style={{ textShadow: extrusionShadow }}
                className="pointer-events-none select-none text-transparent"
              >
                {word}
              </span>
              {/* Brushed Metallic Specular Front Layer */}
              <span className="hero-metallic-text absolute inset-0">{word}</span>
            </motion.span>
            {wordIdx < words.length - 1 && (
              <span className="inline-block w-[0.24em]">&nbsp;</span>
            )}
          </React.Fragment>
        ))}
      </motion.h1>

      {/* Clean Icon-Free Elevated Role Lockup */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={runDecode}
        className="group/role flex flex-wrap items-center justify-center gap-3 lg:justify-start"
      >
        <div className="relative inline-flex items-center overflow-hidden rounded-xl border border-border-strong/75 bg-surface px-4 py-2 shadow-[0_3px_0_0_rgba(0,0,0,0.08)] transition-all duration-200 group-hover/role:-translate-y-0.5 group-hover/role:shadow-[0_5px_0_0_rgba(0,0,0,0.12)] dark:shadow-[0_3px_0_0_rgba(0,0,0,0.45)] dark:group-hover/role:shadow-[0_5px_0_0_rgba(0,0,0,0.55)]">
          {/* Top specular edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent dark:via-white/30"
          />

          <span className="font-mono text-xs font-semibold tracking-wide text-ink sm:text-[13px]">
            {decodedRole}
          </span>
        </div>

        {/* Expanding Architectural Hairline (desktop left-aligned lockup) */}
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="hidden h-px flex-1 origin-left bg-gradient-to-r from-border-strong via-border-hairline to-transparent lg:block max-w-[160px]"
        />
      </motion.div>
    </div>
  );
};
