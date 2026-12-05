/* =========================================================
   ESCENAS DEL CASTILLO — dibujos SVG (coordenadas 400 x 860)
   ========================================================= */
window.ESCENAS = (function () {
  const W = 400, H = 860;
  const r = (a, b) => a + Math.random() * (b - a);
  let semilla = 7;
  const az = () => ((semilla = (semilla * 9301 + 49297) % 233280) / 233280);

  /* ---------- piezas comunes ---------- */
  function damasco(id, color, op) {
    return `<pattern id="${id}" width="26" height="34" patternUnits="userSpaceOnUse">
      <path d="M13 3c3 5 8 6 8 12s-5 8-8 13c-3-5-8-7-8-13s5-7 8-12z" fill="none" stroke="${color}" stroke-width=".8" opacity="${op}"/>
      <circle cx="13" cy="17" r="1.6" fill="${color}" opacity="${op}"/>
      <path d="M0 0c2 3 0 6 0 6M26 0c-2 3 0 6 0 6" stroke="${color}" stroke-width=".6" opacity="${op}" fill="none"/></pattern>`;
  }
  function lampara(cx, y0, largo, escala = 1, cristal = false) {
    const s = escala, brazos = [-30, -15, 0, 15, 30];
    let g = `<g class="lampara" transform="translate(${cx} ${y0})">
      <line x1="0" y1="0" x2="0" y2="${largo}" stroke="#c9a14f" stroke-width="${1.2 * s}"/>
      <ellipse cx="0" cy="${largo + 10 * s}" rx="${24 * s}" ry="${5 * s}" fill="none" stroke="url(#oro)" stroke-width="${2.2 * s}"/>
      <path d="M${-24 * s} ${largo + 10 * s} Q0 ${largo + 30 * s} ${24 * s} ${largo + 10 * s}" fill="none" stroke="url(#oro)" stroke-width="${1.6 * s}"/>
      <circle cx="0" cy="${largo + 24 * s}" r="${3.4 * s}" fill="url(#oro)"/>`;
    brazos.forEach((bx) => {
      const x = bx * s * 0.9, y = largo + 8 * s;
      g += `<rect x="${x - 1.6 * s}" y="${y - 7 * s}" width="${3.2 * s}" height="${7 * s}" rx="${.8 * s}" fill="#fbf3e2"/>
        <ellipse class="llama" cx="${x}" cy="${y - 9.5 * s}" rx="${1.5 * s}" ry="${2.8 * s}" fill="#ffd27a"/>
        <circle cx="${x}" cy="${y - 9 * s}" r="${9 * s}" fill="url(#halo)" class="halo"/>`;
    });
    if (cristal) for (let i = -3; i <= 3; i++) g += `<path d="M${i * 7 * s} ${largo + 12 * s} l${1.5 * s} ${8 * s} l${-1.5 * s} ${4 * s} l${-1.5 * s} ${-4 * s}z" fill="#fde3ea" opacity=".85"/>`;
    return g + `</g>`;
  }
  function ventana(x, y, w, h, idc) {
    const rr = w / 2, cx = x + w / 2;
    let copos = "";
    for (let i = 0; i < 16; i++) copos += `<circle class="copo" cx="${x + az() * w}" cy="${y + az() * h}" r="${.7 + az() * 1.3}" fill="#fff" style="animation-delay:-${(az() * 6).toFixed(2)}s;animation-duration:${(4 + az() * 4).toFixed(2)}s"/>`;
    return `<clipPath id="${idc}"><path d="M${x} ${y + h} V${y + rr} A${rr} ${rr} 0 0 1 ${x + w} ${y + rr} V${y + h}Z"/></clipPath>
      <path d="M${x - 4} ${y + h + 4} V${y + rr} A${rr + 4} ${rr + 4} 0 0 1 ${x + w + 4} ${y + rr} V${y + h + 4}Z" fill="#e9dcc6"/>
      <g clip-path="url(#${idc})">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#cielo)"/>
        <circle cx="${x + w * .72}" cy="${y + h * .3}" r="${w * .09}" fill="#fff8e0" opacity=".9"/>
        <path d="M${x} ${y + h} Q${x + w * .3} ${y + h * .78} ${x + w * .55} ${y + h * .88} T${x + w} ${y + h * .8} V${y + h}Z" fill="#e8eef8"/>
        ${copos}
      </g>
      <path d="M${cx} ${y + 2} V${y + h} M${x} ${y + h * .58} H${x + w}" stroke="#c9a14f" stroke-width="1.6"/>
      <path d="M${x} ${y + h} V${y + rr} A${rr} ${rr} 0 0 1 ${x + w} ${y + rr} V${y + h}Z" fill="none" stroke="url(#oro)" stroke-width="2"/>
      <rect x="${x - 7}" y="${y + h + 2}" width="${w + 14}" height="5" rx="1.5" fill="#d8c8ad"/>`;
  }
  function guirnalda(x0, x1, y, caida, n, luces = true) {
    const paso = (x1 - x0) / n;
    let d = `M${x0} ${y}`, extra = "";
    for (let i = 0; i < n; i++) {
      const a = x0 + i * paso, b = a + paso;
      d += ` Q${a + paso / 2} ${y + caida} ${b} ${y}`;
      extra += `<path d="M${b - 4} ${y - 3} q4 4 0 7 M${b + 4} ${y - 3} q-4 4 0 7" stroke="#c3142f" stroke-width="2.2" fill="none"/><circle cx="${b}" cy="${y}" r="2.2" fill="#c3142f"/>`;
      if (luces) for (let k = 1; k < 4; k++) {
        const t = k / 4, lx = a + paso * t, ly = y + caida * 2 * t * (1 - t) * 1.0;
        extra += `<circle class="titila" cx="${lx}" cy="${ly + 2}" r="1.6" fill="${["#ffe9a8", "#ffd0dc", "#fff4d6"][k % 3]}" style="animation-delay:-${(az() * 2).toFixed(2)}s"/>`;
      }
    }
    return `<path d="${d}" fill="none" stroke="#24502f" stroke-width="5.5" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#3f7a4a" stroke-width="2.2" stroke-dasharray="2 3" stroke-linecap="round"/>${extra}`;
  }
  function defsComunes() {
    return `<linearGradient id="oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8e3a8"/><stop offset=".5" stop-color="#d4a650"/><stop offset="1" stop-color="#a87a2c"/></linearGradient>
      <radialGradient id="halo"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16203f"/><stop offset="1" stop-color="#3d4c7c"/></linearGradient>
      <radialGradient id="foco" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>`;
  }

  /* ---------- árbol ---------- */
  function arbol(cx, top, alto, ancho) {
    const tiers = [[0, .26, .26], [.13, .45, .44], [.3, .66, .66], [.48, .9, .86], [.66, 1, 1]];
    let g = `<g class="arbol">
      <ellipse cx="${cx}" cy="${top + alto * .55}" rx="${ancho * .9}" ry="${alto * .55}" fill="url(#foco)"/>`;
    tiers.forEach(([a, b, hw], i) => {
      const y0 = top + alto * a, y1 = top + alto * b, w = ancho / 2 * hw;
      g += `<path d="M${cx} ${y0} C${cx - w * .25} ${y0 + (y1 - y0) * .45} ${cx - w * .7} ${y1 - (y1 - y0) * .2} ${cx - w} ${y1}
        Q${cx - w * .5} ${y1 + 7} ${cx} ${y1 + 4} Q${cx + w * .5} ${y1 + 7} ${cx + w} ${y1}
        C${cx + w * .7} ${y1 - (y1 - y0) * .2} ${cx + w * .25} ${y0 + (y1 - y0) * .45} ${cx} ${y0}Z" fill="url(#pino)"/>
        <path d="M${cx - w * .85} ${y1 - 2} Q${cx} ${y1 + 8} ${cx + w * .85} ${y1 - 2}" fill="none" stroke="#163a22" stroke-width="2" opacity=".6"/>`;
    });
    // guirnaldas doradas en espiral
    for (let k = 0; k < 4; k++) {
      const y = top + alto * (.2 + k * .2), w = ancho / 2 * (.3 + k * .19);
      g += `<path d="M${cx - w} ${y} Q${cx} ${y + 16} ${cx + w * .95} ${y - 6}" fill="none" stroke="#f1d38a" stroke-width="1.6" stroke-dasharray="1 3" stroke-linecap="round" opacity=".95"/>`;
    }
    // bolas
    const colores = ["#c3142f", "#e0bb6c", "#f2b8c8", "#8e0d22", "#fbf3e2", "#d4a650"];
    for (let i = 0; i < 26; i++) {
      const t = .12 + az() * .84, y = top + alto * t, w = ancho / 2 * (t * .95) * .82;
      const x = cx + (az() * 2 - 1) * w, rr = 2.6 + az() * 2.4, c = colores[i % colores.length];
      g += `<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}"/><circle cx="${x - rr * .35}" cy="${y - rr * .35}" r="${rr * .3}" fill="#fff" opacity=".7"/>`;
    }
    // luces que titilan
    for (let i = 0; i < 46; i++) {
      const t = .08 + az() * .9, y = top + alto * t, w = ancho / 2 * t * .9;
      g += `<circle class="titila" cx="${cx + (az() * 2 - 1) * w}" cy="${y}" r="1.4" fill="${["#fff1b8", "#ffd6e0", "#fff"][i % 3]}" style="animation-delay:-${(az() * 3).toFixed(2)}s"/>`;
    }
    // maceta dorada
    const yb = top + alto + 2;
    g += `<path d="M${cx - 22} ${yb} L${cx + 22} ${yb} L${cx + 17} ${yb + 30} Q${cx} ${yb + 36} ${cx - 17} ${yb + 30}Z" fill="url(#oro)"/>
      <rect x="${cx - 25}" y="${yb - 3}" width="50" height="7" rx="2" fill="#e8c77a"/>
      <path d="M${cx - 12} ${yb + 12} h24" stroke="#a87a2c" stroke-width="1"/>`;
    // estrella
    g += `<g class="estrella" transform="translate(${cx} ${top - 4})">
      <circle r="22" fill="url(#halo)" class="halo-estrella"/>
      <path d="M0 -13 L3.6 -4.2 L13 -4 L5.6 1.8 L8.2 11 L0 5.6 L-8.2 11 L-5.6 1.8 L-13 -4 L-3.6 -4.2Z" fill="url(#oro)" stroke="#fff3c4" stroke-width=".8"/></g>`;
    return g + `</g>`;
  }

  /* ---------- escaleras curvas ---------- */
  function escalera(lado) {
    // borde interior I y exterior O (para el lado izquierdo); el derecho se refleja
    const y0 = 284, y1 = 742, pasos = 26;
    const I = (y) => { const t = (y - y0) / (y1 - y0); return 150 - 30 * t * t - 6 * t; };
    const O = (y) => { const t = (y - y0) / (y1 - y0); return 128 - 46 * t * t - 8 * t; };
    const X = (x) => (lado < 0 ? x : W - x);
    let d = `M${X(O(y0))} ${y0}`;
    for (let y = y0; y <= y1; y += 6) d += ` L${X(O(y))} ${y}`;
    for (let y = y1; y >= y0; y -= 6) d += ` L${X(I(y))} ${y}`;
    let g = `<path d="${d}Z" fill="url(#piedra)"/>`;
    // alfombra
    let a = "";
    const M = (y, f) => O(y) + (I(y) - O(y)) * f;
    a = `M${X(M(y0, .22))} ${y0}`;
    for (let y = y0; y <= y1; y += 6) a += ` L${X(M(y, .22))} ${y}`;
    for (let y = y1; y >= y0; y -= 6) a += ` L${X(M(y, .8))} ${y}`;
    g += `<path d="${a}Z" fill="#8e0d22"/>`;
    for (let k = 1; k < pasos; k++) {
      const y = y0 + (y1 - y0) * (k / pasos);
      g += `<line x1="${X(O(y))}" y1="${y}" x2="${X(I(y))}" y2="${y}" stroke="#5a0d18" stroke-width=".9" opacity=".55"/>
        <line x1="${X(M(y, .22))}" y1="${y + 1}" x2="${X(M(y, .8))}" y2="${y + 1}" stroke="#e0bb6c" stroke-width=".5" opacity=".6"/>`;
    }
    // barandilla dorada con balaustres
    let bal = "", pas = `M${X(I(y0) + 2)} ${y0 - 16}`;
    for (let y = y0; y <= y1; y += 6) pas += ` L${X(I(y) + 2)} ${y - 16}`;
    for (let y = y0 + 8; y <= y1; y += 14) bal += `<line x1="${X(I(y) + 2)}" y1="${y - 15}" x2="${X(I(y) + 2)}" y2="${y}" stroke="#f1e6d2" stroke-width="1.6"/>`;
    g += bal + `<path d="${pas}" fill="none" stroke="url(#oro)" stroke-width="3" stroke-linecap="round"/>
      <rect x="${X(I(y1) + 2) - 3.5}" y="${y1 - 26}" width="7" height="28" rx="1.5" fill="url(#oro)"/><circle cx="${X(I(y1) + 2)}" cy="${y1 - 29}" r="4.5" fill="url(#oro)"/>`;
    return g;
  }

  /* ---------- GRAN SALÓN ---------- */
  function salon() {
    semilla = 11;
    let s = `<svg class="escena" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs>${defsComunes()}
      <linearGradient id="muro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e1223"/><stop offset=".45" stop-color="#4a0d1b"/><stop offset="1" stop-color="#2e0811"/></linearGradient>
      ${damasco("dam", "#e0bb6c", .09)}
      <linearGradient id="piedra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9cbb1"/><stop offset="1" stop-color="#efe5d3"/></linearGradient>
      <linearGradient id="pino" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d7a4b"/><stop offset=".6" stop-color="#235236"/><stop offset="1" stop-color="#163a26"/></linearGradient>
      <pattern id="balaus" width="7" height="18" patternUnits="userSpaceOnUse"><path d="M2 0h3v2c1.6 2 1.6 5 0 7c1.6 2 1.6 5 0 7v2h-3v-2c-1.6-2-1.6-5 0-7c-1.6-2-1.6-5 0-7z" fill="#f1e6d2"/></pattern>
      <pattern id="marmol" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="scale(1 .5) rotate(45)"><rect width="30" height="30" fill="#efe4d0"/><rect width="15" height="15" fill="#5a0d18"/><rect x="15" y="15" width="15" height="15" fill="#5a0d18"/></pattern>
      <linearGradient id="sombraPiso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0408" stop-opacity=".85"/><stop offset=".5" stop-color="#1a0408" stop-opacity=".25"/><stop offset="1" stop-color="#1a0408" stop-opacity=".55"/></linearGradient>
      <radialGradient id="alfombra" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9b1830"/><stop offset=".8" stop-color="#6e0f21"/><stop offset="1" stop-color="#4a0a17"/></radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#muro)"/><rect width="${W}" height="${H}" fill="url(#dam)"/>`;
    // bóveda
    s += `<path d="M0 0H400V46 Q300 86 200 66 Q100 86 0 46Z" fill="#240610"/>
      <path d="M0 46 Q100 86 200 66 Q300 86 400 46" fill="none" stroke="url(#oro)" stroke-width="1.8"/>
      <path d="M0 0 Q60 40 100 72 M400 0 Q340 40 300 72 M200 0 V66" stroke="#e0bb6c" stroke-width=".8" opacity=".45" fill="none"/>`;
    // pilastras piso de arriba
    [138, 262].forEach((x) => {
      s += `<rect x="${x - 5}" y="66" width="10" height="182" fill="#e7dac3"/><rect x="${x - 7}" y="66" width="14" height="7" fill="url(#oro)"/><rect x="${x - 7}" y="241" width="14" height="7" fill="url(#oro)"/>
        <line x1="${x}" y1="76" x2="${x}" y2="238" stroke="#c9b48f" stroke-width="1"/>`;
    });
    // arco de la puerta grande
    s += `<path d="M146 248 V138 A54 54 0 0 1 254 138 V248" fill="#2a0710" stroke="url(#oro)" stroke-width="2.2"/>
      <path d="M152 248 V140 A48 48 0 0 1 248 140 V248" fill="none" stroke="#e0bb6c" stroke-width=".7" opacity=".6"/>`;
    // ventanas con nieve
    s += ventana(26, 78, 92, 72, "v1") + ventana(282, 78, 92, 72, "v2");
    // lámparas
    s += lampara(200, 0, 28, 1.1) + lampara(72, 0, 22, .6) + lampara(328, 0, 22, .6);
    // suelo del balcón y barandilla
    s += `<rect x="0" y="246" width="400" height="10" fill="#e9dcc6"/><rect x="0" y="255" width="400" height="2" fill="#b9a27c"/>
      <rect x="0" y="260" width="400" height="18" fill="url(#balaus)"/>
      <rect x="0" y="257" width="400" height="4" fill="url(#oro)"/><rect x="0" y="277" width="400" height="4" fill="#d9c6a3"/>
      <rect x="0" y="281" width="400" height="9" fill="#1d050b" opacity=".55"/>`;
    s += guirnalda(0, 400, 259, 15, 8);
    // nicho detrás del árbol
    s += `<path d="M150 720 V420 A50 50 0 0 1 250 420 V720Z" fill="#2a0710" opacity=".75"/>
      <path d="M150 720 V420 A50 50 0 0 1 250 420 V720" fill="none" stroke="#e0bb6c" stroke-width="1" opacity=".5"/>`;
    // apliques de pared
    [[22, 338], [378, 338]].forEach(([x, y]) => {
      s += `<path d="M${x} ${y} v12 m-6 0 h12" stroke="url(#oro)" stroke-width="2" fill="none"/><rect x="${x - 1.5}" y="${y - 8}" width="3" height="8" fill="#fbf3e2"/>
        <ellipse class="llama" cx="${x}" cy="${y - 10.5}" rx="1.4" ry="2.6" fill="#ffd27a"/><circle cx="${x}" cy="${y - 9}" r="12" fill="url(#halo)" class="halo"/>`;
    });
    // escaleras
    s += escalera(-1) + escalera(1);
    // suelo de mármol
    s += `<path d="M0 742 H400 V860 H0Z" fill="url(#marmol)"/><path d="M0 742 H400 V860 H0Z" fill="url(#sombraPiso)"/>
      <rect x="0" y="738" width="400" height="5" fill="#cbb48c"/>
      <ellipse cx="200" cy="752" rx="130" ry="24" fill="url(#alfombra)"/>
      <ellipse cx="200" cy="752" rx="122" ry="20" fill="none" stroke="#e0bb6c" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    // árbol
    s += arbol(200, 330, 340, 190);
    return s + `</svg>`;
  }

  /* ---------- ALAS (pasillo en perspectiva) ---------- */
  function ala(tipo) {
    semilla = tipo === "rosas" ? 23 : 37;
    const rosa = tipo === "rosas";
    const fondo = rosa ? ["#7c2b40", "#5b1a2a", "#3a0d18"] : ["#1f4a35", "#173826", "#0d2217"];
    const lateral = rosa ? ["#5a1a2a", "#36101a"] : ["#163525", "#0b1d13"];
    let s = `<svg class="escena" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs>${defsComunes()}
      <linearGradient id="f${tipo}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${fondo[0]}"/><stop offset=".6" stop-color="${fondo[1]}"/><stop offset="1" stop-color="${fondo[2]}"/></linearGradient>
      <linearGradient id="l${tipo}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${lateral[1]}"/><stop offset="1" stop-color="${lateral[0]}"/></linearGradient>
      <linearGradient id="r${tipo}" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${lateral[1]}"/><stop offset="1" stop-color="${lateral[0]}"/></linearGradient>
      ${damasco("d" + tipo, rosa ? "#f2b8c8" : "#e0bb6c", .12)}
      <linearGradient id="pino" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d7a4b"/><stop offset=".6" stop-color="#235236"/><stop offset="1" stop-color="#163a26"/></linearGradient>
      <radialGradient id="luzFondo${tipo}" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="${rosa ? "#ffc0cf" : "#ffe2a0"}" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="#14040a"/>`;
    // techo
    s += `<path d="M0 0H400L300 150H100Z" fill="${rosa ? "#2c0a14" : "#0b1a12"}"/>`;
    for (let i = 1; i < 6; i++) { const t = i / 6; s += `<line x1="${400 * t}" y1="0" x2="${100 + 200 * t}" y2="150" stroke="#e0bb6c" stroke-width=".6" opacity=".35"/>`; }
    for (let i = 1; i < 4; i++) { const y = 150 * (1 - Math.pow(.6, i)); const k = y / 150; s += `<line x1="${100 * k}" y1="${y}" x2="${400 - 100 * k}" y2="${y}" stroke="#e0bb6c" stroke-width=".6" opacity=".35"/>`; }
    // paredes laterales
    s += `<path d="M0 0L100 150V700L0 860Z" fill="url(#l${tipo})"/><path d="M400 0L300 150V700L400 860Z" fill="url(#r${tipo})"/>
      <path d="M0 0L100 150V700L0 860Z" fill="url(#d${tipo})" opacity=".6"/><path d="M400 0L300 150V700L400 860Z" fill="url(#d${tipo})" opacity=".6"/>`;
    // zócalos en perspectiva
    s += `<path d="M0 760L100 640" stroke="#e0bb6c" stroke-width="1" opacity=".5"/><path d="M400 760L300 640" stroke="#e0bb6c" stroke-width="1" opacity=".5"/>`;
    // pared del fondo
    s += `<rect x="100" y="150" width="200" height="550" fill="url(#f${tipo})"/><rect x="100" y="150" width="200" height="550" fill="url(#d${tipo})"/>
      <rect x="100" y="150" width="200" height="550" fill="url(#luzFondo${tipo})"/>
      <path d="M100 150H300V700H100Z" fill="none" stroke="#e0bb6c" stroke-width="1.2" opacity=".6"/>`;
    // suelo
    s += `<path d="M0 860L100 700H300L400 860Z" fill="${rosa ? "#efe0d6" : "#efe6d4"}"/>`;
    for (let i = 0; i <= 10; i++) { const t = i / 10; s += `<line x1="${100 + 200 * t}" y1="700" x2="${-60 + 520 * t}" y2="860" stroke="${rosa ? "#b2546a" : "#8e0d22"}" stroke-width=".8" opacity=".55"/>`; }
    [712, 728, 750, 780, 820].forEach((y) => { const k = (y - 700) / 160; s += `<line x1="${100 - 100 * k}" y1="${y}" x2="${300 + 100 * k}" y2="${y}" stroke="${rosa ? "#b2546a" : "#8e0d22"}" stroke-width=".8" opacity=".55"/>`; });
    s += `<path d="M168 700H232L262 860H138Z" fill="${rosa ? "#c2456a" : "#9b1830"}" opacity=".92"/><path d="M174 700H226L252 860H148Z" fill="none" stroke="#e0bb6c" stroke-width="1" opacity=".7"/>`;
    s += `<path d="M0 860L100 700H300L400 860Z" fill="#000" opacity=".18"/>`;
    // lámpara
    s += lampara(200, 0, 120, .9, rosa);
    if (rosa) {
      // ventana de corazón y arco de rosas
      s += `<path d="M200 296 c-10-14-34-10-30 8 c3 13 30 26 30 26 s27-13 30-26 c4-18-20-22-30-8z" fill="#f2b8c8" stroke="url(#oro)" stroke-width="2"/>
        <path d="M200 300 v28 M180 306 l40 0" stroke="#e0bb6c" stroke-width=".8" opacity=".7"/>`;
      // jarrones con rosas
      [[128, 690], [272, 690]].forEach(([x, y]) => {
        s += `<path d="M${x - 9} ${y} h18 l-3 -22 q-6 -4 -12 0z" fill="url(#oro)"/>`;
        for (let i = 0; i < 6; i++) s += `<circle cx="${x + (az() * 22 - 11)}" cy="${y - 28 - az() * 16}" r="${4 + az() * 2}" fill="${["#e2566a", "#f2a3b3", "#c3142f"][i % 3]}"/>`;
      });
      s += guirnaldaRosas(100, 300, 158, 12, 6);
    } else {
      // ventanas con nieve y arbolitos
      s += ventana(112, 210, 40, 90, "vn1") + ventana(248, 210, 40, 90, "vn2");
      s += arbol(124, 590, 96, 46) + arbol(276, 590, 96, 46);
      s += guirnalda(100, 300, 160, 14, 5);
      s += guirnalda(0, 100, 30, 10, 2) + guirnalda(300, 400, 30, 10, 2);
    }
    return s + `</svg>`;
  }
  function guirnaldaRosas(x0, x1, y, caida, n) {
    const paso = (x1 - x0) / n; let d = `M${x0} ${y}`, extra = "";
    for (let i = 0; i < n; i++) {
      const a = x0 + i * paso, b = a + paso; d += ` Q${a + paso / 2} ${y + caida} ${b} ${y}`;
      for (let k = 1; k < 4; k++) { const t = k / 4; extra += `<circle cx="${a + paso * t}" cy="${y + caida * 2 * t * (1 - t)}" r="2.6" fill="${["#e2566a", "#f2b8c8", "#c3142f"][k % 3]}"/>`; }
    }
    return `<path d="${d}" fill="none" stroke="#4d7a45" stroke-width="3"/>${extra}`;
  }

  return { salon, ala };
})();
