import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Gamepad2,
  Gem,
  GraduationCap,
  Medal,
  Mic,
  Trophy,
} from 'lucide-react';
import {
  academicOverview,
  certificateData,
  esportsData,
  type OtherAcademicCredential,
} from '../data/credentials';
import { cn } from '../lib/utils';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

type CredentialTab = 'academic' | 'certificates' | 'esports';

const OTHER_CREDENTIAL_STYLES: Record<
  OtherAcademicCredential['kind'],
  {
    icon: React.ComponentType<{ className?: string }>;
    cardClass: string;
    iconClass: string;
  }
> = {
  diamond: {
    icon: Gem,
    cardClass:
      'relative overflow-hidden border-cyan-500/45 bg-gradient-to-br from-white via-cyan-50/90 to-slate-100/90 text-slate-950 shadow-[0_8px_24px_-10px_rgba(6,182,212,0.32)] dark:border-cyan-200/45 dark:from-white/[0.13] dark:via-cyan-200/[0.10] dark:to-slate-200/[0.06] dark:text-white dark:shadow-[0_8px_28px_-10px_rgba(165,243,252,0.38)]',
    iconClass: 'text-cyan-600 dark:text-cyan-200',
  },
  award: {
    icon: Trophy,
    cardClass:
      'border-amber-500/35 bg-amber-500/12 text-amber-950 dark:text-amber-200',
    iconClass: 'text-amber-500',
  },
  scholarship: {
    icon: Medal,
    cardClass:
      'border-emerald-500/35 bg-emerald-500/12 text-emerald-950 dark:text-emerald-200',
    iconClass: 'text-emerald-500 dark:text-emerald-400',
  },
  panelist: {
    icon: Mic,
    cardClass:
      'border-sky-500/35 bg-sky-500/12 text-sky-950 dark:text-sky-200',
    iconClass: 'text-sky-500 dark:text-sky-400',
  },
};

