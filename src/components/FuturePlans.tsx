import { useLanguage } from '@/i18n/LanguageContext';
import { Section, SectionHeading } from '@/components/Section';

export function FuturePlans() {
  const { t, tr } = useLanguage();

  const columns = [
    { key: 'short', index: 'I', accent: 'border-t-terracotta' },
    { key: 'medium', index: 'II', accent: 'border-t-teal' },
    { key: 'long', index: 'III', accent: 'border-t-ink' },
  ] as const;

  return (
    <Section id="plans">
      <div className="md:col-span-12">
        <SectionHeading
          index="06"
          title={t('plans.title')}
          lead={t('plans.lead')}
        />
      </div>

      <div className="grid grid-cols-1 gap-8 md:col-span-12 md:grid-cols-3">
        {columns.map(({ key, index, accent }) => {
          const label = t('plans', key, 'label');
          const items = tr<string[]>(`plans.${key}.items`) ?? [];
          return (
            <div key={key} className={`border-t-4 pt-6 ${accent}`}>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-ink-soft">
                <span aria-hidden="true" className="mr-2 text-terracotta">
                  {index}
                </span>
                {label}
              </p>
              <ul className="mt-4 space-y-4">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-terracotta"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
