import { portfolioData } from '../data';
import { FadeIn } from './FadeIn';

export function Achievement() {
  const { achievement } = portfolioData;

  return (
    <section
      id={achievement.id}
      className="bg-navy text-on-navy py-gutter-2xl md:py-section"
    >
      <div className="mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-2xl items-center max-w-[1120px]">
        <FadeIn className="lg:col-span-7 aspect-video rounded overflow-hidden shadow-md">
          <img
            src={achievement.image}
            alt={achievement.imageAlt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </FadeIn>

        <FadeIn delay={0.08} className="lg:col-span-5 flex flex-col items-start gap-gutter-md">
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-gold text-on-gold font-label text-label-sm"
          >
            <span
              className="material-symbols-outlined text-label-md"
              aria-hidden="true"
            >
              emoji_events
            </span>
            <span>{achievement.badge}</span>
          </span>

          <div className="flex flex-col gap-gutter-sm">
            <span className="w-12 h-1 bg-gold rounded-full" aria-hidden="true" />
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy text-balance">
              {achievement.title}
            </h2>
          </div>

          {achievement.paragraphs.map((text) => (
            <p
              key={text}
              className="font-body text-body-lg text-on-navy-muted text-pretty"
            >
              {text}
            </p>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
