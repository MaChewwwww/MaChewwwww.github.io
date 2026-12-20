import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profileData } from '../data/profile';
import { assetUrl } from '../lib/utils';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const socialLinks = [
    { label: 'GitHub', href: profileData.social.github },
    { label: 'LinkedIn', href: profileData.social.linkedin },
    { label: 'Facebook', href: profileData.social.facebook },
    { label: 'Instagram', href: profileData.social.instagram },
  ];

  return (
    <footer
      id="contact"
      className="border-t border-border-hairline bg-surface/40 pt-24 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-border-hairline bg-surface p-8 sm:p-12"
        >
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-xl space-y-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={assetUrl(profileData.studioImage)}
                  alt={profileData.name}
                  className="h-12 w-12 rounded-2xl border border-border-hairline object-cover object-top"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                    05 / Contact
                  </p>
                  <div className="mt-1 inline-flex items-center gap-2 text-xs font-medium text-ink-secondary">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{profileData.availability}</span>
                  </div>
                </div>
              </div>

              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Let&apos;s build something reliable together.
              </h2>

              <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                Open to software engineering roles, full-stack freelance engagements,
                and technical collaborations. Reach out directly by email or connect on
                any platform below.
              </p>
            </div>

            {/* Interactive Email Copy + Direct Mailto Actions */}
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-border-hairline bg-surface-subtle px-4 py-3 font-mono text-xs text-ink transition-colors hover:border-border-strong hover:bg-surface-elevated cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Copied to clipboard
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-ink-muted" />
                    <span>{profileData.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Links Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-6">
            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border-hairline bg-surface-subtle/60 px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                </a>
              ))}
            </div>

            <a
              href={assetUrl(profileData.resumeUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted transition-colors hover:text-ink"
            >
              <span>PAROCHA-CV_v2.pdf</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Minimal Copyright Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 text-xs text-ink-muted sm:flex-row">
          <p>&copy; {new Date().getFullYear()} John Mathew C. Parocha. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Built with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
