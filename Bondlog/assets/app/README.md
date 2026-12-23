# Native app capture — 23 November 2026

Web derivatives of one current 1206×2622 simulator capture from the
charcoal/violet/lime build, using disposable in-memory people only:

- Fictitious Maya and Priya in **List** view, Light appearance. Maya is
  selected; her row and attached swipe panel share the lime outline, and the
  row shows “Called today”. Priya has no interactions. Emoji avatars replace
  initials.

The capture comes from the current Debug build on the iPhone 17 Pro simulator
(iOS 27) on 23 November 2026. It used the existing in-memory `-uiTesting` store;
no owner records or real contacts are included. The image shows the native UI,
not a website mockup or approved App Store artwork.

The full-resolution PNG is kept in
[`Release/Design/20261123/website-refresh`](../../../Release/Design/20261123/website-refresh/),
not in the web root. The earlier 19 November captures with the removed 2×2
People action grid are historical. Replace these when the corresponding app UI
changes.

## Web derivative

The page uses a `<picture>` with `people-light-720.avif` and a
`people-light-720.jpg` fallback: 720×1565 derivatives of the capture above,
resized for the 340 px showcase with 2.1× headroom. The JPEG was generated with
`ffmpeg -vf scale=720:-1 -q:v 3`; the AVIF uses `libsvtav1` at CRF 30. Both are
otherwise unretouched. The AVIF is about 30 KB and the JPEG fallback about
104 KB; the full-resolution PNG remains the source of record.
