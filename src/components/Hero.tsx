import { useEffect, useId, useState } from 'react';
import { useLanguage, useReducedMotion } from '@/i18n/LanguageContext';

/** Splits text into animated per-character spans; safe for CJK and Cyrillic. */
function KineticLine({ text, epoch }: { text: string; epoch: number }) {
  return (
    <span key={`${text}-${epoch}`} className="kinetic-word" aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          className="kinetic-char"
          style={{ animationDelay: `${i * 45}ms` }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const { t, tr, lang, langEpoch } = useLanguage();
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, [langEpoch]);

  const name = t('meta.name');
  const kinetic = ready && !reduced;

  return (
    <section
      id="top"
      aria-labelledby={titleId}
      className="relative overflow-hidden pt-28 md:pt-36"
    >
      {/* Painting-inspired strip: layered CSS gradients, no images */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
      >
        <div
          className="brush-shape absolute -right-24 -top-24 h-[26rem] w-[26rem] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, #C25B3A55, transparent 65%)' }}
        />
        <div
          className="brush-shape absolute -left-32 top-40 h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, #0F5C5C44, transparent 65%)' }}
        />
        <div
          className="brush-shape absolute right-1/4 top-10 h-64 w-64 rotate-12 rounded-[2rem] blur-2xl"
          style={{ background: 'linear-gradient(135deg, #C25B3A22, #0F5C5C22)' }}
        />
      </div>

      <div className="container-grid relative grid-12 pb-16 md:pb-24">
        <div className="md:col-span-12">
          <p className="mb-6 inline-block border border-ink px-3 py-1 text-xs font-bold uppercase tracking-[0.22em]">
            {t('hero.year')}
          </p>
          <h1
            id={titleId}
            lang={lang}
            className="text-[clamp(2.75rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-tight"
          >
            {kinetic ? (
              <KineticLine text={name} epoch={langEpoch} />
            ) : (
              name
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium md:text-2xl">
            <span className="paint-sweep pb-1">{t('hero.identity')}</span>
          </p>
          <p className="mt-3 max-w-2xl text-base text-ink-soft md:text-lg">
            {t('hero.university')}
          </p>
          <p className="mt-8 text-sm uppercase tracking-[0.18em] text-ink-soft">
            {t('hero.tagline')}
          </p>
        </div>

        {/* Horizontal painted band as a visual divider */}
        <div
          aria-hidden="true"
          className="mt-12 h-3 w-full rounded-full md:col-span-12 md:mt-20"
          style={{
            background:
              'linear-gradient(90deg, #C25B3A 0%, #C25B3A 30%, #0F5C5C 30%, #0F5C5C 55%, #E4DCCE 55%, #E4DCCE 100%)',
          }}
        />
      </div>
    </section>
  );
}
