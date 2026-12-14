import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Hero() {
  const { hero } = portfolioData;

  return (
    <section className="relative overflow-hidden bg-surface py-gutter-2xl md:py-section">
      <svg
        className="absolute inset-0 w-full h-full text-primary opacity-20 pointer-events-none"
        aria-hidden="true"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 40%, transparent 100%)',
        }}
      >
        <defs>
          <pattern
            id="hero-dot-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.5" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dot-grid)" />
      </svg>

      <div className="relative z-10 mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl lg:gap-gutter-2xl max-w-[1120px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-7 flex flex-col items-start gap-gutter-md md:gap-gutter-lg"
        >
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-status-open-bg border border-status-open-border text-status-open-text font-label text-label-sm md:text-label-md"
          >
            <span
              className="w-2 h-2 rounded-full bg-status-open-text"
              aria-hidden="true"
            />
            <span>{hero.status}</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {hero.headingPrefix}
            <span className="text-primary">{hero.headingHighlight}</span>
            {hero.headingSuffix}
          </h1>

          <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
            {hero.subtitle}
          </p>

          <div className="flex flex-col md:flex-row md:flex-wrap md:items-center w-full md:w-auto gap-gutter-sm md:gap-gutter-md pt-gutter-xs">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-md h-11 px-gutter-lg rounded font-body text-body-md shadow-sm transition-all duration-state-change ease-state-change w-full md:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span>{hero.primaryCta.label}</span>
            </a>

            <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
              <a
                href={hero.secondaryCta.href}
                download="Kuber_Sondhi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial inline-flex items-center justify-center gap-gutter-sm bg-surface-card text-on-surface border border-outline hover:bg-surface-alt hover:-translate-y-0.5 hover:shadow-md h-11 px-gutter-md md:px-gutter-lg rounded font-body text-body-md shadow-sm transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>{hero.secondaryCta.label}</span>
              </a>

              <div className="flex items-center gap-gutter-sm md:pl-gutter-xs">
                <a
                  href={hero.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={hero.socials.github.label}
                  className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-card border border-outline text-on-surface-muted hover:text-on-surface hover:bg-surface-alt hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change ease-state-change shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <GitHubIcon className="w-5 h-5" />
                </a>

                <a
                  href={hero.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={hero.socials.linkedin.label}
                  className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-card border border-outline text-on-surface-muted hover:text-on-surface hover:bg-surface-alt hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change ease-state-change shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <LinkedInIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            className="w-full max-w-xs lg:max-w-sm aspect-square overflow-hidden"
            style={{
              maskImage:
                'radial-gradient(ellipse 70% 74% at 50% 42%, black 48%, transparent 95%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 74% at 50% 42%, black 48%, transparent 95%)',
            }}
          >
            <img
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              decoding="async"
              className="w-full h-full object-cover"
              style={{
                objectPosition: '50% 44%',
                transform: 'scale(1.65)',
                transformOrigin: '50% 38%',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
