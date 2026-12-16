# Logo

Renders the voidlabs mark as inline SVG in any lockup, inheriting `ink` from the page so it flips with the theme while the orbit stays `orbit` red.

**Props.** `variant`: `wordmark` (default, "voidlabs"), `short` ("void"), `stacked` ("void" over "labs") or `symbol` (planet, orbit and moon only). `tone`: `color` (default) or `mono` (orbit in the same ink, with a cut gap where it passes behind the planet and moon). `size`: height in px, default 40; width follows the lockup's proportions. `title`: accessible name, default "voidlabs". `ringWeight` overrides the orbit stroke (default 9 units; use 14 to 16 below 32px tall).

**Use.** The wordmark is the default signature for every surface. Use `short` only where "voidlabs" is already established on the page (a product name, a merch run). Use `symbol` for avatars, app icons, favicons and as a sign-off at the foot of long documents. Use `mono` only on a single-colour process (engraving, embossing, one-colour print, flight hardware decals).

**Consumer provides** the ground colour (set `color` on a parent to change the ink) and the clear space around it: twice the moon's diameter on every side (see the Logo section).

**Don't** set the logo in any typeface (always use this component or the SVG files), rotate it, stretch it, recolour the orbit outside the approved grounds, or let anything cross the orbit.
