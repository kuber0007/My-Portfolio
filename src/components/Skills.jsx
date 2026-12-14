import { portfolioData } from '../data';
import { FadeIn } from './FadeIn';
import { SkillIcon, SkillWatermark } from './Icons';

const SKILL_THEMES = {
  blue: {
    card: 'bg-primary-tint border-primary/20',
    chip: 'border-primary/20',
  },
  slate: {
    card: 'bg-surface-alt border-outline',
    chip: 'border-outline',
  },
  green: {
    card: 'bg-status-open-bg border-status-open-border',
    chip: 'border-status-open-border',
  },
};

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section id={skills.id} className="bg-surface py-gutter-2xl md:py-section">
      <div className="mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl max-w-[1120px]">
        <FadeIn className="flex flex-col gap-gutter-sm">
          <span className="w-12 h-1 bg-primary rounded-full" aria-hidden="true" />
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {skills.title}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {skills.categories.map((category, idx) => {
            const theme = SKILL_THEMES[category.theme] || SKILL_THEMES.blue;
            return (
              <FadeIn key={category.id} delay={idx * 0.06} className="h-full">
                <article
                  className={`relative overflow-hidden h-full border rounded p-gutter-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-card-hover ease-card-hover flex flex-col gap-gutter-md ${theme.card}`}
                >
                  <SkillWatermark type={category.watermark} />
                  <h3 className="relative z-10 font-title text-title-lg text-on-surface">
                    {category.title}
                  </h3>
                  <div className="relative z-10 flex flex-wrap gap-gutter-sm">
                    {category.items.map((skill) => (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-surface-card border text-on-surface font-label text-label-md transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-primary-tint hover:text-on-primary-tint ${theme.chip}`}
                      >
                        <SkillIcon icon={skill.icon} />
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
