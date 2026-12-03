import { useLanguage } from '@/i18n/LanguageContext';
import { Section, SectionHeading } from '@/components/Section';
import {
  DanceIcon,
  HeartHandIcon,
  MedalIcon,
} from '@/components/icons';

type PlaceKey = '1st' | '2nd' | '3rd' | 'volunteer' | 'participant';

const PLACE_STYLES: Record<PlaceKey, string> = {
  '1st': 'bg-teal text-cream',
  '2nd': 'bg-terracotta text-cream',
  '3rd': 'bg-ink text-cream',
  volunteer: 'border border-ink text-ink',
  participant: 'border border-ink text-ink',
};

function eventIcon(event: string) {
  switch (event) {
    case 'marathon':
      return HeartHandIcon;
    case 'dance':
      return DanceIcon;
    default:
      return MedalIcon;
  }
}

export function Achievements() {
  const { t, tr } = useLanguage();
  const items = tr<{ place: PlaceKey; event: string; year: number }[]>(
    'achievements.items',
  );

  return (
    <Section id="achievements">
      <div className="md:col-span-12">
        <SectionHeading
          index="03"
          title={t('achievements.title')}
          lead={t('achievements.lead')}
        />
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-12 lg:grid-cols-2">
        {items.map((item, i) => {
          const Icon = eventIcon(item.event);
          return (
            <li
              key={`${item.event}-${item.year}-${i}`}
              className="flex items-start gap-4 border border-line-soft bg-white/50 p-5 transition-colors hover:border-ink"
            >
              <span className="mt-0.5 shrink-0 text-teal">
                <Icon />
              </span>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${PLACE_STYLES[item.place]}`}
                >
                  {t('achievements.labels', item.place)}
                </span>
                <span className="text-base font-semibold">
                  {t('achievements.events', item.event)}
                </span>
                <span className="ml-auto text-sm font-bold text-ink-soft">
                  {item.year}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
