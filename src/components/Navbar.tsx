import { useEffect, useState } from 'react';
import { LANGS, useLanguage, type Lang } from '@/i18n/LanguageContext';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links: { href: string; key: string }[] = [
    { href: '#about', key: 'nav.about' },
    { href: '#education', key: 'nav.education' },
    { href: '#achievements', key: 'nav.achievements' },
    { href: '#projects', key: 'nav.projects' },
    { href: '#interests', key: 'nav.interests' },
    { href: '#plans', key: 'nav.plans' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${
        scrolled
          ? 'border-line-soft bg-cream/95 backdrop-blur'
          : 'border-transparent bg-cream'
      }`}
    >
      <div className="container-grid flex h-16 items-center justify-between gap-4 md:h-20">
        <a
          href="#top"
          className="text-sm font-extrabold uppercase tracking-[0.18em] md:text-base"
        >
          Ayaulim<span className="text-terracotta">.</span>Erzhankyzy
        </a>

        <nav aria-label={t('nav.about').length > 0 ? 'Sections' : undefined} className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-ink-soft underline-offset-4 transition-colors hover:text-terracotta hover:underline"
                >
                  {t(l.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          role="group"
          aria-label="Language / Тіл / Язык / 语言"
          className="flex items-center rounded-full border border-ink bg-cream p-1"
        >
          {LANGS.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                lang={l.htmlLang}
                aria-pressed={active}
                onClick={() => setLang(l.code as Lang)}
                className={`min-w-[2.6rem] rounded-full px-2.5 py-1.5 text-xs font-bold tracking-widest transition-colors md:text-sm ${
                  active
                    ? 'bg-ink text-cream'
                    : 'text-ink-soft hover:bg-line-soft hover:text-ink'
                }`}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
