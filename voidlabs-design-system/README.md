voidlabs is a space technology company. Its identity rests on one idea: the solid "o" in the name is a planet, the void itself; a red orbit circles it; and the dot of the "i" has become a moon riding that orbit. Everything else in this system stays quiet so that idea stays loud. Black and white do the work, orbit red appears only where something orbits or something has gone wrong, and numbers are treated with the care of flight data.

Start with the **Logo** section for the mark and the **Graphics** section for the elements built from it, then use the tokens and components below. Load `tokens.css`, `components/bundle.css` and `components/bundle.js`; components live on `window.Voidlabs`.

## Principles

- **The void is the hero.** Most surfaces are `surface` with `ink` type and nothing else. Black is the brand colour; red is its signal.
- **Red means orbit or fault.** Use `orbit` for the logo ring, orbital paths in diagrams, and one highlighted series in a chart. Use `orbit-ink` for faults and destructive actions. Never use red for decoration or emphasis.
- **Precise, not cold.** Small radii, hairlines, tabular numbers and plain language. The tone of a good mission controller: calm, exact, human.
- **Flat until it floats.** Resting surfaces never cast shadows. Only overlays (menus, dialogs) use `shadow-overlay`.

## Content fundamentals

**Name.** Always write voidlabs in lowercase, as one word, in running text too: "voidlabs launched its second satellite". Start a sentence with it in lowercase as well. Never "VoidLabs", "Void Labs" or "VOIDLABS". The product short name is "void".

**Voice.** We write as "we" and speak to "you". Short declarative sentences. State facts, then consequences: "Lost contact with VL-2. Next pass over Svalbard at 14:32 UTC." No exclamation marks, no emoji, no hype words ("revolutionary", "game-changing"), no space puns in product UI. A single quiet metaphor is welcome in marketing headlines ("Built for the dark between stars"); never two in a row.

**Casing.** Sentence case for every heading, button, label and menu item. Never all caps, including small labels.

**Numbers and units.** Use SI units with a space before the symbol: 525.3 km, 7.66 km/s, 68 %. Use the true minus sign (−) for negatives and in T− countdowns. Write times in 24-hour UTC with the zone: 14:32 UTC. Keep a fixed precision per measure so values don't change width as they update.

**Errors and empty states.** Say what happened and what to do next, in the system's voice. "Enter an inclination between 0° and 98°", not "Invalid input". An empty list says what will fill it and offers the action: "No passes scheduled. Schedule pass".

**Buttons.** Verb first, naming exactly what happens: "Schedule pass", "Abort sequence". The confirmation repeats the verb: "Pass scheduled". No trailing arrows.

## Colour

The palette has two themes. **Vacuum** (light) is the default for marketing, documents and print; **Void** (dark) is the default for operations software used in control rooms and at night.

- **Grounds.** `surface` for pages; `surface-raised` for panels, cards and inputs' surroundings; `surface-well` for recessed areas such as code and telemetry wells. Separate areas by these steps and by `line` hairlines, not shadows.
- **Text.** `ink` for primary text, `ink-muted` for secondary text and units, `ink-subtle` for placeholders and disabled labels on `surface` and `surface-raised` only. All three meet 4.5:1 in both themes.
- **Orbit red.** `orbit` (#FF3131, from the original sketch) is a graphic colour: logo ring, orbital paths, link underlines (`link-underline`), one chart highlight. It is 3.7:1 on white, so never set text in it on light grounds; use `orbit-ink` for red text, with `orbit-soft` behind it and `on-orbit` on top of an `orbit-ink` fill.
- **Kapton gold.** `kapton` is named after the gold foil on flight hardware. Use it for mission patches, hardware decals, launch merch and print accents, always with `on-kapton` (black) on it. In UI it appears only as caution: `kapton-ink` on `kapton-soft`.
- **Nominal blue.** `nominal` marks healthy systems, information and selection. Health is blue against red, never green against red, so it reads for people with red-green colour vision deficiency.
- **Charts.** Series in order `viz-1` (ink), `viz-2` (nominal), `viz-3` (kapton), and `viz-4` (orbit) for the one line that matters. Never more than one red series.

## Typography

Three families, each with one job.

- **League Spartan** (`display`), the wordmark's own face. Headlines only: `display-xl` once per page for the hero, `display-l` for section openers and slide titles, `heading-1` to `heading-3` in product and docs. Bold, tight, sentence case. Never set the word "voidlabs" in it as a substitute for the logo.
- **IBM Plex Sans** (`sans`), for everything people read: `body-lg` for lead paragraphs, `body` for running text, `body-sm` for dense UI, `label` for labels, buttons and navigation, `caption` for sources and footnotes. Keep lines under 75 characters.
- **IBM Plex Mono** (`mono`), for measured data only: `readout-xl` for countdowns and the headline figure, `readout` in telemetry cards, `data` for IDs, coordinates and values in tables, `code` for code. Never for labels, headings or prose.

Use tabular figures (`font-variant-numeric: tabular-nums`) wherever numbers update or line up in columns.

## Layout and spacing

Build on a 4px base: `space-1` (4) to `space-10` (144). Within components use `space-1` to `space-5`; between cards `space-6`; between sections `space-7` in product and `space-8` on marketing pages; `space-9` and `space-10` for hero padding, covers and posters.

Align text left. Centre only the logo on covers, app icons and patches. Marketing pages use a 12-column grid with a 1200px maximum content width and generous empty space: the void should feel present on the page. Product layouts use a fixed 64px NavBar and fluid panels.

## Shape and elevation

Corners are barely softened, like machined parts: `radius-sm` (4px) for buttons and inputs, `radius-md` (8px) for cards, notices and menus, `radius-lg` (16px) for dialogs and image frames, `radius-none` for tables and full-bleed imagery. `radius-full` is reserved for things that echo the moon: status pills, dots, avatars.

Resting surfaces have no shadow. Overlays use `shadow-overlay`, which adds a faint outline in the dark theme so menus still separate from black.

## Motion

Motion responds to what people do; it never decorates. State changes use `ease-standard` over `duration-fast` (hover, press) or `duration-base` (panels, notices). The one ambient motion in the brand is the moon travelling the orbit in OrbitLoader, at constant speed (`ease-orbit`) over `duration-orbit`. In motion pieces the logo may animate the same way: the moon laps once and settles at its home position on the orbit. Respect `prefers-reduced-motion` everywhere; the loader then holds still.

## Imagery

Use real photography of hardware, cleanrooms, launches and Earth from orbit, with deep blacks and no colour grading toward teal or purple. Let images run full bleed with `radius-none`, or framed at `radius-lg`. Place the logo only on a solid area of the image or on a solid band. No stock illustrations of rockets, no lens flares, no glowing gradients.

Diagrams of orbits draw paths as 2px `orbit` lines with filled `ink` discs for bodies, the logo's own language.

## Iconography

Use the Icon component: 16 icons drawn for voidlabs on a 24px grid with a 2px round-capped stroke, matching the orbit ring's line. Sizes 16, 20 or 24px only, coloured with a text token through `currentColor`. Where an icon has a solid dot, the dot is the moon. No emoji anywhere. If a needed icon is missing, draw it to the same rules rather than borrowing from another set.

## Accessibility

Every text pairing named in a token's usage note meets 4.5:1 in both themes; borders on controls (`line-strong`) and icons meet 3:1. Keyboard focus is a solid 2px `focus` ring with a 2px offset on every interactive element, at least 3:1 on every surface. Status is never carried by colour alone: StatusPill and Notice always include a word and, in notices, an icon.
