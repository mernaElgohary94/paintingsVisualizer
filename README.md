# Rug AR Visualizer

A deployable web experience for previewing rugs in true-size AR — now catalog-driven,
so one deployment serves every rug instead of one deployment per rug.

## Add a rug

Everything about every rug lives in [`rugs-data.js`](./rugs-data.js). To add rug #2:

1. Copy one of the objects in the `RUGS` array.
2. Give it a unique `slug` (used in the URL, e.g. `moroccan-blue`), plus its `name`,
   `collection`, and `description`.
3. Drop its 3D models in `assets/models/<slug>/` and thumbnails in
   `assets/thumbnails/<slug>/`.
4. List each available size under `sizes`, pointing `glb` at that rug's file.

No other file needs to change — `index.html`, `app.js`, and `ar.html`/`ar.js` all read
from this one data file.

Keep each size's geometry authored in **real-world meters** — a 160 × 230 cm rug should
be exactly 1.6 × 2.3 meters in the GLB. The page uses `ar-scale="fixed"`, which prevents
accidental resizing in AR.

Both AR entry pages use `ar-placement="wall"` for vertical surface placement.
For wall art, author the GLB upright (Y up, front facing +Z, back facing -Z);
the back of the model is placed against the wall. Existing flat rug assets
must be reoriented or replaced with upright painting assets before use as wall art.

## URLs

Each rug gets its own shareable link, all served by this one app:

- Product page: `/rugs/<slug>` (e.g. `/rugs/sand-rug?size=160x230`)
- Direct AR launcher (used by QR codes): `/rugs/<slug>/ar`

These pretty paths are handled by [`vercel.json`](./vercel.json)'s rewrites, which map
both to the same `index.html` / `ar.html`, and the page's own JS reads the slug out of
the URL. Locally (or on a host without that rewrite) `?rug=<slug>` works the same way.

## Asset folders

```
assets/
  models/
    sand-rug/       # rug-120x180.glb, etc.
    <slug>/         # one folder per rug
  thumbnails/
    sand-rug/
    <slug>/
```

## Local preview

Because AR models and browser modules need an HTTP server, run one from this folder,
for example:

```powershell
npx serve .
```

For device AR testing, deploy to any HTTPS host. On iPhone and iPad, `model-viewer`
generates a temporary wall-anchored USDZ from the selected GLB when the visitor starts
Apple Quick Look; the existing floor-oriented USDZ files are not used. Compatible Android devices open the GLB in
Google Scene Viewer, which provides its native AR and object-view controls. Desktop and
unsupported devices retain the interactive 3D view.

## Desktop QR handoff

On a laptop, the AR buttons show a QR code instead of attempting to launch AR. The code
links to the dedicated [`ar.html`](./ar.html) launcher for the currently selected rug
and size, which sends iPhone/iPad visitors directly to Apple Quick Look and Android
visitors to Google Scene Viewer. This needs a URL the phone can reach — use a public
HTTPS deployment. A `localhost` URL on a laptop cannot be reached by a phone.
