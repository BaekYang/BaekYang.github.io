# Lunar Construction Robotics — project website

Static research website (HTML + CSS + vanilla JS) for three related studies:

1. **Hardware**: Modular Tensegrity and Cable-Driven 3D Printing Platform for Autonomous Lunar Habitat Construction
2. **Perception**: Physically-Constrained Collaborative Mapping and Pose Estimation for Cable-driven Parallel Lunar Robots
3. **Intelligence**: Curiosity-Driven Reinforcement Learning Framework for CAD-less Autonomous Volumetric Infill Path Generation in Irregular Lunar Terrain

No build step, no backend. All paths are relative, so it works on GitHub Pages as-is.

## Deploy on GitHub Pages

The address `https://baekyang.github.io/lunar-tensegrity/` is already in application forms, so the page lives in the user-site repository `BaekYang/BaekYang.github.io`, folder `lunar-tensegrity/` (next to `tcn-dmp/`).

1. Open https://github.com/BaekYang/BaekYang.github.io/upload/main/lunar-tensegrity
2. Drag the contents of this folder (`index.html`, `README.md`, `assets/`) into the upload box. Folder structure is kept.
3. Commit to `main`. GitHub Pages serves the new page at the same URL in a minute or two.

The older files in that folder (`style.css`, `assets/*.webp`, `assets/infill-demo.mp4`) are no longer used by this page. They can stay or be deleted.

Do not put these files in the `tcn-dmp/` folder.

## Things you can change

| What | Where |
|---|---|
| Hero video | `index.html`, `data-youtube-id="adfsO8uTSsw"` on `#player`, plus the two `youtu.be` links next to it |
| Paper PDF links | `assets/js/main.js`, `PAPER_PDFS` at the top. Leave `''` until a paper is approved for release; then put the PDF in `assets/papers/` and set the relative path. Empty entries show "PDF available on request". |
| Publication status / venue | `index.html`, the `<p class="st">` line in each publication card |
| Chart values | `assets/js/main.js`, `SUCCESS` and `EFFICIENCY` arrays (RL paper, Table 1) |

## Folder structure

```
lunar-construction/
  index.html
  README.md
  assets/
    css/style.css
    js/main.js
    images/
      hardware/                 Figures 1–6 of the hardware paper
      perception/               Figures 1–7 of the perception paper
      reinforcement-learning/   Figures 1–6 of the RL paper
      system/                   (reserved for future system figures)
    papers/                     (empty until PDFs are approved)
```

## Figure sources

All raster figures are extracted from the authors' manuscripts at their embedded resolution and saved as JPEG. Some combined figures are split into panels for side-by-side layout (e.g. hardware Fig. 4 into CAD and fabricated joint, perception Fig. 1 into concept and prototype, perception Fig. 5 and RL Fig. 5 into their (a)(b)(c) panels). Nothing inside a figure was redrawn or altered. Captions name the source figure.

Original SVG graphics (system integration flow, cable actuation schematic, curriculum timeline, precision rings, rover formation) are labelled as conceptual or scale illustrations. The bar charts are drawn from the exact values in Table 1 of the RL paper; training curves are the original Figure 4, not re-plotted.

## Evidence labels

- **CONCEPT DESIGN / METHOD DIAGRAM / CONCEPTUAL ILLUSTRATION**: design drawings, CAD, diagrams
- **PHYSICAL PROTOTYPE**: photos of fabricated hardware
- **SIMULATION**: Gazebo, voxel-environment, or multibody simulation outputs
- **EXPERIMENTAL RESULT**: measured outcomes (combined with SIMULATION where the experiment was simulated)
