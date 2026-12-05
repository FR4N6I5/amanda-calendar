(function () {
  const C = window.CALENDARIO;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);
  const VISTA_PREVIA = params.get("vista") === "todo";

  // ----- Fecha "de hoy" (se puede simular con ?hoy=2026-12-05) -----
  function hoy() {
    const h = params.get("hoy");
    if (h) { const [y, m, d] = h.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d, 18)); } // mediodía CT
    return new Date();
  }
  // Cada puerta se abre a las 12:00 AM hora del Centro (Houston, CT = UTC-6 en diciembre),
  // sin importar en qué zona horaria esté el teléfono de ella.
  function fechaDia(n) { return new Date(Date.UTC(C.anio, (C.mes || 12) - 1, n, 6, 0, 0)); }
  function desbloqueado(n) { return VISTA_PREVIA || hoy() >= fechaDia(n); }

  // ----- Recordar puertas abiertas en este teléfono -----
  const TOTAL = C.dias.length || 31;
  const KEY = "adviento-" + C.para + "-" + C.anio;
  let abiertas = [];
  try { abiertas = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}
  function marcar(n) {
    if (!abiertas.includes(n)) abiertas.push(n);
    try { localStorage.setItem(KEY, JSON.stringify(abiertas)); } catch (e) {}
  }

  // ----- Textos -----
  document.title = "Para " + C.para + " ❤️ Calendario de Adviento";
  $("#titPara").textContent = C.para;

  // ----- Iconos -----
  const P = {
    corazon: '<path d="M12 21s-7.5-4.6-9.6-9.2C1 8.6 3 5 6.5 5c2 0 3.5 1.2 5.5 3.3C14 6.2 15.5 5 17.5 5 21 5 23 8.6 21.6 11.8 19.5 16.4 12 21 12 21z"/>',
    carta: '<path d="M3 6h18v12H3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="2"/>',
    foto: '<rect x="3" y="6" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12.5" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 6l1.5-2h5L16 6"/>',
    voz: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2"/>',
    cancion: '<path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="17.5" cy="16" r="2.8"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
    vale: '<path d="M3 7h18v3a2 2 0 000 4v3H3v-3a2 2 0 000-4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v10" stroke="currentColor" stroke-width="2" stroke-dasharray="2 2"/>',
    experiencia: '<path d="M10 3a2 2 0 014 0v2h4a1 1 0 011 1v4h-1.5a2 2 0 000 4H19v4a1 1 0 01-1 1h-4v-1.5a2 2 0 00-4 0V20H6a1 1 0 01-1-1v-4h1.5a2 2 0 000-4H5V6a1 1 0 011-1h4z"/>',
    plan: '<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.2l7.1-.6z"/>'
  };
  const ico = (t, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor">${P[t] || P.corazon}</svg>`;
  const LAZO = '<svg class="lazo" viewBox="0 0 40 22"><path d="M20 11C14 1 3 2 4 9s10 4 16 2zM20 11c6-10 17-9 16-2s-10 4-16 2z" fill="#f2d48f" stroke="#b8893a" stroke-width="1"/><circle cx="20" cy="11" r="3.2" fill="#d6a955"/></svg>';
  const CANDADO = '<svg class="candado" viewBox="0 0 24 24" fill="#fff"><path d="M7 10V7a5 5 0 0110 0v3h1a1 1 0 011 1v10a1 1 0 01-1 1H6a1 1 0 01-1-1V11a1 1 0 011-1zm2 0h6V7a3 3 0 00-6 0z"/></svg>';

  // =========================================================
  //  CASTILLO: salas, puertas y regalos
  // =========================================================
  const SALAS = [
    { id: "rosas", nombre: "El Ala Izquierda", puertas: [
      { n: 18, x: 148, y: 470, w: 104, h: 230, grande: "rosas", cinta: "NUESTRO DÍA" },
      { n: 13, x: 60, y: 290, w: 34, h: 55 }, { n: 1, x: 40, y: 400, w: 40, h: 65 }, { n: 21, x: 20, y: 515, w: 46, h: 75 },
      { n: 4, x: 306, y: 290, w: 34, h: 55 }, { n: 28, x: 320, y: 400, w: 40, h: 65 }, { n: 17, x: 334, y: 515, w: 46, h: 75 }
    ] },
    { id: "salon", nombre: "El Gran Salón", puertas: [
      { n: 31, x: 156, y: 118, w: 88, h: 128, grande: "gran", cinta: "EL GRAN DÍA" },
      { n: 12, x: 12, y: 180, w: 34, h: 66 }, { n: 27, x: 54, y: 180, w: 34, h: 66 }, { n: 7, x: 96, y: 180, w: 34, h: 66 },
      { n: 20, x: 266, y: 180, w: 34, h: 66 }, { n: 9, x: 308, y: 180, w: 34, h: 66 }, { n: 29, x: 350, y: 180, w: 34, h: 66 },
      // piso de abajo: 5 puertas por lado siguiendo la escalera
      { n: 5, x: 72, y: 298, w: 34, h: 54 }, { n: 6, x: 58, y: 374, w: 38, h: 62 }, { n: 22, x: 41, y: 458, w: 44, h: 70 }, { n: 14, x: 25, y: 550, w: 48, h: 78 }, { n: 26, x: 6, y: 650, w: 54, h: 88 },
      { n: 16, x: 294, y: 298, w: 34, h: 54 }, { n: 10, x: 304, y: 374, w: 38, h: 62 }, { n: 11, x: 315, y: 458, w: 44, h: 70 }, { n: 30, x: 327, y: 550, w: 48, h: 78 }, { n: 8, x: 340, y: 650, w: 54, h: 88 }
    ] },
    { id: "navidad", nombre: "El Ala Derecha", puertas: [
      { n: 24, x: 148, y: 470, w: 104, h: 230, grande: "navidad", cinta: "NOCHEBUENA" },
      { n: 2, x: 60, y: 290, w: 34, h: 55 }, { n: 25, x: 40, y: 400, w: 40, h: 65 }, { n: 23, x: 20, y: 515, w: 46, h: 75 },
      { n: 19, x: 306, y: 290, w: 34, h: 55 }, { n: 3, x: 320, y: 400, w: 40, h: 65 }, { n: 15, x: 334, y: 515, w: 46, h: 75 }
    ] }
  ];
  const salaDe = (n) => SALAS.findIndex((s) => s.puertas.some((p) => p.n === n));
  function diaDeHoy() { let d = 0; for (let n = 1; n <= TOTAL; n++) if (hoy() >= fechaDia(n)) d = n; return d; }

  // arco de adornos alrededor de una puerta grande (rosas, nieve, luces)
  function arco(cuantos, fn) {
    let h = "";
    for (let i = 0; i < cuantos; i++) {
      const t = i / (cuantos - 1);
      let x, y;
      if (t < .25) { x = 4; y = 96 - (t / .25) * 64; }
      else if (t > .75) { x = 96; y = 32 + ((t - .75) / .25) * 64; }
      else { const a = Math.PI * (1 - (t - .25) / .5); x = 50 + 46 * Math.cos(a); y = 32 - 28 * Math.sin(a); }
      h += fn(x, y, i);
    }
    return h;
  }
  function decoracion(tipo) {
    if (tipo === "rosas") {
      const col = ["#e2566a", "#f2a3b3", "#c3142f", "#f7c6d3"];
      return `<span class="deco-rosas">${arco(30, (x, y, i) =>
        `<i style="position:absolute;left:${x}%;top:${y}%;width:${i % 2 ? 2.2 : 3}cqw;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 40% 35%,#fff6 0 18%,${col[i % 4]} 20%);box-shadow:0 1px 2px #0006"></i>` +
        (i % 3 === 0 ? `<i style="position:absolute;left:${x + (x < 50 ? -2 : 2)}%;top:${y + 2}%;width:2.2cqw;height:1.2cqw;border-radius:50% 0;background:#4d7a45;transform:translate(-50%,-50%) rotate(${x < 50 ? -30 : 30}deg)"></i>` : "")
      )}</span>`;
    }
    if (tipo === "navidad") {
      const col = ["#ffe9a8", "#ff8f9e", "#9fe0ff", "#b5f5b0"];
      return `<span class="deco-navidad">${arco(26, (x, y, i) =>
        `<i class="titila" style="position:absolute;left:${x}%;top:${y}%;width:1.4cqw;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:${col[i % 4]};box-shadow:0 0 6px 2px ${col[i % 4]};animation-delay:-${(i % 5) * .35}s"></i>`
      )}
        <i style="position:absolute;left:50%;top:9%;width:20cqw;aspect-ratio:2.4;border-radius:50%;transform:translateX(-50%);background:radial-gradient(60% 70% at 50% 30%,#fff,#eef3f7);box-shadow:0 2px 4px #0004"></i>
        <svg viewBox="0 0 60 60" style="position:absolute;left:50%;top:30%;width:15cqw;transform:translateX(-50%);filter:drop-shadow(0 3px 4px #0007)"><circle cx="30" cy="30" r="20" fill="none" stroke="#2f5a34" stroke-width="10"/><circle cx="30" cy="30" r="20" fill="none" stroke="#4f8a55" stroke-width="4" stroke-dasharray="3 5"/>
          <circle cx="16" cy="22" r="2.6" fill="#d8283f"/><circle cx="44" cy="20" r="2.6" fill="#d8283f"/><circle cx="12" cy="38" r="2.6" fill="#e0bb6c"/><circle cx="47" cy="40" r="2.6" fill="#d8283f"/>
          <path d="M30 48 L21 59 M30 48 L39 59" stroke="#c3142f" stroke-width="4" stroke-linecap="round"/><path d="M30 48 Q19 39 20 50 Q23 54 30 48 Q41 39 40 50 Q37 54 30 48Z" fill="#c3142f"/></svg></span>`;
    }
    return "";
  }
  const CANDADO2 = '<svg class="candado" viewBox="0 0 24 24" fill="#f6dfa4"><path d="M7 10V7a5 5 0 0110 0v3h1a1 1 0 011 1v10a1 1 0 01-1 1H6a1 1 0 01-1-1V11a1 1 0 011-1zm2 0h6V7a3 3 0 00-6 0z"/></svg>';
  function htmlPuerta(p) {
    const libre = desbloqueado(p.n), esHoy = libre && p.n === diaDeHoy() && !VISTA_PREVIA, vista = abiertas.includes(p.n) && libre;
    const cls = ["pc", libre ? "libre" : "cerrada", esHoy ? "hoy" : "", vista ? "vista" : "", p.grande ? "grande " + p.grande : ""].join(" ");
    const hojas = p.grande
      ? `<span class="hojaI"><span class="hierro" style="top:30%"></span><span class="hierro" style="top:72%"></span><span class="aro"></span></span>
         <span class="hojaD"><span class="hierro" style="top:30%"></span><span class="hierro" style="top:72%"></span><span class="aro"></span></span>`
      : "";
    const chispas = esHoy ? [[-30, 10], [118, 22], [-24, 70], [122, 78], [50, -40]].map(([x, y], i) => `<span class="chispa" style="left:${x}%;top:${y}%;animation-delay:${i * .4}s">✦</span>`).join("") : "";
    return `<button class="${cls}" data-n="${p.n}" style="--x:${p.x};--y:${p.y};--w:${p.w};--h:${p.h}" aria-label="Día ${p.n}${libre ? "" : " (cerrada)"}">
      <span class="marco"></span><span class="hueco"></span>
      <span class="hoja"><i class="a"></i><i class="b"></i><b></b></span>${hojas}
      ${p.grande ? decoracion(p.grande) : ""}
      ${p.cinta ? `<span class="cintaTxt">${p.cinta}</span>` : ""}
      <span class="umbral"></span><span class="placa">${p.n}</span>${CANDADO2}
      ${esHoy ? `<span class="luzSuelo"></span>${chispas}<span class="hoyTxt">HOY</span>` : ""}
    </button>`;
  }

  // regalos bajo el árbol: uno por cada puerta que ya abrió
  const HUECOS = (() => {
    const h = [];
    [[746, 9, 128, 272, 20], [762, 10, 112, 288, 23], [780, 12, 96, 304, 26]].forEach(([y, k, x0, x1, t]) => {
      for (let i = 0; i < k; i++) h.push({ x: x0 + (x1 - x0) * (i / (k - 1)), y, t });
    });
    // se van llenando desde el centro hacia afuera, intercalando filas
    return h.sort((a, b) => (Math.abs(a.x - 200) + (a.y - 746) * 1.2) - (Math.abs(b.x - 200) + (b.y - 746) * 1.2));
  })();
  const PAPELES = [["#c3142f", "#f6c443"], ["#fbf3e2", "#c3142f"], ["#f2b8c8", "#d4a650"], ["#2f6a45", "#f6c443"], ["#d4a650", "#8e0d22"], ["#8e0d22", "#f6dfa4"], ["#ffffff", "#2f6a45"]];
  function svgRegalo(n) {
    const [c, l] = PAPELES[n % PAPELES.length];
    return `<svg viewBox="0 0 40 40"><rect x="3" y="15" width="34" height="23" rx="2.5" fill="${c}"/><rect x="2" y="10" width="36" height="7" rx="2" fill="${c}" style="filter:brightness(1.08)"/>
      <rect x="17" y="10" width="6" height="28" fill="${l}"/><path d="M20 10 Q11 1 10 7 Q11 11 20 10 Q29 1 30 7 Q29 11 20 10Z" fill="${l}"/><rect x="3" y="17" width="34" height="2" fill="#0002"/></svg>`;
  }
  function htmlRegalos(nuevo) {
    const lista = abiertas.filter((n) => desbloqueado(n)).sort((a, b) => a - b);
    return `<div class="regalos">${lista.map((n, i) => {
      const s = HUECOS[i % HUECOS.length];
      return `<button class="regalo-a${n === nuevo ? " nuevo" : ""}" data-regalo="${n}" aria-label="Regalo del día ${n}"
        style="left:${(s.x - s.t / 2) / 4}%;top:${(s.y - s.t) / 8.6}%;width:${s.t / 4}%;aspect-ratio:1;z-index:${Math.round(s.y)}">${svgRegalo(n)}<span class="etq">Día ${n}</span></button>`;
    }).join("")}</div>
    <div class="contador-regalos">${lista.length ? `🎁 ${lista.length}` : ""}</div>`;
  }

  let salaActual = 1;
  try { const g = sessionStorage.getItem(KEY + "-sala"); if (g !== null) salaActual = +g; } catch (e) {}
  const pista = $("#pista");
  function construir(nuevo) {
    const hoyN = diaDeHoy(), salaHoy = hoyN ? salaDe(hoyN) : -1;
    pista.innerHTML = SALAS.map((sala, i) => {
      let fl = "";
      const flecha = (lado, destino, texto) => `<button class="flecha ${lado}${!VISTA_PREVIA && destino === salaHoy && hoyN && !abiertas.includes(hoyN) ? " hoyAqui" : ""}" data-ir="${destino}">${lado === "izq" ? `<span class="ar">‹</span>${texto}` : `${texto}<span class="ar">›</span>`}</button>`;
      if (sala.id === "salon") fl = flecha("izq", 0, "Ala Izquierda") + flecha("der", 2, "Ala Derecha");
      if (sala.id === "rosas") fl = flecha("der", 1, "Gran Salón");
      if (sala.id === "navidad") fl = flecha("izq", 1, "Gran Salón");
      return `<section class="sala" data-sala="${sala.id}">
        ${sala.id === "salon" ? ESCENAS.salon() : ESCENAS.ala(sala.id)}
        ${sala.puertas.map(htmlPuerta).join("")}
        ${sala.id === "salon" ? htmlRegalos(nuevo) : ""}
        ${fl}</section>`;
    }).join("");
    irSala(salaActual, true);
    contador();
  }
  function irSala(i, sinAnim) {
    salaActual = i;
    if (sinAnim) { pista.style.transition = "none"; requestAnimationFrame(() => (pista.style.transition = "")); }
    pista.style.transform = `translateX(${-i * 100}%)`;
    const l = $("#lugar"); l.style.opacity = 0; setTimeout(() => { l.textContent = SALAS[i].nombre; l.style.opacity = 1; }, sinAnim ? 0 : 350);
    try { sessionStorage.setItem(KEY + "-sala", i); } catch (e) {}
  }
  pista.addEventListener("click", (e) => {
    const f = e.target.closest(".flecha");
    if (f) { irSala(+f.dataset.ir); const c = $("#castillo"); if (c.getBoundingClientRect().top < 0) window.scrollTo({ top: window.scrollY + c.getBoundingClientRect().top - 12, behavior: "smooth" }); return; }
    const g = e.target.closest(".regalo-a");
    if (g) { entrar(+g.dataset.regalo, null); return; }
    const p = e.target.closest(".pc");
    if (p) entrar(+p.dataset.n, p);
  });
  // con el dedo encima: se entreabre
  pista.addEventListener("pointerdown", (e) => { const p = e.target.closest(".pc.libre"); if (p && e.pointerType !== "mouse") p.classList.add("ajar"); });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => pista.addEventListener(ev, () => setTimeout(() => document.querySelectorAll(".pc.ajar").forEach((p) => p.classList.remove("ajar")), 350), true));

  // ----- Contador para la siguiente puerta -----
  function contador() {
    const ahora = hoy();
    let sig = null;
    for (let n = 1; n <= TOTAL; n++) if (!desbloqueado(n)) { sig = n; break; }
    const el = $("#cuenta");
    if (VISTA_PREVIA) { el.innerHTML = "<b>Vista previa</b> · todas las puertas abiertas"; return; }
    if (!sig) { el.innerHTML = "Todas las puertas están abiertas ❤️"; return; }
    const ms = fechaDia(sig) - ahora;
    const h = Math.floor(ms / 36e5), m = Math.floor((ms % 36e5) / 6e4);
    el.innerHTML = sig === 1 && ms > 864e5
      ? `La primera puerta se abre el <b>1 de diciembre</b>`
      : `Siguiente carta en <b>${h}h ${m}m</b>`;
  }
  setInterval(() => { contador(); }, 30000);

  // =========================================================
  //  ENTRAR POR UNA PUERTA → otro mundo
  // =========================================================
  const meses = ["", "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const luzT = $("#luzT"), mundo = $("#mundo"), salida = $("#salida");
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  let ocupado = false, actual = null;
  const anim = (el, kf, op) => el.animate(kf, Object.assign({ fill: "forwards" }, op)).finished;
  function puntoLuz(el) {
    const r = el.getBoundingClientRect();
    luzT.style.setProperty("--lx", ((r.left + r.width / 2) / innerWidth * 100) + "%");
    luzT.style.setProperty("--ly", ((r.top + r.height * .55) / innerHeight * 100) + "%");
  }
  function zoomEn(puerta) {
    const sala = puerta.closest(".sala"), r = puerta.getBoundingClientRect(), sr = sala.getBoundingClientRect();
    sala.style.transformOrigin = `${(r.left + r.width / 2 - sr.left) / sr.width * 100}% ${(r.top + r.height * .55 - sr.top) / sr.height * 100}%`;
    return sala;
  }
  async function entrar(n, puerta) {
    if (ocupado) return;
    if (!desbloqueado(n)) {
      if (puerta) { puerta.classList.remove("tiembla"); void puerta.offsetWidth; puerta.classList.add("tiembla"); }
      cartel(n); return;
    }
    ocupado = true;
    const d = C.dias.find((x) => x.dia === n) || { dia: n, tipo: "carta", titulo: "Día " + n, texto: "" };
    const nuevo = !abiertas.includes(n);
    marcar(n);
    luzT.style.transition = "none";
    if (puerta) {
      // Paso 1: la puerta se abre y sale luz
      puerta.classList.remove("ajar", "hoy"); puerta.classList.add("entrando");
      puntoLuz(puerta);
      await espera(500);
      // la cámara se acerca y nos metemos en la luz
      const sala = zoomEn(puerta);
      anim(luzT, [{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: 1 }], { duration: 1400, easing: "ease-in" });
      await anim(sala, [{ transform: "scale(1)" }, { transform: "scale(7)" }], { duration: 1400, easing: "cubic-bezier(.55,0,.8,.35)" });
      actual = { n, sala, puerta, nuevo };
    } else {
      luzT.style.setProperty("--lx", "50%"); luzT.style.setProperty("--ly", "70%");
      await anim(luzT, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-in" });
      actual = { n, sala: null, puerta: null, nuevo };
    }
    // Paso 2: otro mundo
    if (d.tipo === "experiencia" && d.archivo) {
      try { sessionStorage.setItem(KEY + "-volver", String(n)); sessionStorage.setItem(KEY + "-sala", String(salaActual)); } catch (e) {}
      location.href = d.archivo + (VISTA_PREVIA ? "?vista=todo" : "");
      return;
    }
    abrirMundo(d);
    await anim(luzT, [{ opacity: 1 }, { opacity: 0 }], { duration: 1000, easing: "ease-out" });
    setTimeout(() => salida.classList.add("ver"), 2200);
    ocupado = false;
  }

  const TEMAS = {
    carta: ["#6b1426", "#3d0b16", "#1a0408", "#8e0d2266", "#ffd98a"],
    foto: ["#5a3a2e", "#2e1c16", "#140b08", "#c9a14f55", "#ffe2b0"],
    voz: ["#3a1d4a", "#21102c", "#0f0716", "#b07ad655", "#f2c6ff"],
    cancion: ["#3a1d4a", "#21102c", "#0f0716", "#b07ad655", "#f2c6ff"],
    video: ["#1d2e4a", "#111c2e", "#070c16", "#7aa6d655", "#cfe6ff"],
    vale: ["#7a5a1e", "#3d2c0c", "#1a1205", "#e0bb6c55", "#ffe7a3"],
    plan: ["#1f4a35", "#12291d", "#07140d", "#e0bb6c55", "#fff1b8"]
  };
  function abrirMundo(d) {
    const t = TEMAS[d.tipo] || TEMAS.carta;
    let nieve = "", bokeh = "";
    for (let i = 0; i < 26; i++) nieve += `<span class="nieve" style="left:${Math.random() * 100}%;top:${-Math.random() * 20}%;width:${2 + Math.random() * 3}px;height:${2 + Math.random() * 3}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:-${Math.random() * 10}s;opacity:${.4 + Math.random() * .5}"></span>`;
    for (let i = 0; i < 12; i++) { const s = 40 + Math.random() * 110; bokeh += `<span class="bokeh" style="--b:${t[4]};left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${4 + Math.random() * 5}s;animation-delay:-${Math.random() * 5}s"></span>`; }
    mundo.style.cssText = `--m1:${t[0]};--m2:${t[1]};--m3:${t[2]};--m4:${t[3]}`;
    mundo.innerHTML = `<div class="m-fondo"><div class="pared"></div><div class="ventanal">${nieve}</div>${bokeh}<div class="suelo"></div>
        <span class="vela" style="left:8%"></span><span class="vela" style="left:15%;height:30px"></span><span class="vela" style="right:9%"></span><span class="vela" style="right:16%;height:34px"></span></div>
      <div class="m-contenido">
        <div class="m-dia">DÍA ${d.dia} · ${d.dia} DE ${meses[C.mes || 12].toUpperCase()}</div>
        <h2>${esc(d.titulo)}</h2>
        <div class="m-objeto">${contenido(d)}</div>
      </div>`;
    mundo.classList.add("ver"); mundo.scrollTop = 0;
    document.documentElement.classList.add("bloqueo-scroll");
    activarReproductores();
  }
  async function salir() {
    if (ocupado || !actual) return;
    ocupado = true;
    salida.classList.remove("ver");
    mundo.querySelectorAll("audio,video").forEach((a) => a.pause());
    await anim(luzT, [{ opacity: 0 }, { opacity: 1 }], { duration: 550, easing: "ease-in" });
    mundo.classList.remove("ver"); mundo.innerHTML = "";
    document.documentElement.classList.remove("bloqueo-scroll");
    await volverAlCastillo(actual);
  }
  async function volverAlCastillo(a) {
    // reconstruye el castillo (para el regalo nuevo) y se aleja de la puerta mientras se cierra
    construir(a.nuevo ? a.n : null);
    pieFinal();
    const puerta = document.querySelector(`.pc[data-n="${a.n}"]`);
    if (puerta && salaDe(a.n) === salaActual) {
      puerta.classList.add("entrando");
      const sala = zoomEn(puerta);
      sala.animate([{ transform: "scale(7)" }, { transform: "scale(7)" }], { duration: 1, fill: "forwards" });
      puntoLuz(puerta);
      anim(luzT, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: "ease-out" });
      setTimeout(() => puerta.classList.remove("entrando"), 500);
      await anim(sala, [{ transform: "scale(7)" }, { transform: "scale(1)" }], { duration: 1300, easing: "cubic-bezier(.2,.65,.3,1)" });
      sala.getAnimations().forEach((x) => x.cancel());
    } else {
      await anim(luzT, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: "ease-out" });
    }
    luzT.getAnimations().forEach((x) => x.cancel());
    actual = null; ocupado = false;
  }
  salida.addEventListener("click", salir);

  // al volver de una página especial (día 3, día 4…), salir por su puerta
  function retorno() {
    let n = null;
    try { n = sessionStorage.getItem(KEY + "-volver"); sessionStorage.removeItem(KEY + "-volver"); } catch (e) {}
    if (!n) return;
    n = +n; const i = salaDe(n); if (i >= 0 && i !== salaActual) { irSala(i, true); }
    luzT.style.opacity = 1; ocupado = true;
    requestAnimationFrame(() => requestAnimationFrame(async () => {
      const puerta = document.querySelector(`.pc[data-n="${n}"]`);
      if (puerta) puerta.scrollIntoView({ block: "center" });
      luzT.style.opacity = "";
      luzT.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1, fill: "forwards" });
      await volverAlCastillo({ n, nuevo: false });
    }));
  }

  function embed(url) {
    if (!url) return "";
    let m;
    if ((m = url.match(/open\.spotify\.com\/(?:intl-\w+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/)))
      return `<iframe class="embed" height="152" src="https://open.spotify.com/embed/${m[1]}/${m[2]}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{6,})/)))
      return `<iframe class="embed" style="aspect-ratio:16/9" src="https://www.youtube.com/embed/${m[1]}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    return `<a class="btn-oro" href="${esc(url)}" target="_blank" rel="noopener">Abrir enlace ↗</a>`;
  }
  function reproductor(src, etiqueta) {
    const barras = Array.from({ length: 34 }, () => `<span style="height:${20 + Math.random() * 80}%"></span>`).join("");
    return `<div class="reproductor" data-src="${esc(src)}"><button aria-label="Reproducir">▶</button>
      <div style="flex:1"><div class="ondas">${barras}</div><div style="font-size:11px;opacity:.7;margin-top:2px">${esc(etiqueta)}</div></div>
      <span class="tiempo">0:00</span><audio preload="metadata" src="${esc(src)}"></audio></div>`;
  }
  function contenido(d) {
    const txt = d.texto ? `<p class="txt">${esc(d.texto)}</p>` : "";
    switch (d.tipo) {
      case "foto":
        return `<div class="polaroid">${d.archivo ? `<img src="${esc(d.archivo)}" alt="">` : `<div class="vacio">Aquí va una foto de ustedes 📸<br>(súbela a /media)</div>`}
          <div class="pie-foto">Tú y yo ❤</div></div>${txt}`;
      case "voz":
        return (d.archivo ? reproductor(d.archivo, "Nota de voz de " + C.de) : `<p class="aviso">Falta subir la nota de voz 🎙️</p>`) + txt;
      case "cancion":
        return `<div class="vinilo" id="vinilo"><div class="centro">${ico("corazon", 24)}</div></div>` +
          (d.archivo ? reproductor(d.archivo, "Nuestra canción") : embed(d.enlace) || `<p class="aviso">Falta el enlace de la canción 🎵</p>`) + txt;
      case "video":
        return (d.archivo ? `<video class="vid" src="${esc(d.archivo)}" controls playsinline></video>` : embed(d.enlace) || `<p class="aviso">Falta subir el video 🎬</p>`) + txt;
      case "vale":
        return `<div class="vale"><div class="t">${esc(d.titulo)}</div>${d.texto ? `<div class="s">${esc(d.texto)}</div>` : ""}<div class="sello2">Válido para ${esc(C.para)} · sin caducidad</div></div>`;
      case "experiencia":
        return `<div class="vale"><div style="color:var(--oro);margin-bottom:10px">${ico("experiencia", 34)}</div><div class="s" style="font-size:16px;white-space:pre-line">${esc(d.texto)}</div>
          <a class="btn-oro" href="${esc(d.archivo)}${VISTA_PREVIA ? "?vista=todo" : ""}">${esc(d.boton || "Abrir")}</a></div>`;
      case "plan":
        return `<div class="vale"><div style="color:var(--oro);margin-bottom:8px">${ico("plan", 30)}</div><div class="s" style="font-size:16px">${esc(d.texto)}</div></div>`;
      default:
        return `<div class="carta">${esc(d.texto)}</div>` +
          (d.imagen ? (d.enlace ? `<a class="foto-final" href="${esc(d.enlace)}" target="_blank" rel="noopener">` : `<div class="foto-final">`) +
            `<img src="${esc(d.imagen)}" alt="">` + (d.enlace ? `</a>` : `</div>`) : "");
    }
  }
  function activarReproductores() {
    document.querySelectorAll("#mundo .reproductor").forEach((r) => {
      const a = r.querySelector("audio"), b = r.querySelector("button"), t = r.querySelector(".tiempo");
      const barras = r.querySelectorAll(".ondas span"); const vin = $("#vinilo");
      const fmt = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
      a.addEventListener("loadedmetadata", () => (t.textContent = fmt(a.duration)));
      a.addEventListener("timeupdate", () => {
        const p = a.currentTime / (a.duration || 1);
        barras.forEach((s, i) => s.classList.toggle("on", i / barras.length < p));
        t.textContent = fmt(a.currentTime);
      });
      a.addEventListener("ended", () => { b.textContent = "▶"; vin && vin.classList.remove("gira"); });
      b.onclick = () => {
        if (a.paused) { a.play(); b.textContent = "❚❚"; vin && vin.classList.add("gira"); }
        else { a.pause(); b.textContent = "▶"; vin && vin.classList.remove("gira"); }
      };
    });
  }

  // ----- Efectos -----
  function corazones(el) {
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
      const c = document.createElement("div");
      c.className = "corazon"; c.textContent = ["❤️", "💛", "✨"][i % 3];
      c.style.left = r.left + r.width / 2 + "px"; c.style.top = r.top + r.height / 2 + "px";
      c.style.setProperty("--dx", (Math.random() * 240 - 120) + "px");
      c.style.setProperty("--r", (Math.random() * 90 - 45) + "deg");
      c.style.animationDelay = Math.random() * 0.2 + "s";
      document.body.appendChild(c); setTimeout(() => c.remove(), 1900);
    }
  }
  // ----- Cartelitos para puertas bloqueadas -----
  const CASI = [
    ["Ya casi, mi reina 👑", "Esta se abre a medianoche. Aguanta un poquito más."],
    ["Paciencia, princesa 🤭", "Mañana es mañana… no hoy."],
    ["¡Te vi! 👀", "Sé que estás curiosa, pero esta es de mañana, amor."],
    ["Shhh… 🤫", "Esta todavía se está envolviendo. Vuelve a medianoche."]
  ];
  const LEJOS = [
    ["Aún no estamos en ese día, amor 🙈", "Falta{s} {d} días para abrir esta."],
    ["Ni lo intentes, princesa 😌", "Esta sorpresa todavía está bien guardada. Faltan {d} días."],
    ["Tramposa 😏", "Te faltan {d} días para esta. Una puertita a la vez."],
    ["Ey, ey, ey ✋❤️", "Esta todavía no, mi amor. Faltan {d} días."],
    ["Qué curiosa me saliste 🥰", "Esa es para dentro de {d} días. Te va a gustar, lo prometo."],
    ["Todavía no, reina 👑", "Faltan {d} días. Mientras, ve a abrir la de hoy si no lo has hecho."]
  ];
  let ultimo = -1;
  function cartel(n) {
    const faltan = Math.ceil((fechaDia(n) - hoy()) / 864e5);
    const lista = faltan <= 1 ? CASI : LEJOS;
    let i; do { i = Math.floor(Math.random() * lista.length); } while (lista.length > 1 && i === ultimo);
    ultimo = i;
    const [t, sub] = lista[i];
    const c = $("#cartel");
    c.querySelector(".t").textContent = t;
    c.querySelector(".s").textContent = sub.replace("{d}", faltan).replace("Falta{s}", "Faltan");
    c.querySelector(".chip").textContent = "🔒 Día " + n;
    c.classList.remove("ver"); void c.offsetWidth; c.classList.add("ver");
    clearTimeout(c._t); c._t = setTimeout(() => c.classList.remove("ver"), 3200);
  }
  $("#cartel").addEventListener("click", (e) => e.currentTarget.classList.remove("ver"));

  let tt;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("ver"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("ver"), 2200); }

  // ----- Recuerdo final (PDF) -----
  function pieFinal() {
    const pie = $("#pie");
    pie.innerHTML = desbloqueado(TOTAL)
      ? `Gracias por abrir cada puertita ❤️<br><a class="btn-oro" href="recuerdo.html${VISTA_PREVIA ? "?vista=todo" : ""}">${ico("carta", 16)} Guardar nuestro recuerdo (PDF)</a>`
      : `<div class="dedica">¡Con todo el amor del mundo para mi princesa!</div><div class="dedica-sub">Que cada día tengas al despertar un recuerdo de lo mucho que te amo ❤️</div>`;
  }

  // ----- Sobre -----
  // ----- Entrada: Alma y la puerta, con un saludo distinto cada día -----
  const SALUDOS = [
    "¿Lista para el día de hoy? 💕", "¡Hola, guapa! Bienvenida 🌸", "¡Hola, preciosa! ¿Lista para entrar?",
    "¡Te estaba esperando! ✨", "¡Buenos días, princesa! 👑", "Pasa, pasa… ¡hoy hay sorpresa! 🎁",
    "¿Adivina quién te extrañó? 🥺", "¡Holi, Amanda! ¿Entramos? 🚪", "¡Qué bonita vienes hoy! 😍",
    "Shhh… detrás de la puerta hay algo para ti 🤫", "¡Hola, mi reina! Bienvenida otra vez 💖", "¿Preparada? ¡Abre la puerta! ✨",
    "¡Llegó mi visita favorita! 🥰", "Hoy toca otra sorpresita… ¿lista? 🎀", "¡Bienvenida a tu lugar bonito! 🏡",
    "¡Hola, guapísima! Te guardé algo 💌", "¿Sabías que Francis te quiere muchísimo? Pasa y verás 💕", "¡Buenos días, preciosa! ☀️",
    "Toc, toc… ¡es para ti! 🚪", "¡Ya falta poquito para Navidad! 🎄", "¡Hola, princesa! ¿Me das un abrazo? 🤗",
    "¡Qué alegría verte! Entra 💖", "Mañana es Nochebuena… ¡pero hoy también hay algo! ✨", "¡Feliz Nochebuena, Amanda! 🎄",
    "¡FELIZ NAVIDAD, preciosa! 🎅", "¡Hola de nuevo, guapa! 🌟", "¿Lista para otra sorpresa? 🎁",
    "¡Bienvenida, mi Amanda! 💕", "Ya casi termina el año… ¡entra! ✨", "¡Mañana es el gran día! 🥂", "¡Hoy es EL GRAN DÍA! ¡Entra! 🎆"
  ];
  const diaCT = (() => { const h = hoy(); const ct = new Date(h.getTime() - 6 * 36e5); return ct.getUTCMonth() === 11 ? ct.getUTCDate() : 1; })();
  $("#saludo").textContent = SALUDOS[(diaCT - 1) % SALUDOS.length];
  const sobre = $("#sobre");
  let yaVisto = false;
  try { yaVisto = sessionStorage.getItem(KEY + "-sobre"); } catch (e) {}
  if (yaVisto) sobre.classList.add("fuera");
  sobre.addEventListener("click", () => {
    if (sobre.classList.contains("abriendo")) return;
    sobre.classList.add("abriendo");
    try { sessionStorage.setItem(KEY + "-sobre", "1"); } catch (e) {}
    setTimeout(() => sobre.classList.add("fuera"), 1700);
  });

  construir();
  pieFinal();
  retorno();
})();
