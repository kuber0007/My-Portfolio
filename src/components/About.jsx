import { portfolioData } from '../data';
import { FadeIn } from './FadeIn';

export function About() {
  const { about } = portfolioData;

  return (
    <section
      id={about.id}
      className="relative overflow-hidden bg-navy text-on-navy py-gutter-2xl md:py-section"
    >
      <img
        src={about.bgImage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-45 pointer-events-none"
      />

      <div className="relative z-10 mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl max-w-[1120px]">
        <FadeIn className="flex flex-col gap-gutter-md max-w-prose">
          <div className="flex flex-col gap-gutter-sm">
            <span className="w-12 h-1 bg-primary rounded-full" aria-hidden="true" />
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy">
              {about.title}
            </h2>
          </div>
          <p className="font-body text-body-lg text-on-navy-muted text-pretty">
            {about.bio}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {about.highlights.map((card, idx) => (
            <FadeIn key={card.title} delay={idx * 0.06} className="h-full">
              <article className="h-full bg-surface-card/10 border border-outline/20 rounded p-gutter-lg shadow-sm hover:border-primary hover:-translate-y-0.5 hover:shadow-md transition-all duration-card-hover ease-card-hover flex flex-col justify-between">
                <header className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary"
                    aria-hidden="true"
                  >
                    {card.icon}
                  </span>
                  <h3 className="font-title text-title-lg text-on-navy">
                    {card.title}
                  </h3>
                </header>
                <p className="font-label text-label-md text-on-navy-muted mt-gutter-sm">
                  {card.subtitle}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
