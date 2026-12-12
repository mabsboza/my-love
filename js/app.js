/* =========================================================
   Nuestra historia — interacciones
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const D = DATA;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CAMERA = '<svg viewBox="0 0 24 24"><path d="M3 8h3l2-3h8l2 3h3v11H3z"/><circle cx="12" cy="13" r="4"/></svg>';
  const PALETTES = [
    ["#f4d6d6", "#e8c7b3"], ["#f1dccb", "#d9b8a8"], ["#e9d4e0", "#d6b7c4"],
    ["#f6e3c8", "#e6c7a1"], ["#dfd6ea", "#c9b9d6"], ["#f3d3cf", "#e0a9a9"],
  ];

  // o = { foto, pie, pos, formato: "ancho" | "alto", nota, notaSub }
  function photo(o, i = 0, full = false) {
    if (o.foto) {
      const pos = !full && o.pos ? ` style="object-position:${o.pos}"` : "";
      return `<img src="${o.foto}" alt="${o.pie || ""}" loading="lazy"${pos}>`;
    }
    if (o.nota) return `<div class="ph nota"><b>${o.nota}</b><span>${o.notaSub || ""}</span></div>`;
    const [c1, c2] = PALETTES[i % PALETTES.length];
    return `<div class="ph" style="--c1:${c1};--c2:${c2}">${CAMERA}<span>tu foto aquí</span></div>`;
  }
  function polaroid(o, i, rot, full = false) {
    const fmt = !full && o.formato ? " " + o.formato : "";
    return `<figure class="polaroid${fmt}${o.foto ? " has-photo" : ""}" style="--r:${rot}deg">
      <div class="tape"></div>
      <div class="img">${photo(o, i, full)}</div>
      <figcaption>${o.pie || ""}</figcaption>
    </figure>`;
  }
  const lb = $("#lightbox"), lbIn = $("#lightbox-inner");
  function openLightbox(o, i) {
    lbIn.innerHTML = polaroid(o, i, 0, true);
    lb.classList.add("show");
  }
  lb.addEventListener("click", () => lb.classList.remove("show"));

  /* ---------------- textos base ---------------- */
  $("#env-to").textContent = D.sobre.titulo;
  $("#env-hint").textContent = "toca el sello para abrir";
  $("#env-letter-title").textContent = "Feliz aniversario";
  $("#env-letter-text").innerHTML = `${D.sobre.subtitulo}<br><button class="btn solid enter-btn" id="enter">entrar ♥</button>`;
  $("#name-a").textContent = D.el;
  $("#name-b").textContent = D.ella;
  $("#hero-date").textContent = D.heroFecha;
  $("#hero-intro").textContent = D.carta_inicio;
  $("#signature").textContent = D.el;
  $("#question").textContent = D.pregunta;
  $("#footer-year").textContent = new Date().getFullYear();

  /* =========================================================
     0. SOBRE
     ========================================================= */
  const envelope = $("#envelope");
  const song = $("#song");
  const musicBtn = $("#music-btn");

  if (D.cancion) {
    song.src = D.cancion;
    musicBtn.classList.remove("hidden");
    musicBtn.addEventListener("click", () => (song.paused ? song.play() : song.pause()));
    song.addEventListener("play", () => musicBtn.classList.add("playing"));
    song.addEventListener("pause", () => musicBtn.classList.remove("playing"));
  }

  $("#seal").addEventListener("click", () => {
    envelope.classList.add("open");
    $("#env-hint").style.visibility = "hidden";
    if (D.cancion) song.play().catch(() => {});
  });
  $("#enter").addEventListener("click", (e) => {
    e.stopPropagation();
    $("#envelope-screen").classList.add("gone");
    document.body.classList.remove("locked");
    burstHearts(innerWidth / 2, innerHeight / 2, 60);
  });

  // destellos dorados del sobre
  sparkles($("#intro-sparkles"), 70, ["#e9d4a4", "#f7e3df", "#c9a35b"]);

  /* =========================================================
     1. CORAZONES FLOTANDO (portada)
     ========================================================= */
  (function floatingHearts() {
    const c = $("#hearts-canvas"), ctx = c.getContext("2d");
    let W, H, hearts = [];
    const resize = () => { W = c.width = c.offsetWidth * devicePixelRatio; H = c.height = c.offsetHeight * devicePixelRatio; };
    resize(); addEventListener("resize", resize);
    const spawn = (y) => ({
      x: Math.random() * W, y: y ?? H + 40, s: (6 + Math.random() * 16) * devicePixelRatio,
      v: (.25 + Math.random() * .6) * devicePixelRatio, a: .08 + Math.random() * .35,
      w: Math.random() * Math.PI * 2, hue: Math.random() < .25 ? "201,163,91" : "232,140,160",
    });
    for (let i = 0; i < 38; i++) hearts.push(spawn(Math.random() * H));
    (function loop() {
      ctx.clearRect(0, 0, W, H);
      for (const h of hearts) {
        h.y -= h.v; h.w += .012;
        const x = h.x + Math.sin(h.w) * 25;
        drawHeart(ctx, x, h.y, h.s, `rgba(${h.hue},${h.a})`);
        if (h.y < -40) Object.assign(h, spawn());
      }
      if (!reduced) requestAnimationFrame(loop);
    })();
  })();

  /* =========================================================
     2. CONTADOR
     ========================================================= */
  const start = new Date(D.inicio.anio, D.inicio.mes - 1, D.inicio.dia, D.inicio.hora || 0, D.inicio.minuto || 0);
  function tick() {
    const now = new Date();
    let y = now.getFullYear() - start.getFullYear();
    let mo = now.getMonth() - start.getMonth();
    let anchor = new Date(start);
    if (mo < 0) { y--; mo += 12; }
    anchor.setFullYear(start.getFullYear() + y, start.getMonth() + mo);
    if (anchor > now) { mo--; if (mo < 0) { y--; mo += 12; } anchor = new Date(start); anchor.setFullYear(start.getFullYear() + y, start.getMonth() + mo); }
    let diff = Math.floor((now - anchor) / 1000);
    const d = Math.floor(diff / 86400); diff -= d * 86400;
    const h = Math.floor(diff / 3600); diff -= h * 3600;
    const mi = Math.floor(diff / 60); const s = diff - mi * 60;
    const vals = { y, mo, d, h, mi, s };
    document.querySelectorAll("#counter b").forEach((b) => (b.textContent = vals[b.dataset.k]));

    const totalMin = (now - start) / 60000;
    const beats = Math.round(totalMin * 72).toLocaleString("es-CL");
    const days = Math.floor(totalMin / 1440).toLocaleString("es-CL");
    const known = now.getFullYear() - D.conocidos;
    $("#counter-fun").innerHTML = `Son <b>${days}</b> días siendo tuyo y unos <b>${beats}</b> latidos de mi corazón… todos para ti.<br>Y pensar que te conozco hace <b>${known}</b> años.`;
  }
  tick(); setInterval(tick, 1000);

  /* =========================================================
     3. LÍNEA DE TIEMPO + HILO ROJO
     ========================================================= */
  const timeline = $("#timeline");
  let chapterNum = 0;
  D.capitulos.forEach((c, i) => {
    const art = document.createElement("article");
    art.className = "chapter";
    const fotos = c.fotos || [c];
    const label = c.etiqueta || `Capítulo ${toRoman(++chapterNum)}`;
    art.innerHTML = `
      <span class="ch-knot">♥</span>
      <div class="ch-photo${fotos.length > 1 ? " pair" : ""}">${fotos.map((f, k) => polaroid(f, i + k, (i % 2 ? 4 : -4) * (k ? -1 : 1))).join("")}</div>
      <div class="ch-text">
        <span class="ch-num">${label}</span>
        <div class="ch-date">${c.fecha}</div>
        <h3>${c.titulo}</h3>
        <p>${c.texto}</p>
      </div>`;
    art.querySelectorAll(".polaroid").forEach((el, k) => {
      if (fotos[k].foto) el.addEventListener("click", () => openLightbox(fotos[k], i + k));
    });
    timeline.appendChild(art);
  });

  const threadSvg = $("#thread"), threadPath = $("#thread-path");
  let threadLen = 0;
  function buildThread() {
    const tb = timeline.getBoundingClientRect();
    threadSvg.setAttribute("viewBox", `0 0 ${tb.width} ${tb.height}`);
    const pts = [...timeline.querySelectorAll(".ch-knot")].map((k) => {
      const r = k.getBoundingClientRect();
      return { x: r.left - tb.left + r.width / 2, y: r.top - tb.top + r.height / 2 };
    });
    if (!pts.length) return;
    const amp = tb.width < 700 ? 14 : 140;
    let d = `M ${pts[0].x} ${-40}`;
    let prev = { x: pts[0].x, y: -40 };
    pts.concat([{ x: pts[pts.length - 1].x, y: tb.height + 20 }]).forEach((p, i) => {
      const dy = p.y - prev.y, side = i % 2 ? 1 : -1;
      d += ` C ${prev.x + amp * side} ${prev.y + dy * .35}, ${p.x - amp * side} ${p.y - dy * .35}, ${p.x} ${p.y}`;
      // pequeño rulo en cada nudo, como un hilo de verdad
      if (i < pts.length && tb.width >= 700) d += ` c 22 -6 22 26 0 20 c -16 -5 -8 -26 0 -20`;
      prev = p;
    });
    threadPath.setAttribute("d", d);
    threadLen = threadPath.getTotalLength();
    threadPath.style.strokeDasharray = threadLen;
    drawThread();
  }
  function drawThread() {
    const r = timeline.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .65 - r.top) / r.height));
    threadPath.style.strokeDashoffset = threadLen * (1 - p);
  }
  addEventListener("scroll", drawThread, { passive: true });
  addEventListener("resize", buildThread);
  document.fonts.ready.then(buildThread);
  setTimeout(buildThread, 300);

  /* =========================================================
     4. CONSTELACIÓN
     ========================================================= */
  (function constellation() {
    const svg = $("#constellation"), card = $("#star-card"), prog = $("#sky-progress");
    const NS = "http://www.w3.org/2000/svg";
    const n = D.estrellas.length;
    // puntos sobre la curva de un corazón
    const pts = D.estrellas.map((_, i) => {
      const t = Math.PI + (i / n) * Math.PI * 2;
      const x = 16 * Math.sin(t) ** 3;
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      return { x: 200 + x * 10.5, y: 160 - y * 10.5 };
    });
    svg.innerHTML = `<defs><radialGradient id="starGlow"><stop offset="0" stop-color="#fff" stop-opacity=".95"/>
      <stop offset=".35" stop-color="#f3dca8" stop-opacity=".5"/><stop offset="1" stop-color="#f3dca8" stop-opacity="0"/></radialGradient></defs>`;
    const lines = pts.map((p, i) => {
      const q = pts[(i + 1) % n], l = document.createElementNS(NS, "line");
      Object.entries({ x1: p.x, y1: p.y, x2: q.x, y2: q.y }).forEach(([k, v]) => l.setAttribute(k, v));
      svg.appendChild(l); return l;
    });
    const lit = new Set();
    pts.forEach((p, i) => {
      const g = document.createElementNS(NS, "g");
      g.classList.add("star");
      g.innerHTML = `<circle class="halo" cx="${p.x}" cy="${p.y}" r="16" style="animation-delay:${(i * .37) % 3}s"/>
        <circle class="core" cx="${p.x}" cy="${p.y}" r="3.2"/>
        <circle cx="${p.x}" cy="${p.y}" r="18" fill="transparent"/>`;
      g.addEventListener("click", () => {
        lit.add(i); g.classList.add("on");
        lines.forEach((l, j) => { if (lit.has(j) && lit.has((j + 1) % n)) l.classList.add("on"); });
        card.querySelector("p").textContent = D.estrellas[i];
        card.classList.remove("show"); void card.offsetWidth; card.classList.add("show");
        update();
      });
      svg.appendChild(g);
    });
    function update() {
      if (lit.size === n) {
        svg.classList.add("complete");
        prog.textContent = "todas encendidas · así se ve lo nuestro desde el cielo";
      } else prog.textContent = `${lit.size} de ${n} estrellas encendidas`;
    }
    update();
    sparkles($("#stars-bg"), 160, ["#ffffff", "#f3dca8", "#cfd8ff"], true);
  })();

  /* =========================================================
     5. GALERÍA — fotos sobre la mesa
     ========================================================= */
  (function gallery() {
    const table = $("#photo-table");
    let z = 10;
    function layout() {
      const mobile = innerWidth < 760;
      const cols = mobile ? 2 : 4;
      const W = table.clientWidth, H = table.clientHeight;
      const cw = W / cols, rows = Math.ceil(D.galeria.length / cols), rh = H / rows;
      table.querySelectorAll(".polaroid").forEach((el, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const inRow = Math.min(cols, D.galeria.length - row * cols);
        const w = el.offsetWidth, h = el.offsetHeight;
        const x = (cols - inRow) * cw / 2 + col * cw + (cw - w) / 2 + (Math.random() - .5) * cw * .15;
        const y = row * rh + (rh - h) / 2 + (Math.random() - .5) * rh * .3;
        el.style.left = Math.max(0, Math.min(W - w, x)) + "px";
        el.style.top = Math.max(0, Math.min(H - h, y)) + "px";
      });
    }
    D.galeria.forEach((g, i) => {
      table.insertAdjacentHTML("beforeend", polaroid(g, i + 2, (Math.random() - .5) * 18));
    });
    table.querySelectorAll(".polaroid").forEach((el, i) => {
      let sx, sy, ox, oy, moved = false;
      el.addEventListener("pointerdown", (e) => {
        el.setPointerCapture(e.pointerId);
        sx = e.clientX; sy = e.clientY; ox = el.offsetLeft; oy = el.offsetTop; moved = false;
        el.style.zIndex = ++z;
      });
      el.addEventListener("pointermove", (e) => {
        if (sx == null) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (!moved && Math.hypot(dx, dy) < 6) return;
        moved = true; el.classList.add("dragging");
        el.style.left = ox + dx + "px"; el.style.top = oy + dy + "px";
      });
      el.addEventListener("pointerup", () => {
        sx = null; el.classList.remove("dragging");
        if (!moved) {
          if (D.galeria[i].foto) openLightbox(D.galeria[i], i + 2);
        }
      });
    });
    requestAnimationFrame(layout);
    let lw = innerWidth;
    addEventListener("resize", () => { if (Math.abs(innerWidth - lw) > 80) { lw = innerWidth; layout(); } });
  })();

  /* =========================================================
     6. FRASCO DE RAZONES
     ========================================================= */
  (function jar() {
    const papers = $("#jar-papers"), jarBtn = $("#jar"), note = $("#note");
    const colors = ["#f7c6cf", "#fbe3b5", "#ffffff", "#f2a7b6", "#e9d4a4", "#fcd9d0"];
    for (let i = 0; i < 46; i++) {
      const s = document.createElement("span");
      s.style.left = 6 + Math.random() * 80 + "%";
      s.style.bottom = Math.pow(Math.random(), 1.6) * 88 + "%";
      s.style.background = colors[i % colors.length];
      s.style.transform = `rotate(${Math.random() * 360}deg)`;
      papers.appendChild(s);
    }
    let bag = [], count = 0;
    jarBtn.addEventListener("click", () => {
      if (!bag.length) bag = shuffle([...D.razones.keys()]);
      const i = bag.pop(); count++;
      jarBtn.classList.remove("shake"); void jarBtn.offsetWidth; jarBtn.classList.add("shake");
      $("#note-num").textContent = `razón nº ${i + 1}`;
      $("#note-text").textContent = D.razones[i];
      note.classList.remove("pop"); void note.offsetWidth; note.classList.add("pop");
      const r = jarBtn.getBoundingClientRect();
      burstHearts(r.left + r.width / 2, r.top + 20, 14);
    });
  })();

  /* =========================================================
     7. VALES DE AMOR
     ========================================================= */
  (function coupons() {
    const ICONS = {
      cena: '<path d="M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 0-3 3-3 7s1 4 3 4v7"/>',
      masaje: '<path d="M12 21s-7-4.3-9-8.8C1.6 9 3.6 5.5 7 5.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.4 0 5.4 3.5 4 6.7C19 16.7 12 21 12 21z"/>',
      peli: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 5l-2 4M14 5l-2 4M20 5l-2 4"/>',
      sol: '<path d="M4 15h13v1a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 16h1.5a2.5 2.5 0 0 0 0-5H17M8 4c-1 1.5 1 2.5 0 4M12 4c-1 1.5 1 2.5 0 4"/>',
      platos: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M18 4l2-1M19 7l2 .5"/>',
      corona: '<path d="M3 18h18M4 18L3 8l5 4 4-7 4 7 5-4-1 10"/><circle cx="12" cy="4" r=".6"/>',
      libro: '<path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5c-3-.5-6 0-8 1.5zM12 6v14.5"/>',
      paseo: '<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    };
    const KEY = "vales-canjeados";
    const used = JSON.parse(localStorage.getItem(KEY) || "{}");
    const wrap = $("#coupons");
    D.cupones.forEach((c, i) => {
      const b = document.createElement("button");
      b.className = "coupon reveal" + (used[i] ? " used" : "");
      b.innerHTML = `
        <div class="coupon-stub"><svg viewBox="0 0 24 24">${ICONS[c.icono] || ICONS.masaje}</svg></div>
        <div class="coupon-main">
          <div class="kicker">vale por</div>
          <h4>${c.titulo}</h4>
          <p>${c.detalle}</p>
          <div class="cta">toca para canjear →</div>
          <div class="stamp">CANJEADO<small>${used[i] || ""}</small></div>
        </div>`;
      b.addEventListener("click", () => {
        if (used[i]) {
          if (!confirm("¿Quieres reactivar este vale?")) return;
          delete used[i]; b.classList.remove("used");
        } else {
          used[i] = new Date().toLocaleDateString("es-CL");
          b.querySelector(".stamp small").textContent = used[i];
          b.classList.add("used");
          const r = b.getBoundingClientRect();
          burstHearts(r.left + r.width / 2, r.top + r.height / 2, 24);
          toast(`Vale canjeado. Muéstrale esta pantalla a ${D.el} 😉`);
        }
        localStorage.setItem(KEY, JSON.stringify(used));
      });
      wrap.appendChild(b);
    });
  })();

  /* =========================================================
     8. CARTA (máquina de escribir)
     ========================================================= */
  (function letter() {
    const el = $("#typed");
    let started = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true; io.disconnect();
      const text = D.carta_final;
      let i = 0;
      // tocar la carta la termina de golpe
      el.closest(".paper").addEventListener("click", () => { i = text.length - 1; });
      const cursor = '<span class="cursor"></span>';
      (function type() {
        i++;
        el.innerHTML = escapeHtml(text.slice(0, i)) + cursor;
        if (i < text.length) {
          const ch = text[i - 1];
          setTimeout(type, reduced ? 0 : ch === "\n" ? 320 : ".,:…".includes(ch) ? 180 : 18 + Math.random() * 22);
        } else {
          setTimeout(() => $("#signature").classList.add("show"), 400);
        }
      })();
    }, { threshold: .4 });
    io.observe(el);
  })();

  /* =========================================================
     9. LA PREGUNTA
     ========================================================= */
  (function question() {
    const yes = $("#yes"), no = $("#no");
    const lines = ["No", "¿Segura?", "Piénsalo bien…", "Error 404", "No te creo", "Inténtalo otra vez", "jajaja no", "Ese botón no funciona"];
    let n = 0, scale = 1;
    function flee() {
      n++;
      no.textContent = lines[n % lines.length];
      no.classList.add("running");
      const pad = 40;
      no.style.left = pad + Math.random() * (innerWidth - no.offsetWidth - pad * 2) + "px";
      no.style.top = pad + Math.random() * (innerHeight - no.offsetHeight - pad * 2) + "px";
      scale = Math.min(scale + .12, 1.8);
      yes.style.transform = `scale(${scale})`;
    }
    no.addEventListener("pointerenter", flee);
    no.addEventListener("click", (e) => { e.preventDefault(); flee(); });
    yes.addEventListener("click", () => {
      no.remove();
      $("#answers").style.display = "none";
      $("#final").classList.add("show");
      const fire = (k) => setTimeout(() => burstHearts(innerWidth * (.2 + Math.random() * .6), innerHeight * (.3 + Math.random() * .4), 50), k * 350);
      for (let k = 0; k < 6; k++) fire(k);
    });
  })();

  /* =========================================================
     Reveal on scroll
     ========================================================= */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .2 });
  document.querySelectorAll(".reveal, .chapter").forEach((el) => io.observe(el));

  /* =========================================================
     Utilidades
     ========================================================= */
  function drawHeart(ctx, x, y, s, color) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 20, s / 20);
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-10, -2, -8, -12, 0, -6);
    ctx.bezierCurveTo(8, -12, 10, -2, 0, 6);
    ctx.fillStyle = color; ctx.fill(); ctx.restore();
  }

  function sparkles(c, count, colors, twinkleOnly) {
    const ctx = c.getContext("2d");
    let W, H;
    const resize = () => { W = c.width = c.offsetWidth * devicePixelRatio; H = c.height = c.offsetHeight * devicePixelRatio; };
    resize(); addEventListener("resize", resize);
    const ps = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: (.4 + Math.random() * 1.6) * devicePixelRatio,
      p: Math.random() * Math.PI * 2, sp: .01 + Math.random() * .03,
      vy: twinkleOnly ? 0 : -(.0002 + Math.random() * .0006), c: colors[Math.floor(Math.random() * colors.length)],
    }));
    (function loop() {
      if (!c.closest(".gone")) {
        ctx.clearRect(0, 0, W, H);
        for (const s of ps) {
          s.p += s.sp; s.y += s.vy; if (s.y < -.02) s.y = 1.02;
          ctx.globalAlpha = .25 + (Math.sin(s.p) + 1) * .375;
          ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (!reduced) requestAnimationFrame(loop);
    })();
  }

  // explosión de corazones
  const bc = $("#burst"), bctx = bc.getContext("2d");
  let parts = [], running = false;
  const bResize = () => { bc.width = innerWidth * devicePixelRatio; bc.height = innerHeight * devicePixelRatio; };
  bResize(); addEventListener("resize", bResize);
  function burstHearts(x, y, count) {
    if (reduced) return;
    const cols = ["#c8102e", "#e8a5b3", "#c94f6d", "#e9d4a4", "#ff8fa3"];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 7;
      parts.push({ x: x * devicePixelRatio, y: y * devicePixelRatio, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4,
        s: (8 + Math.random() * 14) * devicePixelRatio, life: 1, c: cols[i % cols.length], rot: Math.random() });
    }
    if (!running) { running = true; requestAnimationFrame(bLoop); }
  }
  function bLoop() {
    bctx.clearRect(0, 0, bc.width, bc.height);
    parts = parts.filter((p) => p.life > 0);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += .18; p.vx *= .985; p.life -= .012;
      bctx.globalAlpha = Math.max(0, p.life);
      drawHeart(bctx, p.x, p.y, p.s, p.c);
    }
    bctx.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(bLoop); else running = false;
  }

  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3200);
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function toRoman(n) { return ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][n - 1] || n; }
  function escapeHtml(s) { return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])); }
})();
