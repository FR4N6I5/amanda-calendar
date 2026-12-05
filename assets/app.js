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

  // ----- Mosaico (orden y tamaños como en el video) -----
  const ORDEN = [1, 7, 15, 31, 22, 10, 13, 4, 9, 20, 18, 2, 11, 3, 5, 16, 23, 8, 14, 6, 12, 17, 19, 21, 25, 24, 28, 26, 27, 29, 30];
  const TAM = { 1: "c2", 6: "c2", 8: "c2", 11: "c2", 17: "c2", 21: "c2", 3: "r2", 13: "r2", 25: "r2", 27: "c2", 31: "c2 r2" };
  const VAR = ["v-rojo", "v-crema", "v-vino", "v-rosa"];

  const grid = $("#grid");
  function diaDeHoy() { let d = 0; for (let n = 1; n <= TOTAL; n++) if (hoy() >= fechaDia(n)) d = n; return d; }
  function pintar() {
    grid.innerHTML = "";
    ORDEN.forEach((n, i) => {
      const d = C.dias.find((x) => x.dia === n) || { dia: n };
      const b = document.createElement("button");
      const variante = n === TOTAL ? "v-oro" : VAR[(n * 7 + i) % 4];
      b.className = `caja ${variante} ${TAM[n] || ""}`;
      const libre = desbloqueado(n);
      const yaAbierta = abiertas.includes(n) && libre;
      if (yaAbierta) b.classList.add("abierta");
      else if (libre && n === diaDeHoy()) b.classList.add("lista");   // solo brilla la puerta de hoy
      else if (libre) b.classList.add("pasada");
      b.innerHTML = (n === TOTAL ? '<span class="gran">EL GRAN DÍA</span>' : "") + LAZO + CANDADO +
        `<span class="icono">${ico(d.tipo, n === TOTAL ? 34 : 20)}</span><span class="num">${n}</span>`;
      b.setAttribute("aria-label", "Día " + n + (libre ? "" : " (bloqueado)"));
      b.onclick = () => abrir(n, b);
      grid.appendChild(b);
    });
    contador();
  }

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

  // ----- Abrir una puerta -----
  const meses = ["", "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function abrir(n, boton) {
    if (!desbloqueado(n)) {
      boton.classList.remove("tiembla"); void boton.offsetWidth; boton.classList.add("tiembla");
      cartel(n);
      return;
    }
    const d = C.dias.find((x) => x.dia === n) || { dia: n, tipo: "carta", titulo: "Día " + n, texto: "" };
    $("#tarjeta").innerHTML = `<button class="cerrar" aria-label="Cerrar">×</button>
      <span class="chip">${n} de ${meses[C.mes || 12]}</span>
      <h2>${esc(d.titulo)}</h2>${contenido(d)}`;
    $("#tarjeta .cerrar").onclick = cerrar;
    $("#modal").classList.add("ver");
    activarReproductores();
    if (!abiertas.includes(n)) corazones(boton);
    marcar(n);
    boton.classList.remove("lista"); boton.classList.add("abierta");
    pieFinal();
  }
  function cerrar() {
    $("#modal").classList.remove("ver");
    document.querySelectorAll("#tarjeta audio, #tarjeta video").forEach((a) => a.pause());
    setTimeout(() => ($("#tarjeta").innerHTML = ""), 300);
  }
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") cerrar(); });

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
    document.querySelectorAll("#tarjeta .reproductor").forEach((r) => {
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

  pintar();
  pieFinal();
})();
