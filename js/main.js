/* BEAUTY ZONE · web final */
(function () {
  "use strict";

  /* ===== DATOS QUE SE CAMBIAN SEGUIDO ===== */
  var WA = "5492995230165";
  // Página de reservas de Agendame (con seña por transferencia)
  var RESERVAS = "https://beautyzone.agendameturnos.com";

  // Servicios y duraciones del cuestionario (2026-12-03). Los precios no van en la página: se ven al reservar.
  // destacado: true → va arriba, más grande (uñas y pies, lo que pidió Jenny).
  // Tercer dato de cada servicio (opcional): foto real de Jenny en img/trat/, se ve en grande al tocarla.
  var SERVICIOS = [
    { id: "Uñas", ic: "hand", img: "unas.jpg?v=3", destacado: true, txt: "Diseños personalizados, terminaciones impecables y detalles que hacen la diferencia.",
      items: [["Semipermanente", "1 h", "semipermanente-manos.jpg?v=3"], ["Soft gel cortas", "", "soft-gel-cortas.jpg"], ["Soft gel largas", "", "soft-gel.jpg"], ["Kapping", "1 h", "kapping.jpg?v=3"], ["Nail art", "30 min"], ["Baño de parafina", "", "parafina.jpg"], ["Retiro", "15 min"]] },
    { id: "Pies", ic: "foot", img: "pedicuria-bz.jpg", destacado: true, txt: "Un tratamiento pensado para renovar, suavizar y embellecer tus pies.",
      items: [["Spa de pies", "1 h 30"], ["Semipermanente en pies", "45 min", "semipermanente-pies.jpg?v=2"]] },
    { id: "Pestañas y cejas", ic: "eye", img: "pestanas.jpg", txt: "Realzamos tu expresión con una mirada más definida, natural y delicada.",
      items: [["Lifting de pestañas", "1 h 30", "lifting.jpg?v=2"], ["Laminado de cejas", "1 h 15", "laminado.jpg"], ["Perfilado de cejas", "30 min", "perfilado.jpg"]] },
    { id: "Rostro", ic: "face", img: "facial.jpg", txt: "Tratamientos que ayudan a renovar tu piel, mejorar su apariencia y recuperar su luminosidad.",
      items: [["Limpieza facial profunda", "1 h 15", "limpieza-facial.jpg"], ["Peeling de verano", "", "peeling.jpg"]] },
    { id: "Depilación", ic: "feather", img: "depilacion-laser.jpg", txt: "Tecnología láser para reducir progresivamente el vello y disfrutar de una piel más suave.",
      items: [["Definitiva con láser", "por zona"], ["Cera: piernas completas", "45 min"], ["Cera: media pierna", "30 min"], ["Cera: cavado", "30 min"], ["Cera: axilas", "15 min"], ["Cera: rostro", "30 min"], ["Cera: bozo", ""]],
      zonas: [["Mujeres", "Rostro completo|Bozo|Mentón|Patillas|Frente|Cuello|Axilas|Brazos completos|Medio brazo|Antebrazos|Manos y dedos|Piernas completas|Media pierna|Muslos|Rodillas|Pies y dedos|Abdomen|Línea alba|Pecho|Espalda|Cavado simple|Cavado profundo|Cavado completo|Acabado bikini|Tiro de cola|Glúteos"], ["Hombres", "Rostro completo|Patillas|Pómulos|Entrecejo|Cuello|Nuca|Axilas|Hombros|Pecho completo|Abdomen completo|Espalda completa|Espalda alta|Espalda baja|Brazos completos|Medio brazo|Antebrazos|Manos y dedos|Piernas completas|Media pierna|Muslos|Rodillas|Pies y dedos"]] },
    { id: "Podología", par: true, ic: "shield", img: "pedicuria.jpg", txt: "Salud, prevención y cuidado especializado para el bienestar de tus pies.",
      items: [["Onicomicosis: antes y después", "", "podologia.jpg"], ["Hiperqueratosis: antes y después", "", "podologia-talones.jpg"], ["Sesión de podología", "1 h"]] }
  ];

  // Fotos reales de trabajos de Jenny (2026-12-04).
  var GALERIA = [
    ["g-soft-gel.jpg", "Uñas soft gel con diseños de nail art"],
    ["g-kapping.jpg", "Kapping en rosa natural"],
    ["g-pies.jpg", "Semipermanente en pies con diseño animal print"],
    ["g-lifting.jpg", "Laminado de cejas y lifting de pestañas"],
    ["g-laminado.jpg", "Laminado de cejas"],
    ["g-parafina.jpg", "Baño de parafina en manos"]
  ];

  // Reseñas reales de clientas: [texto, nombre, servicio]. Copiarlas tal cual de WhatsApp, Instagram o Google, con permiso de la clienta.
  // Mientras esté vacío, se muestra una tarjeta que invita a dejar la opinión por WhatsApp. Nunca inventar reseñas.
  var RESENAS = [];

  // Preguntas frecuentes y cuidados: textos que escribió Jenny en el documento de revisión (2026-12-04).
  var FAQ = [
    ["¿Cómo reservo un turno?", "Ingresá a nuestra agenda online, seleccioná el servicio que deseás, elegí el día y horario disponible y completá tu reserva. Una vez realizado el pago de la seña, tu turno quedará confirmado."],
    ["¿Dónde veo los precios?", "Los valores de cada servicio están disponibles en nuestra agenda online. Podés consultarlos al seleccionar el tratamiento que deseás realizarte."],
    ["¿Por qué pido seña?", "La seña permite garantizar tu reserva y asegurar el horario elegido. De esta manera, podemos organizar nuestra agenda y brindarte una atención personalizada. La seña es del 50% del servicio."],
    ["¿Cómo pago el resto?", "El resto lo abonás el día del turno, en efectivo o por Mercado Pago."],
    ["¿Qué pasa si no puedo ir?", "Si necesitás cancelar o reprogramar tu cita, te pedimos que nos avises con anticipación. Podrás solicitar un nuevo horario sujeto a disponibilidad y a las condiciones de reserva. Si avisás a tiempo, la seña te queda para el nuevo turno; si no venís, se pierde."],
    ["¿Hacés depilación definitiva?", "¡Sí! Contamos con servicio de depilación definitiva con tecnología láser. Hacemos zonas para mujeres y para hombres: las ves todas en la tarjeta de Depilación, tocando «Ver las zonas de depilación láser». Consultanos y te asesoramos para empezar tu tratamiento."],
    ["¿Para qué sirve la parafina?", "La parafinoterapia hidrata en profundidad, suaviza la piel y aporta calor terapéutico. Favorece la circulación superficial, ayuda a aliviar la rigidez y las molestias articulares, especialmente en casos de artrosis, y brinda relajación y bienestar a manos y pies."],
    ["¿Atendés los sábados?", "Los sábados contamos con atención ocasional, según disponibilidad. Consultá previamente para coordinar y confirmar tu turno."],
    ["Cuidados después del semipermanente", "Evitá utilizar las uñas como herramientas, no retires el producto por tu cuenta y mantené tus cutículas hidratadas. Si notás algún levantamiento, comunicate para recibir indicaciones."],
    ["Cuidados después del lifting de pestañas", "Durante las primeras 24 horas, evitá mojar las pestañas, exponerte al vapor, frotarte los ojos o aplicar productos cosméticos. Respetá estos cuidados para preservar el resultado del tratamiento."],
    ["Cuidados después del laminado de cejas", "Durante las primeras 24 horas, evitá mojar las cejas, aplicar maquillaje, utilizar productos oleosos o frotar la zona. Mantené los cuidados indicados para preservar el resultado."],
    ["Cuidados después de la limpieza facial", "Durante las primeras 24-48 horas, evitá la exposición solar directa, exfoliantes y productos irritantes. Utilizá protector solar y mantené la piel hidratada."],
    ["Cuidados después de la depilación con cera", "Durante las primeras 24 horas, evitá la exposición solar directa, el calor intenso, las piscinas y los productos irritantes. Mantené la zona limpia e hidratada para favorecer su recuperación."]
  ];

  // Saludos de fiestas: [desde, hasta, título, texto]. Fuera de esas fechas no se muestra nada.
  var FIESTAS = [
    ["2026-12-01", "2026-12-25", "¡Feliz Navidad!", "Gracias por confiar en mí este año. Con cariño, Jenny 🎄"],
    ["2026-12-26", "2027-01-06", "¡Feliz Año Nuevo!", "Que el 2027 te encuentre hermosa y feliz. Con cariño, Jenny ✨"]
  ];

  /* ======================================== */

  (function () {
    var el = document.getElementById("fiestas");
    // Fecha de Argentina (UTC-3), sin importar la zona horaria del celular.
    var hoy = new Date(Date.now() - 3 * 36e5).toISOString().slice(0, 10);
    var f = FIESTAS.filter(function (x) { return hoy >= x[0] && hoy <= x[1]; })[0];
    if (!el || !f) return;
    el.innerHTML = "<b>" + f[2] + "</b><span>" + f[3] + "</span>";
    el.hidden = false;
  })();

  var P = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C9 3 11 5 12 8c1-3 3-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4M5 17v4M3 19h4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
    foot: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4M4 13h4"/>',
    face: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
    feather: '<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22M17.5 15H9"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  var WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';
  function svg(n) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || "") + "</svg>";
  }
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var waLink = function (t) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t); };

  // Servicios
  function dur(i) { return i[1] ? "<small>" + i[1] + "</small>" : ""; }
  function card(s) {
    var conFoto = s.items.filter(function (i) { return i[2]; }), sinFoto = s.items.filter(function (i) { return !i[2]; });
    return '<article class="svc' + (s.destacado ? " svc--big" : "") + '"><div class="svc__img"><img src="img/' + s.img + '" alt="' + s.id + '" loading="lazy" width="1000" height="666">' +
      (s.destacado ? '<span class="svc__tag">Lo más pedido</span>' : "") + "</div>" +
      '<div class="svc__body"><span class="svc__ico">' + svg(s.ic) + "</span><h3>" + s.id + "</h3><p>" + s.txt + "</p>" +
      (conFoto.length ? '<div class="shots' + (s.par ? " shots--par" : "") + '">' + conFoto.map(function (i) {
        return '<button type="button" class="shot js-zoom" data-src="img/trat/' + i[2] + '" data-cap="' + i[0] + '" aria-label="Ver en grande: ' + i[0] + '"><img src="img/trat/' + i[2] + '" alt="" loading="lazy" width="600" height="600"><span><b>' + i[0] + "</b>" + dur(i) + "</span></button>";
      }).join("") + "</div>" : "") +
      (s.zonas ? '<details class="zonas"><summary>Ver las zonas de depilación láser</summary><div class="zonas__in">' + s.zonas.map(function (z) {
        return "<div><h4>" + z[0] + "</h4><ul>" + z[1].split("|").map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>";
      }).join("") + "</div></details>" : "") +
      (sinFoto.length ? '<ul class="svc__list">' + sinFoto.map(function (i) { return "<li><span>" + i[0] + "</span>" + dur(i) + "</li>"; }).join("") + "</ul>" : "") +
      '<a class="btn btn--primary btn--sm js-book">Reservar</a></div></article>';
  }
  $("#featured").innerHTML = SERVICIOS.filter(function (s) { return s.destacado; }).map(card).join("");
  $("#services").innerHTML = SERVICIOS.filter(function (s) { return !s.destacado; }).map(card).join("");

  // Foto en grande de cada tratamiento
  var box = document.createElement("dialog");
  box.className = "lbox";
  box.innerHTML = '<button type="button" class="lbox__x" aria-label="Cerrar">×</button><img alt=""><p></p>';
  document.body.appendChild(box);
  box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("lbox__x")) box.close(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".js-zoom"); if (!b) return;
    var im = box.querySelector("img"); im.src = b.dataset.src; im.alt = b.dataset.cap;
    box.querySelector("p").textContent = b.dataset.cap;
    if (box.showModal) box.showModal(); else window.open(b.dataset.src, "_blank");
  });

  // Galería
  $("#gallery").innerHTML = GALERIA.map(function (g) {
    return '<figure><button type="button" class="js-zoom" data-src="img/' + g[0] + '" data-cap="' + g[1] + '" aria-label="Ver en grande: ' + g[1] + '"><img src="img/' + g[0] + '" alt="' + g[1] + '" loading="lazy" width="800" height="800"></button></figure>';
  }).join("");

  // Reseñas
  var quote = '<svg class="rv__q" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 7H6a3 3 0 0 0-3 3v4h5v-4H5.5A1.5 1.5 0 0 1 7 8.5h3zm11 0h-4a3 3 0 0 0-3 3v4h5v-4h-2.5A1.5 1.5 0 0 1 18 8.5h3z"/></svg>';
  $("#reviews").innerHTML = RESENAS.length ? RESENAS.map(function (r) {
    return '<figure class="rv">' + quote + '<blockquote>' + r[0] + '</blockquote><figcaption><b>' + r[1] + '</b>' + (r[2] ? '<small>' + r[2] + '</small>' : '') + '</figcaption></figure>';
  }).join("") : '<div class="rv rv--empty">' + svg("heart") + '<h3>¿Ya viniste a Beauty Zone?</h3><p>Muy pronto vas a ver acá lo que opinan mis clientas. Si ya te atendí, contame cómo te fue: tu opinión me ayuda muchísimo.</p><a class="btn btn--primary js-wa" data-msg="Hola Jenny! Te dejo mi opinión de Beauty Zone: ">Dejar mi opinión</a></div>';

  // Preguntas frecuentes
  $("#faq").innerHTML = FAQ.map(function (f) {
    return "<details><summary>" + f[0] + svg("plus") + "</summary><p>" + f[1] + "</p></details>";
  }).join("");

  // Íconos, links, menú
  $$("[data-ic]").forEach(function (el) { el.outerHTML = svg(el.dataset.ic); });
  $$(".ico").forEach(function (el) { el.innerHTML = el.dataset.i === "wa" ? WA_SVG : svg(el.dataset.i); });
  $$(".checks li").forEach(function (li) { li.insertAdjacentHTML("afterbegin", svg("check")); });
  $$(".js-book").forEach(function (a) { a.href = RESERVAS; a.target = "_blank"; a.rel = "noopener"; });
  $$(".js-wa").forEach(function (a) { a.href = waLink(a.dataset.msg || "Hola Jenny!"); a.target = "_blank"; a.rel = "noopener"; });
  $(".wa-float").innerHTML = WA_SVG;
  $("#year").textContent = new Date().getFullYear();

  var menuBtn = $("#menuBtn"), nav = $("#nav");
  menuBtn.addEventListener("click", function () { menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open")); });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }); });

  var header = $(".header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Aparición suave al bajar
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var els = $$(".section .head, .steps, .svc, .about__media, .about__txt, .gallery figure, .rv, .book > *, .faq, .contact > *");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; el.classList.add("in"); io.unobserve(el);
      el.addEventListener("transitionend", function () { el.style.transitionDelay = ""; }, { once: true });
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  els.forEach(function (el) {
    if (el.matches(".svc, .gallery figure")) el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 3) * 80 + "ms";
    el.classList.add("reveal"); io.observe(el);
  });
})();
