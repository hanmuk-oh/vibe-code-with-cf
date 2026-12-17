---
name: Vibe Code with Cloudflare
description: A retro game-style learning workspace where each tutorial step is a level you play beside VS Code.
colors:
  night: "#0b0f2e"
  night-2: "#121848"
  night-3: "#1a2160"
  chat: "#0d2566"
  chat-2: "#12307d"
  chat-line: "#2b56b8"
  chat-meta: "#a9c3ff"
  line: "#2b3478"
  line-2: "#3a4592"
  ink: "#eef1ff"
  ink-2: "#c9cff2"
  muted: "#9aa3d6"
  sun: "#ffd23f"
  sun-deep: "#b98c00"
  sun-ink: "#1f1700"
  sky: "#2ea8ff"
  sky-deep: "#0d63b5"
  sky-ink: "#001a33"
  mint: "#45e39a"
  mint-ink: "#04291a"
  code-ink: "#ffe9a3"
  code-bg: "#070a24"
  screen: "#e6eaf7"
typography:
  display:
    fontFamily: "Jersey 15, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "72px"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Jersey 15, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0.01em"
  headline-compact:
    fontFamily: "Jersey 15, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "38px"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0"
  title:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 700
    lineHeight: 1.2
  mono:
    fontFamily: "ui-monospace, Cascadia Code, Consolas, SF Mono, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "4px"
  control: "5px"
  md: "6px"
  lg: "8px"
  pill: "999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "14px"
  lg: "18px"
  xl: "28px"
  2xl: "40px"
components:
  button-sun:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.sun-ink}"
    rounded: "{rounded.md}"
    padding: "8px 18px"
    height: "46px"
  button-sun-hover:
    backgroundColor: "#ffe07a"
    textColor: "{colors.sun-ink}"
  button-sky:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.sky-ink}"
    rounded: "{rounded.md}"
    padding: "8px 18px"
    height: "46px"
  button-sky-hover:
    backgroundColor: "#6cc2ff"
    textColor: "{colors.sky-ink}"
  button-frame:
    backgroundColor: "{colors.night}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 18px"
    height: "46px"
  button-frame-hover:
    backgroundColor: "{colors.night-3}"
    textColor: "{colors.ink}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 18px"
    height: "46px"
  icon-button:
    backgroundColor: "{colors.night}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    size: "46px"
  copy-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "5px 12px"
  copy-button-copied:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
  xp-chip:
    backgroundColor: "transparent"
    textColor: "{colors.sun}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 10px"
  xp-pill:
    backgroundColor: "{colors.night-3}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "1px 8px"
  xp-pill-earned:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
  chat-message:
    backgroundColor: "{colors.chat-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 14px 14px"
  prompt-card:
    backgroundColor: "{colors.chat}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  level-card:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "14px 18px"
  task-item:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  code-block:
    backgroundColor: "{colors.code-bg}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  ai-tab-active:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.sun-ink}"
    rounded: "{rounded.control}"
    padding: "6px 14px"
  screen-panel:
    backgroundColor: "{colors.screen}"
    rounded: "{rounded.lg}"
    padding: "clamp(8px, 2vw, 18px)"
---

# Design System: Vibe Code with Cloudflare

## Overview

**Creative North Star: "The Night-Shift Arcade Cabinet"**

The guide is a retro game-style learning workspace, not a docs site. A midnight-navy ground holds a lesson pane and a deep-blue "AI chat" pane side by side, like a two-screen cabinet: read the level on the left, take the prompts from the right, press the big yellow button to advance. Progress is played, not tracked: a striped green meter, an XP chip that gains 10 per finished step, a course map of tiles where the next stop bobs in sun-yellow.

The game register lives in a small number of places on purpose. A pixel display face appears only at three title roles, and bevels appear only on things you can press. Everything a beginner actually reads (lesson text, prompts, labels, numbers) is set in Atkinson Hyperlegible on calm, high-contrast navy. Motion is stepped, never eased: transitions use `steps()` timing so the interface ticks like sprite frames, and all of it switches off under reduced motion.

The identity is independent. No Cloudflare logo, colour or orange, and no imitation of any specific coding-school product. Icons are authored here on a 12×12 pixel grid; the UI never uses emoji.

