import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false as const,
};

/* Interest icons */

export function BookIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13Z" />
      <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z" />
      <path d="M8 8.5h1M15 8.5h1" />
    </svg>
  );
}

export function FilmIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
      <path d="M3.5 9h17M3.5 15h17M8 4.5v15M16 4.5v15" />
    </svg>
  );
}

export function PaletteIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.3-1.2-1.7-1.2-2.7 0-.8.7-1.5 1.7-1.5H16a4.5 4.5 0 0 0 4.5-4.5C20.5 6 16.7 3.5 12 3.5Z" />
      <circle cx="8" cy="10" r="1.1" />
      <circle cx="12" cy="7.5" r="1.1" />
      <circle cx="16" cy="10" r="1.1" />
    </svg>
  );
}

export function YogaIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7.5v5" />
      <path d="M5.5 10.5 12 12l6.5-1.5" />
      <path d="M12 12.5 7 19M12 12.5 17 19" />
    </svg>
  );
}

export function ClimbingIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 20 10.5 7.5a2 2 0 0 1 3.6-.2L19 20" />
      <path d="M8 14h8" />
      <circle cx="15" cy="5" r="1.6" />
    </svg>
  );
}

export function SwimIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="16.5" cy="7" r="2.2" />
      <path d="M3 16c1.8-1.6 3.7-1.6 5.5 0 1.8 1.6 3.7 1.6 5.5 0 1.8-1.6 3.7-1.6 5.5 0" />
      <path d="M5 20c1.8-1.6 3.7-1.6 5.5 0 1.8 1.6 3.7 1.6 5.5 0 1.1-1 2.3-1.4 3.5-1" />
    </svg>
  );
}

/* Achievement icon */

export function MedalIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="14.5" r="4.5" />
      <path d="M12 12.7l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 14.8l2-.3.9-1.8Z" strokeWidth="1.4" />
      <path d="M8.5 3.5h7L14 9h-4L8.5 3.5Z" />
    </svg>
  );
}

export function HeartHandIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 8.8s-2.6-1.6-2.6-3.3c0-1 .8-1.7 1.7-1.7.6 0 1 .3 1 .3s.4-.3 1-.3c.9 0 1.7.7 1.7 1.7 0 1.7-2.8 3.3-2.8 3.3Z" />
      <path d="M4 14.5h3.5c1.4 0 2.5 1.1 2.5 2.5h4.5a1.5 1.5 0 0 1 0 3H9" />
      <path d="M14.5 17h3a2.5 2.5 0 0 0 2.5-2.5v0" />
    </svg>
  );
}

export function DanceIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="4.5" r="1.8" />
      <path d="M9 6.5v6l-3 7" />
      <path d="M9 12.5l3.5-2.5L16 12l4-1.5" />
      <path d="M9 8.5c2 .5 4 .3 5.5-.7" />
    </svg>
  );
}

/* Project icons */

export function TicketIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 9V7A1.5 1.5 0 0 1 5 5.5h14A1.5 1.5 0 0 1 20.5 7v2a2.5 2.5 0 0 0 0 6v2a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17v-2a2.5 2.5 0 0 0 0-6Z" />
      <path d="M14 5.5v13" strokeDasharray="2 2.4" />
    </svg>
  );
}

export function QuizIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="3.5" width="16" height="17" rx="2" />
      <path d="M8.5 9h7M8.5 12.5h7" />
      <path d="M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" strokeWidth="2.4" />
    </svg>
  );
}

/* Decorative painting strip uses pure CSS gradients, no icon needed. */
