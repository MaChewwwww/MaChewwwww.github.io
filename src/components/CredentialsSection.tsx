import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  Gamepad2,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import {
  academicData,
  certificateData,
  esportsData,
} from '../data/credentials';
import { cn } from '../lib/utils';

type CredentialTab = 'academic' | 'certificates' | 'esports';

export const CredentialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CredentialTab>('academic');
  const [expandedEsports, setExpandedEsports] = useState<number | null>(0);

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
      count: academicData.length,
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
    <section
      id="credentials"
      className="border-t border-border-hairline py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              04 / Credentials
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Academic honors, certifications & leadership.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            Honors recognition, formal coursework certifications, and community
            leadership across campus tech and competitive esports.
          </p>
        </motion.div>

        {/* Segmented Minimalist Tab Switcher */}
        <div className="mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto hide-scrollbar">
          <div
            role="tablist"
            aria-label="Credentials categories"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-border-hairline bg-surface p-1.5"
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
                      className="absolute inset-0 -z-0 rounded-xl bg-ink"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={cn(
                      'relative z-10 font-mono text-[10px] tabular-nums',
                      isActive ? 'text-canvas/70' : 'text-ink-muted'
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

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
              {academicData.map((record, idx) => (
                <div
                  key={record.institution}
                  className={cn(
                    'rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8',
                    idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                  )}
                >
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-2 border-b border-border-hairline pb-5">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                        {record.institution}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-ink-muted">
                        {record.period}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-hairline bg-surface-subtle text-ink-secondary">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        Academic Performance
                      </h4>
                      <ul className="space-y-2">
                        {record.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-sm text-ink-secondary"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {record.positions && record.positions.length > 0 && (
                      <div className="border-t border-border-hairline pt-5">
                        <h4 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                          Leadership Positions
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {record.positions.map((pos) => (
                            <span
                              key={pos}
                              className="rounded-lg border border-border-hairline bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink"
                            >
                              {pos}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {record.achievements && record.achievements.length > 0 && (
                      <div className="border-t border-border-hairline pt-5">
                        <h4 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                          Achievements
                        </h4>
                        <ul className="space-y-2">
                          {record.achievements.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/8 px-3.5 py-2.5 text-xs font-medium text-amber-800 dark:text-amber-200 sm:text-sm"
                            >
                              <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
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
              {certificateData.map((provider) => (
                <div
                  key={provider.provider}
                  className="rounded-2xl border border-border-hairline bg-surface p-6 sm:p-7"
                >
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
                          ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'border-border-hairline bg-surface-subtle text-ink-secondary'
                      )}
                    >
                      {provider.type}
                    </span>
                  </div>

                  <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {provider.certificates.map((cert) => (
                      <li
                        key={cert}
                        className="flex items-start gap-2.5 rounded-xl border border-border-hairline/70 bg-surface-subtle/50 px-3.5 py-2.5 text-xs text-ink sm:text-[13px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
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
              className="overflow-hidden rounded-2xl border border-border-hairline bg-surface divide-y divide-border-hairline"
            >
              {esportsData.map((record, index) => {
                const isOpen = expandedEsports === index;
                return (
                  <div key={`${record.organization}-${record.period}`}>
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
                          <span className="rounded-md border border-border-hairline bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                            {record.role}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] text-ink-muted">
                          {record.period}
                        </p>
                      </div>

                      <span
                        className={cn(
                          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-hairline bg-surface-subtle text-ink-secondary transition-transform duration-200',
                          isOpen && 'rotate-180 text-ink'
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
                          <div className="border-t border-border-hairline/70 bg-surface-subtle/35 px-5 py-4 sm:px-6 sm:py-5">
                            <ul className="space-y-2">
                              {record.description.map((desc, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-[13px]"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted" />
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
