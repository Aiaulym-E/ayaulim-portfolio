# Project memory

## Product intent & audience

- Personal portfolio site ("Ayaulim"), intended for direct deployment to InfinityFree shared hosting (`/htdocs`).
- Multilingual audience: supports Kazakh, Russian, English, and Chinese via `locales/*.json` files.

## Brand personality & voice

- Portfolio-style personal branding; tone inferred as professional/creative (name-forward site, skill-tree feature).

## Visual design & UX direction

- Includes a skill-tree rendering feature (visual/interactive skills presentation).
- Language switching is client-side, loading locale JSON at runtime (no page reload implied).

## Decisions, constraints & rationale

- Converted from Vite + React to pure static HTML/CSS/vanilla JS (`index.html`, `styles.css`, `script.js`) — no build step, deployable by direct file upload to InfinityFree.
- Runtime hand-translated the React app; handoff docs updated to remove React/build references.
- Syntax validation is performed on JS and locale JSON before packaging (caught a nested-template-literal parsing bug in the skill-tree renderer).
- Packaging done with Python's built-in `zipfile` (no `zip` CLI available in environment); deliverable ZIP is `ayaulim-infinityfree.zip` containing only upload-ready assets (React/Node/build files excluded).
- `locales/` folder must sit beside `index.html` on the server.

## Open questions & assumptions

- Assumed all four locale JSON files were already complete and translation-accurate for static loading.
- Backend/email/contact-form behavior (if any) unaddressed — static site implies no server-side processing; contact handling method unconfirmed.
- SEO/meta tags and analytics for the static version may need review.