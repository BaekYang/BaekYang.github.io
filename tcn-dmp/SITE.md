# TCN-DMP — project website

Static page (HTML + CSS + vanilla JS) for *Preserving Task-Specific Motion Characteristics in Goal-Adaptive Multi-Stage Manipulation from a Single Demonstration with TCN-Based Dynamic Movement Primitives*. Same design system as the Lunar Construction Robotics page.

## Update the existing GitHub Pages site

1. Open the `tcn-dmp` repository.
2. Replace `index.html` with the one in this folder and add the `assets/` folder (it contains `css/`, `js/` and `images/`).
3. The old root `style.css` and the old `assets/*.webp` files are no longer used. You can delete them or leave them.
4. Commit and push. The page stays at `https://baekyang.github.io/tcn-dmp/`.

The page has `<meta name="robots" content="noindex, nofollow">`, so search engines will not list it. Anyone with the link can still open it.

## Things you can change

| What | Where |
|---|---|
| Video | `index.html`, `data-youtube-id="LPciLKWUjDE"` on `#player`, plus the `youtu.be` links |
| Accent colour | `assets/css/style.css`, `--rust` (currently cobalt `#0047ab`) |
| Paper status line | `index.html`, the "Preprint forthcoming" label in the Paper section |

All figures and photos in `assets/images/` were cropped from the manuscript PDF; file names follow the paper's figure numbers.
