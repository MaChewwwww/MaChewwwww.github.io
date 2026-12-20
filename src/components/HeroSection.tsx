import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { assetUrl } from '../lib/utils';

const SocialIconLink: React.FC<{
  href: string;
  label: string;
  children: React.ReactNode;
}> = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={label}
    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-hairline bg-surface text-ink-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:text-ink"
  >
    {children}
  </a>
);

export const HeroSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle architectural background dots + soft ambient top light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-dots [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-glow"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Introduction */}
          <div className="order-2 lg:order-1 lg:col-span-7 space-y-7">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-border-hairline bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-ink-secondary backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{profileData.availability}</span>
            </motion.div>

            {/* Name & Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <h1 className="font-display text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                {profileData.name}
              </h1>

              <p className="font-display text-lg font-medium tracking-tight text-ink-secondary sm:text-xl">
                {profileData.role}
                <span className="mx-2.5 text-border-strong">/</span>
                <span className="text-ink">{profileData.secondaryRole}</span>
              </p>

              <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                Building robust, scalable backend architectures and AI-driven full-stack
                systems — engineered with precision, clarity, and real-world reliability.
              </p>
            </motion.div>

            {/* Education Credential Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex max-w-full items-center gap-3 rounded-2xl border border-border-hairline bg-surface/80 px-4 py-3 backdrop-blur-sm"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-hairline bg-surface-subtle text-ink">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">
                  {profileData.education.degree}
                </p>
                <p className="truncate text-xs text-ink-secondary">
                  {profileData.education.institution}
                </p>
              </div>
            </motion.div>

            {/* Minimalist Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-border-hairline py-4"
            >
              {profileData.stats.map((stat, idx) => (
                <div key={stat.label} className="flex items-center gap-8">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums">
                      {stat.value}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                      {stat.label}
                    </span>
                  </div>
                  {idx < profileData.stats.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-5 w-px bg-border-hairline sm:block"
                    />
                  )}
                </div>
              ))}
            </motion.div>

            {/* Primary CTAs & Social Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-5 pt-1"
            >
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-canvas transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
                >
                  <span>View Selected Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={assetUrl(profileData.resumeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl border border-border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-subtle"
                >
                  <FileText className="h-4 w-4 text-ink-secondary" />
                  <span>Download CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <SocialIconLink href={profileData.social.github} label="GitHub">
                  <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </SocialIconLink>

                <SocialIconLink href={profileData.social.linkedin} label="LinkedIn">
                  <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </SocialIconLink>

                <SocialIconLink href={profileData.social.facebook} label="Facebook">
                  <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </SocialIconLink>

                <SocialIconLink href={profileData.social.instagram} label="Instagram">
                  <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </SocialIconLink>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-hairline bg-surface px-3.5 text-xs font-mono text-ink-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:text-ink cursor-pointer"
                  title="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Copied email
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{profileData.email}</span>
                      <span className="sm:hidden">Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Architectural Studio Portrait Frame (Formal_Picture.png Cutout) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
          >
            <div className="group relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Subtle outer editorial frame */}
              <div className="relative aspect-[4/4.45] overflow-hidden rounded-3xl border border-border-hairline bg-studio-portrait shadow-2xl shadow-black/10 dark:shadow-black/50">
                {/* Architectural dot grid inside studio frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-architectural-dots opacity-70 [mask-image:radial-gradient(circle_at_50%_40%,black_25%,transparent_85%)]"
                />

                {/* Top specular hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/20"
                />

                {/* Architectural corner registration ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-ink/20"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r border-ink/20"
                />

                {/* Subtle top monospace metadata */}
                <div className="pointer-events-none absolute top-4 inset-x-0 flex justify-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    PORTRAIT · 01
                  </span>
                </div>

                {/* Transparent Formal Cutout Portrait */}
                <img
                  src={assetUrl(profileData.cutoutImage)}
                  alt={`${profileData.name} formal portrait`}
                  className="absolute inset-x-0 bottom-0 mx-auto h-[91%] w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />

                {/* Gentle bottom vignette for crisp caption legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent dark:from-black/75 dark:via-black/25"
                />

                {/* Minimalist Studio Caption */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-white backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="font-display text-xs font-semibold tracking-tight">
                      John Mathew Parocha
                    </p>
                    <p className="font-mono text-[10px] text-white/70">
                      PUPQC · BSIT
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300 ring-1 ring-emerald-400/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
