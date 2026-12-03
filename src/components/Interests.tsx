import { useLanguage } from '@/i18n/LanguageContext';
import { Section, SectionHeading } from '@/components/Section';
import {
  BookIcon,
  ClimbingIcon,
  FilmIcon,
  PaletteIcon,
  SwimIcon,
  YogaIcon,
} from '@/components/icons';

export function Interests() {
  const { t } = useLanguage();

  const interests = [
    { key: 'books', Icon: BookIcon },
    { key: 'films', Icon: FilmIcon },
    { key: 'painting', Icon: PaletteIcon },
    { key: 'yoga', Icon: YogaIcon },
    { key: 'climbing', Icon: ClimbingIcon },
    { key: 'swimming', Icon: SwimIcon },
  ] as const;

  return (
    <Section id="interests" className="bg-teal-deep text-cream">
      <div className="md:col-span-12">
        <div className="mb-10 md:mb-14">
          <div className="flex items-baseline gap-4">
            <span aria-hidden="true" className="text-sm font-bold text-terracotta">
              05
            </span>
            <h2 className="text-3xl font-extrabold md:text-5xl">
              {t('interests.title')}
            </h2>
          </div>
          <p className="mt-4 max-w-xl text-base text-cream/75 md:text-lg">
            {t('interests.lead')}
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:col-span-12 lg:grid-cols-6">
        {interests.map(({ key, Icon }) => (
          <li
            key={key}
            className="flex flex-col items-start gap-3 border border-white/20 p-4 transition-colors hover:bg-white/10"
          >
            <Icon className="h-8 w-8 text-terracotta" />
            <span className="text-sm font-semibold leading-snug">
              {t('interests.items', key)}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
