import React from 'react';
import { motion } from 'motion/react';
import {
  Blocks,
  Bot,
  Briefcase,
  Code2,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import {
  profileData,
  type MethodologyGroup,
  type Principle,
} from '../data/profile';
import { assetUrl } from '../lib/utils';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

const PRINCIPLE_ICONS: Record<
  Principle['id'],
  React.ComponentType<{ className?: string }>
> = {
  architecture: Layers,
  ai: Sparkles,
  collaboration: Users,
  mastery: TrendingUp,
};

const CHAPTER_ICONS = [Code2, Trophy, Briefcase];

const METHODOLOGY_ICONS: Record<
  MethodologyGroup['id'],
  React.ComponentType<{ className?: string }>
> = {
  architecture: Blocks,
  devops: GitBranch,
  'ai-engineering': Bot,
  'delivery-qa': ShieldCheck,
};

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-canvas-alt/70 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="section-accent-divider absolute inset-x-0 top-0 h-px"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Turning real-world ideas into dependable software."
          mutedWord="dependable software."
          description="Pursuing my BSIT degree at PUPQC alongside freelance technical consulting, shipping practical software for local clients, students, and campus initiatives."
        />

        {/* Editorial Light-vs-Dark Contrasting Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Card: Structured 3-Chapter Journey Arc + Studio Headshot (Formal_Picture_BG.png) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-5 sm:p-8">
              {/* Identity Header */}
              <div className="mb-7 flex flex-col items-start justify-between gap-4 border-b border-border-hairline pb-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={assetUrl(profileData.studioImage)}
                    alt={`${profileData.name} studio headshot`}
                    className="h-14 w-14 shrink-0 rounded-2xl border border-border-strong object-cover object-top shadow-sm sm:h-16 sm:w-16"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                      My Journey
                    </h3>
                    <p className="text-xs text-ink-secondary sm:text-sm">
                      {profileData.education.institution}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                      {profileData.education.degree}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-lg border border-border-hairline bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-ink-secondary">
                  {profileData.education.period}
                </span>
              </div>

              {/* Structured 3-Chapter Timeline */}
              <div className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-px before:bg-border-hairline sm:space-y-6">
                {profileData.journeyChapters.map((chapter, idx) => {
                  const Icon = CHAPTER_ICONS[idx] ?? Code2;
                  const isFreelance = idx === 2;
                  return (
                    <motion.div
                      key={chapter.step}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group/chap relative flex items-start gap-3.5 sm:gap-4"
                    >
                      {/* Timeline Node */}
                      <div
                        className={
                          isFreelance
                            ? 'relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-canvas shadow-sm transition-transform duration-200 group-hover/chap:scale-105'
                            : 'relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-strong/70 bg-surface-subtle text-ink transition-[transform,border-color,background-color,color] duration-200 group-hover/chap:border-ink group-hover/chap:bg-ink group-hover/chap:text-canvas'
                        }
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      {/* Chapter Body */}
                      <div className="min-w-0 flex-1 rounded-xl border border-transparent bg-surface-subtle/40 p-3.5 transition-colors duration-200 group-hover/chap:border-border-hairline group-hover/chap:bg-surface-subtle/75">
                        <h4 className="font-display text-sm font-semibold tracking-tight text-ink sm:text-[15px]">
                          {chapter.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-[13.5px] sm:leading-6">
                          {chapter.summary}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Card: High-Contrast Inverted Editorial Panel (Pearl White in Dark Mode, Matte Charcoal in Light Mode) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#1e1e23] p-6 text-[#f5f5f2] shadow-lg shadow-black/15 sm:p-8 dark:border-white/25 dark:bg-[#efefe9] dark:text-[#141417] dark:shadow-black/35">
              {/* Subtle top specular line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/80"
              />

              <div>
                <div className="mb-6 flex items-center justify-between border-b border-white/12 pb-5 dark:border-black/10">
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    What Drives Me
                  </h3>
                  <span className="rounded-full border border-white/18 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium dark:border-black/15 dark:bg-black/8">
                    04 PILLARS
                  </span>
                </div>

                <div className="flex flex-col divide-y divide-white/10 dark:divide-black/10">
                  {profileData.principles.map((principle, idx) => {
                    const Icon = PRINCIPLE_ICONS[principle.id];
                    return (
                      <motion.div
                        key={principle.id}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.38,
                          delay: idx * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group flex items-start gap-3.5 py-4 first:pt-0 last:pb-0 transition-transform duration-200 hover:translate-x-1"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-transform duration-200 group-hover:scale-105 dark:border-black/12 dark:bg-[#18181b] dark:text-[#f7f7f5]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-sm font-semibold">
                              {principle.title}
                            </h4>
                            <span className="font-mono text-[10px] opacity-55">
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed opacity-75 sm:text-[13px]">
                            {principle.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Compact Bottom Focus Strip */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-white/12 pt-4 font-mono text-[10px] uppercase tracking-wider opacity-70 sm:justify-between dark:border-black/10">
                <span>Core Focus</span>
                <span>Software Engineering | Consultation</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Methodologies & Engineering Practices — 2x2 Architectural Capability Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-6"
        >
          <SpotlightCard className="p-5 sm:p-8">
            <div className="mb-6 flex flex-col items-center justify-between gap-3 border-b border-border-hairline pb-5 text-center sm:flex-row sm:text-left">
              <div>
                <h3 className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                  Methodologies & Engineering Practices
                </h3>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  How I architect, ship, verify, and scale software from spec to deployment.
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-border-hairline bg-surface-subtle px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                {profileData.methodologies.length} Disciplines
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {profileData.methodologies.map((group, idx) => {
                const Icon = METHODOLOGY_ICONS[group.id];
                return (
                  <motion.div
                    key={group.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.38,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group/meth flex flex-col justify-between rounded-2xl border border-border-hairline bg-surface-subtle/55 p-5 transition-[border-color,background-color] duration-200 hover:border-border-strong hover:bg-surface-subtle/90"
                  >
                    <div>
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-canvas shadow-xs transition-transform duration-200 group-hover/meth:scale-105">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="font-display text-sm font-semibold tracking-tight text-ink">
                              {group.category}
                            </h4>
                            <p className="mt-0.5 text-xs leading-snug text-ink-secondary">
                              {group.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-md border border-border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted tabular-nums">
                          {group.items.length}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border-hairline/70 pt-3.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center rounded-lg border border-border-hairline bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-canvas"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};
