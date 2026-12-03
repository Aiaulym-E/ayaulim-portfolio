# Static Portfolio Design Notes

## Visual direction

A game-like glassmorphism portfolio set in a deep sci-fi space environment. The page is organized as a sequence of stages: profile, education quest, achievement vault, project loadout, side quests, skill tree, and open contact channel.

## Color system

- Space background: `#0B0F19`
- Deep purple atmosphere: `#1A0B2E` / `#53109B`
- Neon cyan primary: `#00F0FF`
- Hot pink secondary: `#FF56BA`
- Soft violet: `#A879FF`
- Success green: `#65FFAD`
- Warm orange: `#FFB34C`
- Primary text: `#F1FBFF`
- Secondary text: `#8CA6B8`
- Glass border: `rgba(136, 181, 212, 0.20)`

## Typography and spacing

The static site uses a clean futuristic system stack built from Trebuchet MS, Arial Narrow, and Arial. The hero uses a fluid display size from approximately 3.6rem to 9.5rem. Stage titles range from approximately 2.3rem to 4.5rem. Interface labels use small uppercase text with generous letter spacing.

The content width is capped at 1180px. The desktop rhythm uses generous 128px stage spacing, while the layout collapses at 1050px, 760px, and 440px for tablet and mobile screens.

## Interaction system

- Floating HUD navigation stays visible while scrolling.
- KZ / RU / EN / ZH language buttons update all visible copy.
- The selected language is saved with `localStorage`.
- The hero name replays a visual entrance when the language changes.
- Buttons use neon hover sweeps, glow borders, press feedback, and a short Web Audio click tone.
- The pointer cursor becomes a cyan glow on pointer devices.
- Project cards open a glass modal with translated details and a mail action.
- The contact console copies the public email and shows a translated confirmation.
- The background is made entirely with CSS gradients and animated star patterns.
- Reduced-motion preferences disable decorative animation and use static transitions.

## Accessibility

The static page uses semantic landmarks, a skip link, visible keyboard focus states, labeled language controls, a modal dialog, a live copy-status region, and reduced-motion support. No external images are used, so there are no missing image alt attributes.

## Content and privacy

All user-facing copy lives in the four locale JSON files. The site contains no login, analytics, tracking, backend calls, secrets, cookies, or personal information beyond the supplied public contact email.
