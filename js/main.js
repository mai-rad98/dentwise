(function () {
  "use strict";
  var P = window.PRACTICE || {};

  var waUrl =
    "https://wa.me/" +
    String(P.whatsapp || "").replace(/\D/g, "") +
    "?text=" +
    encodeURIComponent(P.whatsappMessage || "");

  function each(sel, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), fn);
  }

  // Links
  each("[data-whatsapp]", function (el) {
    el.href = waUrl;
    el.target = "_blank";
    el.rel = "noopener";
  });
  each("[data-phone]", function (el) {
    el.href = "tel:" + P.phoneDial;
    if (el.hasAttribute("data-fill")) el.textContent = P.phoneDisplay;
  });
  each("[data-phone2]", function (el) {
    el.href = "tel:" + P.phone2Dial;
    if (el.hasAttribute("data-fill")) el.textContent = P.phone2Display;
  });
  each("[data-email]", function (el) {
    el.href = "mailto:" + P.email;
    if (el.hasAttribute("data-fill")) el.textContent = P.email;
  });
  each("[data-facebook]", function (el) {
    el.href = P.facebookUrl;
  });
  each("[data-address]", function (el) {
    el.textContent = P.address;
  });
  each("[data-map]", function (el) {
    el.src = P.mapsEmbedUrl;
  });

  // Opening hours
  each("[data-hours]", function (tbody) {
    tbody.innerHTML = "";
    (P.hours || []).forEach(function (row) {
      var tr = document.createElement("tr");
      row.forEach(function (cell) {
        var td = document.createElement("td");
        td.textContent = cell;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  });

  // Footer year
  each("[data-year]", function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Logo fallback: hide the image if assets/logo.jpg is missing (name text stays)
  each("img.logo-img, img.hero-logo", function (img) {
    function fail() {
      img.style.display = "none";
    }
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    each("#site-nav a", function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Header shadow on scroll
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
