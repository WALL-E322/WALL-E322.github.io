# Omid Omidian · Portfolio

Bilingual (English / Persian, RTL) portfolio built with **Next.js 16** (App Router), TypeScript and Tailwind CSS 4.
Its visual language comes from my game *Pol Vazhe*; see `style.md`.

## Run

```sh
npm install
npm run dev        # http://localhost:3000  (Persian at /fa)
npm run build && npm start   # production
```

## Structure

| Path | What |
|---|---|
| `src/app/[lang]/` | Pages: home, about, skills, projects, contact. `[lang]` is `en` or `fa`. |
| `src/proxy.ts` | Serves English at `/` (rewrites to `/en`) so only Persian carries a prefix. |
| `src/i18n/en.ts`, `fa.ts` | All page text. `fa` is type-checked against `en`, so a missing key fails the build. |
| `src/data/site.ts` | Language-independent facts: contact links, project stack, links, covers. |
| `src/components/` | Nav (bottom tab bar on mobile), WordBridge (hero animation), ProjectGrid (cards + `<dialog>` modal), icons. |
| `public/pol-vazhe/` | The game's static web demo, embedded in the Pol Vazhe modal. |
| `public/art/` | Illustrations. Placeholders from the game until the Higgsfield set (`../higgsfield-pack/PROMPTS.md`) replaces them. |

## Adding a project

1. Add its facts to `projects` in `src/data/site.ts`.
2. Add its text under `projects.items["<slug>"]` in both `src/i18n/en.ts` and `src/i18n/fa.ts`.
3. Drop a 16:9 cover at `public/art/covers/<slug>.webp`.
