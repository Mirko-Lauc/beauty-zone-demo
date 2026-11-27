/* BEAUTY ZONE · ESTÉTICA (DEMO) */
(function () {
  "use strict";
  var WA = "5492995230165";

  var SERVICIOS = [
    { id: "Manicuría", img: "unas.jpg", txt: "Manos prolijas y uñas que duran.", items: ["Semipermanente", "Esculpidas", "Kapping", "Nail art"] },
    { id: "Pedicuría", img: "pedicuria.jpg", txt: "Pies suaves y cuidados, con esmaltado incluido si querés.", items: ["Spa de pies", "Semipermanente", "Esmaltado"] },
    { id: "Pestañas y cejas", img: "pestanas.jpg", txt: "Una mirada intensa todos los días, sin maquillaje.", items: ["Extensiones", "Lifting", "Perfilado de cejas"] },
    { id: "Limpieza facial", img: "facial.jpg", txt: "Piel limpia, luminosa y renovada.", items: ["Limpieza profunda", "Hidratación", "Máscaras"] },
    { id: "Depilación", img: "depilacion.jpg", txt: "Depilación integral y definitiva, para que te olvides del vello.", items: ["Cera", "Definitiva", "Rostro y cuerpo"] },
    { id: "Podología", img: "pedicuria.jpg", txt: "Cuidado y salud de tus pies, con atención profesional.", items: ["Uñas encarnadas", "Callosidades", "Prevención"] }
  ];

  var ICONS = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
  };

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var waLink = function (t) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t); };
  function toast(t) { var el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove("show"); }, 2600); }

  // Servicios
  $("#services").innerHTML = SERVICIOS.map(function (s) {
    return '<article class="svc"><div class="svc__img"><img src="img/' + s.img + '" alt="' + s.id + '" loading="lazy" width="1000" height="666"></div>' +
      '<div class="svc__body"><h3>' + s.id + "</h3><p>" + s.txt + '</p><ul class="svc__list">' +
      s.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") +
      '</ul><a class="link-arrow" href="#turnos" data-pick="' + s.id + '">Pedir turno</a></div></article>';
  }).join("");

  // Chips del formulario
  var elegidos = [];
  $("#chips").innerHTML = SERVICIOS.map(function (s) {
    return '<button type="button" class="chip" aria-pressed="false" data-s="' + s.id + '">' + s.id + "</button>";
  }).join("");
  function toggle(id, force) {
    var on = force !== undefined ? force : elegidos.indexOf(id) < 0;
    elegidos = elegidos.filter(function (x) { return x !== id; });
    if (on) elegidos.push(id);
    $$("#chips .chip").forEach(function (b) { b.setAttribute("aria-pressed", elegidos.indexOf(b.dataset.s) > -1); });
  }
  $("#chips").addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) toggle(b.dataset.s); });
  $$("[data-pick]").forEach(function (a) { a.addEventListener("click", function () { toggle(a.dataset.pick, true); }); });

  $("#bookForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#bName").value.trim(), err = $("#bError");
    var falta = !elegidos.length ? "Elegí al menos un servicio." : !name ? "Escribí tu nombre." : "";
    if (falta) { err.textContent = falta; err.hidden = false; return; }
    err.hidden = true;
    var msg = "Hola Jeni! Soy " + name + " y quiero pedir un turno para: " + elegidos.join(", ") + ".\nDía que me queda mejor: " + $("#bDay").value + ".\n¿Qué horarios tenés?";
    window.open(waLink(msg), "_blank", "noopener");
    toast("Listo, te abrimos WhatsApp para enviar el pedido.");
  });

  // Tarjeta de sellos de ejemplo
  var st = "";
  for (var i = 0; i < 10; i++) st += '<span class="stamp' + (i < 7 ? " on" : "") + '">' + (i < 7 ? "♥" : i === 9 ? "🎁" : "") + "</span>";
  $("#stamps").innerHTML = st;

  // Links, íconos, menú
  $$(".js-wa").forEach(function (a) { a.href = waLink(a.dataset.msg || "Hola Jeni!"); a.target = "_blank"; a.rel = "noopener"; });
  $(".wa-float").innerHTML = ICONS.wa;
  $$(".ico").forEach(function (s) { s.innerHTML = ICONS[s.dataset.i] || ""; });
  var menuBtn = $("#menuBtn"), nav = $("#nav");
  menuBtn.addEventListener("click", function () { menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open")); });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }); });
})();
