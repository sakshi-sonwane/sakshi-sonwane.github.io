Drop a portrait here as `portrait.jpg` (or any format next/image supports), then set
`PORTRAIT_SRC` in `components/about/About.tsx` to `/images/portrait.jpg`.

Until that constant points at a file, the About section renders its theme-styled
placeholder frame instead — no broken request, no layout shift.
