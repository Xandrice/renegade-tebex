# Renegade UI design

The house look for every Renegade NUI. When a resource is built or restyled, it should look like
`ox_target`, `radialmenu`, `renegade_blips` and `renegade_base`: **dark translucent gray panels, one blue
accent, Barlow, 6px corners.**

Style lives in **each resource's own CSS / Tailwind config**. Do not make a shared UI-kit resource or
stylesheet, link across resources with `cfx-nui-`, or add a dependency just for styling. Copy the
values below into the resource. A local `:root` variable block is fine.

Reference implementations: `[qbx]/ox_target/web/style.css`, `[standalone]/radialmenu/html/css/main.css`,
`[qbx]/renegade_blips/ui/style.css`, `[standalone]/renegade_billing/web/tailwind.config.js` (Tailwind),
`[qbx]/shattered_pause/web` (Tailwind, full-screen menu).

---

## Color

### Accent

| Token | Value | Use |
|---|---|---|
| `accent` | `#1f76e9` | Primary buttons, switches on, slider fill, focus border, active indicator |
| `accent-hover` | `#3a88f0` | Primary button hover |
| `accent-press` | `#1a64c6` | Primary button active/pressed |
| `accent-text` | `#8fbcf7` | Blue text on dark (selected labels, links, toast titles) |
| selected fill | accent at **15%** | Selected row, tab, segment, chip |
| selected border | accent at **40%** | Border on the same selected element |

Text on a solid accent fill is white.

### Surfaces

| Token | Value | Use |
|---|---|---|
| `hud` | `rgba(30,32,38,.70)` | HUD pills, prompts, floating hints over the game |
| `panel` | `rgba(20,22,28,.92)` | Windows, panels, menus, popovers, toasts |
| `card` | `rgba(45,48,55,.90)` | Cards inside a panel, hovered rows |
| `field` | `rgba(0,0,0,.28)` | Inputs, slider/meter tracks, recessed areas |
| `backdrop` | `rgba(5,7,11,.60)` | Modal backdrop. **Only** for true modals |

### Lines and shadow

| Token | Value | Use |
|---|---|---|
| `line` | 1px `rgba(255,255,255,.08)` | Dividers, panel borders |
| `edge` | 1px `rgba(255,255,255,.14)` | Control outlines (inputs, secondary buttons, kbd) |
| `shadow` | `0 4px 15px rgba(0,0,0,.15)` | Panels and popovers |

### Text

| Token | Value |
|---|---|
| `text` | `#f2f4f8` |
| `muted` | `#a8aebb` |
| `dim` | `#767d8b` |

### Status

| Token | Value | Use |
|---|---|---|
| `success` | `#2fbf71` | Success, **money** |
| `warning` | `#f0a92e` | Warnings |
| `danger` | `#ef4b4b` | Errors, destructive actions, negative balances |
| `gold` | `#efc15a` | **Only** VIP, casino, rare items |

Everything else is gray. Don't add other hues for decoration.

---

## Typography

- **Barlow** everywhere: 400 body, 600 controls, 700 titles, 800 big numbers.
- **JetBrains Mono** only for plates, citizen IDs, serials and timers (use `tabular-nums`).
- Sizes: **11 / 13 / 14 / 16 / 20 / 28** px. Nothing in between.
  - 11: eyebrows, badges, fine print
  - 13: secondary text, hints
  - 14: body, rows, controls
  - 16: row titles, important values
  - 20: panel and section titles
  - 28: page titles, big numbers
- Labels and eyebrows are uppercase **via CSS** (`text-transform: uppercase`) with `letter-spacing: 0.14em`.
  Write the source string in sentence case.
- Sentence case for all copy: "Save changes", not "Save Changes".

Load fonts from the resource's own bundle (`@fontsource/barlow`, `@fontsource/jetbrains-mono`) when the UI
has a build step. Plain HTML resources can use the Google Fonts `@import` that ox_target uses.

---

## Shape and spacing

| | Value |
|---|---|
| Controls, pills, buttons, inputs | **6px** radius |
| Panels, cards, windows | **10px** radius |
| Badges, kbd chips, checkboxes | **4px** radius |
| Control height | **38px** (small: 30px) |
| Spacing grid | **4px** steps |
| Panel padding | **20px** |

---

## Motion

- Hover / color changes: **120ms**
- Open / close: **200ms**
- Ease: `cubic-bezier(.2,.8,.2,1)`
- No bounce, glow, neon, pulsing borders or gradients. Soft fades and short slides only.

