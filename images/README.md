# Image slots — how to swap in real photos

The site currently uses Unsplash stock photography, hotlinked from the
Unsplash CDN with on-the-fly resizing/compression parameters. When real job
photos are ready, either replace the URL in the `src` attribute with a local
file (put it in this folder), or keep hotlinking your own hosting — no other
changes needed. Every slot is marked in the HTML with a comment:
`<!-- IMAGE SLOT "name" ... -->`.

| Slot name        | File / location                  | Current source (Unsplash)                 | Recommended size for replacement |
|------------------|----------------------------------|-------------------------------------------|----------------------------------|
| `home-hero`      | `index.html`, hero section       | `photo-1621905251189-08b45d6a269e` w=1600 | ~1600×1067 landscape, JPEG q70   |
| `home-why-us`    | `index.html`, Why Choose Us      | `photo-1585704032915-c3400ca199e7` w=800  | ~800×1000 portrait, JPEG q70     |
| `about-portrait` | `about.html`, Meet Alexis Brito  | `photo-1581092918056-0c4c3acd3789` w=800  | ~800×1000 portrait of Alexis     |

Notes:
- Keep the `width`/`height` attributes on the `<img>` in sync with the real
  photo's aspect ratio (prevents layout shift).
- Below-the-fold images keep `loading="lazy" decoding="async"`.
- The `data-photo` attribute enables an automatic fallback: if a photo fails
  to load, the slot shows a brand-navy background instead of a broken image.

# Logo & icons

- `logo.png` — master badge (1024×1024, transparent). The tagline text on the
  ribbon was digitally corrected from the original file ("RELIABLE" and
  "PROFESSIONAL" were misspelled in the source artwork).
- `logo-header.png` — 128×128 version loaded in the header/footer.
- `og-image.jpg` — 1200×630 social-share card (Open Graph / Twitter).
- `../favicon.ico` (16/32/48) and `../apple-touch-icon.png` (180×180) are
  derived from the logo. If the logo ever changes, regenerate all of these
  from the new `logo.png`.
