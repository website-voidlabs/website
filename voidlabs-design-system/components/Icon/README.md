# Icon

A small, purpose-built line icon set drawn on a 24px grid with a 2px round-capped stroke, so icons share the orbit ring's line quality.

**Props.** `name` (one of `orbit`, `satellite`, `launch`, `ground-station`, `signal`, `telemetry`, `clock`, `check`, `close`, `plus`, `info`, `caution`, `fault`, `external`, `search`, `menu`), `size` (px, default 20), and `label` when the icon stands alone and needs an accessible name. Without `label` the icon is hidden from assistive tech, because the adjacent text carries the meaning.

**Use** icons at 16, 20 or 24px only. They take `currentColor`, so set the colour on the parent with a text token: `ink`, `ink-muted`, or a status ink (`nominal`, `kapton-ink`, `orbit-ink`).

**Dots.** Where an icon has a solid dot (`orbit`, `signal`, `info`, `ground-station`) the dot is the moon. Keep it filled.

**Don't** mix in icons from another set at the same size in the same view. If you need a glyph that isn't here, draw it to these rules and add it to the set.
