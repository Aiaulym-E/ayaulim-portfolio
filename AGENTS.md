# AGENTS.md — instructions for AI assistants

## Scope
Static personal portfolio of Ayaulim Erzhankyzy (KBTU, Information Systems). Pure HTML + CSS + vanilla JS. No build step, no backend, no login, no analytics. The React/Vite sources in `src/` are the original Bolt export and are NOT part of the deployed site.

## Deployed files (upload to InfinityFree /htdocs)
`index.html`, `styles.css`, `theme.css`, `script.js`, `locales/{kz,ru,en,zh}.json`, `assets/` (profile photo, pixel font)

## Commands
- Local preview: `python3 -m http.server 8123` then open http://localhost:8123 (needed because locale JSON is loaded with fetch).
- JS syntax check: `node --check script.js`
- JSON check: `python3 -c "import json,sys;[json.load(open(f'locales/{l}.json',encoding='utf-8')) for l in ['kz','ru','en','zh']]"`

## Conventions
- All visible text lives in `locales/*.json`; every key must exist in all four files (286 keys).
- Never hard-code user-facing text in `script.js`/`index.html` (fallback error message excepted).
- Use `textContent` or `escapeHTML`; do not inject unescaped data.
- Respect `prefers-reduced-motion`; sound is opt-in and off by default.
- Keep text contrast at WCAG 2.1 AA (>= 4.5:1).

## Privacy rules (hard constraints)
Never publish phone number, home address, student ID, grades or documents. Only the public email is allowed. Do not invent achievements: every achievement must come from the owner.

## Acceptance criteria
See `docs/` and the report: language switch KZ/RU/EN/ZH with persistence, no horizontal scroll from 320 px, keyboard accessible, zero axe WCAG 2.1 AA violations, no console errors.

## Name rule
The owner's name is shown only in the About section, in the selected language (EN `Erzhankyzy Ayaulim`, KZ/RU `Ержанқызы Аяулым`, ZH `叶尔江 阿亚吾丽`), surname first — never in the header, hero or footer. There is no footer. A one-line privacy note sits in the Contact section (the assignment requires a short privacy statement).
