import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data';

export function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { site, navLinks } = portfolioData;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-navy text-on-navy border-b border-outline/20">
      <nav
        aria-label="Primary navigation"
        className="mx-auto px-gutter-md md:px-gutter-lg h-16 md:h-20 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg max-w-[1120px]"
      >
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-gutter-sm font-headline text-title-md text-on-navy tracking-tight hover:text-primary transition-colors duration-state-change ease-state-change"
        >
          <span className="h-9 w-9 md:h-10 md:w-10 rounded-sm bg-surface-card p-1 flex items-center justify-center shrink-0 shadow-sm">
            <img
              src={site.logoSrc}
              alt={site.logoAlt}
              className="w-full h-full object-contain"
              decoding="async"
            />
          </span>
          <span>{site.brandName}</span>
        </a>

        <div className="hidden md:flex items-center gap-gutter-xl">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 font-label text-label-md transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? 'text-on-navy'
                    : 'text-on-navy-muted hover:text-on-navy'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-primary rounded-full"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-gutter-sm">
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover hover:-translate-y-0.5 h-10 px-gutter-md rounded font-body text-label-md shadow-sm transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span>{site.navResumeLabel}</span>
          </a>

          <button
            type="button"
            id="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card/10 border border-outline/20 text-on-navy hover:border-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-outline/20 bg-navy"
          >
            <div className="px-gutter-md py-gutter-md flex flex-col gap-gutter-sm">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`font-label text-label-md py-1.5 transition-colors duration-state-change ${
                      isActive
                        ? 'text-primary font-semibold'
                        : 'text-on-navy-muted hover:text-on-navy'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
