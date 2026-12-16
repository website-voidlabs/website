# OrbitLoader

The brand's loading indicator: the symbol with its moon travelling the orbit once every `duration-orbit` (2.4 s) at a constant `ease-orbit` speed.

**Props.** `size` (height in px, default 48), `label` (accessible name, default "Loading"), and optional `children` shown as a visible status line beside it.

**Use** it for waits longer than about a second: acquiring a ground-station link, loading a pass schedule, opening a large telemetry file. For a wait under a second, show nothing. Write the visible line as what the system is doing, in the present participle: "Acquiring signal", "Loading telemetry".

**Motion.** Under `prefers-reduced-motion: reduce` the moon sits still at its home position on the orbit. The loader is the only place the moon moves in product UI.

**Don't** speed it up, reverse it, or use more than one on screen.
