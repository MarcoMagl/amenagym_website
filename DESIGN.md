# DESIGN.md — Amena'gym

Direction: **premium & calm.** A bespoke fitness-space builder that feels
high-end and composed, not gym-loud. One dramatic moment (the dark photo
hero); everything else is airy, quiet and precise. Brand green plus one
brass accent. Real client logos, normalised to one tone.

Method: follows the `web-design-system` skill. UXKIN was not connected,
so the direction is chosen from design knowledge, not live site
comparisons.

## Messaging

Core positioning: **Amena'gym is the specialist for gym/fitness equipment.**
The promise is end-to-end ownership of a fitness space, expressed as five
stages: **advising → design → installation → maintenance → cleaning**.
Make this full journey explicit (cleaning is easily forgotten). Keep claims
concrete and honest — no invented numbers or testimonials. Site is fully
bilingual (FR / EN), kept parallel.

---

## Colour

| Token | Light | Dark | Role |
|---|---|---|---|
| `--brand` | `#286955` | `#4C9B80` | primary: buttons, links, active state |
| `--brand-strong` | `#1C4A3C` | `#63B395` | hover / pressed green |
| `--brand-tint` | `#EEF3EF` | `#14231D` | green-tinted surfaces |
| `--accent` | `#B79A5B` | `#CBB387` | accent: small highlights only (kickers, hovers, one number) |
| `--ink` | `#181A16` | `#F2F1EA` | main text |
| `--text` | `#4A4D45` | `#BEBFB6` | body text |
| `--muted` | `#76796F` | `#8E9188` | secondary text |
| `--line` | `#E2DFD6` | `#2B2E28` | hairlines, dividers |
| `--bg` | `#FFFFFF` | `#101210` | page background |
| `--surface` | `#F5F4EE` | `#171916` | alt sections, cards |

Neutrals are warm stone, not grey, so the page feels calm and tactile.
Green stays the only strong colour; brass appears in small doses so it
never competes. Text contrast ≥ 4.5:1 on its background.

## Typography

- Display: **Fraunces** (serif) — headings only, used with restraint.
  Elegant, high-contrast, gives the premium voice.
- Body / UI: **DM Sans** — clean, warm, 16px+.

Scale (fluid via `clamp` on the large sizes):

| Name | Size | Use |
|---|---|---|
| `xs` | 0.8125rem | kickers, labels, uppercase microcopy |
| `sm` | 0.9375rem | nav, footer, captions |
| `base` | 1.0625rem | body (lines 60–72 chars) |
| `md` | 1.25rem | lead paragraphs, card text |
| `lg` | 1.5rem | card titles |
| `xl` | 1.875rem | H3 |
| `2xl` | 2.5rem | section H2 |
| `3xl` | 3.25rem | feature display |
| `4xl` | 4.5rem | hero H1 |

Headings use Fraunces 400/500 for the big sizes (calm, not shouty),
600 where weight is needed. Body is DM Sans 400, 600 for emphasis.

## Spacing

8-based scale: `0.5 / 1 / 1.5 / 2 / 3 / 4.5 / 7.5rem`. Generous section
padding (`clamp(5rem, 10vw, 8rem)`) is what makes it feel calm. Content
width `1180px`.

## Shape & depth

One radius scale: `4px` (buttons), `6px` (cards), images cropped square.
No heavy shadows — premium reads as hairlines and space, not blur. One
very soft shadow, hover only.

## Components

- **Buttons**: primary (green fill), outline (green hairline), ghost
  (white hairline on dark). Small hover lift is removed for calm; colour
  change only.
- **Kicker**: uppercase, letter-spaced, green, with a short brass rule.
- **Cards**: minimal — number in brass, title, text, hairline. No
  identical boxed "feature cards".
- **Logo strip**: sits on a light band (`--trust-bg`, always light so it
  stays airy in dark mode too). Real client logos shown in their **original
  colours** (no grayscale/recolouring), at a uniform size, so each client's
  brand reads clearly. Slow auto-scrolling marquee that pauses on hover.
  Even spacing, no colour competition. Stops for `prefers-reduced-motion`.
- **Nav / footer**: quiet, plenty of space.

## Imagery

Real gym photography only. Hero is the one dark, dramatic photo. Other
photos are calm, bright, composed. Logos are flattened to one tone.
