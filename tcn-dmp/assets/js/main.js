/* Lunar Construction Robotics — page script (vanilla JS, no dependencies) */
{
  /* ---------------- configuration ----------------
     Paper PDF links. Leave '' until a paper is approved for public release;
     then put the file in assets/papers/ and set e.g. 'assets/papers/rl-paper.pdf'. */
  const PAPER_PDFS = {
    hardware: '',
    perception: '',
    rl: ''
  };

  /* ---------------- hero video ---------------- */
  const player = document.getElementById('player');
  const embedded = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const iframeBlocked = embedded && !/github\.io$|localhost|127\.0\.0\.1/.test(location.hostname);
  if (player && player.dataset.youtubeId && !iframeBlocked) {
    const id = encodeURIComponent(player.dataset.youtubeId);
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=1&rel=0&playsinline=1&modestbranding=1`;
    f.title = 'Curiosity-Driven Reinforcement Learning for Lunar Construction';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.loading = 'eager';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    player.appendChild(f);
  }

  /* ---------------- paper links ---------------- */
  document.querySelectorAll('.pub').forEach(p => {
    const a = p.querySelector('.pdf');
    const url = PAPER_PDFS[p.dataset.paper];
    if (!a) return;
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else {
      const s = document.createElement('span');
      s.className = 'off';
      s.textContent = 'PDF available on request';
      a.replaceWith(s);
    }
  });

  /* ---------------- stacked tables: label cells for phones ---------------- */
  document.querySelectorAll('table.stack').forEach(tb => {
    const heads = [...tb.querySelectorAll('thead th')].map(th => th.textContent);
    tb.querySelectorAll('tbody tr').forEach(tr => [...tr.cells].forEach((td, i) => { td.dataset.l = heads[i] || ''; }));
  });

  /* ---------------- lightbox ---------------- */
  const lb = document.getElementById('lb'), lbImg = document.getElementById('lb-img'),
        lbCap = document.getElementById('lb-cap'), lbClose = document.getElementById('lb-close');
  let lastFocus = null;
  const openLb = img => {
    lastFocus = img;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.dataset.cap || img.alt;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };
  const closeLb = () => {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  document.querySelectorAll('main img[data-cap]').forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', () => openLb(img));
    img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(img); } });
  });
  lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });

  /* ---------------- open collapsed sections for in-page links ---------------- */
  const openFor = id => {
    const el = id && document.getElementById(id);
    if (!el) return null;
    let d = el.tagName === 'DETAILS' ? el : el.closest('details');
    while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details'); }
    return el;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    if (a.hasAttribute('data-close')) {
      const d = a.closest('details'); if (d) { d.open = false; d.scrollIntoView({ block: 'start' }); }
      e.preventDefault(); return;
    }
    const el = openFor(a.getAttribute('href').slice(1));
    if (el) { e.preventDefault(); el.scrollIntoView({ block: 'start' }); try { history.replaceState(null, '', a.getAttribute('href')); } catch (_) {} }
  });
  if (location.hash) { const el = openFor(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60); }
  window.addEventListener('hashchange', () => openFor(location.hash.slice(1)));

  /* ---------------- helpers ---------------- */
  const svgEl = (W, H, inner) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const observe = (el, draw) => { if (!el) return; const ro = new ResizeObserver(() => draw(el)); ro.observe(el); };

  /* ---------------- D: curriculum timeline (conceptual) ---------------- */
  const PHASES = [
    { from: 0, to: 20 }, { from: 20, to: 45 }, { from: 45, to: 70 }, { from: 70, to: 100 }
  ];
  // deterministic pseudo-noise
  const noise = (x, k) => Math.sin(x * 47.3 + k) * 0.5 + Math.sin(x * 113.7 + 2 * k) * 0.3 + Math.sin(x * 241.1 + 3 * k) * 0.2;
  const crater = (x, c, w, d) => { const u = (x - c) / w; return Math.abs(u) < 1 ? -d * (1 - u * u) + 0.12 * d * Math.exp(-((Math.abs(u) - 1) ** 2) / 0.02) : 0.12 * d * Math.exp(-((Math.abs(u) - 1) ** 2) / 0.02); };
  const profiles = [
    x => crater(x, 0.44, 0.30, 0.55),
    x => crater(x, 0.56, 0.30, 0.55),
    x => crater(x, 0.50, 0.36, 0.70) + crater(x, 0.86, 0.08, 0.22) + 0.06 * Math.sin(x * 9),
    x => crater(x, 0.50, 0.36, 0.70) + crater(x, 0.86, 0.08, 0.22) + 0.06 * Math.sin(x * 9) + 0.045 * noise(x, 1) - (Math.abs(x - 0.30) < 0.012 ? 0.22 : 0) - (Math.abs(x - 0.66) < 0.008 ? 0.14 : 0)
  ];
  const shades = ['#eeeeee', '#e4e4e4', '#d8d8d8', '#cccccc'];
  const drawCurriculum = el => {
    const W = el.clientWidth, H = el.clientHeight;
    if (!W || !H) return;
    const m = { l: 2, r: 2, t: 26, b: 40 }, iw = W - m.l - m.r;
    const X = p => m.l + iw * p / 100;
    const top = m.t + 8, base = H - m.b - 14, mid = top + (base - top) * 0.42, amp = (base - top) * 0.62;
    let g = '';
    PHASES.forEach((ph, i) => {
      const x0 = X(ph.from) + 8, x1 = X(ph.to) - 8, w = x1 - x0, N = Math.max(60, Math.round(w));
      let d = `M${x0} ${base}`;
      for (let k = 0; k <= N; k++) { const u = k / N; d += ` L${(x0 + u * w).toFixed(1)} ${(mid - profiles[i](u) * amp).toFixed(1)}`; }
      d += ` L${x1} ${base} Z`;
      if (i) g += `<line x1="${X(ph.from)}" x2="${X(ph.from)}" y1="${top - 16}" y2="${H - m.b}" class="grid"/>`;
      g += `<path d="${d}" fill="${shades[i]}" class="terrain"/>`;
      g += `<text x="${x0}" y="${top - 4}" class="lab">Phase ${i + 1}</text>`;
      if (i === 1) {
        // mirrored outline of phase 1 + random start point
        let o = '';
        for (let k = 0; k <= N; k++) { const u = k / N; o += `${k ? 'L' : 'M'}${(x0 + u * w).toFixed(1)} ${(mid - profiles[0](u) * amp).toFixed(1)} `; }
        g += `<path d="${o}" class="ghost"/>`;
        g += `<circle cx="${x0 + w * 0.2}" cy="${mid - profiles[1](0.2) * amp - 10}" r="5" class="startpt"/>`;
        if (w > 120) g += `<text x="${x1 - 4}" y="${top + 14}" text-anchor="end" class="tick">flipped</text>`;
      }
    });
    g += `<line x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}" class="ax"/>`;
    [0, 20, 45, 70, 100].forEach(t => {
      const anchor = t === 0 ? 'start' : t === 100 ? 'end' : 'middle';
      g += `<line x1="${X(t)}" x2="${X(t)}" y1="${H - m.b}" y2="${H - m.b + 6}" class="ax"/><text x="${X(t)}" y="${H - m.b + 22}" text-anchor="${anchor}" class="tick it">${t}%</text>`;
    });
    el.innerHTML = svgEl(W, H, g);
  };
  observe(document.getElementById('curriculum'), drawCurriculum);

  /* ---------------- F: hardware precision rings, to scale ---------------- */
  const ERR = [
    { r: 1.2, name: 'RMS', cls: 'ring-rms' },
    { r: 1.9, name: '95th percentile', cls: 'ring-p95' },
    { r: 2.3, name: 'Maximum', cls: 'ring-max' }
  ];
  const drawPrecision = el => {
    const W = el.clientWidth, H = el.clientHeight;
    if (!W || !H) return;
    const narrow = W < 460;
    const legendW = narrow ? 0 : 150;
    const R = Math.min((W - legendW) / 2 - 12, (H - (narrow ? 70 : 30)) / 2 - 6);
    const cx = (W - legendW) / 2, cy = 8 + R + 6, s = R / 2.5;
    let g = '';
    for (let k = -2; k <= 2; k++) {
      g += `<line x1="${cx + k * s}" x2="${cx + k * s}" y1="${cy - R}" y2="${cy + R}" class="grid"/>`;
      g += `<line y1="${cy + k * s}" y2="${cy + k * s}" x1="${cx - R}" x2="${cx + R}" class="grid"/>`;
    }
    [...ERR].reverse().forEach(e => { g += `<circle cx="${cx}" cy="${cy}" r="${e.r * s}" class="${e.cls}"/>`; });
    g += `<circle cx="${cx}" cy="${cy}" r="3" class="dot"/>`;
    // scale bar 1 mm
    const sbY = cy + R + 4;
    g += `<line x1="${cx - R}" x2="${cx - R + s}" y1="${sbY}" y2="${sbY}" class="ax" stroke-width="2"/><text x="${cx - R + s + 6}" y="${sbY + 4}" class="tick it">1 mm</text>`;
    const lx = narrow ? 8 : W - legendW + 8, ly0 = narrow ? cy + R + 22 : cy - 40;
    ERR.forEach((e, i) => {
      const lyy = narrow ? ly0 + 2 : ly0 + i * 34, lxx = narrow ? lx + i * (W / 3) : lx;
      g += `<circle cx="${lxx + 8}" cy="${lyy}" r="7" class="${e.cls}"/>`;
      g += `<text x="${lxx + 22}" y="${lyy + 5}" class="lab">${e.r} mm</text>`;
      if (!narrow) g += `<text x="${lxx + 22}" y="${lyy + 20}" class="tick it">${e.name}</text>`;
    });
    el.innerHTML = svgEl(W, H, g);
  };
  observe(document.getElementById('precision'), drawPrecision);

  /* ---------------- G: rover formation with 0.39 m RMSE, to scale ---------------- */
  const drawFormation = el => {
    const W = el.clientWidth, H = el.clientHeight;
    if (!W || !H) return;
    const side = 2, rmse = 0.39, h = side * Math.sqrt(3) / 2;
    // world coords (m): rover1 bottom-right, rover2 top, rover3 bottom-left
    const P = { r3: [0, 0], r1: [side, 0], r2: [side / 2, h] };
    const pad = 0.75;
    const wx = side + 2 * pad, wy = h + 2 * pad;
    const s = Math.min(W / wx, (H - 26) / wy);
    const ox = (W - wx * s) / 2 + pad * s, oy = (H - 26 + wy * s) / 2 - pad * s;
    const X = p => ox + p[0] * s, Y = p => oy - p[1] * s;
    let g = `<path d="M${X(P.r1)} ${Y(P.r1)} L${X(P.r2)} ${Y(P.r2)} L${X(P.r3)} ${Y(P.r3)} Z" class="tri"/>`;
    ['r2', 'r3'].forEach(k => { g += `<circle cx="${X(P[k])}" cy="${Y(P[k])}" r="${rmse * s}" class="rmse"/>`; });
    const lab = { r1: ['Rover 1', 'aligned to ground truth', 10, 18], r2: ['Rover 2', '', 12, -6], r3: ['Rover 3', '', -10, 18] };
    Object.entries(P).forEach(([k, p]) => {
      g += `<circle cx="${X(p)}" cy="${Y(p)}" r="4.5" class="dot"/>`;
      const [a, b, dx, dy] = lab[k];
      const anchor = k === 'r3' ? 'end' : 'start';
      g += `<text x="${X(p) + dx}" y="${Y(p) + dy}" text-anchor="${k === 'r2' ? 'start' : anchor}" class="lab">${a}</text>`;
      if (b && W > 380) g += `<text x="${X(p) + dx}" y="${Y(p) + dy + 15}" class="tick it">${b}</text>`;
    });
    // side label
    g += `<text x="${(X(P.r1) + X(P.r3)) / 2}" y="${Y(P.r3) + 20}" text-anchor="middle" class="tick it">2 m</text>`;
    // RMSE radius marker on rover 2
    g += `<line x1="${X(P.r2)}" y1="${Y(P.r2)}" x2="${X(P.r2) - rmse * s}" y2="${Y(P.r2)}" class="ax"/><text x="${X(P.r2) - rmse * s - 6}" y="${Y(P.r2) + 4}" text-anchor="end" class="lab r">0.39 m</text>`;
    // scale bar 0.5 m
    g += `<line x1="8" x2="${8 + 0.5 * s}" y1="${H - 8}" y2="${H - 8}" class="ax" stroke-width="2"/><text x="${14 + 0.5 * s}" y="${H - 4}" class="tick it">0.5 m</text>`;
    el.innerHTML = svgEl(W, H, g);
  };
  observe(document.getElementById('formation'), drawFormation);
}
