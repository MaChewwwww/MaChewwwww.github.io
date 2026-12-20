import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/useTheme';
import { profileData } from '../data/profile';
import { assetUrl, cn } from '../lib/utils';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('');
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary navigation"
          className={cn(
            'pointer-events-auto flex items-center justify-between rounded-2xl border px-3 py-2 transition-all duration-300 sm:px-4',
            scrolled
              ? 'border-border-hairline bg-surface/85 shadow-lg shadow-black/5 backdrop-blur-xl dark:shadow-black/30'
              : 'border-border-hairline/70 bg-surface/65 backdrop-blur-md'
          )}
        >
          {/* Left Identity */}
          <a
            href="#"
            onClick={scrollToTop}
            className="group flex items-center gap-2.5 rounded-xl pr-2 focus:outline-none"
          >
            <img
              src={assetUrl(profileData.studioImage)}
              alt={profileData.name}
              className="h-8 w-8 rounded-full border border-border-hairline object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-semibold tracking-tight text-ink">
                MaChew
              </span>
              <span className="font-mono text-[10px] text-ink-muted hidden sm:inline">
                @MaChewwwww
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActiveSection(item.id)}
                    className={cn(
                      'relative inline-flex items-center rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'text-ink'
                        : 'text-ink-secondary hover:text-ink'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-border-hairline bg-surface-subtle"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <a
              href={assetUrl(profileData.resumeUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-border-hairline bg-surface-subtle/80 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-elevated"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-hairline bg-surface-subtle/70 text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -45, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 45, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -45, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-hairline bg-surface-subtle/70 text-ink-secondary transition-colors hover:text-ink md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto mt-2 overflow-hidden rounded-2xl border border-border-hairline bg-surface/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                      activeSection === item.id
                        ? 'bg-surface-subtle text-ink'
                        : 'text-ink-secondary hover:bg-surface-subtle/60 hover:text-ink'
                    )}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="my-1.5 h-px bg-border-hairline" />
                <a
                  href={assetUrl(profileData.resumeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-surface-subtle/60"
                >
                  <span>Download Resume (CV)</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
