// Illustrations for /2026/12/19/eclipse-timing/. The linked PNGs also work offline.
(() => {
  "use strict";

  const teal = "#66e4d3", gold = "#ffbf74", white = "#f6f9fc";
  const tau = 2 * Math.PI;
  const zero = Date.UTC(2014, 11, 8, 12); // BTJD 0. Label the calendar in TDB.
  const day = 86400000;
  const month = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
  const fullDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  });
  const theme = `
    :host { display:block; container-type:inline-size; max-width:960px; margin:auto; }
    * { box-sizing:border-box; }
    .panel { color:#f6f9fc; background:#0b151e; border-radius:6px; padding:18px 20px 15px;
      text-align:left; font:16px/1.4 system-ui,sans-serif; font-variant-numeric:tabular-nums; }
    svg { display:block; width:100%; overflow:visible; }
    text { fill:#c0cfde; font-size:14px; }
    .legend, .row { display:flex; align-items:center; gap:10px 24px; flex-wrap:wrap; }
    .legend { justify-content:center; color:#e2ebf2; font-size:15px; margin:0 auto 10px; }
    .legend span { display:inline-flex; align-items:center; gap:7px; }
    .legend span::before { content:""; display:inline-block; flex:none; }
    .dot::before,.pair::before,.star::before { width:8px; height:8px; border-radius:100%; background:white; }
    .pair::before { width:10px; height:10px; margin-right:6px; background:#a4fff4; box-shadow:8px -2px 0 -2px #66e4d3; }
    .star::before { width:10px; height:10px; background:#ffbf74; }
    .best::before,.other::before { width:24px; border-top:3px solid #66e4d3; }
    .other::before { border-top:3px dashed #ffbf74; }
    .row { justify-content:space-between; gap:10px 16px; }
    button, input, label { cursor:pointer; color:inherit; font:inherit; accent-color:#66e4d3; }
    button { background:#142532; border:1px solid #526878; border-radius:5px; min-height:38px; padding:4px 13px; }
    button:hover { background:#233949; }
    :focus-visible { outline:2px solid #ffbf74; outline-offset:3px; }
    .bar { border-top:1px solid #2e404f; padding-top:12px; margin-top:10px; }
    .bar button { min-width:74px; }
    .bar label { display:flex; align-items:center; color:#d1dce6; font-size:14px; }
    .bar label input { width:16px; height:16px; margin:0 7px 0 0; }
    input[type=range] { display:block; width:100%; margin:6px 0 0; height:27px; }
    .readout { font-size:17px; display:flex; gap:12px; align-items:center; }
    .readout b { color:#88f2df; min-width:8em; font-weight:600; }
    .arrows { display:flex; gap:8px; }
    .arrows button { min-width:44px; font-size:20px; }
    .score { display:flex; min-height:38px; align-items:center; justify-content:space-between; gap:12px; margin-top:6px; }
    .score strong { font-weight:600; }
    .score button { font-size:14px; }
    #strips { display:flex; width:100%; margin-top:6px; }
    #strips button { background:none; min-width:0; padding:0; flex:1; border:0; border-radius:0; height:36px; }
    #strips button::after { display:block; content:""; height:13px; border-radius:2px; margin:0 2px; background:var(--color); }
    #strips button:hover::after { height:18px; }
    #strips button[aria-pressed=true]::after { height:25px; outline:1px solid white; outline-offset:2px; }
    .visits { margin-bottom:12px; font-size:16px; }
    .visits span { color:#b4c6d6; margin-left:10px; }
    @container (max-width:610px) {
      .panel { padding:14px 12px 9px; font-size:14px; }
      .legend { font-size:13px; gap:5px 15px; }
      text { font-size:12px; }
      .readout { font-size:15px; gap:0; flex:1; justify-content:space-between; }
      .readout b { text-align:right; min-width:0; }
      .bar { gap:6px 12px; }
      .bar label { order:3; width:100%; margin-top:6px; }
      .bar button { min-width:60px; padding:3px 8px; }
      .score { font-size:14px; flex-wrap:wrap; gap:6px; }
      .score button { font-size:13px; padding:4px 8px; }
      .visits { font-size:15px; gap:8px; }
      .arrows { gap:5px; }
      .arrows button { padding:2px 6px; min-width:38px; }
      #strips button::after { margin:0 1.5px; }
    }
    @container (max-width:345px) {
      .visits span { display:block; margin-left:0; font-size:13px; }
      .readout { flex-direction:column; align-items:flex-end; }
      .legend { gap:6px 11px; }
      .legend span { gap:5px; }
      .best::before,.other::before { width:17px; }
      .score { flex-direction:column; align-items:stretch; }
    }
  `;

  function panel(id, content) {
    const host = document.getElementById(id);
    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${theme}</style><div class="panel">${content}</div>`;
    return root;
  }

  function add(parent, tag, attrs, text) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    parent.appendChild(node);
    return node;
  }
  function line(svg, x1, y1, x2, y2, stroke = "#304454", extra = {}) {
    return add(svg, "line", { x1, y1, x2, y2, stroke, ...extra });
  }
  function path(svg, points, stroke, width, extra = {}) {
    return add(svg, "polyline", {
      points: points.map(([x, y]) => x.toFixed(2) + "," + y.toFixed(2)).join(" "),
      fill: "none", stroke, "stroke-width": width, "stroke-linejoin": "round", ...extra
    });
  }
  function label(svg, x, y, value, anchor = "middle", extra = {}) {
    return add(svg, "text", { x, y, "text-anchor": anchor, ...extra }, value);
  }
  function dot(svg, x, y, r, fill, extra = {}) {
    return add(svg, "circle", { cx:x, cy:y, r, fill, ...extra });
  }

  // Cosine and sine of the eccentric anomaly project onto light-time delay.
  // Reconstruct a view from above with Earth below, treating the orbit as edge-on.
  function locationAt(fit, elapsed) {
    const m = tau * elapsed / fit.period_d + fit.phase_rad;
    let u = m;
    for (let j = 0; j < 8; j++) u -= (u - fit.ecc * Math.sin(u) - m) / (1 - fit.ecc * Math.cos(u));
    const b = Math.sqrt(1 - fit.ecc ** 2), c = Math.cos(u), s = Math.sin(u);
    return {
      x: -fit.sin_s / b * c + fit.cos_s * b * s,
      delay: fit.cos_s * c + fit.sin_s * s
    };
  }

  function drawClock(svg, data, rival) {
    const { pivot, orbit, alternative, points } = data;
    const start = points[0][0], end = points[points.length - 1][0];
    const w = Math.max(176, svg.clientWidth), stack = w < 610;
    const orbitW = stack ? Math.min(257, w) : w * 0.365;
    const orbitH = orbitW * 0.87 + 22;
    const left = stack ? 10 : orbitW + 20, right = w - (w <= 586 ? 78 : 94);
    const base = stack ? orbitH + 20 : 0;
    const graphH = stack ? Math.max(162, Math.min(228, w * 0.56)) : orbitH - 22;
    const height = base + graphH + 30;
    svg.setAttribute("viewBox", `0 0 ${w} ${height}`);
    svg.setAttribute("height", height);
    svg.replaceChildren();

    // The companion is schematic. The two markers move in opposition about one focus.
    // Its orbit is drawn 1.5 times as large, an illustrative ratio, not a mass measurement.
    const q = 1.5, e = orbit.ecc;
    const fx = -e * orbit.sin_s / Math.sqrt(1 - e ** 2), fy = e * orbit.cos_s;
    const a = Math.hypot(orbit.cos_s, orbit.sin_s / Math.sqrt(1 - e ** 2));
    const k = (orbitW - 38) / ((1 + q) * (a + fx));
    const cx = (stack ? (w - orbitW) / 2 : 0) + 19 + a * k;
    const cy = (orbitH - 22) / 2 + k * (1 + q) * fy;
    const jan = year => (Date.UTC(year, 0, 1) - zero) / day;
    const gx = t => left + (t - jan(2019)) / (end - jan(2019)) * (right - left);
    const gy = z => stack ? base + graphH * (0.5 - z / 1120) : cy - k * z;
    const px = x => cx + k * x, py = z => cy - k * z;
    const orbitPath = Array.from({length: 361}, (_, j) => locationAt(orbit, orbit.period_d * j / 360));
    const thirdX = x => px(fx - q * (x - fx)), thirdY = z => py(fy - q * (z - fy));
    path(svg, orbitPath.map(p => [thirdX(p.x), thirdY(p.delay)]), "#9b7956", 1.15, {"stroke-dasharray":"3 5"});
    path(svg, orbitPath.map(p => [px(p.x), py(p.delay)]), "#479292", 1.6);
    const earthX = stack ? w / 2 : orbitW / 2;
    label(svg, earthX, orbitH - 2, "↓  Toward Earth");
    line(svg, px(fx) - 4, py(fy), px(fx) + 4, py(fy), "#c3cbd2");
    line(svg, px(fx), py(fy) - 4, px(fx), py(fy) + 4, "#c3cbd2");

    for (const [z, text] of [[480, "8 min late"], [0, "On time"], [-480, "8 min early"]]) {
      line(svg, left, gy(z), right, gy(z), z ? "#304454" : "#577080");
      label(svg, w, gy(z) + 4, text, "end");
    }
    const span = right - left;
    const step = span >= 375 ? 1 : span >= 165 ? 2 : 3;
    for (let y = 2019; y <= 2026; y += step) label(svg, gx(jan(y)), base + graphH + 20, y);
    const ts = Array.from({ length: 900 }, (_, i) => start + (end - start) * i / 899);
    const other = path(svg, ts.map(t => {
      const dt = t - pivot;
      const diff = alternative.intercept_s - orbit.intercept_s +
        (alternative.trend_s_per_kd - orbit.trend_s_per_kd) * dt / 1000;
      return [gx(t), gy(locationAt(alternative, dt).delay + diff)];
    }), gold, 1.8, {"stroke-dasharray":"5 4", id:"short-orbit"});
    other.style.display = rival.checked ? "" : "none";
    path(svg, ts.map(t => [gx(t), gy(locationAt(orbit, t - pivot).delay)]), teal, 2.4);
    for (const [t,z] of points) dot(svg, gx(t), gy(z), stack ? 2.2 : 3, white, {
      stroke:"#0b151e", "stroke-width":0.7, class:"timing"
    });
    const trail = line(svg, 0, 0, 0, 0, teal, {"stroke-dasharray":"2 4", opacity:0.72});
    const cursor = line(svg, 0, gy(510), 0, gy(-510), "#c0d6e3", {opacity:0.45});
    const mark = dot(svg, 0, 0, 5.5, teal, {stroke:white, "stroke-width":1.3});
    const defs = add(svg, "defs", {});
    function star(group, x, y, radius, name, color) {
      const halo = add(defs, "radialGradient", {id:name});
      for (const [off, opacity] of [[0,0.68],[0.26,0.32],[0.55,0.09],[1,0]]) {
        add(halo, "stop", {offset:off,"stop-color":color,"stop-opacity":opacity});
      }
      dot(group, x, y, radius * 4, `url(#${name})`);
      const ball = add(defs, "radialGradient", {id:name+"-core",cx:"42%",cy:"38%",r:"62%"});
      add(ball, "stop", {offset:0,"stop-color":"white"});
      add(ball, "stop", {offset:0.65,"stop-color":name === "outer" ? "#ffdb99" : "#dbfffb"});
      add(ball, "stop", {offset:1,"stop-color":color});
      dot(group, x, y, radius, `url(#${name}-core)`);
    }
    const pair = add(svg, "g", {id:"pair"}), companion = add(svg, "g", {id:"companion"});
    const r = Math.min(9, orbitW * 0.029);
    star(companion, 0, 0, r * 0.95, "outer", "#ffab50");
    star(pair, -0.55 * r, 0.2 * r, r, "primary", "#71f1e7");
    star(pair, 1.26 * r, -0.51 * r, r * 0.62, "secondary", "#55bbff");

    return fraction => {
      const t = start + (end - start) * fraction;
      const p = locationAt(orbit, t - pivot);
      pair.setAttribute("transform", `translate(${px(p.x)} ${py(p.delay)})`);
      companion.setAttribute("transform", `translate(${thirdX(p.x)} ${thirdY(p.delay)})`);
      mark.setAttribute("cx", gx(t));
      mark.setAttribute("cy", gy(p.delay));
      cursor.setAttribute("x1", gx(t));
      cursor.setAttribute("x2", gx(t));
      trail.setAttribute("x1", stack ? left : px(p.x));
      trail.setAttribute("y1", gy(p.delay));
      trail.setAttribute("x2", gx(t));
      trail.setAttribute("y2", gy(p.delay));
      return {t, seconds:p.delay};
    };
  }

  function clock(data) {
    const root = panel("eclipse-clock", `
      <div class="legend"><span class="pair">Eclipsing pair</span><span class="star">Possible third star</span>
      <span class="dot">TESS eclipses</span><span class="best">899 days</span></div>
      <svg role="img" aria-label="A sketch from above. As the pair gets nearer Earth, the deep eclipses arrive earlier. The white dots are the measured eclipse times."></svg>
      <div class="bar row">
        <button type="button" id="play">Pause</button>
        <div class="readout"><span id="date"></span><b id="offset"></b></div>
        <label><input type="checkbox" id="rival">Compare with 420 days</label>
      </div>
      <input id="time" type="range" step="1" min="0" max="10000" aria-label="Date in the model, from April 2019 to February 2026">`);
    const svg = root.querySelector("svg");
    const time = /** @type {HTMLInputElement} */ (root.getElementById("time"));
    const date = root.querySelector("#date");
    const offset = root.querySelector("#offset"), play = root.querySelector("#play");
    const rival = /** @type {HTMLInputElement} */ (root.getElementById("rival"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    // Open at the June 2021 example in the article.
    let running = !reduced.matches, visible = false, position = 0.31;
    let paint = drawClock(svg, data, rival);
    function render() {
      const {t, seconds} = paint(position);
      const n = Math.round(Math.abs(seconds) / 6) / 10;
      const stamp = month.format(new Date(zero + t * day));
      const delay = n === 0 ? "On time" : `${n.toFixed(1)} min ${seconds < 0 ? "early" : "late"}`;
      if (date.textContent !== stamp) date.textContent = stamp;
      if (offset.textContent !== delay) offset.textContent = delay;
      time.value = String(Math.round(position * 10000));
      time.setAttribute("aria-valuetext", "Model, " + stamp + ", " + delay);
    }
    let last, animation;
    function tick(now) {
      if (last !== undefined) position = (position + Math.min(100, now - last) / 27000) % 1;
      last = now;
      render();
      animation = requestAnimationFrame(tick);
    }
    function refresh() {
      cancelAnimationFrame(animation);
      last = undefined;
      play.textContent = running ? "Pause" : "Play";
      if (running && visible && !document.hidden) animation = requestAnimationFrame(tick);
    }
    play.addEventListener("click", () => { running = !running; refresh(); });
    time.addEventListener("pointerdown", () => { running = false; refresh(); });
    time.addEventListener("input", () => {
      running = false;
      position = Number(time.value) / 10000;
      refresh();
      render();
    });
    rival.addEventListener("change", () => {
      root.getElementById("short-orbit").style.display = rival.checked ? "" : "none";
    });
    reduced.addEventListener("change", () => { if (reduced.matches) { running = false; refresh(); } });
    document.addEventListener("visibilitychange", refresh);
    new ResizeObserver(() => { paint = drawClock(svg, data, rival); render(); }).observe(root.host);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); }).observe(root.host);
    render();
    refresh();
  }

  function drawSpectrum(svg, pixels) {
    const w = Math.max(176, svg.clientWidth), h = Math.max(206, Math.min(330, 0.48 * w));
    const left = w < 420 ? 40 : 55, right = w - 10, bottom = h - 45;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("height", h);
    svg.replaceChildren();
    const x = nm => left + (nm - 853.55) * (right - left) / 1.78;
    const y = f => 4 + (1.2 - f) / 0.75 * (bottom - 4);
    for (const level of [0.5, 0.75, 1]) {
      line(svg, left, y(level), right, y(level));
      label(svg, left - 7, y(level) + 4, String(level * 100) + "%", "end");
    }
    for (const nm of (w < 460 ? [854.0, 854.5, 855.0] : [853.8, 854.1, 854.4, 854.7, 855.0])) {
      label(svg, x(nm), bottom + 13, nm.toFixed(1));
    }
    label(svg, (left + right) / 2, h - 6, "Wavelength (nm)");
    path(svg, pixels.map(p => [x(p[0]), y(p[3])]), gold, 2.6, {"stroke-dasharray":"7 5"});
    path(svg, pixels.map(p => [x(p[0]), y(p[2])]), teal, 3);
    for (const p of pixels) dot(svg, x(p[0]), y(p[1]), w < 500 ? 2.15 : 3.4, white, {
      stroke:"#0b151e", "stroke-width":0.8, class:"sample"
    });
  }

  function spectra(data) {
    const root = panel("eclipse-spectra", `
      <div class="row visits"><div><b id="date"></b><span id="counter"></span></div>
      <div class="arrows"><button type="button" id="prev" aria-label="Previous spectrum">←</button>
      <button type="button" id="next" aria-label="Next spectrum">→</button></div></div>
      <div class="legend"><span class="dot">Gaia</span><span class="best">899 days</span>
      <span class="other">420 days</span></div>
      <svg role="img" aria-label="The measured brightness around one calcium absorption line and the two model predictions."></svg>
      <div class="bar">
        <div class="row score"><strong id="result" aria-live="polite"></strong><button type="button" id="jump"></button></div>
        <div id="strips" role="group" aria-label="Choose a spectrum. Each mark is coloured by the better fit across all three lines."></div>
      </div>`);
    const svg = root.querySelector("svg"), strips = root.querySelector("#strips");
    const jump = root.querySelector("#jump");
    const gain = data.map(d => 1 - d.errors[0] / d.errors[1]);
    const best = gain.indexOf(Math.max(...gain)), exception = gain.indexOf(Math.min(...gain));
    const scores = data.map(({errors: [long, short]}) => {
      const less = 100 * (1 - Math.min(long, short) / Math.max(long, short));
      return `${long < short ? 899 : 420}-day orbit · ${less.toFixed(1)}% less error`;
    });
    const dates = data.map(d => fullDate.format(new Date(d.date + "Z")));
    const tabs = data.map((d, j) => {
      const button = document.createElement("button");
      button.type = "button";
      button.title = `${j + 1}. ${dates[j]} · ${scores[j]}`;
      button.setAttribute("aria-label", button.title);
      button.style.setProperty("--color", gain[j] > 0 ? teal : gold);
      button.addEventListener("click", () => select(j));
      button.addEventListener("keydown", event => {
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (step) {
          event.preventDefault();
          select(j + step);
          tabs[index].focus();
        }
      });
      strips.append(button);
      return button;
    });
    let index = best;
    function select(i) {
      index = (i + data.length) % data.length;
      root.querySelector("#date").textContent = dates[index];
      root.querySelector("#counter").textContent = `${index + 1} of ${data.length}`;
      const result = root.getElementById("result");
      result.style.color = gain[index] > 0 ? teal : gold;
      result.textContent = scores[index];
      jump.textContent = index === exception ? "Show the biggest gain" : "Show the exception";
      for (const [j, button] of tabs.entries()) {
        button.setAttribute("aria-pressed", String(index === j));
        button.tabIndex = index === j ? 0 : -1;
      }
      drawSpectrum(svg, data[index].line);
    }
    root.querySelector("#prev").addEventListener("click", () => select(index - 1));
    root.querySelector("#next").addEventListener("click", () => select(index + 1));
    jump.addEventListener("click", () => select(index === exception ? best : exception));
    new ResizeObserver(() => drawSpectrum(svg, data[index].line)).observe(root.host);
    select(index);
  }

  if (!("ResizeObserver" in window && "IntersectionObserver" in window && "attachShadow" in Element.prototype)) return;
  fetch("/public/tess/eclipse-timing.json").then(response => {
    if (!response.ok) throw new Error("Eclipse data unavailable");
    return response.json();
  }).then(data => {
    clock(data.clock);
    document.getElementById("eclipse-sketch-note")?.removeAttribute("hidden");
    spectra(data.spectra);
    document.getElementById("eclipse-visits-note")?.removeAttribute("hidden");
  }).catch(error => console.warn("Using the static eclipse figures.", error));
})();
