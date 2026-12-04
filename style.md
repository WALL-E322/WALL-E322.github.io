# style.md: Omid Omidian Portfolio

The visual and interaction language for the portfolio. It comes from **Pol Vazhe (پل‌واژه)**,
the Persian word-bridge game I designed and shipped. Its source of truth is
`~/Documents/Omid/PV_Release/polvazhe_refactored` (`lib/core/theme/app_theme.dart`,
`lib/widgets/common/app_ui.dart`, `lib/features/game/presentation/word_editor.dart`, `assets/images/`).

> The portfolio should feel like it was made by the person who made the game: same hand, same world,
> but a professional site. Inspired, not cloned. No game UI chrome (coins, XP, shop) on the portfolio.

---

## 1. Concept: "The Bridge"

The game's core mechanic is **turning one word into another, one valid step at a time**. The game's
world is **Rostam's Seven Khans**: a hero's road through seven trials.

That is the story of this portfolio: **a path of steps from idea to shipped product.**

- **Navigation is the road.** The five pages are stops on one path (Home → About → Skills → Projects → Contact).
  A thin golden path line with letter-tile "milestones" shows where you are.
- **Career = a word bridge.** The hero animates a real one-letter-at-a-time ladder:
  `DATA → DATE → GATE → GAME` (data engineer → product/game builder). The Persian hero uses a Persian ladder
  validated against the game's dictionary (`assets/dictionary/`).
- **Projects = khans (trials).** Each project card is a "trial overcome": the problem, the move and the result.
- **Tone:** warm, crafted and confident. Myth in the frame, engineering in the content.
  The ornament surrounds the content; it never sits on top of text.

---

## 2. Color tokens

Taken directly from `AppPalette`. Use CSS variables / Tailwind `@theme` tokens with these names.

### Brand
| Token | Hex | Use |
|---|---|---|
| `teal` | `#147E82` | Primary actions, links, active state |
| `teal-light` | `#42B9B8` | Hover, highlights on dark |
| `teal-dark` | `#0D575C` | Pressed, text on teal tint |
| `teal-glow` | `#18919E` @ 25% | Focus/selected glow |
| `gold` | `#E7C568` | Ornament lines, outlines, stars |
| `gold-deep` | `#9A7418` | Tile bottom edge, small caps labels |
| `amber` | `#E9B949` | Sun/light accents, celebrations |

### Surfaces: warm parchment (light theme, default)
| Token | Hex |
|---|---|
| `bg` | `#F7F0E2` |
| `surface-0` | `#FFF7E8` |
| `surface-1` | `#F7EBCF` |
| `surface-2` | `#EDE0BE` |
| `card` | `#FFFFFF` → `#FFFCF4` gradient |

### Ink
| Token | Hex |
|---|---|
| `ink` | `#0F2C2E` (body text, never pure black) |
| `ink-mid` | `#3A5654` |
| `ink-muted` | `#6B8280` |
| `ink-faint` | `#B2C4C2` |

### Lines
`outline` = `#A97832` @ 31%, `outline-soft` = `#A97832` @ 13%, `divider` = `#A97832` @ 18%.

### Night variant (hero/footer and the game modal only)
From the Khan 3 moonlit art and the coin icon: `#021D23` → `#073F46` → `#126E75` gradient with a
`#3EEADF` glow. Text on night is `surface-0`. **Use it for contrast moments only, not a full dark mode.**

### Seven-khan accents: one per page or project category
| Khan | Hex | Suggested mapping |
|---|---|---|
| 1 Lion | `#9A7418` gold-deep | Home |
| 2 Desert | `#996A43` bronze | About |
| 3 Dragon | `#9E3F3F` crimson | AI projects |
| 4 Witch | `#4E527B` indigo | Skills |
| 5 Olad | `#416D55` cypress | Full-stack projects |
| 6 Arzhang | `#7A4E8A` plum | Data projects |
| 7 White Div | `#6B8DA4` frost | Contact |

Semantic colors: success `#3D7A27`, warning `#D98C12`, error `#B9493E`.

**Contrast rule:** body text is `ink` on parchment (≈13:1). `ink-muted` is for ≥14px secondary text only.
Never put text directly on the illustrated art; put it on a card or a glass panel.

---

## 3. Typography