**Key Characteristics:**
- Midnight navy ground with a deep-blue chat pane; light blue-grey "screen" panels only for diagrams drawn on white.
- Jersey 15 pixel face for the hero h1, band h2 and step titles only, at 72/48px (52/38px on phones).
- Atkinson Hyperlegible for everything else.
- Chunky bevelled buttons: sun is primary, sky is confirm, frame is secondary.
- Bevels on clickables only; panels are flat with 2px borders.
- Authored 12×12 pixel SVG icons, rendered pixelated.
- Stepped (`steps()`) motion everywhere, removed entirely under reduced motion.

## Colors

A night-sky palette of four stacked navies, lit by two arcade accents (sun-yellow and electric sky-blue) and a mint reserved for success.

### Primary
- **Arcade Sun** (`sun`): the one "go forward" colour. Primary buttons (Start, Next), the active step in the drawer, the active AI tab, the next stop on the course map, the XP chip text, list markers, focus rings, text selection and caret. Its bevel is **Sun Shadow** (`sun-deep`); text on it is **Sun Ink** (`sun-ink`).

### Secondary
- **Electric Sky** (`sky`): confirm and wayfinding. The "It worked!" confirm button, links, level numbers, map numerals, level badges. Bevel is **Sky Shadow** (`sky-deep`); text on it is **Sky Ink** (`sky-ink`).

### Tertiary
- **Cleared Mint** (`mint`): success only. Progress meter stripes, cleared map tiles and levels, checked task items, the "Copied" state, earned XP. Text on it is **Mint Ink** (`mint-ink`).

### Neutral
- **Midnight** (`night`): page ground, top bar, step bar, frame buttons.
- **Raised Navy** (`night-2`): cards, pane headers, drawer, callouts, tables, details.
- **Hover Navy** (`night-3`): hover fill for frame buttons and menu rows; inline code ground.
- **Chat Blue** (`chat`) and **Chat Bubble** (`chat-2`): the AI chat pane and its messages, prompt cards, tile fills. **Chat Rule** (`chat-line`) borders everything inside the chat world; **Chat Caption** (`chat-meta`) is the secondary text there.
- **Rule** (`line`) and **Strong Rule** (`line-2`): 2px dividers and borders; `line-2` also colours neutral bevels.
- **Starlight** (`ink`), **Soft Starlight** (`ink-2`), **Dusk** (`muted`): primary text, secondary text and frame borders, tertiary text and meta.
- **Command Gold** (`code-ink`): inline code and shell-command text.
- **Terminal Black** (`code-bg`): code block ground.
- **Screen Grey** (`screen`): the light panel that carries diagrams authored on white. Never a page or card background.

### Named Rules
**The Sun Means Forward Rule.** A solid sun fill marks the next action or the current selection (Next, the active step, the active AI tab, the next map stop). Sun text is reserved for small status accents (XP, step numbers). Never fill two competing actions with sun.

**The Mint Is Earned Rule.** Mint appears only after the learner finishes something (a step, a task, a copy). It is never decoration.

**The Chat World Rule.** Anything that is a message to or from the AI (chat pane, prompt cards, in-step links in the pane) uses chat blues with a `chat-line` border; lesson content stays on the navies.

## Typography

**Display Font:** Jersey 15 (falls back to Atkinson Hyperlegible)
**Body Font:** Atkinson Hyperlegible (with system-ui)
**Mono Font:** ui-monospace, Cascadia Code, Consolas

**Character:** a blocky pixel face announces the level; a typeface designed for low-vision legibility does all the teaching. The pairing keeps the game feel without making beginners read pixels.

### Hierarchy
- **Display** (Jersey 15 400, 72px, 0.98): the home hero h1 only; 52px on phones. A sun-coloured span may highlight one phrase.
- **Headline** (Jersey 15 400, 48px, 1 to 1.02): home band h2s and the lesson step title; 38px on phones (`headline-compact`). The step number before the title ("04.") is Atkinson 700 in sun at 0.8em.
- **Title** (Atkinson 700, 1.2 to 1.45rem, 1.15 to 1.2): level card titles, AI picker names, Markdown h3/h4, rule headings.
- **Body** (Atkinson 400, 17px / 16.5px on phones, 1.65): lesson text in a column capped at 50rem (46rem single-column). Chat messages use 0.98rem at 1.55.
- **Label** (Atkinson 700, 0.85 to 1.05rem): buttons, breadcrumbs, chips, tabs, pane titles, captions. Sentence case, no tracking.
- **Mono** (0.86 to 0.9rem, 1.6): code blocks and inline code.