---

## Components

**Primary button**: accent fill, white text, 600, 38px tall, 6px radius. Hover `accent-hover`,
active `accent-press`. **One primary button per view, at the right end of the footer.**

**Secondary button**: `card` fill, `edge` border, `text` color. Hover: lighter border (white 24%) or
`accent` border.

**Ghost button**: no fill, `muted` text. Hover: `card` fill, `text` color.

**Danger button**: `danger` text on `card`, or `danger` fill for a final confirm. Destructive actions should
take two clicks (click, then "Click again to confirm").

**Input**: `field` fill, `edge` border, 38px, 6px radius, placeholder `dim`. Focus: `accent` border, no glow.

**Switch**: off track `field` + `edge` border, thumb `muted`. On track `accent`, thumb white.

**Segmented control / tabs**: container `field`. Selected segment gets selected fill (15%) + selected border (40%)
+ `accent-text` label. Unselected labels `muted`, hover `text`.

**Select / popover**: trigger looks like an input with a chevron. Popover is `panel` + `line` border + `shadow`,
options hover `card`, selected option shows a check in `accent-text`.

**Slider / meter**: 4px `field` track, `accent` fill, round white thumb with a 1px accent ring.
Meters switch to `warning` past 85% and `danger` past 100%.

**List row**: transparent with `line` border (or divider), hover `card`. Selected row: selected fill + border.

**Card**: `card` fill, `line` border, 10px radius, 20px padding.

**Panel**: `panel` fill, `line` border, 10px radius, `shadow`.

**Badge / chip**: 4px radius, 11px 600 uppercase 0.14em. Neutral `card`; accent chip = selected fill + `accent-text`.

**Kbd chip**: `field` fill, `edge` border, 4px radius, 11–13px 600 `text`, min-width = height.
Show every keybind this way: `[Esc] Back`, `[Q] [E] Switch tab`.

**Toast**: `panel` with a 3px left border in `accent` (info), `success`, `warning` or `danger`.
Title 14px 600 in the matching color (`accent-text` for info), body 13px `muted`.

**Eyebrow**: 11px 600 uppercase 0.14em `muted`, optionally with a 6px `accent` dot (no glow).

**Money**: `$1,234` in `success`. Negative balances in `danger` with a real minus `−`.

**Icons**: Font Awesome where the UI sits next to ox_lib / ox_target. Icons inherit text color; accent only for
the one icon that marks the active thing.

---

## Rules

1. **The game stays visible.** No opaque or pure-black backgrounds. Panels are translucent. Full-screen menus
   float over the game; only true modals get the `backdrop`.
2. **One primary button per view**, at the right end of the footer.
3. **Esc closes and releases NUI focus** (`SetNuiFocus(false, false)`). If the view is nested, Esc steps back one level first.
4. **Keybinds are kbd chips.**
5. **Sentence case.** Uppercase only via CSS on labels/eyebrows.
6. **No glow, neon, gradients, bevels, inset shadows or text-shadow** (exception: text over the live game map/world
   may use a soft text-shadow for legibility).
7. Disabled controls: 50% opacity, no hover change, `cursor: default`.
8. Focus visible: `accent` border or a 2px accent-40% ring. Never remove focus styles without a replacement.

---

## FiveM NUI notes

- FiveM NUI is **Chrome 144** (measured in-game 2026-11-14). CSS nesting, `:has()` and `color-mix()` all work.
- `backdrop-filter` does **not** blur the game (the game is a separate layer). Don't rely on it.
- **Never set `color-scheme: dark` (or `light dark`) on the page.** FiveM shows each resource's UI in an
  iframe, and Chrome gives an iframe a solid backdrop when its colour scheme differs from the page around it.
  The result is a grey screen over the whole game from the moment the resource loads, even with the UI closed
  and `background: transparent` on `html` and `body`. Component libraries do this for you: Mantine in dark
  mode sets `color-scheme: dark` on `:root`, and so do some Tailwind and shadcn starters. Put this in the
  page's base stylesheet so it always wins:

  ```css
  html { color-scheme: normal !important; }
  ```

  Keep `html`, `body` and the app root at `background: transparent` as well. Native controls then render in
  their light style, so style inputs, selects and scrollbars yourself (the tokens above already do).
  Found in `renegade_casino` on 2026-11-30; `ox_lib` and `renegade_appearance` carry the same line for the same reason.
  Check it in-game, not in a browser: a normal browser tab has no page behind it, so the problem never shows there.