| Role | Persian (`/fa`) | English (`/en`) |
|---|---|---|
| Display / headings | **Vazirmatn 900** | Serif display with a manuscript feel (recommended: **Fraunces 700–900** via `next/font`) |
| Body | Vazirmatn 400, line-height 1.55 | Vazirmatn or Inter 400, line-height 1.6 |
| Labels / chips | Vazirmatn 700–800 | Same, small caps optional |
| Tiles (letter blocks) | Vazirmatn 900 | Fraunces 900 or Vazirmatn 900 |

- Vazirmatn TTFs are already local: `pol-vazhe-website-Landing_page/assets/fonts/`. Load with `next/font/local`.
- Heading line-heights are tight (1.08–1.22), matching the game. Body text is relaxed (1.5–1.6).
- **Never add letter-spacing to Persian.** It breaks the joined letter shapes (the game's own rule).
- Persian pages use Persian digits (۱۲۳) and `dir="rtl"`. Use logical CSS properties (`ms-`, `me-`, `ps-`, `start-`)
  everywhere so one component works in both directions.

---

## 4. Shape, spacing, depth

- **Spacing scale:** 4 / 8 / 16 / 24 / 32 / 48 (`AppSpacing`).
- **Radius scale:** 8 / 14 / 20 / 28 / 36 / full (`AppRadius`). Cards use 28, modals 36, buttons 20, chips full.
- **Shadows** (ink-tinted, never gray):
  - `card`: `0 4px 16px rgb(15 44 46 / .06), 0 1px 4px rgb(15 44 46 / .03)`
  - `elevated`: `0 8px 24px rgb(15 44 46 / .12), 0 2px 6px rgb(15 44 46 / .04)`
  - `glow(c)`: `0 4px 16px c / .30`
  - `tile`: a hard gold lip plus a soft drop: `0 2px 0 rgb(154 116 24 / .18), 0 3px 6px rgb(15 44 46 / .08)`
- **Borders:** 1px `outline` on cards; 1.5px `gold-deep/34%` on tiles.

---

## 5. Signature components

### Letter tile (the brand atom)
The game's `_LetterBox`, used for the hero ladder, section numbers, skill chips and the nav milestones.
- Square, radius 20, gradient `#FFFFFF → #FFF3D6` top-to-bottom, 1.5px border `gold-deep @ 34%`, `tile` shadow.
- Selected/active: border `teal` 2px, gradient `teal @ 15% → 6%`, letter `teal`, plus a teal glow.
- **Accept animation** (from `reward_animations.dart`): scale `1 → 1.13` over 95ms ease-out-cubic, then
  `1.13 → 1` over 115ms, staggered **55ms per tile**, plus a brief gold sheen.

### Card
`AppCard`: gradient `#FFFCF4 → surface-0` (top-right to bottom-left), radius 28, 1px outline, `card` shadow.
Hover: lift 4px, border goes to `gold`, `elevated` shadow. The project card's top band shows its khan accent color.

### Glass card
For text over illustration: `surface-0 @ 85%`, `backdrop-filter: blur(12px)`, 1px outline, radius 28.

### Goal pill / path badges
Pill chips that show "start → target", like the game's bridge row. Use them for the project modal's
**Problem → Solution → Result** strip and for the career timeline.

### Ornamental frame
The illuminated tile border (kashi: lapis, teal, gold, small red jewel at the bottom center) from every game screen.
Use it **only** around the hero, the game-demo modal and the contact "seal". Content pages get a thin gold
rule plus a corner ornament, not full frames.

### Buttons
- Primary: solid `teal`, white text, weight 800, radius 20, min height 48.
- Secondary: outlined `teal @ 50%` 1.5px.
- Focus ring: 2px `teal` + `teal-glow`. Always visible on keyboard focus.

### Modal (project details)
Like the game's dialog and bottom sheet: radius 36, 1px outline, `surface-0`. **On mobile it opens as a bottom sheet**
(top radius 36 with a drag handle) and goes full-screen for the game demo. Closes with Esc, the backdrop or the back button,
and traps focus.

---

## 6. Imagery

- **Style:** Persian miniature × golden-hour digital painting. Warm gold light, lapis/teal skies, illuminated borders,
  parchment textures. The existing game art is the reference set:
  `assets/images/app/splash/splash.webp`, `app/backgrounds/general.webp`, `khaans/khaan1..7/bg_*.webp`, `khaans/*/story/*`.
- Game art is 9:16 portrait. The portfolio needs **16:9 / 21:9 wide versions** (see Higgsfield plan).
- **Honesty rule:** illustrations may *symbolize* a project (a ledger, a messenger bird, a scale). They must never
  pose as screenshots of client software. Real screenshots only where they exist (Pol Vazhe).
- Formats: `.webp`, served through `next/image` with explicit sizes. The hero image ≤ 250 KB.

---

## 7. Motion

| What | How |
|---|---|
| Hero word bridge | Tiles swap one letter per step, every ~1.4s, with the accept animation. Loops. |
| Page transitions | Gentle fade + 8px rise, 200ms ease-out. |
| Card hover | Lift 4px, 150ms (`AnimatedContainer` 150ms in the game). |
| Path progress line | The golden path draws in as you scroll (SVG `stroke-dashoffset`). |
| Ambient | Optional slow cloud/light drift on the hero art (CSS or a short looping video). |

`prefers-reduced-motion: reduce` turns off all looping and parallax. The word bridge stays on its first word, and the full ladder is shown as chips.

---

## 8. Layout and responsiveness

- Max content width 1152px. Gutters 20px on mobile, 32px on desktop.
- Breakpoints: mobile < 640, tablet 640–1024, desktop > 1024.
- Projects grid: 1 / 2 / 3 columns. Skills: chip clouds grouped by category.
- Mobile nav: a bottom tab bar like the game's (`bottomNavigationBarTheme`: `surface-0` bg, `teal` active,
  `ink-muted` idle). Desktop: a top bar.
