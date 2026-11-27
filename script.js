/* NimbusFlow — page behaviour.
   One IIFE, no globals. Each module is a function that owns its own DOM lookups and listeners,
   and fails silently when its elements are missing, so the page still works on partial markup. */
(function () {
  "use strict";

  var DATA = [
    { day: "Mon", ok: 412, fail: 6 },
    { day: "Tue", ok: 438, fail: 4 },
    { day: "Wed", ok: 401, fail: 11 },
    { day: "Thu", ok: 456, fail: 3 },
    { day: "Fri", ok: 468, fail: 7 },
    { day: "Sat", ok: 190, fail: 1 },
    { day: "Sun", ok: 176, fail: 2 }
  ];

  var SVG_NS = "http://www.w3.org/2000/svg";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* Mobile navigation: a disclosure button that toggles a list. Escape closes it and returns focus. */
  function initNav() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    var label = document.querySelector(".menu-toggle-label");
    if (!toggle || !nav) { return; }

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (label) { label.textContent = open ? "Close" : "Menu"; }
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) { setOpen(false); }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    /* Leaving the mobile breakpoint: the desktop nav is always visible, so reset state. */
    var desktop = window.matchMedia("(min-width: 768px)");
    desktop.addEventListener("change", function (event) {
      if (event.matches) { setOpen(false); }
    });
  }

  /* Hero image: when the file fails to load, swap in an inline fallback that keeps the alt text
     readable. The broken-image icon never shows because the <img> is removed. */
  function initImageFallbacks() {
    document.querySelectorAll("img[data-fallback]").forEach(function (img) {
      function swap() {
        var box = document.createElement("div");
        box.className = "image-fallback";
        box.setAttribute("role", "img");
        box.setAttribute("aria-label", img.alt);
        var strong = document.createElement("strong");
        strong.textContent = "Preview unavailable";
        var text = document.createElement("span");
        text.textContent = img.getAttribute("data-fallback");
        box.appendChild(strong);
        box.appendChild(text);
        img.replaceWith(box);
      }
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
        swap();
      } else {
        img.addEventListener("error", swap, { once: true });
      }
    });
  }

  /* Chart: builds SVG bars from DATA. The empty state hides the bars and shows a message. */
  function initChart() {
    var card = document.getElementById("chart-card");
    var groups = document.getElementById("chart-bars");
    var empty = document.getElementById("chart-empty");
    var toggle = document.getElementById("toggle-data");
    if (!card || !groups || !empty || !toggle) { return; }

    var W = 560;
    var H = 240;
    var PAD = 32;
    var max = Math.max.apply(null, DATA.map(function (d) { return d.ok + d.fail; }));
    var slot = (W - PAD * 2) / DATA.length;
    var barWidth = slot * 0.6;
    var plotHeight = H - PAD * 2;

    function el(name, attrs, text) {
      var node = document.createElementNS(SVG_NS, name);
      Object.keys(attrs).forEach(function (key) { node.setAttribute(key, attrs[key]); });
      if (text !== undefined) { node.textContent = text; }
      return node;
    }

    function renderBars() {
      groups.textContent = "";
      DATA.forEach(function (d, i) {
        var x = PAD + i * slot + (slot - barWidth) / 2;
        var okH = (d.ok / max) * plotHeight;
        var failH = (d.fail / max) * plotHeight;
        var okY = H - PAD - okH;
        groups.appendChild(el("rect", { class: "chart-bar-ok", x: x.toFixed(1), y: okY.toFixed(1), width: barWidth.toFixed(1), height: okH.toFixed(1), rx: 4 }));
        groups.appendChild(el("rect", { class: "chart-bar-fail", x: x.toFixed(1), y: (okY - failH).toFixed(1), width: barWidth.toFixed(1), height: failH.toFixed(1), rx: 4 }));
        groups.appendChild(el("text", { class: "chart-axis", x: (x + barWidth / 2).toFixed(1), y: H - 10, "text-anchor": "middle" }, d.day));
      });
    }

    function setEmpty(isEmpty) {
      card.classList.toggle("is-empty", isEmpty);
      empty.hidden = !isEmpty;
      if (isEmpty) {
        groups.textContent = "";
      } else {
        renderBars();
      }
      toggle.setAttribute("aria-pressed", String(isEmpty));
      toggle.textContent = isEmpty ? "Show sample data" : "Show empty state";
    }

    toggle.addEventListener("click", function () {
      setEmpty(toggle.getAttribute("aria-pressed") !== "true");
    });

    setEmpty(false);
  }

  /* Scroll reveal: an IntersectionObserver adds .is-visible once. Unobserves after reveal, so
     there is no scroll listener running for the life of the page. */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) { return; }
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (node) { node.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (node) { observer.observe(node); });
  }

  /* Trial form: validates, shows loading on the button, and shows an error with a retry
     when submission fails. The endpoint comes from data-endpoint; if it is empty (static hosting),
     the submit fails and the error state is what the visitor sees. */
  function initTrialForm() {
    var form = document.getElementById("trial-form");
    if (!form) { return; }

    var email = document.getElementById("email");
    var emailError = document.getElementById("email-error");
    var submit = document.getElementById("submit");
    var label = submit.querySelector(".btn-label");
    var status = document.getElementById("form-status");
    var errorBox = document.getElementById("form-error");
    var retry = document.getElementById("retry");
    var endpoint = form.getAttribute("data-endpoint") || "";

    function validate() {
      var value = email.value.trim();
      var ok = EMAIL_RE.test(value);
      email.setAttribute("aria-invalid", ok ? "false" : "true");
      emailError.hidden = ok;
      emailError.textContent = ok ? "" : (value ? "That address does not look valid. Check for typos." : "Enter your work email to continue.");
      return ok;
    }

    function setLoading(loading) {
      submit.classList.toggle("is-loading", loading);
      submit.disabled = loading;
      submit.setAttribute("aria-busy", String(loading));
      label.textContent = loading ? "Starting your trial…" : "Start free trial";
      email.disabled = loading;
      status.textContent = loading ? "Sending your sign-in link." : "";
    }

    function showError(on) {
      errorBox.hidden = !on;
      status.textContent = on ? "" : status.textContent;
    }

    /* Timeout keeps a stalled request from leaving the button in the loading state forever. */
    function send(address) {
      if (!endpoint) {
        return Promise.reject(new Error("No trial endpoint is configured for this page."));
      }
      var controller = typeof AbortController === "function" ? new AbortController() : null;
      var timer = setTimeout(function () { if (controller) { controller.abort(); } }, 10000);
      return fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: address }),
        signal: controller ? controller.signal : undefined
      }).then(function (response) {
        if (!response.ok) { throw new Error("HTTP " + response.status); }
        return response;
      }).finally(function () { clearTimeout(timer); });
    }

    function attempt() {
      var address = email.value.trim();
      showError(false);
      setLoading(true);
      send(address).then(function () {
        setLoading(false);
        status.textContent = "Check " + address + " for your sign-in link.";
        form.reset();
      }).catch(function () {
        setLoading(false);
        showError(true);
        retry.focus();
      });
    }

    email.addEventListener("blur", function () {
      if (email.value) { validate(); }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) {
        email.focus();
        return;
      }
      attempt();
    });

    retry.addEventListener("click", attempt);
  }

  /* Boot: run each module once the DOM is ready. */
  function boot() {
    document.documentElement.classList.add("js");
    initNav();
    initImageFallbacks();
    initChart();
    initReveal();
    initTrialForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
