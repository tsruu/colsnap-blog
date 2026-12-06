(() => {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Data. Every number is from the paper (arXiv 2608.29951), its       */
  /* technical supplement, or the author response, as noted.            */
  /* ------------------------------------------------------------------ */
  const D = {
    nemo: {
      name: 'Nemotron ColEmbed 4B', aux: 14,
      // Compression by stored vectors, incl. auxiliary tokens (paper, Fig. 3).
      cx: [1, 7.3, 34.6, 69.2], cxs: ['1×', '7.3×', '34.6×', '69.2×'],
      vec: [1024, 128, 16, 1],
      // ViDoRe v3 nDCG@10. untrained/control: supplement Table 8. snap/hn: paper Table 1.
      v3: {
        base: ['62.0', '58.4', '52.4', '47.2'],
        ctrl: ['60.8', '57.6', '51.5', '45.7'],
        snap: ['61.7', '59.7', '57.4', '56.7'],
        hn: ['61.6', '60.0', '57.7', '57.0'],
      },
      yDomain: [44, 64], yTicks: [45, 50, 55, 60],
      // Paper Table 3 (hard-negative models).
      mb: [5314.56, 727.04, 153.60, 76.80],
      gf: [187.07, 25.59, 5.41, 2.70],
      headline: ['5.3 GB', '77 MB'], headlineWhat: 'L0 to L3, 69.2× fewer vectors',
      // Author response: matched-budget baselines, ViDoRe v3 nDCG@10, L1/L2/L3.
      baselines: [
        ['Naive pooling', '58.4', '52.4', '47.2'],
        ['DocPruner', '50.0', '36.6', '37.6'],
        ['SAP', '58.5', '43.4', '35.6'],
        ['H-Pool', '61.0', '55.3', '47.2'],
        ['ColChunk', '61.3', '56.4', '47.2'],
        ['Prune-then-Merge', '61.1', '55.3', '47.2'],
        ['ColSNAP', '59.7', '57.4', '56.7'],
      ],
      // Supplement Table 9: quarter-epoch checkpoints, L0..L3.
      traj: [
        [61.95, 58.39, 52.44, 47.19], [61.31, 58.89, 55.21, 52.24], [61.64, 59.36, 56.17, 54.33],
        [61.50, 59.20, 55.80, 53.80], [61.54, 59.31, 56.17, 54.64], [61.53, 59.36, 56.24, 54.79],
        [61.39, 59.24, 56.23, 54.94], [61.51, 59.45, 56.26, 54.82], [61.41, 59.30, 56.17, 54.89],
        [61.57, 59.51, 56.69, 55.56], [61.58, 59.56, 56.61, 55.57], [61.63, 59.58, 56.82, 55.89],
        [61.65, 59.65, 56.96, 56.09], [61.66, 59.66, 56.91, 55.94], [61.66, 59.64, 56.98, 55.97],
        [61.55, 59.66, 56.97, 56.02], [61.57, 59.68, 57.11, 56.21], [61.58, 59.60, 56.95, 56.10],
        [61.59, 59.68, 57.01, 56.18], [61.54, 59.68, 57.03, 56.24], [61.56, 59.66, 56.94, 56.10],
      ],
    },
    colpali: {
      name: 'ColPali v1.3', aux: 7,
      cx: [1, 7.6, 44.8, 128.9], cxs: ['1×', '7.6×', '44.8×', '128.9×'],
      vec: [1024, 128, 16, 1],
      v3: {
        base: ['44.6', '38.5', '29.7', '24.6'],
        ctrl: ['45.8', '40.1', '30.0', '24.2'],
        snap: ['46.9', '44.5', '39.5', '34.0'],
        hn: ['47.1', '44.7', '39.9', '36.0'],
      },
      yDomain: [22, 50], yTicks: [25, 30, 35, 40, 45],
      mb: [263.94, 34.56, 5.89, 2.05],
      gf: [8.89, 1.16, 0.20, 0.07],
      headline: ['264 MB', '2.1 MB'], headlineWhat: 'L0 to L3, 128.9× fewer vectors',
      baselines: [
        ['Naive pooling', '38.5', '29.7', '24.6'],
        ['DocPruner', '34.0', '21.0', '12.9'],
        ['SAP', '40.9', '27.2', '14.1'],
        ['H-Pool', '43.1', '35.4', '24.7'],
        ['ColChunk', '43.6', '37.3', '24.7'],
        ['Prune-then-Merge', '43.1', '35.4', '24.7'],
        ['ColSNAP', '44.5', '39.5', '34.0'],
      ],
      traj: [
        [44.60, 38.51, 29.65, 24.64], [46.91, 42.83, 35.60, 29.64], [47.20, 43.88, 37.36, 31.57],
        [47.30, 44.65, 38.18, 32.84], [47.54, 44.90, 38.97, 33.36], [47.34, 44.44, 38.48, 33.18],
        [47.52, 44.44, 38.54, 33.17], [47.43, 44.79, 38.98, 33.53], [47.45, 44.93, 39.25, 34.16],
        [47.49, 44.79, 39.26, 34.20], [47.46, 44.67, 39.30, 34.08], [47.27, 44.62, 39.10, 34.02],
        [47.15, 44.57, 39.18, 34.12], [46.96, 44.31, 38.89, 34.08], [46.89, 44.23, 38.75, 33.81],
        [47.11, 44.49, 39.02, 34.12], [46.96, 44.29, 38.91, 34.12], [47.03, 44.47, 39.00, 34.14],
        [47.03, 44.41, 39.03, 34.09], [46.92, 44.23, 38.85, 34.16], [46.91, 44.40, 38.90, 34.08],
      ],
    },
  };
  const SERIES = [
    { k: 'base', name: 'Untrained (pooling at inference)', short: 'Untrained', cls: 's-base', marker: 'circle', dash: '5 4' },
    { k: 'ctrl', name: 'Full-resolution control', short: 'Control', cls: 's-ctrl', marker: 'square', hollow: true, dash: '1.5 3.5' },
    { k: 'snap', name: 'ColSNAP', short: 'ColSNAP', cls: 's-snap', marker: 'circle', emph: true },
    { k: 'hn', name: 'ColSNAP + hard negatives', short: '+ hard negs', cls: 's-hn', marker: 'circle', emph: true },
  ];
  // Matched-budget comparison (author response). Index into D[key].baselines rows.
  const BASE_SERIES = [
    { row: 1, name: 'DocPruner', cls: 's-b1', marker: 'circle' },
    { row: 2, name: 'SAP', cls: 's-b2', marker: 'square', hollow: true, dash: '4 3' },
    { row: 3, name: 'H-Pool', cls: 's-b3', marker: 'circle' },
    { row: 4, name: 'ColChunk', cls: 's-b4', marker: 'square', hollow: true, dash: '4 3' },
    { row: 5, name: 'Prune-then-Merge', cls: 's-b5', marker: 'diamond', dash: '1.5 3' },
    { row: 6, name: 'ColSNAP', cls: 's-snap', marker: 'circle', emph: true },
  ];
  const TIER_GRID = [
    '32 × 32 grid, no pooling',
    '16 × 8 grid of 2 × 4 blocks',
    '4 × 4 grid of 8 × 8 blocks',
    'the whole page in one vector',
  ];

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const h = (tag, attrs, html) => {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  };
  const fmtNum = (x, d) => x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // A segmented control: calls onChange(value) and keeps aria-pressed in sync.
  function segmented(group, onChange) {
    if (!group) return { set() {} };
    const buttons = [...group.querySelectorAll('button')];
    const set = (v, fire) => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === String(v))));
      if (fire !== false) onChange(v);
    };
    buttons.forEach(b => b.addEventListener('click', () => set(b.dataset.v)));
    return { set };
  }

  // Draw one data marker.
  function marker(g, x, y, spec, r) {
    const cls = 'dot' + (spec.hollow ? ' hollow' : '');
    if (spec.marker === 'square') return svgEl('rect', { x: x - r * .9, y: y - r * .9, width: r * 1.8, height: r * 1.8, class: cls }, g);
    if (spec.marker === 'diamond') return svgEl('path', { d: `M${x},${y - r * 1.25}L${x + r * 1.25},${y}L${x},${y + r * 1.25}L${x - r * 1.25},${y}Z`, class: cls }, g);
    return svgEl('circle', { cx: x, cy: y, r, class: cls }, g);
  }

  // Swatch used in legends: a short line with a marker, matching the chart marks.
  function swatch(spec) {
    const s = svgEl('svg', { width: 28, height: 12, viewBox: '0 0 28 12', 'aria-hidden': 'true' });
    s.classList.add('chart');
    const g = svgEl('g', { class: spec.cls }, s);
    const l = svgEl('line', { x1: 1, y1: 6, x2: 27, y2: 6, class: 'line' }, g);
    if (spec.dash) l.setAttribute('stroke-dasharray', spec.dash);
    marker(g, 14, 6, spec, 3.6);
    return s;
  }

  // Legend whose items highlight their series across every chart in `scope` on hover/focus.
  function legend(box, specs, scope) {
    specs.forEach((spec, i) => {
      const k = h('button', { type: 'button', class: 'k', 'data-i': i });
      k.appendChild(swatch(spec));
      k.appendChild(document.createTextNode(spec.name));
      const on = () => scope.querySelectorAll('g[data-i]').forEach(g => g.classList.toggle('dim', g.dataset.i !== String(i)));
      const off = () => scope.querySelectorAll('g[data-i]').forEach(g => g.classList.remove('dim'));
      k.addEventListener('pointerenter', on); k.addEventListener('focus', on);
      k.addEventListener('pointerleave', off); k.addEventListener('blur', off);
      box.appendChild(k);
    });
  }

  // Show one backbone's chart at a time.
  function backboneToggle(root) {
    segmented(root.querySelector('[data-role="backbone"]'), v =>
      root.querySelectorAll('[data-chart]').forEach(c => { c.hidden = c.dataset.chart !== v; }));
  }

  // Line chart: compression (log x) vs. score, one point per tier, crosshair tooltip.
  function lineChart(host, cfg) {
    let lastW = 0;
    const render = () => {
      const W = Math.round(Math.max(300, Math.min(640, host.parentElement.clientWidth)));
      if (W === lastW) return;
      lastW = W;
      host.querySelectorAll('svg, .tip').forEach(e => e.remove());
      drawLineChart(host, cfg, W, W < 480 ? 300 : 320);
    };
    render();
    new ResizeObserver(render).observe(host.parentElement);
  }

  function drawLineChart(host, cfg, W, H) {
    const m = { l: 36, r: cfg.right || 92, t: 14, b: 46 };
    const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': cfg.label }, host);
    const lx0 = Math.log10(cfg.xs[0]), lx1 = Math.log10(cfg.xs[cfg.xs.length - 1]);
    const padL = cfg.xs[0] === 1 ? 0 : 18;
    const x = v => m.l + padL + ((Math.log10(v) - lx0) / (lx1 - lx0)) * (W - m.l - m.r - padL);
    const [y0, y1] = cfg.yDomain;
    const y = v => m.t + (1 - (v - y0) / (y1 - y0)) * (H - m.t - m.b);
    cfg.yTicks.forEach(v => {
      svgEl('line', { x1: m.l, x2: W - m.r + 6, y1: y(v), y2: y(v), class: 'grid' }, svg);
      svgEl('text', { x: m.l - 8, y: y(v) + 4, 'text-anchor': 'end', 'font-size': 12 }, svg).textContent = v;
    });
    cfg.xs.forEach((v, i) => {
      svgEl('text', { x: x(v), y: H - m.b + 18, 'text-anchor': 'middle', 'font-size': 12, class: 'lbl' }, svg).textContent = cfg.xTop[i];
      svgEl('text', { x: x(v), y: H - m.b + 33, 'text-anchor': 'middle', 'font-size': 11 }, svg).textContent = cfg.xSub[i];
    });
    const cross = svgEl('line', { y1: m.t, y2: H - m.b, class: 'cross', opacity: 0 }, svg);
    const ends = [];
    const order = cfg.series.map((sp, i) => i).sort((a, b) => (cfg.series[a].emph ? 1 : 0) - (cfg.series[b].emph ? 1 : 0));
    order.forEach(i => {
      const sp = cfg.series[i];
      const g = svgEl('g', { class: sp.cls, 'data-i': i }, svg);
      const vals = sp.vals.map(Number);
      const path = svgEl('path', { d: vals.map((v, j) => `${j ? 'L' : 'M'}${x(cfg.xs[j]).toFixed(1)},${y(v).toFixed(1)}`).join(''), class: 'line' + (sp.emph ? ' emph' : '') }, g);
      if (sp.dash) path.setAttribute('stroke-dasharray', sp.dash);
      vals.forEach((v, j) => marker(g, x(cfg.xs[j]), y(v), sp, sp.emph ? 4.5 : 4));
      if (sp.label) ends.push({ text: sp.label, y: y(vals[vals.length - 1]), g });
    });
    ends.sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
    const over = ends.length ? ends[ends.length - 1].y - (H - m.b) : 0;
    if (over > 0) ends.forEach(e => { e.y -= over; });
    ends.forEach(e => {
      svgEl('text', { x: W - m.r + 10, y: e.y + 4, 'font-size': 11.5, class: 'lbl' }, e.g).textContent = e.text;
    });

    const tip = h('div', { class: 'tip', role: 'status' });
    host.appendChild(tip);
    const xs = cfg.xs.map(x), n = xs.length;
    xs.forEach((cxv, i) => {
      const left = i === 0 ? m.l : (xs[i - 1] + cxv) / 2;
      const right = i === n - 1 ? W - m.r + 4 : (xs[i + 1] + cxv) / 2;
      const r = svgEl('rect', { x: left, y: m.t, width: right - left, height: H - m.t - m.b, class: 'hit' }, svg);
      const show = () => {
        cross.setAttribute('x1', cxv); cross.setAttribute('x2', cxv); cross.setAttribute('opacity', 1);
        const rows = cfg.series.map(sp => sp).sort((a, b) => Number(b.vals[i]) - Number(a.vals[i]));
        tip.innerHTML = `<b>${cfg.tipTitle(i)}</b>` + rows.map(sp =>
          `<div class="row ${sp.cls}"><span><i></i>${sp.short || sp.name}</span><span>${sp.vals[i]}</span></div>`).join('');
        const box = svg.getBoundingClientRect(), scale = box.width / W;
        let lft = cxv * scale + 12;
        if (lft + 190 > box.width) lft = cxv * scale - 200;
        tip.style.left = `${Math.max(0, lft)}px`;
        tip.style.top = `${svg.offsetTop + m.t * scale}px`;
        tip.classList.add('on');
      };
      const hide = () => { cross.setAttribute('opacity', 0); tip.classList.remove('on'); };
      r.addEventListener('pointerenter', show);
      r.addEventListener('pointerdown', show);
      r.addEventListener('pointerleave', hide);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 1. Pooling pyramid demo                                             */
  /* ------------------------------------------------------------------ */
  function pyramid(root) {
    if (!root) return;
    const canvas = root.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const readout = root.querySelector('.readout');
    const playBtn = root.querySelector('[data-role="play"]');
    const N = 32, P = 8, S = N * P;
    const GRIDS = [[32, 32], [16, 8], [4, 4], [1, 1]];

    // Draw a synthetic report page (title, two text columns, a bar chart, a table).
    const off = document.createElement('canvas');
    off.width = off.height = S;
    const o = off.getContext('2d');
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    o.fillStyle = '#ffffff'; o.fillRect(0, 0, S, S);
    o.fillStyle = '#1f2a44'; o.fillRect(16, 14, 148, 13);
    o.fillStyle = '#8a8f99'; o.fillRect(16, 33, 96, 5);
    o.fillStyle = '#bd5f16'; o.fillRect(208, 12, 32, 26);
    o.fillStyle = '#ffffff'; o.fillRect(214, 18, 20, 4); o.fillRect(214, 26, 14, 4);
    o.fillStyle = '#6b7280';
    for (let col = 0; col < 2; col++) {
      const x0 = col ? 136 : 16;
      for (let y = 52; y < 118; y += 7) {
        const w = (y > 108 ? 50 : 86) + rnd() * 18;
        o.fillRect(x0, y, Math.min(w, 104), 4);
      }
    }
    // bar chart
    o.fillStyle = '#f2f4f7'; o.fillRect(16, 130, 104, 104);
    o.fillStyle = '#3d4350'; o.fillRect(24, 136, 2, 90); o.fillRect(24, 224, 90, 2);
    const bars = [44, 62, 38, 76, 58, 84];
    bars.forEach((bh, i) => {
      o.fillStyle = i % 2 ? '#bd5f16' : '#2a78d6';
      o.fillRect(31 + i * 14, 224 - bh, 10, bh);
    });
    // table
    o.fillStyle = '#dce8f5'; o.fillRect(136, 130, 104, 16);
    o.fillStyle = '#1f2a44';
    o.fillRect(140, 136, 26, 4); o.fillRect(178, 136, 22, 4); o.fillRect(210, 136, 24, 4);
    o.fillStyle = '#cfd4dc';
    for (let y = 146; y <= 234; y += 11) o.fillRect(136, y, 104, 1);
    o.fillRect(172, 130, 1, 104); o.fillRect(206, 130, 1, 104);
    o.fillStyle = '#6b7280';
    for (let y = 150; y < 232; y += 11) {
      o.fillRect(140, y, 18 + rnd() * 10, 3);
      o.fillRect(180, y, 12 + rnd() * 10, 3);
      o.fillRect(212, y, 12 + rnd() * 12, 3);
    }
    o.fillStyle = '#fde68a'; o.fillRect(137, 194, 102, 10);
    o.fillStyle = '#6b7280'; o.fillRect(140, 197, 22, 3); o.fillRect(180, 197, 18, 3); o.fillRect(212, 197, 20, 3);
    o.fillStyle = '#6b7280'; o.fillRect(16, 242, 90, 3); o.fillRect(136, 242, 70, 3);

    // L0: mean colour of each 8×8-pixel patch.
    const px = o.getImageData(0, 0, S, S).data;
    const L0 = new Float32Array(N * N * 3);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      let a = 0, b = 0, g = 0;
      for (let y = 0; y < P; y++) for (let x = 0; x < P; x++) {
        const i = ((r * P + y) * S + c * P + x) * 4;
        a += px[i]; g += px[i + 1]; b += px[i + 2];
      }
      const j = (r * N + c) * 3, n = P * P;
      L0[j] = a / n; L0[j + 1] = g / n; L0[j + 2] = b / n;
    }
    // Tier t: each cell takes its block's mean (the nested windows of the paper).
    const T = GRIDS.map(([gh, gw]) => {
      const bh = N / gh, bw = N / gw, out = new Float32Array(N * N * 3);
      for (let R = 0; R < gh; R++) for (let C = 0; C < gw; C++) {
        const m = [0, 0, 0];
        for (let r = R * bh; r < (R + 1) * bh; r++) for (let c = C * bw; c < (C + 1) * bw; c++)
          for (let k = 0; k < 3; k++) m[k] += L0[(r * N + c) * 3 + k];
        for (let k = 0; k < 3; k++) m[k] /= bh * bw;
        for (let r = R * bh; r < (R + 1) * bh; r++) for (let c = C * bw; c < (C + 1) * bw; c++)
          for (let k = 0; k < 3; k++) out[(r * N + c) * 3 + k] = m[k];
      }
      return out;
    });

    let touched = false, tier = 0, cur = T[0].slice(), raf = 0, playTimer = 0, playing = false;

    function draw() {
      const size = canvas.clientWidth || 360;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const px = Math.round(size * dpr);
      if (canvas.width !== px) { canvas.width = px; canvas.height = px; }
      const cell = px / N;
      ctx.clearRect(0, 0, px, px);
      // The sharp page underneath...
      ctx.drawImage(off, 0, 0, px, px);
      // ...with each stored vector drawn as the average colour of the area it covers.
      ctx.globalAlpha = .82;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const j = (r * N + c) * 3;
        ctx.fillStyle = `rgb(${cur[j] | 0},${cur[j + 1] | 0},${cur[j + 2] | 0})`;
        ctx.fillRect(Math.floor(c * cell), Math.floor(r * cell), Math.ceil(cell) + 1, Math.ceil(cell) + 1);
      }
      ctx.globalAlpha = 1;
      // Gaps between stored vectors, in the panel colour.
      const bg = getComputedStyle(document.documentElement).getPropertyValue('--card').trim() || '#fff';
      ctx.fillStyle = bg;
      const [gh, gw] = GRIDS[tier];
      const gap = tier === 0 ? Math.max(1, dpr * 0.75) : Math.max(2, dpr * 2);
      for (let i = 1; i < gh; i++) ctx.fillRect(0, Math.round(i * px / gh - gap / 2), px, gap);
      for (let i = 1; i < gw; i++) ctx.fillRect(Math.round(i * px / gw - gap / 2), 0, gap, px);
    }

    function animateTo(target) {
      cancelAnimationFrame(raf);
      const from = cur.slice();
      if (reduceMotion.matches) { cur = target.slice(); draw(); return; }
      const t0 = performance.now(), dur = 520;
      const step = now => {
        const t = Math.min(1, (now - t0) / dur);
        const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        for (let i = 0; i < cur.length; i++) cur[i] = from[i] + (target[i] - from[i]) * e;
        draw();
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }

    function update() {
      const q = k => readout.querySelector(`[data-k="${k}"]`);
      const n = [1024, 128, 16, 1][tier];
      readout.querySelector('.tier-name').textContent = `L${tier}`;
      readout.querySelector('.tier-grid').textContent = TIER_GRID[tier];
      q('vec').textContent = fmtNum(n, 0);
      q('blk').textContent = fmtNum(1024 / n, 0);
      const pct = n / 1024 * 100;
      q('pct').textContent = pct >= 1 ? `${+pct.toFixed(1)}%` : `${pct.toFixed(2)}%`;
      readout.querySelector('.meter > span').style.width = `${pct}%`;
    }

    const tierCtl = segmented(root.querySelector('[data-role="tier"]'), v => { touched = true; stop(); setTier(+v); });

    function setTier(t) {
      tier = t;
      tierCtl.set(t, false);
      animateTo(T[t]);
      update();
    }
    function stop() {
      playing = false; clearTimeout(playTimer);
      playBtn.textContent = '▶ Play'; playBtn.setAttribute('aria-label', 'Play animation');
    }
    function play() {
      playing = true;
      playBtn.textContent = '❚❚ Pause'; playBtn.setAttribute('aria-label', 'Pause animation');
      const tick = () => {
        if (!playing) return;
        setTier((tier + 1) % 4);
        playTimer = setTimeout(tick, tier === 3 ? 2200 : 1500);
      };
      playTimer = setTimeout(tick, 700);
    }
    playBtn.addEventListener('click', () => { touched = true; playing ? stop() : play(); });

    // Start the animation once the demo scrolls into view (unless motion is reduced).
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
      let started = false;
      new IntersectionObserver((entries, obs) => {
        if (!started && entries.some(e => e.isIntersecting)) { started = true; obs.disconnect(); if (!touched) play(); }
      }, { threshold: .5 }).observe(canvas);
    }
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    new ResizeObserver(draw).observe(canvas);
    themeListeners.push(draw);
    update(); draw();
  }

  /* ------------------------------------------------------------------ */
  /* 2. Compression vs. quality (one panel per backbone)                 */
  /* ------------------------------------------------------------------ */
  function tradeoff(root) {
    if (!root) return;
    legend(root.querySelector('[data-role="legend"]'), SERIES, root);
    backboneToggle(root);
    root.querySelectorAll('[data-chart]').forEach(host => {
      const d = D[host.dataset.chart];
      lineChart(host, {
        label: `${d.name}: ViDoRe v3 nDCG@10 by compression for each training setting.`,
        xs: d.cx, xTop: ['L0', 'L1', 'L2', 'L3'], xSub: d.cxs,
        yDomain: d.yDomain, yTicks: d.yTicks,
        series: SERIES.map(sp => ({ ...sp, vals: d.v3[sp.k], label: sp.short })),
        tipTitle: i => `L${i} · ${d.cxs[i]} compression`,
      });
    });
    const rows = Object.keys(D).map(key => {
      const d = D[key];
      return `<tr class="group"><td colspan="5">${d.name}</td></tr>` + [0, 1, 2, 3].map(t => `<tr><td>L${t} <span class="muted">${d.cxs[t]}</span></td>` +
        SERIES.map(sp => `<td>${d.v3[sp.k][t]}</td>`).join('') + '</tr>').join('');
    }).join('');
    root.querySelector('[data-role="tradeoff-table"]').innerHTML =
      `<table><thead><tr><th>Tier</th>${SERIES.map(sp => `<th>${sp.short}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  /* ------------------------------------------------------------------ */
  /* 4. Storage and cost bars                                            */
  /* ------------------------------------------------------------------ */
  function storage(root) {
    if (!root) return;
    const groups = {
      mb: { el: root.querySelector('[data-role="mb"]'), fmt: v => `${fmtNum(v, 2)} MB` },
      gf: { el: root.querySelector('[data-role="gf"]'), fmt: v => fmtNum(v, 2) },
      nd: { el: root.querySelector('[data-role="nd"]'), fmt: v => v },
    };
    Object.values(groups).forEach(g => {
      g.el.innerHTML = [0, 1, 2, 3].map(t =>
        `<span class="t">L${t}</span><span class="track"><span></span></span><span class="val"></span>`).join('');
    });
    const render = key => {
      const d = D[key];
      const vals = { mb: d.mb, gf: d.gf, nd: d.v3.hn.map(Number) };
      Object.entries(groups).forEach(([k, g]) => {
        const max = k === 'nd' ? 100 : vals[k][0];
        const bars = g.el.querySelectorAll('.track span'), labels = g.el.querySelectorAll('.val');
        vals[k].forEach((v, i) => {
          bars[i].style.width = `${(v / max) * 100}%`;
          labels[i].textContent = k === 'nd' ? d.v3.hn[i] : g.fmt(v);
        });
      });
      root.querySelector('[data-k="headline"]').innerHTML = `${d.headline[0]}<span class="arrow">→</span>${d.headline[1]}`;
      root.querySelector('[data-k="headline-what"]').textContent = 'per 1,000 pages, finest to coarsest level';
    };
    segmented(root.querySelector('[data-role="backbone"]'), render);
    render('nemo');
  }

  /* ------------------------------------------------------------------ */
  /* 5. Baselines at matched budgets                                     */
  /* ------------------------------------------------------------------ */
  function baselines(root) {
    if (!root) return;
    legend(root.querySelector('[data-role="legend"]'), BASE_SERIES, root);
    backboneToggle(root);
    const Y = { nemo: [[33, 63], [35, 40, 45, 50, 55, 60]], colpali: [[10, 47], [10, 15, 20, 25, 30, 35, 40, 45]] };
    root.querySelectorAll('[data-chart]').forEach(host => {
      const key = host.dataset.chart, d = D[key];
      lineChart(host, {
        label: `${d.name}: ViDoRe v3 nDCG@10 for each compression method at ColSNAP's L1, L2 and L3 budgets.`,
        xs: d.cx.slice(1), xTop: ['L1', 'L2', 'L3'], xSub: d.cxs.slice(1),
        yDomain: Y[key][0], yTicks: Y[key][1], right: 64,
        series: BASE_SERIES.map(sp => ({ ...sp, vals: d.baselines[sp.row].slice(1), label: sp.emph ? 'ColSNAP' : null })),
        tipTitle: i => `L${i + 1} budget · ${d.cxs[i + 1]} compression`,
      });
    });
    const rows = Object.keys(D).map(key => {
      const list = D[key].baselines.filter(r => r[0] !== 'Naive pooling');
      const best = [1, 2, 3].map(c => Math.max(...list.map(r => +r[c])));
      return `<tr class="group"><td colspan="4">${D[key].name}</td></tr>` + list.map(r =>
        `<tr class="${r[0] === 'ColSNAP' ? 'hl' : ''}"><td>${r[0]}</td>` +
        [1, 2, 3].map(c => `<td${+r[c] === best[c - 1] ? ' class="best"' : ''}>${r[c]}</td>`).join('') + '</tr>').join('');
    }).join('');
    root.querySelector('[data-role="baseline-table"]').innerHTML =
      `<table><thead><tr><th>Method</th><th>L1</th><th>L2</th><th>L3</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  /* ------------------------------------------------------------------ */
  /* 6. Convergence small multiples                                      */
  /* ------------------------------------------------------------------ */
  function convergence(root) {
    if (!root) return;
    const host = root.querySelector('[data-role="multiples"]');
    let current = 'colpali', lastW = 0;
    const render = key => {
      current = key;
      host.innerHTML = '';
      const traj = D[key].traj;
      const W = Math.max(220, Math.round((host.clientWidth - 22) / 2)), H = Math.round(W * .6);
      lastW = host.clientWidth;
      [0, 1, 2, 3].map(t => {
        const wrap = h('div', { class: 'chart' }, `<h4>L${t} · ${fmtNum(D[key].vec[t], 0)} patch</h4>`);
        host.appendChild(wrap);
        const vals = traj.map(r => r[t]);
        const m = { l: 26, r: 10, t: 18, b: 26 };
        const y0 = Math.floor(Math.min(...traj.flat()) - 1), y1 = Math.ceil(Math.max(...traj.flat()) + 1);
        const x = i => m.l + (i / 20) * (W - m.l - m.r);
        const y = v => m.t + (1 - (v - y0) / (y1 - y0)) * (H - m.t - m.b);
        const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `L${t}: from ${vals[0]} untrained to ${vals[20]} after five epochs.` }, wrap);
        // y ticks: start and end values
        const step = 5;
        for (let v = Math.ceil(y0 / step) * step; v <= y1; v += step) {
          svgEl('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), class: 'grid' }, svg);
          const tt = svgEl('text', { x: m.l - 5, y: y(v) + 3.5, 'text-anchor': 'end', 'font-size': 10 }, svg);
          tt.textContent = v;
        }
        [0, 1, 2, 3, 4, 5].forEach(e => {
          const tt = svgEl('text', { x: x(e * 4), y: H - m.b + 15, 'text-anchor': 'middle', 'font-size': 10 }, svg);
          tt.textContent = e;
        });
        svgEl('line', { x1: m.l, x2: W - m.r, y1: y(vals[0]), y2: y(vals[0]), class: 'ref' }, svg);
        const g = svgEl('g', { class: 's-snap' }, svg);
        svgEl('path', { d: vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(''), class: 'line' }, g);
        const dot = svgEl('circle', { cx: x(20), cy: y(vals[20]), r: 3.5, class: 'dot' }, g);
        svgEl('circle', { cx: x(0), cy: y(vals[0]), r: 3, class: 'dot' }, svgEl('g', { class: 's-base' }, svg));
        const cross = svgEl('line', { y1: m.t, y2: H - m.b, class: 'cross', opacity: 0 }, svg);
        const lbl = svgEl('text', { x: W - m.r, y: m.t - 5, 'text-anchor': 'end', 'font-size': 10.5, class: 'lbl' }, svg);
        const setLbl = i => { lbl.textContent = `epoch ${(i / 4).toFixed(2)}: ${vals[i].toFixed(2)}`; };
        const endLbl = () => { lbl.textContent = `${vals[0].toFixed(2)} → ${vals[20].toFixed(2)}`; };
        endLbl();
        const hit = svgEl('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, class: 'hit' }, svg);
        const move = ev => {
          const b = svg.getBoundingClientRect();
          const sx = (ev.clientX - b.left) * (W / b.width);
          const i = Math.max(0, Math.min(20, Math.round((sx - m.l) / (W - m.l - m.r) * 20)));
          cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('opacity', 1);
          dot.setAttribute('cx', x(i)); dot.setAttribute('cy', y(vals[i]));
          setLbl(i);
        };
        const leave = () => {
          cross.setAttribute('opacity', 0); dot.setAttribute('cx', x(20)); dot.setAttribute('cy', y(vals[20])); endLbl();
        };
        hit.addEventListener('pointermove', move);
        hit.addEventListener('pointerdown', move);
        hit.addEventListener('pointerleave', leave);
        return wrap;
      });
    };
    segmented(root.querySelector('[data-role="backbone"]'), render);
    render('colpali');
    new ResizeObserver(() => { if (host.clientWidth !== lastW) render(current); }).observe(host);
  }

  /* ------------------------------------------------------------------ */
  /* BibTeX copy                                                         */
  /* ------------------------------------------------------------------ */
  function copyBib() {
    const btn = document.querySelector('[data-role="copy"]');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const text = document.getElementById('bibtex').textContent;
      try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; }
      catch (_) {
        const r = document.createRange(); r.selectNodeContents(document.getElementById('bibtex'));
        const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
    });
  }

  // Redraw canvas-based pieces when the theme changes.
  const themeListeners = [];
  new MutationObserver(() => themeListeners.forEach(f => f()))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => themeListeners.forEach(f => f()));

  // Click the pipeline figure to see it full size.
  function zoomable(fig) {
    if (!fig || !window.HTMLDialogElement) return;
    const panel = fig.querySelector('.panel');
    const dlg = h('dialog', { class: 'zoom', 'aria-label': 'Pipeline figure, full size' });
    dlg.appendChild(panel.querySelector('svg').cloneNode(true));
    document.body.appendChild(dlg);
    panel.classList.add('zoomable');
    panel.setAttribute('role', 'button'); panel.setAttribute('tabindex', '0');
    panel.setAttribute('aria-label', 'Open the pipeline figure full size');
    const open = () => dlg.showModal();
    panel.addEventListener('click', open);
    panel.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    dlg.addEventListener('click', () => dlg.close());
  }

  /* ------------------------------------------------------------------ */
  /* Contents list in the left margin, with the current section marked  */
  /* ------------------------------------------------------------------ */
  function toc() {
    const sections = [...document.querySelectorAll('main section[data-toc]')];
    if (!sections.length) return;
    const nav = h('nav', { class: 'toc', 'aria-label': 'Contents' }, '<p class="toc__title">Contents</p>');
    const list = h('div', { class: 'toc__nav' });
    const links = sections.map(sec => {
      const label = sec.dataset.toc || sec.querySelector('h2').textContent;
      const a = h('a', { class: 'toc__item', href: `#${sec.id}` });
      a.textContent = label;
      list.appendChild(a);
      return a;
    });
    nav.appendChild(list);
    document.body.appendChild(nav);
    const mark = () => {
      const line = window.innerHeight * .3;
      let cur = 0;
      sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) cur = i; });
      links.forEach((a, i) => a.classList.toggle('is-active', i === cur));
    };
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(() => { mark(); ticking = false; }); }
    }, { passive: true });
    window.addEventListener('resize', mark);
    mark();
  }

  /* ------------------------------------------------------------------ */
  /* Blocks fade up as they scroll into view                             */
  /* ------------------------------------------------------------------ */
  function reveal() {
    if (!('IntersectionObserver' in window) || reduceMotion.matches) return;
    const els = document.querySelectorAll(
      '.tldr, .specs-label, .specs > .spec, section h2, section h3, section > p, section > figure, section > .note, ' +
      '.terms > .term, section > .eq, section > ul > li, section > .bib');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(el => {
      // Items in a row (stat tiles, loss cards) arrive one after another.
      const sib = el.parentElement.matches('.specs, .terms') ? [...el.parentElement.children].indexOf(el) : 0;
      if (sib) el.style.transitionDelay = `${sib * 90}ms`;
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  toc();
  reveal();
  zoomable(document.querySelector('.fig-pipeline'));
  pyramid(document.getElementById('pyramid'));
  tradeoff(document.getElementById('tradeoff'));
  storage(document.getElementById('storage'));
  baselines(document.getElementById('baselines'));
  convergence(document.getElementById('convergence'));
  copyBib();
})();