- Tap targets ≥ 44px. Respect safe areas (`env(safe-area-inset-*)`).

---

## 9. Voice

- English: plain, specific, numbers over adjectives ("147 tests", not "robust"). One light nod to the theme per page at most.
- Persian: natural modern Persian, technical terms in Latin script (FastAPI, RAG). No machine-translation feel.

---

## 10. Higgsfield asset plan

Ranked by impact on the site. Every prompt reuses one **style anchor**, plus the game art as an image reference so
everything matches:

> *Persian miniature painting meets golden-hour digital illustration, Shahnameh atmosphere, warm gold light,
> lapis and teal sky, illuminated kashi tile border, parchment texture, highly detailed, no text, no letters.*

| # | Asset | Higgsfield tool | Why it's a good fit |
|---|---|---|---|
| 1 | **Wide hero art** (21:9 + 16:9) from `splash.webp` / `general.webp` | `outpaint_image` | Extends your *own* art to landscape without redrawing it, so the style matches exactly. |
| 2 | **Hero ambient loop** (5–8s, subtle cloud/light drift, glowing tiles) | `generate_video` (image-to-video from #1) | Makes the first screen feel alive. Shown muted, with a poster frame and a reduced-motion fallback. |
| 3 | **Project cover illustrations** for the 7 private projects (symbolic: warehouse ledger, messenger bird for the AI agent, scales for the price tracker, an illuminated archive for knowledge retrieval…) | `generate_image_batch` with the game art as reference | Private client code has no screenshots. This gives each card a consistent, honest, symbolic visual. |
| 4 | **Portrait** in the miniature style (needs a real photo of you) | `generate_image` with your photo as reference | A personal touch for About / Contact. Show it next to (or toggle with) a real photo so recruiters see you. |
| 5 | **Ornaments**: corner pieces, a divider, the jewel seal | `generate_image`, then `remove_background` | Transparent PNG/WebP ornaments for section frames, cut from the same style. |
| 6 | **Skill/category icons** in the coin-icon style (teal gradient disc, gold rim) | `generate_image` on `gpt_image_2_6` with `output_format: svg` | Crisp scalable icons for the six skill groups, matching `coin.svg`. |
| 7 | **Retina finishing** | `upscale_image` | Upscale the final hero and covers before export to WebP. |
| 8 | *(optional, after the site)* LinkedIn post cover / OG image | `generate_image` 1.91:1 | One shared visual for the social preview and the LinkedIn post. |

Not to generate: fake UI screenshots of client systems, logos of real companies, or any text inside images
(text stays in HTML so it can be translated and read by screen readers).

Check prices with `estimate_image_cost` / `estimate_video_cost` before generating. Batch #3 is the largest spend.

---

## 11. Open decisions

- [ ] English display font: Fraunces (recommended) vs. Vazirmatn everywhere.
- [ ] Persian hero ladder: pick a 4-step ladder from the game dictionary.
- [ ] Portrait (#4): do you have a photo to use?
- [ ] Which Higgsfield assets to generate (all 7, or a subset to save credits).
