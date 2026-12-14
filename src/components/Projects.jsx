import { portfolioData } from '../data';
import { FadeIn } from './FadeIn';

const CARD_THEMES = {
  blue: {
    article: 'bg-primary-tint border-primary/20',
    badgeWrap: 'bg-status-open-bg border-status-open-border text-status-open-text',
    badgeDot: 'bg-status-open-text',
    bulletIcon: 'text-primary',
    chip: 'border-primary/20 text-on-primary-tint',
    imgBorder: 'border-primary/20',
  },
  green: {
    article: 'bg-status-open-bg border-status-open-border',
    badgeWrap: 'bg-surface-card border-primary/20 text-on-primary-tint',
    badgeDot: 'bg-primary',
    bulletIcon: 'text-status-open-text',
    chip: 'border-status-open-border text-status-open-text',
    imgBorder: 'border-status-open-border',
  },
};

function ProjectWatermark({ theme }) {
  if (theme === 'blue') {
    return (
      <>
        <div
          className="absolute -top-12 -right-12 md:-top-16 md:-right-16 w-56 h-56 md:w-72 md:h-72 rounded-full bg-surface-card opacity-50 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-10 -left-10 md:-bottom-12 md:-left-12 w-44 h-44 md:w-56 md:h-56 rounded-full bg-status-open-bg opacity-70 pointer-events-none"
          aria-hidden="true"
        />
        <svg
          className="absolute -bottom-4 -right-4 md:-bottom-6 w-40 h-40 md:w-56 md:h-56 text-primary opacity-10 pointer-events-none"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="5" height="16" rx="1.5" />
          <rect x="10" y="4" width="5" height="11" rx="1.5" />
          <rect x="17" y="4" width="4" height="14" rx="1.5" />
        </svg>
      </>
    );
  }

  return (
    <>
      <div
        className="absolute -top-12 -left-12 md:-top-16 md:-left-16 w-56 h-56 md:w-72 md:h-72 rounded-full bg-surface-card opacity-50 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-10 -right-10 md:-bottom-12 md:-right-12 w-44 h-44 md:w-60 md:h-60 rounded-full bg-primary-tint opacity-80 pointer-events-none"
        aria-hidden="true"
      />
      <svg
        className="absolute -bottom-4 -left-4 md:-bottom-6 w-40 h-40 md:w-56 md:h-56 text-status-open-text opacity-10 pointer-events-none"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M6 9H4.5a2.5 2.5 0 010-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 000-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0012 0V2z" />
      </svg>
    </>
  );
}

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section
      id={projects.id}
      className="bg-surface-alt py-gutter-2xl md:py-section border-y border-outline"
    >
      <div className="mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl max-w-[1120px]">
        <FadeIn className="flex flex-col gap-gutter-sm">
          <span className="w-12 h-1 bg-primary rounded-full" aria-hidden="true" />
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {projects.title}
          </h2>
          <p className="font-body text-body-lg text-on-surface-muted max-w-prose">
            {projects.subtitle}
          </p>
        </FadeIn>

        <div className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {projects.items.map((project, index) => {
            const theme = CARD_THEMES[project.theme] || CARD_THEMES.blue;
            const imageRightOnDesktop = index % 2 === 1;

            return (
              <FadeIn key={project.id} delay={index * 0.08}>
                <article
                  className={`relative overflow-hidden border rounded p-gutter-lg lg:p-gutter-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-card-hover ease-card-hover grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center ${theme.article}`}
                >
                  <ProjectWatermark theme={project.theme} />

                  <div
                    className={`relative z-10 lg:col-span-6 aspect-video rounded-sm overflow-hidden border bg-surface-card shadow-sm ${
                      theme.imgBorder
                    } ${imageRightOnDesktop ? 'order-1 lg:order-2' : ''}`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div
                    className={`relative z-10 lg:col-span-6 flex flex-col gap-gutter-md ${
                      imageRightOnDesktop ? 'order-2 lg:order-1' : ''
                    }`}
                  >
                    <header className="flex flex-col gap-gutter-xs">
                      <span
                        className={`inline-flex self-start items-center gap-gutter-xs px-3 py-1 rounded-full border font-label text-label-sm ${theme.badgeWrap}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${theme.badgeDot}`}
                          aria-hidden="true"
                        />
                        <span>{project.badge}</span>
                      </span>
                      <h3 className="font-title text-title-lg text-on-surface mt-gutter-xs">
                        {project.title}
                      </h3>
                      <p className="font-body text-body-lg text-on-surface-muted">
                        {project.description}
                      </p>
                    </header>

                    <ul className="flex flex-col gap-gutter-sm font-body text-body-md md:text-body-lg text-on-surface-muted">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-gutter-sm">
                          <span
                            className={`material-symbols-outlined text-title-md shrink-0 mt-0.5 md:mt-1 ${theme.bulletIcon}`}
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-gutter-sm md:pt-gutter-xs">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className={`px-3 py-1 rounded-full bg-surface-card border font-label text-label-sm md:text-label-md ${theme.chip}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <footer className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-md h-11 px-gutter-lg rounded font-body text-body-md shadow-sm transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        <span>{project.liveLabel}</span>
                        <span
                          className="material-symbols-outlined text-title-md"
                          aria-hidden="true"
                        >
                          arrow_outward
                        </span>
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-gutter-xs font-body text-body-md text-on-surface hover:text-primary hover:-translate-y-0.5 transition-all duration-state-change ease-state-change px-gutter-sm h-11"
                      >
                        <span>GitHub</span>
                        <span
                          className="material-symbols-outlined text-title-md"
                          aria-hidden="true"
                        >
                          code
                        </span>
                      </a>
                    </footer>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
          <div className="bg-surface-card border border-outline rounded p-gutter-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-card-hover ease-card-hover flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface">
                {projects.moreBanner.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {projects.moreBanner.description}
              </p>
            </div>
            <a
              href={projects.moreBanner.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-md h-11 px-gutter-lg rounded font-body text-body-md shadow-sm transition-all duration-state-change ease-state-change w-full sm:w-auto shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span>{projects.moreBanner.ctaLabel}</span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_outward
              </span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
