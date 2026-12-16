# Graphics

Seven graphic elements extend the logo into backgrounds, bands, textures and frames. Every one is built from the mark's own geometry: orbits tilted at 36.5° with the logo's ring proportions (52.5 : 136), solid planets, and the moon. Because they share that geometry, any of them placed near the logo reads as part of it.

Each graphic exists twice: as a live component on `window.Voidlabs` that follows the theme, and as SVG files in the Graphics asset group for slides, print and video. Use the component on the web and the files everywhere else.

## The set

| Graphic | What it is | Reach for it in |
|---|---|---|
| OrbitField | A planet with nested hairline orbits and one red orbit carrying the moon | Website heroes, deck covers, report covers, event screens |
| GroundTrack | A satellite's path over a map grid: past passes, the live pass in red, the prediction dotted | Bands under page titles, slide footers, email headers, banners, careers pages |
| Eclipse | A void disc in front of a red one, leaving a crescent where the logo's moon sits | Social posts, launch announcements, posters, stickers, 404 and "out of contact" screens |
| MoonGrid | A faint dot field with one red and one ink moon per tile | Business card backs, badges, lanyards, packaging, empty states, divider slides |
| OrbitDivider | A hairline rule with a small planet, orbit and moon | Breaks between sections of reports, articles, newsletters, proposals |
| TransitStrip | The moon lapping the planet frame by frame | Report and slide footers, merch edges, tape, packaging |
| ImageFrame | Viewfinder corners, a centre cross and a coordinates caption | Hero photography, Earth imagery, hardware and case-study photos |

## Loudness

The graphics run from loud to quiet: OrbitField and Eclipse, then GroundTrack, then MoonGrid, then OrbitDivider and TransitStrip. Use one loud graphic per view at most, and don't pair two loud ones (an OrbitField hero beside an Eclipse, or either beside a large symbol): two planets compete. Quiet graphics can sit alongside a loud one.

## Colour

Graphics use only these tokens: `ink` for planets and moons, `line-strong` for hairline orbits and past tracks, `line` for grids, `orbit` for the one red element in each graphic, and `void` and `vacuum` where something must stay black or white in both themes. Each graphic carries exactly one red element (the orbit, the live pass, the tile's moon, the crescent). Never add a second, and never recolour the red to another hue.

## Type with graphics

Set copy over OrbitField and MoonGrid on the side away from the planet or on a solid panel, never across orbit lines at text size. Headlines next to graphics use `display-l` or `heading-1`; captions inside ImageFrame use `data` on a `void` chip.

## Motion

Graphics are still by default. In video and keynote builds, one graphic may move per scene, using the brand's one motion: a moon travelling its orbit at constant speed (`ease-orbit`), or the live pass on GroundTrack drawing forward. Respect reduced motion on the web.

## Don't

Don't rotate the graphics or change the 36.5° tilt. Don't stretch them to fit; crop instead (the components crop for you). Don't combine them into collages, add glows, gradients or star fields, or use them as data: GroundTrack and OrbitField are illustrations, and real orbits belong in charts.
