# Button

Triggers an action; the void-black `primary` is the one thing a view is for, and orbit red is held back for `destructive` actions only.

**Props.** `variant`: `primary` (fill `action`, label `on-action`), `secondary` (default; outlined in `line-strong`), `ghost` (no fill, for low-emphasis actions in toolbars) or `destructive` (fill `orbit-ink`, label `on-orbit`). `size`: `sm` 32px, `md` 40px (default), `lg` 48px. `icon` / `iconEnd`: an Icon name. Every other prop (`onClick`, `disabled`, `type`) passes to the native `<button>`.

**Use** at most one `primary` per view. Label with a verb first, in sentence case, naming exactly what happens: "Schedule pass", "Abort sequence". The resulting confirmation repeats the verb: "Pass scheduled".

**Destructive** actions that touch a spacecraft (abort, safe mode, delete a command queue) open a confirmation that repeats the target: "Abort sequence on VL-2?".

**Focus** shows a 2px `focus` ring with a 2px offset. Never remove it.

**Don't** add a trailing arrow to labels, use red for emphasis, or put two primaries side by side.
