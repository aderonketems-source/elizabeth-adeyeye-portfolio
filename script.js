(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Scroll reveals */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* FAQ accordion */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-a").style.maxHeight = "0px";
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* Subtle hero parallax (pointer fine devices only) */
  var stage = document.querySelector(".hero-stage");
  if (stage && !reduced && window.matchMedia("(pointer: fine)").matches) {
    var layers = stage.querySelectorAll("[data-parallax]");
    var base = [];
    layers.forEach(function (el) { base.push(el.style.transform || ""); });
    var raf = null;
    stage.addEventListener("pointermove", function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var r = stage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        layers.forEach(function (el, i) {
          var depth = parseFloat(el.getAttribute("data-parallax")) || 0;
          var rotate = el.classList.contains("browser-card") ? " rotate(-2deg)"
            : el.classList.contains("phone-card") ? " rotate(3deg)"
            : el.classList.contains("toast") ? " rotate(-2deg)" : "";
          el.style.transform = "translate(" + (x * depth) + "px," + (y * depth) + "px)" + rotate;
        });
      });
    });
    stage.addEventListener("pointerleave", function () {
      layers.forEach(function (el, i) { el.style.transform = base[i]; });
    });
  }
})();

/* active navigation */
(function(){if(!("IntersectionObserver" in window))return;var links=document.querySelectorAll("#navLinks a");
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.hash==="#"+e.target.id)})})},{rootMargin:"-40% 0px -55% 0px"});
document.querySelectorAll("main section[id]").forEach(function(s){o.observe(s)})})();
