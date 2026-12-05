# Ayaulim Erzhankyzy — InfinityFree Static Portfolio

This folder contains a pure static HTML, CSS, and JavaScript portfolio. It does not require React, Node.js, a build command, a database, or server-side configuration.

## Upload to InfinityFree

1. Open `ayaulim-infinityfree.zip`.
2. Upload the ZIP contents into InfinityFree's `/htdocs` directory.
3. Make sure `index.html` is directly inside `/htdocs`, not inside an extra nested folder.
4. Keep the `locales` folder beside `index.html`.
5. Open the domain after the upload finishes.

The final upload structure is:

```text
/htdocs
  index.html
  styles.css
  script.js
  locales/
    kz.json
    ru.json
    en.json
    zh.json
```

## Local files

- `index.html` — semantic page structure
- `styles.css` — deep-space glassmorphism design, responsive layout, neon states, reduced-motion styles
- `script.js` — translations, language persistence, navigation, project modal, cursor, click sound, and copy-email interaction
- `locales/kz.json` — Kazakh content
- `locales/ru.json` — Russian content
- `locales/en.json` — English content
- `locales/zh.json` — Chinese content
- `ayaulim-infinityfree.zip` — ready-to-upload static package

## Language persistence

The active language is saved in the browser's `localStorage` under `site-lang`. When the visitor returns, the site restores the saved language. Kazakh is used when no valid language has been saved.

## Important

The locale files are loaded by the browser from the `locales` folder. Keep that folder in the same location as `index.html` when uploading. The site does not store personal data or use tracking cookies.

## Changes in version 2 (review and improvement)

- Removed an unverified claim: "Almaty Marathon" is now "Marathon" in all four languages.
- Added a privacy statement (4 languages) and a favicon.
- Sound is now opt-in (off by default) with a visible toggle.
- Language can be opened directly with `?lang=kz|ru|en|zh`; if a locale file fails to load, the site falls back to English.
- Dialog now moves focus inside, traps Tab, and returns focus on close.
- Raised the contrast of dim text and enlarged tiny labels; fixed an ARIA error found by axe.
- Fixed the hero layout (name was stuck to the left edge on wide screens).
- New "Paint with light" canvas in Interests, inspired by the painting hobby.
- Added `AGENTS.md` and `docs/diagrams/` (Mermaid sources + PNG).

## Version 3 changes

- New pink pixel-game theme (`theme.css`) and a welcome page (shown once per browser session; Esc or buttons close it).
- Home screen is "2026 Portfolio"; the name appears in the selected language only (surname first) in the About section with the profile photo; a WELCOME button in the top bar reopens the welcome page.
- New sections: Work Log (experience), Data Skills mini-dashboard, Read & Watched shelf shelf; IELTS 6.5 (2022) added to Achievements.
- All new text is in the four `locales/*.json` files (286 keys each).

## Credits and licences

- Font: Press Start 2P, SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
- Profile photo: owner's own photo, published with her consent.
- No other third-party code or images are deployed.

- About now has a retro computer: terminal commands (whoami, languages, skills, goals) and a small Bug Hunter game.

## Version 4 changes

- Welcome page redesigned as a retro desktop (windows, loading hearts, pixel computer, taskbar).
- New skill-tree text (data / QA / frontend goals); new books and films lists; Altyn Belgi 2024 added to Achievements.
- Removed the footer and the bottom privacy block; a one-line privacy note is kept in Contact.
