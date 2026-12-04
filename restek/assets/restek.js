/* UKM Rekayasa Teknologi UNY — interaksi ringan tanpa dependensi */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Animasi masuk saat elemen terlihat */
  function setupReveal() {
    var targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* 2. Sorot menu sesuai bagian yang sedang dibaca */
  function setupNavHighlight() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    if (!links.length || !("IntersectionObserver" in window)) return;

    var map = {};
    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section) map[id] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            link.removeAttribute("aria-current");
          });
          var link = map[entry.target.id];
          if (link) link.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    Object.keys(map).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }

  /* 3. Filter arsip prestasi berdasarkan divisi */
  function setupArchiveFilter() {
    var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    if (!chips.length) return;

    var records = Array.prototype.slice.call(document.querySelectorAll("[data-division]"));
    var groups = Array.prototype.slice.call(document.querySelectorAll(".yeargroup"));
    var counter = document.querySelector("[data-count]");
    var empty = document.querySelector("[data-empty]");

    function apply(division) {
      var shown = 0;

      records.forEach(function (record) {
        var match = division === "semua" || record.getAttribute("data-division") === division;
        record.hidden = !match;
        if (match) shown += 1;
      });

      groups.forEach(function (group) {
        var hasVisible = group.querySelector("[data-division]:not([hidden])");
        group.hidden = !hasVisible;
      });

      if (counter) counter.textContent = String(shown);
      if (empty) empty.hidden = shown !== 0;
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (other) {
          other.setAttribute("aria-pressed", other === chip ? "true" : "false");
        });
        apply(chip.getAttribute("data-filter"));
      });
    });

    apply("semua");
  }

  /* 4. Hitung perkiraan durasi baca pada halaman sambutan */
  function setupSpeechMeter() {
    var speech = document.querySelector("[data-speech]");
    var output = document.querySelector("[data-words]");
    if (!speech || !output) return;

    // Hitung kata yang benar-benar diucapkan: paragraf, tanpa petunjuk panggung
    var parts = Array.prototype.slice.call(speech.querySelectorAll("p:not(.stage)"));
    var words = parts
      .map(function (node) {
        return node.textContent || "";
      })
      .join(" ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    var minutes = words / 130;
    output.textContent = words + " kata ≈ " + minutes.toFixed(1).replace(".", ",") + " menit";
  }

  function boot() {
    setupReveal();
    setupNavHighlight();
    setupArchiveFilter();
    setupSpeechMeter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
