/* Leandro Fagúndez — interacción del sitio */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.remove("no-js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Cabecera: fondo al desplazarse ---------- */
  var cabecera = document.querySelector(".cabecera");
  var esPortada = document.body.classList.contains("con-portada");
  function actualizarCabecera() {
    if (!cabecera) return;
    var limite = esPortada ? window.innerHeight * 0.6 : 8;
    cabecera.classList.toggle("es-solida", window.scrollY > limite);
  }
  actualizarCabecera();
  window.addEventListener("scroll", actualizarCabecera, { passive: true });
  window.addEventListener("resize", actualizarCabecera);

  /* ---------- Menú móvil ---------- */
  var botonMenu = document.querySelector(".menu-boton");
  var menuMovil = document.getElementById("menu-movil");
  if (botonMenu && menuMovil) {
    var etiqueta = botonMenu.querySelector(".menu-boton__texto");
    var abrir = function (estado) {
      botonMenu.setAttribute("aria-expanded", String(estado));
      menuMovil.classList.toggle("esta-abierto", estado);
      menuMovil.setAttribute("aria-hidden", String(!estado));
      if ("inert" in menuMovil) menuMovil.inert = !estado;
      cabecera.classList.toggle("menu-abierto", estado);
      document.body.classList.toggle("sin-scroll", estado);
      if (etiqueta) etiqueta.textContent = estado ? "Cerrar" : "Menú";
      if (estado) {
        var primero = menuMovil.querySelector("a");
        if (primero) primero.focus();
      }
    };
    if ("inert" in menuMovil) menuMovil.inert = true;
    botonMenu.addEventListener("click", function () {
      abrir(botonMenu.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && botonMenu.getAttribute("aria-expanded") === "true") {
        abrir(false);
        botonMenu.focus();
      }
    });
    menuMovil.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var focos = [botonMenu].concat(Array.prototype.slice.call(menuMovil.querySelectorAll("a")));
      var i = focos.indexOf(document.activeElement);
      if (e.shiftKey && i <= 1 && document.activeElement === focos[1]) { e.preventDefault(); botonMenu.focus(); }
      else if (!e.shiftKey && i === focos.length - 1) { e.preventDefault(); botonMenu.focus(); }
    });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (m) {
      if (m.matches) abrir(false);
    });
  }

  /* ---------- Revelado de bloques ---------- */
  var revelables = document.querySelectorAll(".revelar");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revelables.forEach(function (el) { io.observe(el); });
  } else {
    revelables.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Portada audiovisual ---------- */
  var portada = document.querySelector("[data-portada]");
  if (portada) iniciarPortada(portada);

  function iniciarPortada(raiz) {
    var video = raiz.querySelector("video");
    var btnSonido = raiz.querySelector("[data-sonido]");
    var btnPausa = raiz.querySelector("[data-pausa]");
    var cajaSub = raiz.querySelector(".portada__subtitulos");
    if (!video) return;

    var vertical = window.matchMedia("(orientation: portrait) and (max-width: 900px)");
    var modo = "silencio"; // silencio | voz
    var disponible = false;

    function fuente(conVoz) {
      var o = vertical.matches ? "v" : "h";
      return video.dataset[(conVoz ? "voz" : "silencio") + o.toUpperCase()] || "";
    }

    function setTexto(btn, texto, etiquetaAria) {
      var t = btn.querySelector(".control__texto");
      if (t) t.textContent = texto;
      btn.setAttribute("aria-label", etiquetaAria || texto);
    }

    function setIcono(btn, nombre) {
      var uso = btn.querySelector("use");
      if (uso) uso.setAttribute("href", "#i-" + nombre);
    }

    function marcarPausa(pausado) {
      if (!btnPausa) return;
      setTexto(btnPausa, pausado ? "Reproducir" : "Pausa", pausado ? "Reproducir video" : "Pausar video");
      setIcono(btnPausa, pausado ? "play" : "pausa");
      btnPausa.setAttribute("aria-pressed", String(!pausado));
    }

    function marcarSonido() {
      if (!btnSonido) return;
      var activo = modo === "voz";
      btnSonido.setAttribute("aria-pressed", String(activo));
      setTexto(btnSonido, activo ? "Silenciar" : "Sonido", activo ? "Silenciar video" : "Activar sonido");
      setIcono(btnSonido, activo ? "sonido" : "silencio");
    }

    function subtitulos(activo) {
      var pista = video.textTracks && video.textTracks[0];
      if (!pista) return;
      pista.mode = activo ? "hidden" : "disabled";
      if (!activo && cajaSub) cajaSub.innerHTML = "";
    }

    if (video.textTracks && video.textTracks[0] && cajaSub) {
      video.textTracks[0].addEventListener("cuechange", function () {
        var activas = this.activeCues;
        cajaSub.innerHTML = "";
        if (activas && activas.length) {
          var s = document.createElement("span");
          s.textContent = activas[0].text;
          cajaSub.appendChild(s);
        }
      });
    }

    function cargar(conVoz, reproducir) {
      var src = fuente(conVoz);
      if (!src) { sinVideo(); return; }
      video.muted = !conVoz;
      video.loop = !conVoz;
      if (video.getAttribute("src") !== src) {
        video.setAttribute("src", src);
        video.load();
      } else {
        video.currentTime = 0;
      }
      subtitulos(conVoz);
      if (reproducir) {
        var p = video.play();
        if (p && p.catch) p.catch(function () { marcarPausa(true); });
      }
    }

    function sinVideo() {
      // Sin archivo disponible: queda el fotograma fijo y se ocultan los controles.
      disponible = false;
      video.classList.remove("esta-listo");
      if (btnSonido) btnSonido.hidden = true;
      if (btnPausa) btnPausa.hidden = true;
    }

    video.addEventListener("playing", function () {
      disponible = true;
      video.classList.add("esta-listo");
      if (btnSonido) btnSonido.hidden = false;
      if (btnPausa) btnPausa.hidden = false;
      marcarPausa(false);
    });
    video.addEventListener("pause", function () { if (!video.ended) marcarPausa(true); });
    video.addEventListener("error", sinVideo, true);
    video.addEventListener("ended", function () {
      // Al terminar la versión con voz, vuelve a la portada en silencio.
      if (modo === "voz") { modo = "silencio"; marcarSonido(); cargar(false, true); }
    });

    if (btnSonido) btnSonido.addEventListener("click", function () {
      modo = modo === "voz" ? "silencio" : "voz";
      marcarSonido();
      cargar(modo === "voz", true);
    });

    if (btnPausa) btnPausa.addEventListener("click", function () {
      if (video.paused) {
        if (!video.getAttribute("src")) { cargar(modo === "voz", true); return; }
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        video.pause();
      }
    });

    vertical.addEventListener("change", function () {
      if (disponible && modo === "silencio") cargar(false, !video.paused);
    });

    // Pausa cuando la portada sale de la vista (ahorro de batería).
    if ("IntersectionObserver" in window) {
      var pausadoPorScroll = false;
      new IntersectionObserver(function (en) {
        var e = en[0];
        if (!e.isIntersecting && !video.paused && modo === "silencio") { video.pause(); pausadoPorScroll = true; }
        else if (e.isIntersecting && pausadoPorScroll) { pausadoPorScroll = false; video.play().catch(function () {}); }
      }, { threshold: 0.15 }).observe(raiz);
    }

    marcarSonido();
    if (reduceMotion.matches) {
      // Movimiento reducido: fotograma fijo y botón «Reproducir».
      marcarPausa(true);
      if (fuente(false)) { if (btnPausa) btnPausa.hidden = false; } else sinVideo();
      if (btnSonido) btnSonido.hidden = true;
    } else {
      marcarPausa(true);
      cargar(false, true);
    }
  }

  /* ---------- Video destacado (carga bajo demanda) ---------- */
  document.querySelectorAll("[data-embed]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-embed");
      if (!url) {
        var aviso = btn.querySelector(".video-destacado__play span");
        if (aviso) aviso.textContent = "Video disponible próximamente";
        return;
      }
      var f = document.createElement("iframe");
      f.src = url + (url.indexOf("?") > -1 ? "&" : "?") + "autoplay=1";
      f.title = btn.getAttribute("data-titulo") || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      var marco = document.createElement("div");
      marco.className = btn.className;
      marco.appendChild(f);
      btn.replaceWith(marco);
      f.focus();
    });
  });

  /* ---------- Subnavegación de Trayectoria ---------- */
  var subLinks = document.querySelectorAll(".subnav a[href^='#']");
  if (subLinks.length && "IntersectionObserver" in window) {
    var mapa = {};
    subLinks.forEach(function (a) { mapa[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (e.isIntersecting) {
          subLinks.forEach(function (a) { a.classList.remove("activo"); a.removeAttribute("aria-current"); });
          var a = mapa[e.target.id];
          if (a) { a.classList.add("activo"); a.setAttribute("aria-current", "location"); }
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(mapa).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
  }

  /* ---------- Formulario de contacto ---------- */
  var form = document.querySelector("[data-formulario]");
  if (form) iniciarFormulario(form);

  function iniciarFormulario(form) {
    var ayudas = {
      consultoria: "Contanos el tipo de proyecto (campaña, gobierno, investigación) y en qué etapa se encuentra.",
      conferencias: "Indicá fecha tentativa, ciudad y nombre del evento.",
      prensa: "Indicá el medio o la editorial, el tema y el plazo de entrega."
    };
    var ayuda = form.querySelector("[data-ayuda-mensaje]");
    var mensaje = form.querySelector("#mensaje");
    var estadoOk = document.getElementById("estado-ok");
    var estadoError = document.getElementById("estado-error");

    function actualizarAyuda() {
      var sel = form.querySelector("input[name='motivo']:checked");
      if (sel && ayuda) ayuda.textContent = ayudas[sel.value] || "";
      if (sel && mensaje) mensaje.placeholder = ayudas[sel.value] || "";
    }

    // Motivo elegido desde cualquier llamado a la acción: /contacto/?motivo=conferencias
    var motivo = new URLSearchParams(location.search).get("motivo");
    if (motivo) {
      var radio = form.querySelector("input[name='motivo'][value='" + motivo.replace(/[^a-z]/g, "") + "']");
      if (radio) radio.checked = true;
    }
    actualizarAyuda();
    form.addEventListener("change", function (e) { if (e.target.name === "motivo") actualizarAyuda(); });

    function validar(campo) {
      var err = document.getElementById(campo.id + "-error");
      var msg = "";
      if (campo.validity.valueMissing) msg = "Este campo es obligatorio.";
      else if (campo.validity.typeMismatch) msg = "Revisá el formato del correo.";
      else if (campo.validity.tooShort) msg = "Contanos un poco más (mínimo " + campo.minLength + " caracteres).";
      campo.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg;
      return !msg;
    }

    var campos = form.querySelectorAll("input[required], textarea[required]");
    campos.forEach(function (c) {
      c.addEventListener("blur", function () { if (c.value) validar(c); });
      c.addEventListener("input", function () { if (c.getAttribute("aria-invalid") === "true") validar(c); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      estadoOk.hidden = true;
      estadoError.hidden = true;
      var primeroInvalido = null;
      campos.forEach(function (c) { if (!validar(c) && !primeroInvalido) primeroInvalido = c; });
      if (primeroInvalido) { primeroInvalido.focus(); return; }

      var datos = new FormData(form);
      var endpoint = form.getAttribute("data-endpoint");
      var boton = form.querySelector("[type='submit']");
      var textoBoton = boton.textContent;

      function exito() {
        form.reset();
        actualizarAyuda();
        estadoOk.hidden = false;
        estadoOk.focus();
      }
      function fallo() {
        // Se conservan los campos y se explica cómo reintentar.
        estadoError.hidden = false;
        estadoError.focus();
      }

      if (endpoint) {
        boton.disabled = true;
        boton.textContent = "Enviando…";
        fetch(endpoint, { method: "POST", body: datos, headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); exito(); })
          .catch(fallo)
          .finally(function () { boton.disabled = false; boton.textContent = textoBoton; });
        return;
      }

      // Sin servicio de envío configurado: se abre el correo del visitante con el mensaje armado.
      var correo = form.getAttribute("data-correo");
      if (!correo) { fallo(); return; }
      var etiquetas = { consultoria: "Consultoría", conferencias: "Conferencias", prensa: "Prensa y libros" };
      var asunto = "[" + (etiquetas[datos.get("motivo")] || "Contacto") + "] " + datos.get("nombre");
      var cuerpo = datos.get("mensaje") + "\n\n—\n" + datos.get("nombre") +
        (datos.get("organizacion") ? "\n" + datos.get("organizacion") : "") + "\n" + datos.get("email");
      window.location.href = "mailto:" + correo + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);
      exito();
    });
  }

  /* ---------- Año en el pie ---------- */
  document.querySelectorAll("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