### Named Rules
**The Big-Enough Rule.** Jersey 15 runs small for its size, so it is only set large: 72px (hero), 48px (band h2, step title), dropping to 52/38px on phones. Weight 400, normal smoothing. Never use it below 30px.

**The Three Places Rule.** Jersey 15 is used for exactly three roles: hero h1, band h2, step title. Buttons, pane titles, labels, numerals and body copy are Atkinson Hyperlegible.

## Layout

The **home** page is a centred column (max 1220px, side padding `clamp(16px, 4vw, 40px)`): a two-column hero (text beside the animated VS Code demo), then full-width bands separated by 2px `line` rules with `clamp(40px, 6vw, 72px)` vertical padding. Bands hold the AI picker (4 tiles, 2 below 1100px, 1 on phones), the course map, the level list and a three-column rules row.

The **tutorial player** is a fixed frame: sticky 60px top bar (brand, breadcrumb, % meter, XP chip, AI picker), a fixed 68px step bar at the bottom (steps menu, tutorial and "Step n / N", Back and Next), and between them a two-pane grid: lesson `minmax(0, 1fr)` and the AI chat pane `minmax(360px, 0.72fr)`, split by a 2px rule. Each pane has a 46px sticky header strip. The chat pane is sticky and scrolls on its own, with "Did this step work?" pinned at its foot.

**Responsive:**
- Below 1100px the player collapses to one column. The chat pane's message list disappears (prompts show inline as full prompt cards with copy buttons) and the pane becomes a bordered card at the end of the lesson holding the "Did this step work?" actions.
- Below 900px the hero, band heads, rules and level cards stack; the breadcrumb trail and meter leave the top bar.
- Below 640px the SVG course map is replaced by a vertical course map (tiles joined by a dotted line), the brand name and crumbs hide, the step bar shrinks to 64px and Back becomes icon-only, and Jersey 15 drops to 52/38px.

Spacing is a tight 4/8-based rhythm (4, 8, 12, 14, 18, 28, 40px) with generous section padding; cards pack at 10 to 14px gaps.

## Elevation & Depth

Surfaces are flat. Depth comes from stacked navies (`night` below `night-2` below `night-3`) and 2px borders, never from blur shadows. The only shadow in the system is the hard **bevel**: a solid, zero-blur offset under pressable things, which collapses when pressed.

### Shadow Vocabulary
- **Sun bevel** (`box-shadow: 0 4px 0 var(--sun-deep)`): primary buttons; the selected AI picker tile.
- **Sky bevel** (`box-shadow: 0 4px 0 var(--sky-deep)`): confirm buttons.
- **Frame bevel** (`box-shadow: 0 4px 0 var(--line-2)`): frame buttons.
- **Line bevel** (`box-shadow: 0 4px 0 var(--line)`): line buttons, level cards, AI picker tiles.
- **Small bevel** (`box-shadow: 0 3px 0 var(--line-2)`; copied state `0 3px 0 #1d8f5b`): copy buttons.
- **Press** (`transform: translateY(3px); box-shadow: none`): every bevelled element on `:active`.

### Named Rules
**The Press-Me Rule.** A bevel promises "this can be pressed". Bevels go on clickables only (buttons, copy buttons, picker tiles, level cards), and every bevel drops 3px on press. Panels, prompt cards, chat messages, code and callouts stay flat.

## Shapes

Small, firm corners that read as pixel-chunky rather than soft: 4px for tiny squares (meter, checkboxes, step dots, inline code), 5px for small controls (copy buttons, AI tabs), 6px for buttons, chips, tiles and menu rows, 8px for cards and panels. The only full round is the XP pill. Borders are 2px almost everywhere (3px on map tiles). Square pixel bullets (8×8 mint squares) and pixel icons carry the game geometry; the favicon is the pixel logo on a 12×12 grid with `crispEdges`.

## Components

