import { useLanguage } from '@/i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const email = 'aiaulymerzhan550@gmail.com';

  return (
    <footer className="border-t border-line-soft py-12 md:py-16">
      <div className="container-grid grid-12 gap-8">
        <div className="md:col-span-5">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-ink-soft">
            {t('footer.contact')}
          </p>
          <a
            href={`mailto:${email}`}
            className="mt-3 inline-block text-xl font-extrabold underline-offset-4 hover:text-terracotta hover:underline md:text-2xl"
          >
            {email}
          </a>
          <p className="mt-2 text-sm text-ink-soft">{t('footer.emailLabel')}</p>
        </div>

        <div className="md:col-span-3">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-ink-soft">
            {t('footer.languagesLabel')}
          </p>
          <p className="mt-3 text-base">{t('footer.languages')}</p>
        </div>

        <div className="md:col-span-3 md:col-start-10">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-ink-soft">
            {t('footer.location')}
          </p>
          <p className="mt-3 text-base text-ink-soft">{t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