export const CredentialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CredentialTab>('academic');
  const [expandedEsports, setExpandedEsports] = useState<number | null>(0);

  const totalAcademicEntries =
    academicOverview.performance.reduce((sum, g) => sum + g.records.length, 0) +
    academicOverview.leadership.length +
    academicOverview.otherCredentials.length;

  const totalCertificates = certificateData.reduce(
    (sum, p) => sum + p.certificates.length,
    0
  );

  const tabs: {
    id: CredentialTab;
    label: string;
    count: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'academic',
      label: 'Academic',
      count: totalAcademicEntries,
      icon: GraduationCap,
    },
    {
      id: 'certificates',
      label: 'Certificates',
      count: totalCertificates,
      icon: Award,
    },
    {
      id: 'esports',
      label: 'Esports & Leadership',
      count: esportsData.length,
      icon: Gamepad2,
    },
  ];

  return (
    <section id="credentials" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="section-accent-divider absolute inset-x-0 top-0 h-px"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04"
          eyebrow="Credentials"
          title="Academic honors, certifications & leadership."
          mutedWord="certifications & leadership."
          description="Honors recognition, formal coursework certifications, and community leadership across campus tech and competitive esports."
        />

        {/* Crisp Monochrome Segmented Tab Dock */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 -mx-4 flex justify-start overflow-x-auto px-4 hide-scrollbar sm:mx-0 sm:px-0"
        >
          <div
            role="tablist"
            aria-label="Credentials categories"
            className="mx-auto inline-flex items-center gap-1.5 rounded-2xl border border-border-hairline bg-surface p-1.5 shadow-xs lg:mx-0"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'relative inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-[13px]',
                    isActive ? 'text-canvas' : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="credentials-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-0 rounded-xl bg-ink shadow-xs"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={cn(
                      'relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] tabular-nums',
                      isActive
                        ? 'bg-canvas/20 text-canvas'
                        : 'bg-surface-subtle text-ink-muted'
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tab Views */}
        <AnimatePresence mode="wait">
          {activeTab === 'academic' && (
            <motion.div
              key="academic"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* Left Column: Academic Performance & Leadership Positions */}
              <div className="lg:col-span-7">
                <SpotlightCard className="h-full p-6 sm:p-8">
                  <div className="mb-6 flex items-center justify-between gap-3 border-b border-border-hairline pb-5">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                        Academic Performance
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-ink-muted">
                        Senior High School & BS Information Technology
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-canvas shadow-xs">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="space-y-6">
                    {academicOverview.performance.map((group) => (
                      <div key={group.institution}>
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-ink">
                            {group.institution}
                          </h4>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {group.period}
                          </span>
                        </div>
                        <ul className="relative space-y-2.5 border-l border-border-strong pl-4">
                          {group.records.map((detail) => (
                            <li
                              key={detail}
                              className="relative text-sm text-ink-secondary"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute top-2 -left-[21px] h-2 w-2 rounded-full border-2 border-surface bg-ink"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    <div className="border-t border-border-hairline pt-6">
                      <h4 className="mb-3.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        Leadership Positions
                      </h4>
                      <div className="flex flex-col gap-2">
                        {academicOverview.leadership.map((pos) => (
                          <div
                            key={pos}
                            className="flex items-center gap-2.5 rounded-xl border border-border-hairline bg-surface-subtle/70 px-3.5 py-2.5 text-xs font-medium text-ink sm:text-[13px]"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                            <span>{pos}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>

              {/* Right Column: Other Credentials */}
              <div className="lg:col-span-5">
                <SpotlightCard className="h-full p-6 sm:p-8">
                  <div className="mb-6 flex items-center justify-between gap-3 border-b border-border-hairline pb-5">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                        Other Credentials
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-ink-muted">
                        Honors, Awards & Panelist Roles
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-canvas shadow-xs">
                      <Trophy className="h-4 w-4" />
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {academicOverview.otherCredentials.map((item, idx) => {
                      const style = OTHER_CREDENTIAL_STYLES[item.kind];
                      const Icon = style.icon;
                      const isDiamond = item.kind === 'diamond';
                      return (
                        <motion.li
                          key={item.title}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.35,
                            delay: idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={cn(
                            'flex items-start gap-3 rounded-xl border px-3.5 py-3 text-xs font-medium leading-relaxed transition-transform duration-200 hover:-translate-y-0.5 sm:text-[13px]',
                            isDiamond && 'py-3.5',
                            style.cardClass
                          )}
                        >
                          {isDiamond && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
                            />
                          )}
                          <Icon
                            className={cn(
                              'h-4 w-4 shrink-0',
                              isDiamond
                                ? 'mt-1 drop-shadow-[0_0_8px_rgba(165,243,252,0.75)]'
                                : 'mt-0.5',
                              style.iconClass
                            )}
                          />
                          <div className="min-w-0 flex-1">
                            {(item.badge || item.url) && (
                              <div className="mb-1.5 flex items-center justify-between gap-2">
                                {item.badge ? (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/35 bg-cyan-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-800 dark:border-cyan-200/35 dark:bg-cyan-200/15 dark:text-cyan-100">
                                    {item.badge}
                                  </span>
                                ) : (
                                  <span />
                                )}
                                {item.url && (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View post for ${item.title}`}
                                    title="View on LinkedIn"
                                    className="inline-flex shrink-0 items-center justify-center p-0.5 text-cyan-700/80 transition-colors hover:text-cyan-950 dark:text-cyan-200/80 dark:hover:text-white"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            )}
                            <p className={cn(isDiamond && 'font-semibold')}>
                              {item.title}
                            </p>
                            {item.subtitle && (
                              <p className="mt-1 font-mono text-[11px] font-normal opacity-80">
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                </SpotlightCard>
              </div>
            </motion.div>
          )}

          {activeTab === 'certificates' && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              {certificateData.map((provider, providerIdx) => (
                <motion.div
                  key={provider.provider}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: providerIdx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SpotlightCard className="p-5 sm:p-7">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border-hairline pb-4">
                    <div>
                      <h3 className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                        {provider.provider}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                        {provider.certificates.length}{' '}
                        {provider.type === 'certification'
                          ? provider.certificates.length === 1
                            ? 'completed course'
                            : 'completed courses'
                          : 'attended session'}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider',
                        provider.type === 'certification'
                          ? 'border-ink bg-ink text-canvas'
                          : 'border-border-strong/70 bg-surface-subtle text-ink-secondary'
                      )}
                    >
                      {provider.type}
                    </span>
                  </div>

                  <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {provider.certificates.map((cert) => (
                      <li
                        key={cert}
                        className="flex items-start gap-2.5 rounded-xl border border-border-hairline bg-surface-subtle/70 px-3.5 py-2.5 text-xs text-ink transition-colors hover:border-border-strong sm:text-[13px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'esports' && (
            <motion.div
              key="esports"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <SpotlightCard className="divide-y divide-border-hairline">
                {esportsData.map((record, index) => {
                  const isOpen = expandedEsports === index;
                  return (
                    <div
                      key={`${record.organization}-${record.period}`}
                      className="relative"
                    >
                      {/* High-contrast monochrome active left accent rail */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-y-0 left-0 w-[3px] bg-ink transition-opacity duration-200',
                          isOpen ? 'opacity-100' : 'opacity-0'
                        )}
                      />

                      <button
                        type="button"
                        onClick={() => setExpandedEsports(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-subtle/60 sm:px-6 sm:py-5 cursor-pointer"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <h3 className="font-display text-sm font-semibold text-ink sm:text-base">
                              {record.organization}
                            </h3>
                            <span
                              className={cn(
                                'rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors',
                                isOpen
                                  ? 'border-ink bg-ink text-canvas'
                                  : 'border-border-hairline bg-surface-subtle text-ink-secondary'
                              )}
                            >
                              {record.role}
                            </span>
                          </div>
                          <p className="font-mono text-[11px] text-ink-muted">
                            {record.period}
                          </p>
                        </div>

                        <span
                          className={cn(
                            'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200',
                            isOpen
                              ? 'rotate-180 border-ink bg-ink text-canvas'
                              : 'border-border-hairline bg-surface-subtle text-ink-secondary'
                          )}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-border-hairline/75 bg-surface-subtle/45 px-5 py-4 sm:px-6 sm:py-5">
                              <ul className="space-y-2">
                                {record.description.map((desc, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-[13px]"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/70" />
                                    <span>{desc}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </SpotlightCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
