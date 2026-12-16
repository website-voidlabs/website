# TextField

A labelled single-line input with an optional unit suffix, hint, and error state.

**Props.** `label` (required, always visible; never use the placeholder as the label), `unit` (shown inside the right edge in mono), `hint` (format or range), `error` (replaces the hint, turns the border and message `orbit-ink`, and adds a fault icon). All other props pass to the native `<input>`.

**Write errors** as the fix, not the fault: "Enter an inclination between 0° and 98°", not "Invalid value".

**States.** Border `line-strong` at rest (meets 3:1), `ink-muted` on hover, a 2px `focus` ring on keyboard focus, `orbit-ink` on error.
