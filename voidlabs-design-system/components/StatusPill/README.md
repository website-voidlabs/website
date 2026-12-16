# StatusPill

A compact system-health marker: a small moon dot carries the colour and the word carries the meaning.

**Props.** `status`: `nominal` (blue, `nominal` on `nominal-soft`), `caution` (`kapton-ink` on `kapton-soft`), `fault` (`orbit-ink` on `orbit-soft`) or `offline` (`ink-muted` with a hollow moon). `children` replaces the default word ("Nominal", "Caution", "Fault", "Offline") with something more specific, such as "In contact".

**Why blue for nominal.** Healthy versus fault is never a green against a red: nominal is blue, so the two states differ in hue family and in lightness, and stay distinguishable for people with red-green colour vision deficiency.

**Use** in table rows, telemetry cards and spacecraft lists. Keep the word to one or two.

**Don't** use a pill without its word, or invent new status colours.