### Buttons
Chunky, tactile and loud enough to find at a glance.
- **Shape:** 6px corners, 2px border, min-height 46px, padding 8px 18px, Atkinson label at 1.05rem, icon gap 8px.
- **Sun (primary):** sun fill, sun-ink text, pale-gold border (#fff3b8), sun bevel. Start, Next. Hover lightens to #ffe07a.
- **Sky (confirm):** sky fill, sky-ink text, pale-blue border (#a9dcff), sky bevel. "It worked!". Hover #6cc2ff.
- **Frame (secondary):** midnight fill, ink text, `ink-2` border, frame bevel. Back, "Help me". Hover fills `night-3`.
- **Line (quiet):** transparent with `line-2` border and line bevel; used for the home "see levels" link.
- **Icon button:** 46px square, `ink-2` border, no bevel (the steps-menu and drawer close).
- **Press / Focus:** press drops 3px and removes the bevel over a stepped 0.12s; focus is a 3px sun outline, 2px offset.

### Chips
- **XP chip** (top bar): transparent, 2px `line-2` border, sun text with a pixel star. On gaining XP the border turns mint, it blinks twice and a mint "+10" floats up (stepped).
- **XP pill** (step bar): `night-3` pill reading "+10 XP"; turns mint once the step is done.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** `night-2` for lesson containers (callouts, tables, details, AI tabs); chat blues for prompt cards and chat messages; `screen` for diagrams.
- **Shadow Strategy:** flat unless clickable (see Elevation).
- **Border:** 2px `line` or `line-2`; `chat-line` inside the chat world; tip callouts green (#2a7a5a on #0d2a26), warning callouts rose (#a1475b on #2b1230).
- **Internal Padding:** 12 to 20px.

### Inputs / Fields
- **AI picker select:** `night-2` fill, 2px `line-2` border, 6px corners, a CSS-drawn chevron; hover border `ink-2`.
- **Task checkbox:** 22px square, 2px `ink-2` border, 4px corners; checked fills mint with a drawn tick, and its row turns mint-bordered on #0f2f2a. State persists.

### Navigation
- **Top bar:** 60px, midnight with a 2px bottom rule. Breadcrumb in label type (ink-2 links, ink current step), striped mint meter and percentage, XP chip, AI select, GitHub link. Hover on links goes sun.
- **Step bar:** fixed 68px bottom bar; steps-menu icon button, step title and "Step n / N" with XP pill, Back (frame) and Next (sun).
- **Steps drawer:** slides from the left over a scrim in 6 frames; tutorials as rows, steps as nested rows with 22px numbered dots (mint when done, sun-ink when active); the active step row is solid sun.

### AI Chat Pane (signature)
The right-hand pane in chat blue with a tab-like "AI chat" header. Each prompt of the step is a chat message ("You → your AI", "Prompt n of N") with a copy button; the lesson shows a compact prompt card whose "Prompt n is in the chat pane" link scrolls to and flashes the message (sun border, stepped). Steps without prompts list what is in the step as linked rows. The foot holds "Did this step work?" with Help me (frame) and It worked! (sky).

### Course Map (signature)
Desktop: an SVG path of chat-blue tiles with pixel icons and sky numerals; cleared tiles turn mint, the next tile turns sun and bobs 3px in two frames. Phones: a vertical list of 54px tiles joined by a dotted `line-2` connector, with a small numbered corner tag and a status line.

### Level Card (signature)
A clickable row: 60px pixel-icon tile with a sky number badge, title and outcome, then meta and a progress meter. Line bevel; hover border sky; cleared levels get a green border and mint icon tile.

## Do's and Don'ts

### Do:
- **Do** set Jersey 15 only at 60, 40 or 30px, weight 400, with font smoothing off, and only for the hero h1, band h2 and step title.
- **Do** use exactly one sun button for the forward action in a view; sky for confirming a step worked; frame for going back or asking for help.
- **Do** give every clickable bevel a 3px press (`translateY(3px)`, shadow removed).
- **Do** draw new icons as 12×12 pixel grids (`#` ink, `o` accent) rendered with `image-rendering: pixelated`.
- **Do** time motion with `steps()` and let `prefers-reduced-motion` remove it.
- **Do** put diagrams drawn on white inside a `screen` panel rather than on the navy.
- **Do** award XP in steps of 10 per finished step, and show mint only for things earned.

### Don't:
- **Don't** use emoji in the UI; Markdown emoji markers (prompt, tip, warning) are stripped and turned into components.
- **Don't** set Jersey 15 at fluid or fractional sizes, on buttons, labels, numerals or body text.
- **Don't** put bevels on panels, prompt cards, chat messages, callouts or code blocks.
- **Don't** use soft blur shadows or gradients for depth; stack navies and 2px borders instead.
- **Don't** use Cloudflare's logo, orange or brand marks, or copy another coding school's layout or art.
- **Don't** add eyebrow or kicker labels above headings; level numbers live in the icon badge.
