import { useLanguage } from '@/i18n/LanguageContext';
import { Section, SectionHeading } from '@/components/Section';
import { QuizIcon, TicketIcon } from '@/components/icons';

export function Projects() {
  const { t, tr } = useLanguage();

  const projects = [
    {
      key: 'tickets',
      Icon: TicketIcon,
      accent: 'text-terracotta',
      bar: 'bg-terracotta',
    },
    {
      key: 'quiz',
      Icon: QuizIcon,
      accent: 'text-teal',
      bar: 'bg-teal',
    },
  ] as const;

  return (
    <Section id="projects">
      <div className="md:col-span-12">
        <SectionHeading
          index="04"
          title={t('projects.title')}
          lead={t('projects.lead')}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:col-span-12 md:grid-cols-2">
        {projects.map(({ key, Icon, accent, bar }) => (
          <article
            key={key}
            className="group relative overflow-hidden border border-ink bg-white/60 p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8"
          >
            <div className={`absolute inset-x-0 top-0 h-1.5 ${bar}`} />
            <Icon className={`h-10 w-10 ${accent}`} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
              {t('projects.items', key, 'type')}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold md:text-3xl">
              {t('projects.items', key, 'title')}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              {t('projects.items', key, 'description')}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {(
                tr<string[]>(`projects.items.${key}.tags`) ?? []
              ).map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line-soft px-3 py-1 text-xs font-semibold text-ink-soft"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
