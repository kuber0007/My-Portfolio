import { portfolioData } from '../data';
import { FadeIn } from './FadeIn';
import { GitHubIcon, LinkedInIcon } from './Icons';

function ContactCardIcon({ icon }) {
  if (icon === 'github') {
    return (
      <span className="w-11 h-11 rounded-sm bg-surface-card/10 flex items-center justify-center text-on-navy shrink-0">
        <GitHubIcon className="w-5 h-5" />
      </span>
    );
  }
  if (icon === 'linkedin') {
    return (
      <span className="w-11 h-11 rounded-sm bg-surface-card/10 flex items-center justify-center text-on-navy shrink-0">
        <LinkedInIcon className="w-5 h-5" />
      </span>
    );
  }
  return (
    <span className="w-11 h-11 rounded-sm bg-surface-card/10 flex items-center justify-center text-primary shrink-0">
      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
        location_on
      </span>
    </span>
  );
}

export function Contact() {
  const { contact } = portfolioData;

  return (
    <section
      id={contact.id}
      className="bg-navy text-on-navy py-gutter-2xl md:py-section border-t border-outline/20"
    >
      <div className="mx-auto px-gutter-md md:px-gutter-lg flex flex-col items-start gap-gutter-lg md:gap-gutter-xl max-w-[1120px]">
        <FadeIn className="flex flex-col gap-gutter-sm">
          <span className="w-12 h-1 bg-primary rounded-full" aria-hidden="true" />
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy">
            {contact.title}
          </h2>
          <p className="font-body text-body-lg text-on-navy-muted max-w-prose">
            {contact.subtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.05} className="w-full sm:w-auto">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-md h-11 px-gutter-lg rounded font-body text-body-md shadow-sm transition-all duration-state-change ease-state-change w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              mail
            </span>
            <span>{contact.email}</span>
          </a>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg w-full">
          {contact.cards.map((card, idx) => {
            const cardClasses =
              'bg-surface-card/10 border border-outline/20 rounded p-gutter-lg shadow-sm flex items-center gap-gutter-md transition-all duration-card-hover ease-card-hover';

            if (!card.href) {
              return (
                <FadeIn key={card.id} delay={idx * 0.06}>
                  <div className={cardClasses}>
                    <ContactCardIcon icon={card.icon} />
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-on-navy-muted">
                        {card.label}
                      </p>
                      <p className="font-body text-body-md text-on-navy truncate">
                        {card.value}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            }

            return (
              <FadeIn key={card.id} delay={idx * 0.06}>
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cardClasses} hover:border-primary hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <ContactCardIcon icon={card.icon} />
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-on-navy-muted">
                      {card.label}
                    </p>
                    <p className="font-body text-body-md text-on-navy truncate">
                      {card.value}
                    </p>
                  </div>
                </a>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
