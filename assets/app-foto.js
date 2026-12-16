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
  // ---------- FOTOS de cada sala (generadas con IA) ----------
  const HF = "https://d8j0ntlcm91z4.cloudfront.net/user_3N2cKkdE3k5lLRsG9NmV3KLWtl8/";
  const FOTO = {
    salon: HF + "hf_20261205_072017_ea4a265f-12e2-4f09-b10e-e63022875681.png",
    rosas: HF + "hf_20261205_062453_0857fe48-db73-44bc-ab44-124cc5ff83c4.png",
    navidad: HF + "hf_20261205_072256_89b1e7ca-fc6b-4762-bab0-3b445b97d807.png"
  };
  // Puertas medidas sobre la foto (en una vista de 1502 x 838):  [día, x0, x1, y0, y1, modo]
  //  modo: "u" = una hoja que gira · "d" = doble hoja · "luz" = algo delante (vela, árbol…): se abre con luz
  const D = (n, x0, x1, y0, y1, modo, extra) => Object.assign({ n, x: x0 / 15.02, y: y0 / 8.383, w: (x1 - x0) / 15.02, h: (y1 - y0) / 8.383, modo,
    arcoR: ((x1 - x0) / 2) / (y1 - y0) * 100 }, extra || {});
  const SALAS = [
    { id: "rosas", nombre: "El Ala Izquierda", foto: FOTO.rosas, puertas: [
      D(18, 697, 818, 325, 545, "d", { grande: true, cinta: "NUESTRO DÍA" }),
      D(1, 245, 337, 162, 735, "d", { lado: "i" }), D(13, 425, 468, 258, 628, "d", { lado: "i" }), D(21, 506, 530, 305, 580, "d", { lado: "i" }),
      D(4, 1188, 1283, 162, 735, "d", { lado: "d" }), D(28, 1053, 1094, 258, 628, "d", { lado: "d" }), D(17, 985, 1008, 305, 580, "d", { lado: "d" })
    ] },
    { id: "salon", nombre: "El Gran Salón", foto: FOTO.salon, parche: HF + "hf_20261205_074049_9edf47e1-b282-4c8e-ad30-42f29e9cb805.png", puertas: [
      D(31, 686, 818, 201, 404, "d", { grande: true, cinta: "EL GRAN DÍA" }),
      D(12, 169, 220, 22, 205, "luz", { pd: true }), D(25, 264, 301, 103, 250, "luz"), D(29, 1279, 1331, 22, 198, "luz", { pd: true }), D(3, 1209, 1240, 103, 242, "luz"),
      D(27, 387, 480, 186, 356, "d"), D(7, 521, 614, 186, 356, "d"), D(20, 889, 982, 186, 356, "d"), D(9, 1023, 1116, 186, 356, "d"),
      D(26, 39, 129, 428, 774, "luz"), D(14, 184, 242, 454, 722, "luz"), D(6, 281, 320, 472, 712, "luz"), D(5, 382, 469, 485, 677, "u"),
      D(16, 1035, 1121, 485, 677, "u"), D(11, 1183, 1222, 472, 712, "luz"), D(30, 1261, 1318, 454, 722, "luz"), D(8, 1377, 1465, 428, 774, "luz")
    ] },
    { id: "navidad", nombre: "El Ala Derecha", foto: FOTO.navidad, puertas: [
      D(24, 705, 802, 356, 550, "d", { grande: true, cinta: "NOCHEBUENA" }),
      D(2, 181, 284, 235, 779, "d", { lado: "i" }), D(22, 418, 457, 330, 648, "d", { lado: "i" }), D(23, 523, 543, 373, 596, "d", { lado: "i" }),
      D(19, 1220, 1324, 235, 779, "d", { lado: "d" }), D(10, 1045, 1083, 330, 648, "d", { lado: "d" }), D(15, 959, 980, 373, 596, "d", { lado: "d" })
    ] }
  ];
  const salaDe = (n) => SALAS.findIndex((s) => s.puertas.some((p) => p.n === n));
  function diaDeHoy() { let d = 0; for (let n = 1; n <= TOTAL; n++) if (hoy() >= fechaDia(n)) d = n; return d; }

  function recorte(src, p, mitad) {
    // imagen de fondo recortada exactamente al tamaño de la hoja
    const anchoHoja = mitad ? p.w / 2 : p.w, x0 = mitad === "d" ? p.x + p.w / 2 : p.x;
    return `<img src="${src}" alt="" style="width:${100 / anchoHoja * 100}%;height:${100 / p.h * 100}%;left:${-x0 / anchoHoja * 100}%;top:${-p.y / p.h * 100}%">`;
  }
  function htmlPuerta(p, src) {
    const libre = desbloqueado(p.n), esHoy = libre && p.n === diaDeHoy() && !VISTA_PREVIA, vista = abiertas.includes(p.n) && libre;
    const cls = ["pf", p.lado ? "lado-" + p.lado : "", p.pd ? "pd" : "", libre ? "libre" : "cerrada", esHoy ? "hoy" : "", vista ? "vista" : "", p.grande ? "grande" : "", "m-" + p.modo].join(" ");
    const r = p.arcoR.toFixed(1);
    const estilo = `left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%;--arco:50% 50% 0 0 / ${r}% ${r}% 0 0;--arcoI:100% 0 0 0 / ${r}% 0 0 0;--arcoD:0 100% 0 0 / 0 ${r}% 0 0`;
    let hojas = "";
    if (p.modo === "u") hojas = `<span class="luz"></span><span class="hojaF u">${recorte(src, p)}</span>`;
    if (p.modo === "d") hojas = `<span class="luz"></span><span class="hojaF i">${recorte(src, p, "i")}</span><span class="hojaF d">${recorte(src, p, "d")}</span>`;
    if (p.modo === "luz") hojas = `<span class="rendija"></span><span class="baño"></span>`;
    const chispas = esHoy ? [[-40, 8], [118, 18], [-34, 62], [124, 70], [50, -22]].map(([x, y], i) => `<span class="chispaF" style="left:${x}%;top:${y}%;animation-delay:${i * .4}s">✦</span>`).join("") : "";
    return `<button class="${cls}" data-n="${p.n}" style="${estilo}" aria-label="Día ${p.n}${libre ? "" : " (cerrada)"}">
      ${esHoy ? `<span class="aura"></span>` : ""}${hojas}
      ${esHoy ? `<span class="contorno"></span><span class="luzSueloF"></span>${chispas}<span class="hoyF">HOY</span>` : ""}
      <span class="placaF">${p.n}${p.cinta ? `<span class="cinta">${p.cinta}</span>` : ""}</span>
    </button>`;
  }
  function htmlTapas(sala) {
    return (sala.tapas || []).map((t) => {
      const pts = t.poly.map(([x, y]) => `${x / 15.02}% ${y / 8.383}%`).join(",");
      return `<span class="tapa" style="position:absolute;inset:0;z-index:4;pointer-events:none;clip-path:polygon(${pts});background:url('${sala.foto}') 0 0/100% 100%"></span>`;
    }).join("");
  }

  // regalos bajo el árbol: uno por cada puerta que ya abrió
  // regalos colocados como en el dibujo de Francis: borde de la falda y suelo de delante
  const HUECOS = [{ x: 763.4, y: 792.3, t: 2.2 }, { x: 701.5, y: 792.3, t: 2.2 }, { x: 825.3, y: 792.3, t: 2.2 }, { x: 732.4, y: 815.0, t: 2.5 }, { x: 794.3, y: 815.0, t: 2.5 }, { x: 670.5, y: 769.6, t: 2.0 }, { x: 835.6, y: 769.6, t: 2.0 }, { x: 639.6, y: 794.3, t: 2.2 }, { x: 887.2, y: 794.3, t: 2.2 }, { x: 670.5, y: 817.0, t: 2.5 }, { x: 856.2, y: 817.0, t: 2.5 }, { x: 784.0, y: 833.5, t: 2.7 }, { x: 680.9, y: 833.5, t: 2.7 }, { x: 577.7, y: 796.4, t: 2.2 }, { x: 949.1, y: 796.4, t: 2.2 }, { x: 608.6, y: 819.1, t: 2.4 }, { x: 918.1, y: 819.1, t: 2.4 }, { x: 608.6, y: 773.7, t: 2.0 }, { x: 897.5, y: 773.7, t: 2.0 }, { x: 887.2, y: 833.5, t: 2.7 }, { x: 577.7, y: 831.5, t: 2.6 }, { x: 515.8, y: 799.5, t: 2.1 }, { x: 1000.6, y: 799.5, t: 2.1 }, { x: 546.7, y: 820.1, t: 2.4 }, { x: 980.0, y: 820.1, t: 2.4 }, { x: 484.8, y: 817.0, t: 2.3 }, { x: 1031.6, y: 817.0, t: 2.3 }, { x: 433.3, y: 821.1, t: 2.3 }, { x: 1072.9, y: 821.1, t: 2.3 }, { x: 392.0, y: 827.3, t: 2.4 }, { x: 1119.3, y: 827.3, t: 2.4 }];
  const PAPELES = [["#c3142f", "#f6c443"], ["#fbf3e2", "#c3142f"], ["#f2b8c8", "#d4a650"], ["#2f6a45", "#f6c443"], ["#d4a650", "#8e0d22"], ["#8e0d22", "#f6dfa4"], ["#ffffff", "#2f6a45"]];
  function svgRegalo(n) {
    const [c, l] = PAPELES[n % PAPELES.length];
    return `<svg viewBox="0 0 40 40"><rect x="3" y="15" width="34" height="23" rx="2.5" fill="${c}"/><rect x="2" y="10" width="36" height="7" rx="2" fill="${c}" style="filter:brightness(1.08)"/>
      <rect x="17" y="10" width="6" height="28" fill="${l}"/><path d="M20 10 Q11 1 10 7 Q11 11 20 10 Q29 1 30 7 Q29 11 20 10Z" fill="${l}"/><rect x="3" y="17" width="34" height="2" fill="#0002"/></svg>`;
  }
  // ----- Regalos fotográficos: se recortan de una foto con fondo verde -----
  const FOTO_REGALOS = HF + "hf_20261205_065714_13852727-61b0-418f-ba5c-72c77b7f6641.png";
  let SPRITES = null;
  const spritesListos = (async () => {
    try {
      const im = new Image(); im.crossOrigin = "anonymous"; im.src = FOTO_REGALOS; await im.decode();
      const W = 1376, H = Math.round(im.naturalHeight * W / im.naturalWidth);
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0, W, H);
      const d = x.getImageData(0, 0, W, H), px = d.data;
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i], g = px[i + 1], b = px[i + 2], m = Math.max(r, b);
        const verde = g - m;                                   // cuánto "verde de fondo" tiene
        if (g > 150 && verde > 90) px[i + 3] = 0;
        else if (g > 110 && verde > 45) { px[i + 3] = Math.max(0, 255 - (verde - 45) * 5); px[i + 1] = m + 10; }  // borde suave
        else if (verde > 20 && g > 120) px[i + 1] = m + 12;                                                  // quita el reflejo verde
      }
      x.putImageData(d, 0, 0);
      // separa las 8 cajas: 4 columnas x 2 filas, ajustando cada una a su contenido
      const out = [];
      for (let fila = 0; fila < 2; fila++) for (let col = 0; col < 4; col++) {
        const cx0 = Math.round(col * W / 4), cy0 = Math.round(fila * H / 2), cw = Math.round(W / 4), ch = Math.round(H / 2);
        let minX = cw, minY = ch, maxX = 0, maxY = 0;
        for (let y = 0; y < ch; y += 2) for (let xx = 0; xx < cw; xx += 2) {
          if (px[((cy0 + y) * W + cx0 + xx) * 4 + 3] > 40) { if (xx < minX) minX = xx; if (xx > maxX) maxX = xx; if (y < minY) minY = y; if (y > maxY) maxY = y; }
        }
        if (maxX <= minX) continue;
        const w = maxX - minX + 4, h = maxY - minY + 4, k = document.createElement("canvas"); k.width = w; k.height = h;
        k.getContext("2d").drawImage(c, cx0 + minX - 2, cy0 + minY - 2, w, h, 0, 0, w, h);
        out.push({ url: k.toDataURL("image/webp", .9), ar: h / w });
      }
      SPRITES = out;
    } catch (e) { SPRITES = null; }
  })();

  // un día con experiencia deja su regalo bajo el árbol solo cuando ella lo terminó
  function diaPasado(n) { return hoy() >= fechaDia(n + 1); }
  function regaloListo(n) {
    const d = C.dias.find((x) => x.dia === n);
    if (!d || !d.carta || !d.carta.requiere) return true;
    if (d.carta.fijos) return true;
    if (d.carta.pintura) { try { return !!JSON.parse(localStorage.getItem(d.carta.requiere) || "{}").pintura; } catch (e) { return false; } }
    if (d.carta.deseos) { try { return !!JSON.parse(localStorage.getItem(d.carta.requiere) || "{}").final; } catch (e) { return false; } }
    if (d.carta.vale) { try { return !!JSON.parse(localStorage.getItem(d.carta.requiere) || "{}").tit; } catch (e) { return false; } }   // el regalo es el vale que ganó
    if (diaPasado(n)) return true;            // si el día ya pasó, la carta ya está bajo el árbol
    try { const e = JSON.parse(localStorage.getItem(d.carta.requiere) || "{}"); return !!(e[d.carta.campo || "final"] || e.triste); } catch (e) { return false; }
  }
  function htmlRegalos(nuevo) {
    const lista = abiertas.filter((n) => desbloqueado(n) && regaloListo(n)).sort((a, b) => a - b);
    return `<div class="regalosF">${lista.map((n, i) => {
      const s = HUECOS[i % HUECOS.length], sp = SPRITES && SPRITES[(n * 5 + 3) % SPRITES.length];
      const w = s.t * 1.45, h = sp ? w * sp.ar : w;
      return `<button class="regalo-a foto${n === nuevo ? " nuevo" : ""}" data-regalo="${n}" aria-label="Regalo del día ${n}"
        style="left:calc(${s.x / 15.02}% - ${w / 2}cqw);top:calc(${s.y / 8.383}% - ${h * .92}cqw);width:${w}cqw;height:${h}cqw;z-index:${Math.round(s.y)}">
        <span class="sombra"></span>${sp ? `<img src="${sp.url}" alt="">` : svgRegalo(n)}<span class="etq">Día ${n}</span></button>`;
    }).join("")}</div>`;
  }
  spritesListos.then(() => { const r = document.querySelector(".regalosF"); if (r && SPRITES) r.outerHTML = htmlRegalos(null); });

  let salaActual = 1;
  try { const g = sessionStorage.getItem(KEY + "-sala"); if (g !== null) salaActual = +g; } catch (e) {}
  const pista = $("#pista");
  document.body.classList.add("foto");
  const castillo = $("#castillo");
  const nav = document.createElement("div"); nav.id = "navSalas"; castillo.appendChild(nav);
  function construir(nuevo) {
    pista.innerHTML = SALAS.map((sala) => `<section class="sala" data-sala="${sala.id}"><div class="ventana-sala"><div class="escenario">
        <img class="fondo" src="${sala.foto}" alt="" decoding="async" ${sala.id === "salon" ? 'fetchpriority="high"' : ""}>${sala.parche ? `<img class="fondo parcheF" src="${sala.parche}" alt="" decoding="async">` : ""}
        ${sala.puertas.map((p) => htmlPuerta(p, sala.foto)).join("")}
        ${htmlTapas(sala)}
        ${sala.id === "salon" ? htmlRegalos(nuevo) : ""}
        <span class="viñeta"></span>
      </div></div></section>`).join("");
    irSala(salaActual, true);
    contador();
  }
  function pintarNav() {
    const hoyN = diaDeHoy(), salaHoy = hoyN ? salaDe(hoyN) : -1;
    const brilla = (d) => !VISTA_PREVIA && d === salaHoy && hoyN && !abiertas.includes(hoyN) ? " hoyAqui" : "";
    const b = (lado, destino, texto) => `<button class="flechaF ${lado}${brilla(destino)}" data-ir="${destino}">${lado === "izq" ? `<span class="ar">‹</span>${texto}` : `${texto}<span class="ar">›</span>`}</button>`;
    const id = SALAS[salaActual].id;
    nav.innerHTML = id === "salon" ? b("izq", 0, "Ala Izquierda") + b("der", 2, "Ala Derecha")
      : id === "rosas" ? b("der", 1, "Gran Salón") : b("izq", 1, "Gran Salón");
  }
  nav.addEventListener("click", (e) => { const f = e.target.closest(".flechaF"); if (f) irSala(+f.dataset.ir); });
  function centrarVista(i, n) {
    // en pantallas estrechas la foto se recorre de lado: centra el árbol o la puerta de hoy
    const sala = pista.children[i]; if (!sala) return;
    const v = sala.querySelector(".ventana-sala"), esc = sala.querySelector(".escenario");
    if (v.scrollWidth <= v.clientWidth + 2) return;
    let cx = 0.5;
    const objetivo = n || (diaDeHoy() && salaDe(diaDeHoy()) === i && !abiertas.includes(diaDeHoy()) ? diaDeHoy() : null);
    if (objetivo) { const p = SALAS[i].puertas.find((q) => q.n === objetivo); if (p) cx = (p.x + p.w / 2) / 100; }
    v.scrollLeft = Math.max(0, Math.min(esc.offsetWidth * cx - v.clientWidth / 2, v.scrollWidth - v.clientWidth));
  }
  function irSala(i, sinAnim) {
    salaActual = i;
    if (sinAnim) { pista.style.transition = "none"; requestAnimationFrame(() => (pista.style.transition = "")); }
    pista.style.transform = `translateX(${-i * 100}vw)`;
    const l = $("#lugar"); l.style.opacity = 0; setTimeout(() => { l.textContent = SALAS[i].nombre; l.style.opacity = 1; }, sinAnim ? 0 : 350);
    try { sessionStorage.setItem(KEY + "-sala", i); } catch (e) {}
    pintarNav();
    requestAnimationFrame(() => centrarVista(i));
  }
  if (!matchMedia("(min-aspect-ratio: 13/10)").matches) { const m = document.createElement("div"); m.className = "pista-mano"; m.textContent = "← desliza para recorrer el castillo →"; document.body.appendChild(m); }
  pista.addEventListener("click", (e) => {
    const g = e.target.closest(".regalo-a");
    if (g) { entrar(+g.dataset.regalo, null); return; }
    const p = e.target.closest(".pf");
    if (p) entrar(+p.dataset.n, p);
  });
  // con el dedo encima: se entreabre
  pista.addEventListener("pointerdown", (e) => { const p = e.target.closest(".pf.libre"); if (p && e.pointerType !== "mouse") p.classList.add("ajar"); });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => pista.addEventListener(ev, () => setTimeout(() => document.querySelectorAll(".pf.ajar").forEach((p) => p.classList.remove("ajar")), 350), true));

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
  let ocupado = false, actual = null, actualZoom = 7;
  const anim = (el, kf, op) => el.animate(kf, Object.assign({ fill: "forwards" }, op)).finished;
  function puntoLuz(el) {
    const r = el.getBoundingClientRect();
    luzT.style.setProperty("--lx", ((r.left + r.width / 2) / innerWidth * 100) + "%");
    luzT.style.setProperty("--ly", ((r.top + r.height * .55) / innerHeight * 100) + "%");
  }
  function zoomEn(puerta) {
    const sala = puerta.closest(".escenario"), r = puerta.getBoundingClientRect(), sr = sala.getBoundingClientRect();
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
    let d = C.dias.find((x) => x.dia === n) || { dia: n, tipo: "carta", titulo: "Día " + n, texto: "" };
    // desde el regalo bajo el árbol: la carta del día (aunque el día sea una experiencia)
    if (!puerta && d.carta && regaloListo(n)) {
      if (d.carta.pintura) { let v = {}; try { v = JSON.parse(localStorage.getItem(d.carta.requiere) || "{}"); } catch (e) {}
        d = { dia: n, tipo: "carta", titulo: d.carta.titulo, texto: d.carta.texto, imagen: v.pintura }; }
      else if (d.carta.deseos) { let v = {}; try { v = JSON.parse(localStorage.getItem(d.carta.requiere) || "{}"); } catch (e) {}
        d = { dia: n, tipo: "carta", titulo: d.carta.titulo, texto: d.carta.texto + "\n\n" + (v.futuro || []).map((t, k) => (k + 1) + ". " + t).join("\n") + (d.carta.cierre ? "\n\n" + d.carta.cierre : ""), imagen: d.carta.imagen }; }
      else if (d.carta.vale) { let v = {}; try { v = JSON.parse(localStorage.getItem(d.carta.requiere) || "{}"); } catch (e) {}
        const nom = (x) => (x.emo ? x.emo + " " : "") + "Vale por " + (x.tit || "").replace(/^./, (c) => c.toLowerCase());
        const lista = (d.carta.fijos || (v.ganados && v.ganados.length ? v.ganados : [v])).map((x) => ({ titulo: nom(x), texto: x.txt || "" }));
        d = lista.length > 1 ? { dia: n, tipo: "vale", titulo: "Tus vales 🎟️", lista } : { dia: n, tipo: "vale", titulo: lista[0].titulo, texto: lista[0].texto }; }
      else d = Object.assign({ dia: n, tipo: "carta" }, d.carta);
    }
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
      const z = Math.min(16, Math.max(5, innerHeight * .9 / puerta.getBoundingClientRect().height)); actualZoom = z;
      await anim(sala, [{ transform: "scale(1)" }, { transform: `scale(${z})` }], { duration: 1500, easing: "cubic-bezier(.55,0,.8,.35)" });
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
    centrarVista(salaActual, a.n);
    const puerta = document.querySelector(`.pf[data-n="${a.n}"]`);
    if (puerta && salaDe(a.n) === salaActual) {
      puerta.classList.add("entrando");
      const sala = zoomEn(puerta);
      const z = Math.min(16, Math.max(5, innerHeight * .9 / puerta.getBoundingClientRect().height));
      sala.animate([{ transform: `scale(${z})` }, { transform: `scale(${z})` }], { duration: 1, fill: "forwards" });
      puntoLuz(puerta);
      anim(luzT, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: "ease-out" });
      setTimeout(() => puerta.classList.remove("entrando"), 500);
      await anim(sala, [{ transform: `scale(${z})` }, { transform: "scale(1)" }], { duration: 1400, easing: "cubic-bezier(.2,.65,.3,1)" });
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
      const puerta = document.querySelector(`.pf[data-n="${n}"]`);
      centrarVista(salaActual, n);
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
        if (d.lista) return d.lista.map((x) => `<div class="vale" style="margin-bottom:16px"><div class="t">${esc(x.titulo)}</div>${x.texto ? `<div class="s">${esc(x.texto)}</div>` : ""}<div class="sello2">Válido para ${esc(C.para)} · sin caducidad</div></div>`).join("");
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
  // ----- Entrada fotográfica: la puerta del palacio con Alma -----
  const FOTO_ENTRADA = HF + "hf_20261205_065050_2604a69a-b457-4847-9f12-e163531789f1.png";
  const sobre = $("#sobre");
  const almaSVG = sobre.querySelector(".alma-svg").outerHTML, saludo = $("#saludo").textContent;
  const PE = { x: 625 / 14.56, y: 206 / 8.126, w: 212 / 14.56, h: 446 / 8.126 };
  const rE = ((212 / 2) / 446 * 100).toFixed(1);
  sobre.classList.add("foto-entrada");
  sobre.innerHTML = `<div class="ventana-sala ent"><div class="escenario" id="escEntrada">
      <img class="fondo" src="${FOTO_ENTRADA}" alt="" fetchpriority="high">
      <button class="pf grande m-d libre" id="puertaEntrada" aria-label="Abrir la puerta" style="left:${PE.x}%;top:${PE.y}%;width:${PE.w}%;height:${PE.h}%;--arco:50% 50% 0 0 / ${rE}% ${rE}% 0 0;--arcoI:100% 0 0 0 / ${rE}% 0 0 0;--arcoD:0 100% 0 0 / 0 ${rE}% 0 0">
        <span class="luz"></span><span class="hojaF i">${recorte(FOTO_ENTRADA, PE, "i")}</span><span class="hojaF d">${recorte(FOTO_ENTRADA, PE, "d")}</span>
        <span class="contorno"></span></button>
      <div class="alma-foto">${almaSVG}<div class="globito" id="saludo"></div></div>
      <span class="viñeta"></span>
    </div></div>
    <div class="letreroF"><span>Un lugar bonito</span><b>para mi Amanda</b></div>
    <div class="tocaF">Toca la puerta para entrar</div>`;
  $("#saludo").textContent = saludo;
  // el letrero va fuera de la escena para quedar siempre centrado en la pantalla
  const letrero = sobre.querySelector(".letreroF"); document.body.appendChild(letrero);
  new MutationObserver(() => letrero.classList.toggle("oculto", sobre.classList.contains("fuera") || sobre.classList.contains("abriendo"))).observe(sobre, { attributes: true, attributeFilter: ["class"] });
  let yaVisto = false;
  try { yaVisto = sessionStorage.getItem(KEY + "-sobre"); } catch (e) {}
  if (yaVisto) { sobre.classList.add("fuera"); letrero.classList.add("oculto"); }
  requestAnimationFrame(() => { const v = sobre.querySelector(".ventana-sala"), e = $("#escEntrada"); v.scrollLeft = Math.max(0, e.offsetWidth * 0.55 - v.clientWidth / 2); });
  sobre.addEventListener("click", async () => {
    if (sobre.classList.contains("abriendo")) return;
    sobre.classList.add("abriendo");
    try { sessionStorage.setItem(KEY + "-sobre", "1"); } catch (e) {}
    const puerta = $("#puertaEntrada"), esc = $("#escEntrada");
    puerta.classList.add("entrando");
    await espera(550);
    const r = puerta.getBoundingClientRect(), er = esc.getBoundingClientRect();
    esc.style.transformOrigin = `${(r.left + r.width / 2 - er.left) / er.width * 100}% ${(r.top + r.height * .55 - er.top) / er.height * 100}%`;
    puntoLuz(puerta);
    anim(luzT, [{ opacity: 0 }, { opacity: 0, offset: .45 }, { opacity: 1 }], { duration: 1500, easing: "ease-in" });
    await anim(esc, [{ transform: "scale(1)" }, { transform: "scale(6)" }], { duration: 1500, easing: "cubic-bezier(.55,0,.8,.35)" });
    sobre.classList.add("fuera");
    await anim(luzT, [{ opacity: 1 }, { opacity: 0 }], { duration: 1100, easing: "ease-out" });
    luzT.getAnimations().forEach((x) => x.cancel());
  });

  construir();
  pieFinal();
  retorno();
})();
