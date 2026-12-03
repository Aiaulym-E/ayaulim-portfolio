import { useLanguage } from '@/i18n/LanguageContext';
import { Section, SectionHeading } from '@/components/Section';

export function Education() {
  const { t } = useLanguage();

  const entries = [
    {
      label: t('education.current'),
      title: t('education.items.kbtu.title'),
      detail: t('education.items.kbtu.detail'),
      place: t('education.items.kbtu.place'),
      accent: 'bg-teal text-cream',
    },
    {
      label: t('education.previous'),
      title: t('education.items.lyceum.title'),
      detail: t('education.items.lyceum.detail'),
      place: t('education.items.lyceum.place'),
      accent: 'bg-terracotta text-cream',
    },
    {
      label: t('education.earlier'),
      title: t('education.items.china.title'),
      detail: t('education.items.china.detail'),
      place: t('education.items.china.place'),
      accent: 'bg-ink text-cream',
    },
  ];

  return (
    <Section id="education" className="bg-ink text-cream">
      <div className="md:col-span-12">
        <div className="mb-10 flex items-baseline gap-4 md:mb-14">
          <span aria-hidden="true" className="text-sm font-bold text-terracotta">
            02
          </span>
          <h2 className="text-3xl font-extrabold md:text-5xl">
            {t('education.title')}
          </h2>
        </div>
      </div>

      <ol className="space-y-10 md:col-span-12">
        {entries.map((e) => (
          <li
            key={e.title}
            className="grid grid-cols-1 gap-4 border-t border-white/15 pt-6 md:grid-cols-12 md:items-baseline"
          >
            <span
              className={`inline-block w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${e.accent}`}
            >
              {e.label}
            </span>
            <h3 className="text-xl font-bold md:col-span-5 md:text-2xl">
              {e.title}
            </h3>
            <p className="text-base text-cream/80 md:col-span-4">
              {e.detail}
              {e.place ? ` · ${e.place}` : ''}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-10 text-sm uppercase tracking-[0.18em] text-cream/60 md:col-span-12">
        {t('education.note')}
      </p>
    </Section>
  );
}
