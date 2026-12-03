/* Cuestionario de arranque de Beauty Zone (página + turnos con seña en Agendame).
   Las respuestas se guardan en localStorage y al final se mandan a Mirko por WhatsApp. */
(function () {
  "use strict";
  var WA_MIRKO = "5493875461860";
  var KEY = "bz-cuestionario-v1";

  var DUR = ["15 min", "30 min", "45 min", "1 h", "1 h 15", "1 h 30", "2 h", "2 h 30", "3 h"];

  var PASOS = [
    { t: "Tu negocio", i: "Lo primero: para qué querés la página. Con esto decido qué se ve más.", q: [
      { id: "objetivos", tipo: "orden", t: "Ordená tus objetivos, del más importante al menos importante", h: "Usá las flechas ▲ ▼ para subir o bajar cada uno.",
        items: ["Que me reserven solas, sin tener que contestar mensajes", "Que todos los turnos sean con seña y no me falten", "Que me encuentren clientas nuevas en Google e Instagram", "Que se vean claros mis servicios y precios", "Que se vea lo profesional que es mi trabajo"] },
      { id: "estrella", tipo: "text", t: "¿Qué servicio querés que más se vea?", h: "El que más te gusta hacer o el que más te conviene." },
      { id: "clienta", tipo: "area", t: "¿Cómo es tu clienta ideal?", h: "Edad, de dónde viene, qué busca." },
      { id: "llegan", tipo: "check", t: "¿Cómo te encuentran hoy tus clientas?", o: ["Instagram", "Me recomienda otra clienta", "Google o Google Maps", "Facebook", "Pasan por el local"], otro: true },
      { id: "pregwa", tipo: "area", t: "¿Qué te preguntan siempre por WhatsApp?", h: "Así la página lo contesta antes y te ahorra mensajes." }
    ]},
    { t: "La demo", i: "Contame qué te gustó y qué cambiarías. Sé sincera: es tu página.", q: [
      { id: "gusto", tipo: "area", t: "¿Qué es lo que más te gustó de la demo?" },
      { id: "nogusto", tipo: "area", t: "¿Hay algo que no te gustó o que harías distinto?" },
      { id: "colores", tipo: "radio", t: "Los colores (rosa, como tu logo)", o: ["Me encantan, así quedan", "Más claros y suaves", "Más fuertes, con más contraste", "Quiero otros colores"], otro: true },
      { id: "estilo", tipo: "radio", t: "El estilo general", o: ["Femenino y delicado, como está", "Más moderno y minimalista", "Más cálido y cercano"], otro: true },
      { id: "fotos", tipo: "radio", t: "Las fotos de la página", h: "Las de la demo son de muestra. Lo ideal es usar fotos de tus trabajos.", o: ["Tengo fotos de mis trabajos y del local", "Puedo sacarlas con el celular (Mirko me pasa tips)", "Usemos fotos de muestra por ahora"] },
      { id: "refs", tipo: "area", t: "¿Hay alguna página o Instagram que te guste cómo se ve?", h: "Pegá el link o escribí el nombre." }
    ]},
    { t: "Tus servicios (1 de 2)", i: "Esto es lo más importante: con esto armo los turnos online. Para cada servicio decime cuánto dura el turno y cuánto sale. Destildá los que no hacés.", q: [
      { id: "sv_manos", tipo: "servs", t: "Manicuría", items: ["Semipermanente", "Esculpidas", "Kapping", "Nail art", "Retiro"] },
      { id: "sv_pies", tipo: "servs", t: "Pedicuría", items: ["Spa de pies", "Semipermanente en pies", "Esmaltado común"] },
      { id: "sv_mirada", tipo: "servs", t: "Pestañas y cejas", items: ["Extensiones de pestañas", "Service de extensiones", "Lifting de pestañas", "Perfilado de cejas", "Laminado de cejas"] },
      { id: "sv_falta1", tipo: "area", t: "¿Falta algún servicio de estos rubros?", h: "Escribilo con duración y precio. Por ejemplo: Esmaltado en manos · 30 min · $8.000" }
    ]},
    { t: "Tus servicios (2 de 2)", i: "Seguimos con el resto. Si un precio cambia según la zona o el largo, poné el \"desde\".", q: [
      { id: "sv_facial", tipo: "servs", t: "Limpieza facial", items: ["Limpieza facial profunda", "Hidratación", "Máscaras"] },
      { id: "sv_depi", tipo: "servs", t: "Depilación", h: "Si tenés precio por zona, sumalas abajo.", items: ["Cera · piernas completas", "Cera · media pierna", "Cera · cavado", "Cera · axilas", "Cera · bozo o rostro", "Definitiva · por zona"] },
      { id: "sv_podo", tipo: "servs", t: "Podología", items: ["Sesión de podología", "Uñas encarnadas", "Callosidades"] },
      { id: "sv_falta2", tipo: "area", t: "¿Falta algún servicio o alguna zona?", h: "Con duración y precio, como antes." },
      { id: "definitiva", tipo: "text", t: "La depilación definitiva, ¿con qué la hacés?", h: "Láser, luz pulsada, otro equipo. Así lo explico bien en la página." },
      { id: "precios", tipo: "radio", t: "¿Mostramos los precios en la página?", o: ["Sí, todos", "Solo \"desde $…\"", "No, que los vean al reservar"] },
      { id: "consulta", tipo: "area", t: "¿Hay servicios que necesitan una consulta o evaluación antes?", h: "Por ejemplo, la primera vez de definitiva o de podología." }
    ]},
    { t: "Días y horarios", i: "Cómo querés que se llene tu agenda.", q: [
      { id: "horarios", tipo: "area", t: "¿Qué días y en qué horarios atendés?", h: "Por ejemplo: lunes a viernes de 9 a 13 y de 16 a 20, sábados de 9 a 13." },
      { id: "sola", tipo: "radio", t: "¿Atendés de a una clienta por vez?", o: ["Sí, trabajo sola", "Somos dos o más y atendemos a la vez"], otro: true, otroT: "¿Quiénes y qué hace cada una?" },
      { id: "pausa", tipo: "radio", t: "¿Querés un rato libre entre un turno y el otro?", h: "Para limpiar y preparar.", o: ["No hace falta", "10 minutos", "15 minutos", "30 minutos"] },
      { id: "anticipa", tipo: "radio", t: "¿Con cuánta anticipación como mínimo pueden reservar?", o: ["Hasta 1 hora antes", "Hasta 3 horas antes", "Hasta el día anterior"] },
      { id: "adelante", tipo: "radio", t: "¿Hasta cuántos días para adelante se puede reservar?", o: ["1 semana", "2 semanas", "1 mes", "2 meses"] },
      { id: "record", tipo: "radio", t: "Le llega un recordatorio por WhatsApp a la clienta. ¿Cuándo?", o: ["El día anterior", "El mismo día a la mañana", "Los dos"] },
      { id: "feriados", tipo: "area", t: "¿Ya sabés días que no vas a atender? (fiestas, vacaciones)", h: "Así los cierro desde el principio." }
    ]},
    { t: "La seña", i: "Todos los turnos se reservan con seña por Mercado Pago. La plata va directo a tu cuenta: yo no la toco.", q: [
      { id: "sena_tipo", tipo: "radio", t: "¿Cómo querés cobrar la seña?", o: ["Un monto fijo para todos los turnos", "Un porcentaje del servicio", "Un monto distinto según el servicio"] },
      { id: "sena_monto", tipo: "text", t: "¿De cuánto?", h: "Por ejemplo: $5.000, o el 30%, o el monto de cada servicio.", ph: "$ o %" },
      { id: "mp", tipo: "radio", t: "¿Tenés cuenta de Mercado Pago a tu nombre?", o: ["Sí, la uso", "Sí, pero casi no la uso", "No tengo, me ayudás a crearla"] },
      { id: "cancela", tipo: "radio", t: "Tus clientas pueden cancelar o cambiar el turno solas hasta", o: ["24 h antes", "48 h antes", "12 h antes"] },
      { id: "sena_cancela", tipo: "radio", t: "Si cancela a tiempo, ¿qué pasa con la seña?", o: ["La uso para su próximo turno", "Se la devuelvo", "La pierde igual"] },
      { id: "sena_falta", tipo: "radio", t: "Si no viene y no avisa", o: ["Pierde la seña", "Lo veo en cada caso"] },
      { id: "tarde", tipo: "radio", t: "¿Cuánto esperás si llega tarde?", o: ["10 minutos", "15 minutos", "20 minutos"] },
      { id: "resto", tipo: "check", t: "¿Cómo te pagan el resto del servicio?", o: ["Efectivo", "Transferencia", "Mercado Pago", "Tarjeta"] }
    ]},
    { t: "Tus datos para la página", i: "Lo que va escrito en la página.", q: [
      { id: "nombre", tipo: "text", t: "¿Cómo querés que aparezca el nombre?", ph: "Beauty Zone · Estética & belleza" },
      { id: "dominio", tipo: "radio", t: "¿Qué dirección web te gusta?", h: "Me fijo si está libre y la compramos juntas en nic.ar, a tu nombre. Yo te guío paso a paso.", o: ["beautyzone.com.ar", "beautyzonecutralco.com.ar", "beautyzoneestetica.com.ar"], otro: true, otroT: "¿Otra? Escribila" },
      { id: "historia", tipo: "area", t: "Contame tu historia", h: "Formación, cursos, cómo empezaste, por qué elegiste esto. Con esto armo \"Sobre mí\"." },
      { id: "direccion", tipo: "text", t: "Dirección del local", h: "Calle y número, en Cutral Có." },
      { id: "dir_ver", tipo: "radio", t: "¿Mostramos la dirección exacta en la página?", o: ["Sí, con el mapa", "Solo el barrio, la dirección se la mando al reservar"] },
      { id: "llegar", tipo: "area", t: "¿Cómo se llega?", h: "Entre qué calles, si hay timbre, si es casa o local." },
      { id: "redes", tipo: "area", t: "Tus redes", h: "Instagram (@bea_utyzone11), Facebook, TikTok." },
      { id: "email", tipo: "text", t: "Tu email", h: "Para los avisos de turnos. Si querés, también aparece en la página.", inType: "email" },
      { id: "material", tipo: "check", t: "¿Qué me podés mandar por WhatsApp?", o: ["Logo en buena calidad", "Fotos mías", "Fotos de mis trabajos", "Fotos del local", "Certificados o diplomas", "Videos o reels"] }
    ]},
    { t: "Para cerrar", i: "Último paso antes de mandármelo.", q: [
      { id: "mejoras", tipo: "prioridad", t: "Cosas que se pueden sumar. ¿Cuáles te gustan?", h: "Algunas entran ahora y otras pueden ser una segunda etapa. Yo te digo cuáles.", items: [
        ["promos", "Promos del mes", "Un aviso arriba con tu promo, con fecha de fin."],
        ["galeria", "Galería de tus trabajos", "Fotos de uñas, pestañas y resultados."],
        ["resenas", "Reseñas de tus clientas", "Comentarios de Google y un botón para que te dejen la suya."],
        ["faq", "Preguntas frecuentes", "Lo que siempre te preguntan, contestado en la página."],
        ["gift", "Gift card", "Para regalar un servicio. Se pide por WhatsApp."],
        ["cuidados", "Cuidados después del turno", "Indicaciones para pestañas, depilación o uñas, para mandar por WhatsApp."]
      ]},
      { id: "cuando", tipo: "radio", t: "¿Para cuándo te gustaría tenerla?", o: ["Lo antes posible", "Antes de Navidad", "Antes de fin de año", "En enero, sin apuro"] },
      { id: "llamar", tipo: "text", t: "¿A qué hora te queda mejor que te llame?", h: "Para repasar todo juntas y resolver lo que quedó sin contestar." },
      { id: "mas", tipo: "area", t: "¿Algo más que quieras contarme o pedirme?" }
    ]}
  ];

  /* ---------- estado ---------- */
  var A = {};
  try { A = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { A = {}; }
  var paso = typeof A._paso === "number" ? A._paso : 0;
  var $ = function (id) { return document.getElementById(id); };
  var savedT;
  var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
  function guardar() {
    A._paso = paso;
    try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {}
    $("saved").textContent = "Guardado ✓";
    clearTimeout(savedT); savedT = setTimeout(function () { $("saved").textContent = ""; }, 1600);
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- render ---------- */
  function ordenVal(q) {
    var v = A[q.id];
    if (!Array.isArray(v) || v.length !== q.items.length) v = q.items.map(function (t) { return { t: t, on: true }; });
    return v;
  }
  function servVal(q) {
    var v = A[q.id];
    if (!Array.isArray(v) || v.length !== q.items.length) v = q.items.map(function (t) { return { t: t, on: true, dur: "", precio: "" }; });
    return v;
  }
  function campoOtro(q) {
    return '<input class="in otro" data-otro="' + q.id + '" placeholder="' + esc(q.otroT || "Contame cuál") + '" value="' + esc(A[q.id + "_otro"] || "") + '">';
  }
  function htmlQ(q) {
    var head = '<span class="q__t">' + esc(q.t) + "</span>" + (q.h ? '<span class="q__h">' + esc(q.h) + "</span>" : "");
    var v = A[q.id];
    if (q.tipo === "text") return '<label class="q">' + head + '<input class="in" type="' + (q.inType || "text") + '" data-q="' + q.id + '" placeholder="' + esc(q.ph || "") + '" value="' + esc(v || "") + '"></label>';
    if (q.tipo === "area") return '<label class="q">' + head + '<textarea class="ta" data-q="' + q.id + '">' + esc(v || "") + "</textarea></label>";
    if (q.tipo === "radio" || q.tipo === "check") {
      var multi = q.tipo === "check", sel = multi ? (v || []) : v;
      var ops = q.o.concat(q.otro && !q.otroT ? ["Otro"] : []).map(function (o) {
        var on = multi ? sel.indexOf(o) > -1 : sel === o;
        return '<label class="opt"><input type="' + (multi ? "checkbox" : "radio") + '" name="' + q.id + '" value="' + esc(o) + '"' + (on ? " checked" : "") + "><span>" + esc(o) + "</span></label>";
      }).join("");
      var corto = q.o.length >= 4 && q.o.every(function (o) { return o.length <= 24; });
      return '<fieldset class="q"><legend>' + head + '</legend><div class="opts' + (corto ? " opts--2" : "") + '">' + ops + "</div>" + (q.otro ? campoOtro(q) : "") + "</fieldset>";
    }
    if (q.tipo === "orden") {
      var items = ordenVal(q);
      var lis = items.map(function (it, i) {
        return '<li class="' + (it.on ? "" : "off") + '"><span class="ord__n">' + (i + 1) + '</span><span class="ord__t">' + esc(it.t) + "</span>" +
          (q.ocultar ? '<button type="button" class="eye" data-sw="' + q.id + '" data-i="' + i + '" aria-pressed="' + (!it.on) + '" aria-label="' + (it.on ? "Ocultar " : "Mostrar ") + esc(it.t) + '" title="' + (it.on ? "Ocultar" : "Mostrar") + '">' + (it.on ? EYE : EYE_OFF) + "</button>" : "") +
          '<span class="ord__mv"><button type="button" class="ib" data-up="' + q.id + '" data-i="' + i + '" aria-label="Subir"' + (i === 0 ? " disabled" : "") + ">▲</button>" +
          '<button type="button" class="ib" data-down="' + q.id + '" data-i="' + i + '" aria-label="Bajar"' + (i === items.length - 1 ? " disabled" : "") + ">▼</button></span></li>";
      }).join("");
      return '<div class="q" role="group" aria-label="' + esc(q.t) + '">' + head + '<ol class="ord">' + lis + "</ol></div>";
    }
    if (q.tipo === "prioridad") {
      var pv = v || {};
      var CH = [["ya", "Sí, ya", ""], ["luego", "Más adelante", "s-luego"], ["no", "No", "s-no"]];
      var its = q.items.map(function (it) {
        return '<div class="pri__it' + (pv[it[0]] === "ya" ? " is-ya" : "") + '"><span class="pri__t">' + esc(it[1]) + '</span><span class="pri__d">' + esc(it[2]) + '</span><div class="seg" role="group" aria-label="' + esc(it[1]) + '">' +
          CH.map(function (c) { return '<button type="button" class="' + c[2] + '" data-pri="' + q.id + '" data-k="' + it[0] + '" data-v="' + c[0] + '" aria-pressed="' + (pv[it[0]] === c[0]) + '">' + c[1] + "</button>"; }).join("") +
          "</div></div>";
      }).join("");
      return '<div class="q">' + head + '<div class="pri">' + its + "</div></div>";
    }
    if (q.tipo === "servs") {
      var sv = servVal(q);
      return '<div class="q" role="group" aria-label="' + esc(q.t) + '">' + head + '<div class="sv">' + sv.map(function (it, i) {
        var opts = '<option value="">Elegí</option>' + DUR.map(function (d) { return '<option' + (it.dur === d ? " selected" : "") + ">" + d + "</option>"; }).join("");
        return '<div class="sv__it' + (it.on ? "" : " off") + '"><label class="sv__top"><input type="checkbox" data-sv="' + q.id + '" data-i="' + i + '" data-k="on"' + (it.on ? " checked" : "") + "><span>" + esc(it.t) + "</span></label>" +
          '<div class="sv__f"><label>Duración<select class="in" data-sv="' + q.id + '" data-i="' + i + '" data-k="dur">' + opts + "</select></label>" +
          '<label>Precio<input class="in" inputmode="numeric" placeholder="$" data-sv="' + q.id + '" data-i="' + i + '" data-k="precio" value="' + esc(it.precio || "") + '"></label></div></div>';
      }).join("") + "</div></div>";
    }
    if (q.tipo === "trio") {
      var tv = v || ["", "", ""];
      return '<div class="q">' + head + '<div class="trio">' + [0, 1, 2].map(function (i) {
        return '<div class="trio__row"><b>' + (i + 1) + '</b><input class="in" data-trio="' + q.id + '" data-i="' + i + '" aria-label="Prioridad ' + (i + 1) + '" value="' + esc(tv[i] || "") + '"></div>';
      }).join("") + "</div></div>";
    }
    return "";
  }

  function mostrar() {
    var total = PASOS.length;
    $("intro").hidden = true;
    if (paso >= total) {
      $("form").hidden = true; $("end").hidden = false;
      var txt = resumen();
      $("summary").innerHTML = esc(txt).replace(/\*([^*\n]+)\*/g, "<b>$1</b>");
      $("sendWa").href = "https://wa.me/" + WA_MIRKO + "?text=" + encodeURIComponent(txt);
      $("barFill").style.width = "100%";
      $("topStep").hidden = false; $("topStep").textContent = "Listo ✓";
    } else {
      var p = PASOS[paso];
      $("end").hidden = true; $("form").hidden = false;
      $("stepN").textContent = "Paso " + (paso + 1) + " de " + total;
      $("topStep").hidden = false; $("topStep").textContent = (paso + 1) + " / " + total;
      $("stepT").textContent = p.t;
      $("stepI").textContent = p.i;
      $("stepQ").innerHTML = p.q.map(htmlQ).join("");
      $("prev").disabled = paso === 0;
      $("next").textContent = paso === total - 1 ? "Ver mis respuestas" : "Siguiente";
      $("barFill").style.width = Math.round((paso / total) * 100) + "%";
    }
    window.scrollTo(0, 0);
  }

  /* ---------- eventos ---------- */
  var form = $("form");
  form.addEventListener("input", function (e) {
    var t = e.target;
    if (t.dataset.sv) {
      var sq = PASOS[paso].q.filter(function (x) { return x.id === t.dataset.sv; })[0];
      var sl = servVal(sq), it = sl[+t.dataset.i];
      if (t.dataset.k === "on") { it.on = t.checked; t.closest(".sv__it").classList.toggle("off", !t.checked); }
      else it[t.dataset.k] = t.value;
      A[t.dataset.sv] = sl;
    }
    else if (t.dataset.q) A[t.dataset.q] = t.value;
    else if (t.dataset.otro) A[t.dataset.otro + "_otro"] = t.value;
    else if (t.dataset.trio) { var a = A[t.dataset.trio] || ["", "", ""]; a[+t.dataset.i] = t.value; A[t.dataset.trio] = a; }
    else if (t.type === "radio") A[t.name] = t.value;
    else if (t.type === "checkbox") A[t.name] = [].map.call(form.querySelectorAll('input[name="' + t.name + '"]:checked'), function (x) { return x.value; });
    guardar();
  });
  form.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var d = b.dataset, q, v, i;
    if (d.up || d.down || d.sw) {
      var id = d.up || d.down || d.sw;
      q = PASOS[paso].q.filter(function (x) { return x.id === id; })[0];
      v = ordenVal(q); i = +d.i;
      if (d.up && i > 0) v.splice(i - 1, 0, v.splice(i, 1)[0]);
      if (d.down && i < v.length - 1) v.splice(i + 1, 0, v.splice(i, 1)[0]);
      if (d.sw) v[i].on = !v[i].on;
      A[id] = v; guardar();
      var y = window.scrollY; $("stepQ").innerHTML = PASOS[paso].q.map(htmlQ).join(""); window.scrollTo(0, y);
      var again = form.querySelector('[data-' + (d.up ? "up" : d.down ? "down" : "sw") + '="' + id + '"][data-i="' + (d.up ? i - 1 : d.down ? i + 1 : i) + '"]');
      if (again && !again.disabled) again.focus();
    } else if (d.pri) {
      v = A[d.pri] || {};
      v[d.k] = v[d.k] === d.v ? undefined : d.v;
      A[d.pri] = v; guardar();
      [].forEach.call(form.querySelectorAll('[data-pri="' + d.pri + '"][data-k="' + d.k + '"]'), function (c) { c.setAttribute("aria-pressed", v[d.k] === c.dataset.v); });
      b.closest(".pri__it").classList.toggle("is-ya", v[d.k] === "ya");
    }
  });
  $("start").addEventListener("click", function () { mostrar(); guardar(); });
  $("next").addEventListener("click", function () { paso++; guardar(); mostrar(); });
  $("prev").addEventListener("click", function () { if (paso > 0) { paso--; guardar(); mostrar(); } });
  $("back").addEventListener("click", function () { paso = PASOS.length - 1; guardar(); mostrar(); });
  $("print").addEventListener("click", function () { window.print(); });
  $("copy").addEventListener("click", function () {
    var txt = resumen();
    var ok = function () { $("copied").textContent = "Copiado. Pegalo en un WhatsApp para Mirko."; };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, function () { $("copied").textContent = "No se pudo copiar: mandalo con el botón de WhatsApp."; });
  });

  /* ---------- resumen ---------- */
  function resumen() {
    var out = ["*Cuestionario de arranque · Beauty Zone*"];
    PASOS.forEach(function (p, n) {
      var lineas = [];
      p.q.forEach(function (q) {
        var v = A[q.id], r = "";
        if (q.tipo === "text" || q.tipo === "area") r = (v || "").trim();
        else if (q.tipo === "radio") r = v || "";
        else if (q.tipo === "check") r = (v || []).join(", ");
        else if (q.tipo === "orden") {
          if (Array.isArray(v)) {
            var on = v.filter(function (x) { return x.on; }).map(function (x, i) { return (i + 1) + ". " + x.t; });
            var off = v.filter(function (x) { return !x.on; }).map(function (x) { return x.t; });
            r = "\n" + on.join("\n") + (off.length ? "\nOcultar: " + off.join(", ") : "");
          }
        } else if (q.tipo === "prioridad") {
          var pv = v || {}, g = { ya: [], luego: [], no: [] };
          q.items.forEach(function (it) { if (pv[it[0]]) g[pv[it[0]]].push(it[1]); });
          r = [g.ya.length ? "\n✅ Ya: " + g.ya.join(", ") : "", g.luego.length ? "\n⏳ Más adelante: " + g.luego.join(", ") : "", g.no.length ? "\n✖️ No: " + g.no.join(", ") : ""].join("");
        } else if (q.tipo === "servs") {
          if (Array.isArray(v)) {
            var si = v.filter(function (x) { return x.on && (x.dur || x.precio); }).map(function (x) { return "\n  - " + x.t + " · " + (x.dur || "¿?") + " · " + (x.precio ? (/^\$/.test(x.precio.trim()) ? "" : "$") + x.precio.trim() : "$¿?"); });
            var sn = v.filter(function (x) { return !x.on; }).map(function (x) { return x.t; });
            r = si.join("") + (sn.length ? "\n  No hago: " + sn.join(", ") : "");
          }
        } else if (q.tipo === "trio") {
          r = (v || []).map(function (x, i) { return x && x.trim() ? "\n" + (i + 1) + ". " + x.trim() : ""; }).join("");
        }
        var otro = (A[q.id + "_otro"] || "").trim();
        if (otro) r = r ? r + " (" + otro + ")" : otro;
        if (r) lineas.push("• " + q.t + ": " + r);
      });
      if (lineas.length) out.push("", "*" + (n + 1) + ". " + p.t + "*", lineas.join("\n"));
    });
    if (out.length === 1) out.push("", "(Todavía no contesté nada)");
    return out.join("\n");
  }

  if (A._paso !== undefined && Object.keys(A).length > 1) {
    $("start").textContent = "Seguir donde dejé";
  }
})();
