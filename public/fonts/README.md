Fonts are loaded through `next/font/google` in `app/layout.tsx` (Inter, Space
Grotesk, JetBrains Mono, Cormorant Garamond), which self-hosts them at build time.

Put a licensed local font file in this folder only if you want to replace one of
those — load it with `next/font/local` and point the matching
`--font-*-stack` variable in `styles/base.css` at it.
