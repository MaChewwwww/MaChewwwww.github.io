import React from 'react';
import { motion } from 'motion/react';
import { Layers, Sparkles, TrendingUp, Users } from 'lucide-react';
import { profileData, type Principle } from '../data/profile';
import { assetUrl } from '../lib/utils';

const PRINCIPLE_ICONS: Record<Principle['id'], React.ComponentType<{ className?: string }>> = {
  architecture: Layers,
  ai: Sparkles,
  collaboration: Users,
  mastery: TrendingUp,
};

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="border-t border-border-hairline py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-14 space-y-3"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
            01 / About
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Engineering systems with discipline and intent.
          </h2>
        </motion.div>

        {/* Main 12-Col Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Narrative Card with Studio Portrait Identity Header (Formal_Picture_BG.png) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              {/* Studio Identity Header utilizing Formal_Picture_BG.png */}
              <div className="mb-7 flex items-center gap-4 border-b border-border-hairline pb-6">
                <img
                  src={assetUrl(profileData.studioImage)}
                  alt={`${profileData.name} studio headshot`}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-border-hairline object-cover object-top"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                    My Journey
                  </h3>
                  <p className="truncate text-sm text-ink-secondary">
                    {profileData.education.institution}
                  </p>
                  <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                    {profileData.education.degree} · {profileData.education.period}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px] sm:leading-7">
                {profileData.journey.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Card: What Drives Me */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8 lg:col-span-5"
          >
            <div className="mb-6 flex items-center justify-between border-b border-border-hairline pb-5">
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                What Drives Me
              </h3>
              <span className="font-mono text-[11px] text-ink-muted">04 PRINCIPLES</span>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-border-hairline">
              {profileData.principles.map((principle) => {
                const Icon = PRINCIPLE_ICONS[principle.id];
                return (
                  <div
                    key={principle.id}
                    className="group flex items-start gap-3.5 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-hairline bg-surface-subtle text-ink-secondary transition-colors group-hover:border-border-strong group-hover:text-ink">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display text-sm font-semibold text-ink">
                        {principle.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Methodologies & Engineering Practices Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-6 rounded-2xl border border-border-hairline bg-surface p-6 sm:p-7"
        >
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink">
              Methodologies & Engineering Practices
            </h3>
            <span className="font-mono text-xs text-ink-muted">
              Delivery · Architecture · Quality
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-border-hairline">
            {profileData.methodologies.map((group, idx) => (
              <div
                key={group.category}
                className={idx > 0 ? 'md:pl-6' : undefined}
              >
                <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-lg border border-border-hairline bg-surface-subtle px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
