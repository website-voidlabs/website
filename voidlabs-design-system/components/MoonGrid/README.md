# MoonGrid

A quiet dot field that tiles every 8 dots, with one red moon and one ink moon per tile: texture for backgrounds where an orbit field would be too loud.

**Props.** `pitch` (dot spacing in px, default 24; the tile repeats every 8 dots), `height` (minimum height), `children` laid over it.

**Use** behind cards on event pages, on badges and lanyards, the back of business cards, packaging, slide backgrounds for section dividers, and app empty states. Lay solid content panels over it rather than text directly on the dots.

**Files.** `moon-grid-tile.svg` (192 x 192, transparent) repeats seamlessly. Its inks are `line-strong` light (#7E858F), `orbit` (#FF3131) and `ink` light (#000000); on void grounds use the live component, which switches with the theme.

**Don't** scale the dots up to become the main event, or recolour the faint dots red.
