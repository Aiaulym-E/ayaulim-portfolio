import { useLanguage } from '@/i18n/LanguageContext';
import { Section, SectionHeading } from '@/components/Section';

export function About() {
  const { t } = useLanguage();
  return (
    <Section id="about">
      <div className="md:col-span-12">
        <SectionHeading index="01" title={t('about.title')} />
      </div>
      <div className="md:col-span-5">
        <p className="text-xl font-semibold leading-snug md:text-2xl">
          {t('about.lead')}
        </p>
      </div>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-soft md:col-span-6 md:col-start-7 md:mt-0">
        <p>{t('about.body1')}</p>
        <p>{t('about.body2')}</p>
      </div>
    </Section>
  );
}