- Full-screen menus may scale with resolution. Calibrate `vh` sizes so they hit the px values at **1080p**
  (1vh = 10.8px), e.g. 14px ≈ `max(14px, 1.3vh)`. Radii and borders stay in px.

---

## Drop-in tokens

### Plain CSS

```css
:root {
  --accent: #1f76e9;
  --accent-hover: #3a88f0;
  --accent-press: #1a64c6;
  --accent-text: #8fbcf7;
  --accent-fill: rgba(31, 118, 233, 0.15);
  --accent-border: rgba(31, 118, 233, 0.4);

  --hud: rgba(30, 32, 38, 0.7);
  --panel: rgba(20, 22, 28, 0.92);
  --card: rgba(45, 48, 55, 0.9);
  --field: rgba(0, 0, 0, 0.28);
  --backdrop: rgba(5, 7, 11, 0.6);

  --line: rgba(255, 255, 255, 0.08);
  --edge: rgba(255, 255, 255, 0.14);
  --shadow: 0 4px 15px rgba(0, 0, 0, 0.15);

  --text: #f2f4f8;
  --muted: #a8aebb;
  --dim: #767d8b;

  --success: #2fbf71;
  --warning: #f0a92e;
  --danger: #ef4b4b;
  --gold: #efc15a;

  --font: 'Barlow', 'Segoe UI', system-ui, sans-serif;
  --mono: 'JetBrains Mono', Consolas, monospace;

  --r-control: 6px;
  --r-panel: 10px;
  --r-badge: 4px;
  --h-control: 38px;
  --h-control-sm: 30px;

  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --t-hover: 120ms;
  --t-open: 200ms;
}
```

### Tailwind `theme.extend`

```js
colors: {
  accent: { DEFAULT: '#1f76e9', hover: '#3a88f0', press: '#1a64c6', text: '#8fbcf7' },
  hud: 'rgba(30, 32, 38, 0.7)',
  panel: 'rgba(20, 22, 28, 0.92)',
  card: 'rgba(45, 48, 55, 0.9)',
  field: 'rgba(0, 0, 0, 0.28)',
  line: 'rgba(255, 255, 255, 0.08)',
  edge: 'rgba(255, 255, 255, 0.14)',
  ink: '#f2f4f8',
  muted: '#a8aebb',
  dim: '#767d8b',
  success: '#2fbf71',
  warning: '#f0a92e',
  danger: '#ef4b4b',
  gold: '#efc15a',
},
fontFamily: {
  sans: ['Barlow', 'Segoe UI', 'system-ui', 'sans-serif'],
  mono: ['JetBrains Mono', 'Consolas', 'monospace'],
},
borderRadius: { sm: '4px', DEFAULT: '6px', md: '6px', lg: '10px' },
transitionTimingFunction: { DEFAULT: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
transitionDuration: { DEFAULT: '120ms' },
```

Selected state in Tailwind: `bg-accent/15 border-accent/40 text-accent-text`.

---

## Exceptions

These were asked for explicitly and keep their own look (still in house colors where noted):

- **Laptop** (`renegade_laptop`): the OS shell and every app follow this look. Shared laptop tokens live in
  `[qbx]/renegade_laptop/web-bridge/theme.css` (`--laptop-*`) and `theme.ts` (Mantine). App icons are dark
  tinted tiles with a soft glow and a colored Font Awesome glyph.
- **In-race HUD** (`renegade_racing` RacingUI): arcade street-racing look (italic 800 uppercase, slanted panels,
  big position number, top-right so the minimap stays visible), in house colors.
- **Diegetic UIs keep their own skin**: sd-phone, radios, radar, polaroid, newspaper, casino machines,
  fd_banking bank brands, fuel pump screen. Renegade apps running *inside* the phone or laptop still follow this look.

---

## Checklist before shipping a UI

- [ ] Barlow loaded and applied; mono only on IDs/plates/serials/timers
- [ ] Only the tokens above (no stray Tailwind `zinc-`, `neutral-`, `red-400`, etc.)
- [ ] Panels translucent, game visible behind
- [ ] With the UI closed, the game is fully visible in-game (no grey screen): `html { color-scheme: normal !important; }` is in the base stylesheet
- [ ] 6 / 10 / 4px radii, 38px controls
- [ ] No glow, gradients or inset shadows
- [ ] One primary button, right end of footer
- [ ] Esc closes and releases focus
- [ ] Keybinds shown as kbd chips
- [ ] Money green, negatives red
- [ ] Sentence case copy
