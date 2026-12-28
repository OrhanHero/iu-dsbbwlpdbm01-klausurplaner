/* =========================================================================
   Digitaler Klausurplaner fuer Eltern - Projekt-Website
   Vanilla JS (keine Abhaengigkeiten, keine Module, kein fetch).
   Funktioniert unter file:// und auf GitHub Pages.
   Aufgaben:
     (a) Mobile-Navigation ein-/ausklappen (Button mit aria-expanded)
     (b) aktiven Menuepunkt anhand des Dateinamens setzen (aria-current="page")
   ========================================================================= */
(function () {
  "use strict";

  // Markiert die <html>-Wurzel, damit CSS JS-abhaengiges Verhalten
  // (eingeklappte Mobile-Navigation) nur bei aktivem JS anwendet.
  document.documentElement.className += " js";

  function onReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  // Liefert den Dateinamen eines Pfads, z. B. "pages/bmc.html" -> "bmc.html".
  // Faellt auf "index.html" zurueck, wenn der Pfad auf einem Verzeichnis endet.
  function fileNameFromPath(path) {
    if (!path) {
      return "index.html";
    }
    // Query und Hash entfernen.
    path = path.split("?")[0].split("#")[0];
    var parts = path.split("/");
    var last = parts[parts.length - 1];
    if (!last) {
      return "index.html";
    }
    return last.toLowerCase();
  }

  function setupActiveNav() {
    var current = fileNameFromPath(window.location.pathname);
    var links = document.querySelectorAll(".site-nav__link");
    var i;
    var matched = false;

    for (i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      var target = fileNameFromPath(href);
      if (target === current) {
        links[i].setAttribute("aria-current", "page");
        matched = true;
      } else {
        links[i].removeAttribute("aria-current");
      }
    }

    // Fallback: Wird die Seite ueber eine Verzeichnis-URL geoeffnet,
    // ist der aktive Punkt "index.html".
    if (!matched) {
      for (i = 0; i < links.length; i++) {
        if (fileNameFromPath(links[i].getAttribute("href") || "") === "index.html") {
          links[i].setAttribute("aria-current", "page");
          break;
        }
      }
    }
  }

  function setupNavToggle() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (expanded) {
        nav.classList.remove("is-open");
      } else {
        nav.classList.add("is-open");
      }
    });
  }

  onReady(function () {
    setupActiveNav();
    setupNavToggle();
  });
})();
