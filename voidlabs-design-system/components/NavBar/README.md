# NavBar

The top bar for every voidlabs web surface: the wordmark home link on the left, primary links, and one action on the right.

**Props.** `links`: `[{ label, href, current }]`; the current page gets a 2px `link-underline` (orbit red) underline, a small echo of the ring. `homeHref`: the wordmark's link (default `#`). `action`: one optional element, normally a small primary Button.

**Use** four to six links, each one or two words. The wordmark sits at 28px tall with its full clear space; never replace it with the symbol on desktop. Below 640px wide, collapse the links behind a `menu` icon button and show the symbol instead of the wordmark.

**Height** 64px, `surface` background, a `line` hairline beneath.
