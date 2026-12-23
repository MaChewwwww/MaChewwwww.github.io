import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  Code2,
  Copy,
  FileText,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { assetUrl } from '../lib/utils';

const SOCIAL_ITEMS: {
  label: string;
  key: keyof typeof profileData.social;
  icon: React.ReactNode;
}[] = [
  {
    label: 'GitHub',
    key: 'github',
    icon: (
      <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    key: 'linkedin',
    icon: (
      <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    key: 'facebook',
    icon: (
      <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    key: 'instagram',
    icon: (
      <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
];

const ENGAGEMENT_TAGS = [
  { icon: Briefcase, label: 'Software Engineering' },
  { icon: Code2, label: 'Freelance Consulting' },
  { icon: MapPin, label: 'Philippines - Remote / Hybrid' },
];

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profileData.email
  )}&su=${encodeURIComponent('Portfolio Inquiry')}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-canvas-alt/70 pt-24 pb-12 sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="section-accent-divider absolute inset-x-0 top-0 h-px"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          {/* High-Contrast Inverted Architectural Closing Card (Pearl Paper in Dark Mode, Matte Charcoal in Light Mode) */}
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-[#1b1b20] p-7 text-[#f7f7f5] shadow-2xl shadow-black/15 sm:p-10 lg:p-12 dark:border-white/25 dark:bg-[#efefe9] dark:text-[#141417] dark:shadow-black/40">
            {/* Subtle top bevel highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/85"
            />

            {/* Subtle architectural dot matrix fade in upper-right corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07] dark:opacity-[0.08]"
              style={{
                backgroundImage:
                  'radial-gradient(currentColor 1px, transparent 1px)',
                backgroundSize: '20px 20px',
                maskImage:
                  'radial-gradient(ellipse 65% 60% at 85% 20%, black 0%, transparent 75%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 65% 60% at 85% 20%, black 0%, transparent 75%)',
              }}
            />

            {/* Top Header Bar: Section Index Badge + Dash Left + Live Availability Right */}
            <div className="relative flex flex-wrap items-center justify-center gap-4 border-b border-white/12 pb-6 sm:justify-between dark:border-black/10">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex w-fit items-center overflow-hidden rounded-full border border-white/20 font-mono text-[11px] uppercase tracking-[0.14em] dark:border-black/20">
                  <span className="bg-white px-2.5 py-1 font-semibold text-[#141417] dark:bg-[#141417] dark:text-[#f7f7f5]">
                    05
                  </span>
                  <span className="px-3 py-1 font-medium opacity-85">
                    Contact
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-px w-12 bg-[#f7f7f5]/85 sm:block dark:bg-[#141417]"
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/12 px-3.5 py-1.5 text-xs font-medium text-emerald-300 dark:border-emerald-700/30 dark:bg-emerald-600/12 dark:text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 dark:bg-emerald-600" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 dark:bg-emerald-600" />
                </span>
                <span>{profileData.availability}</span>
              </div>
            </div>

            {/* Main 2-Column Content: Pitch & Capabilities Left + Direct Channel Panel Right */}
            <div className="relative grid grid-cols-1 gap-8 pt-8 lg:grid-cols-12 lg:items-center">
              <div className="flex flex-col items-center space-y-5 text-center lg:col-span-7 lg:items-start lg:text-left">
                <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                  Let&apos;s build something reliable together.
                </h2>

                <p className="max-w-xl text-sm leading-relaxed opacity-75 sm:text-base">
                  Open to software engineering roles, full-stack freelance engagements,
                  and technical collaborations. Reach out directly by email or connect on
                  any platform below.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2 pt-1 lg:justify-start">
                  {ENGAGEMENT_TAGS.map((tag, idx) => {
                    const Icon = tag.icon;
                    return (
                      <motion.span
                        key={tag.label}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.35,
                          delay: idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.06] px-3 py-1.5 text-xs font-medium opacity-90 dark:border-black/12 dark:bg-black/[0.045]"
                      >
                        <Icon className="h-3.5 w-3.5 opacity-70" />
                        <span>{tag.label}</span>
                      </motion.span>
                    );
                  })}
                </div>
              </div>

              {/* Elevated Direct Channel Action Panel */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none"
              >
                <div className="rounded-2xl border border-white/14 bg-white/[0.05] p-5 dark:border-black/10 dark:bg-black/[0.04]">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] opacity-70">
                      <Send className="h-3 w-3" />
                      <span>Direct Channel</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] opacity-65">
                      <Clock className="h-3 w-3" />
                      <span>Replies within 24h</span>
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f7f7f5] px-5 py-3 text-sm font-semibold text-[#141417] shadow-md transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:opacity-92 active:scale-[0.98] dark:bg-[#141417] dark:text-[#f7f7f5]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send an Email</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex w-full items-center justify-between gap-2.5 rounded-xl border border-white/18 bg-white/[0.06] px-4 py-3 font-mono text-xs transition-colors hover:bg-white/[0.12] active:scale-[0.99] cursor-pointer dark:border-black/14 dark:bg-black/[0.045] dark:hover:bg-black/[0.09]"
                    >
                      {copied ? (
                        <>
                          <span className="inline-flex items-center gap-2 text-emerald-400 dark:text-emerald-700">
                            <Mail className="h-3.5 w-3.5 shrink-0" />
                            <span>Copied to clipboard</span>
                          </span>
                          <Check className="h-4 w-4 shrink-0 text-emerald-400 dark:text-emerald-700" />
                        </>
                      ) : (
                        <>
                          <span className="inline-flex min-w-0 items-center gap-2">
                            <Mail className="h-3.5 w-3.5 shrink-0 opacity-70" />
                            <span className="truncate">{profileData.email}</span>
                          </span>
                          <Copy className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Social Links & CV Strip */}
            <div className="relative mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 lg:flex-row dark:border-black/10">
              <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                {SOCIAL_ITEMS.map((social) => (
                  <a
                    key={social.label}
                    href={profileData.social[social.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-3.5 py-2 text-xs font-medium transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#141417] active:scale-95 dark:border-black/12 dark:bg-black/[0.05] dark:hover:bg-[#141417] dark:hover:text-[#f7f7f5]"
                  >
                    {social.icon}
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                ))}
              </div>

              <a
                href={assetUrl(profileData.resumeUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-white/18 bg-white/[0.07] px-3.5 py-2 font-mono text-xs transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#141417] active:scale-95 dark:border-black/15 dark:bg-black/[0.05] dark:hover:bg-[#141417] dark:hover:text-[#f7f7f5]"
              >
                <FileText className="h-3.5 w-3.5 opacity-75" />
                <span>{profileData.resumeUrl}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-65 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Minimal Copyright Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 text-center text-xs text-ink-muted sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} John Mathew C. Parocha. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Crafted with care in the Philippines
          </p>
        </div>
      </div>
    </footer>
  );
};
