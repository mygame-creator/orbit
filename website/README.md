# Orbit Browser Website

Static landing page for Orbit Browser. No build step, no dependencies — pure HTML/CSS/JS.

## Deploy on Vercel
1. Push this `website/` folder (or the repo with it as the root) to GitHub.
2. In Vercel: **Add New → Project** → import the repo.
3. Framework preset: **Other** (or leave auto-detected).
4. Root directory: set to `website` if the repo has other folders at the root.
5. Build command: leave empty. Output directory: `website` (or `.` if root is `website`).
6. Deploy.

## Deploy on GitHub Pages
- Repo → **Settings → Pages** → Source: **Deploy from a branch** → `main` / `root` (or `/docs` if you move the folder to `docs`).
- If this folder is nested, copy its contents into `docs/` or set up a Pages workflow with `working-directory: ./website`.

## Set your download links
Edit `script.js` at the top:
```js
const DOWNLOADS = {
  exe: "https://github.com/<user>/<repo>/releases/latest/download/<installer>.exe",
  apk: "https://github.com/<user>/<repo>/releases/latest/download/<apk>.apk",
};
```
Re-upload your Windows installer and APK as GitHub Release assets, then paste those exact asset URLs.

## Files
- `index.html` — page structure / copy
- `styles.css` — all design, themes, responsive rules
- `script.js` — download button platform detection, theme swatches, mobile menu
- `assets/` — logo/favicon/app icons (copied from the desktop app)
