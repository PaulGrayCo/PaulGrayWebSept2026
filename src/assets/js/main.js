/* paulgray.com.au · main.js
   Progressive enhancement only: every page reads and every form
   submits with this file missing. See design-system.md 6 and 7. */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("js");

  var EMAIL = "paul@paulgray.com.au";
  var ERROR_HTML =
    'That didn\'t go through. Email me directly at <a href="mailto:' + EMAIL + '">' + EMAIL + "</a>.";

  function setStatus(form, state, html) {
    var el = form.querySelector(".form-status");
    if (!el) return;
    el.className = "form-status" + (state ? " is-" + state : "");
    el.innerHTML = html || "";
  }

  function lockForm(form, locked) {
    var btn = form.querySelector('[type="submit"]');
    if (btn) btn.disabled = locked;
  }

  function showSuccess(form) {
    var fieldset = form.querySelector(".form-fieldset");
    if (fieldset) fieldset.hidden = true;
    var helper = form.querySelector(".form-helper");
    if (helper) helper.hidden = true;
    setStatus(form, "success", form.dataset.success);
    var status = form.querySelector(".form-status");
    if (status) {
      status.setAttribute("tabindex", "-1");
      status.focus();
    }
  }

  /* ── Contact form (Web3Forms) ─────────────────────────────── */
  function enhanceWeb3Form(form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      lockForm(form, true);
      setStatus(form, "sending", "Sending…");

      var data = Object.fromEntries(new FormData(form));
      delete data.redirect;

      fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      })
        .then(function (res) { return res.json(); })
        .then(function (result) {
          if (!result.success) throw new Error(result.message || "Submission failed");
          showSuccess(form);
        })
        .catch(function () {
          lockForm(form, false);
          setStatus(form, "error", ERROR_HTML);
        });
    });
  }

  /* ── Kit native forms (pathway interest, coach waitlist) ──── */
  function enhanceKitForm(form) {
    form.addEventListener("submit", function (e) {
      if (form.dataset.fallback === "1") return; // let the browser post normally
      e.preventDefault();
      lockForm(form, true);
      setStatus(form, "sending", "Sending…");

      fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          showSuccess(form);
        })
        .catch(function () {
          // CORS or network trouble: fall back to a normal form post.
          form.dataset.fallback = "1";
          lockForm(form, false);
          setStatus(form, "", "");
          HTMLFormElement.prototype.submit.call(form);
        });
    });
  }

  document.querySelectorAll('form[data-form="web3forms"]').forEach(enhanceWeb3Form);
  document.querySelectorAll('form[data-form="kit"]').forEach(enhanceKitForm);

  // Returning from the no-JS Web3Forms redirect (/?sent=1#contact).
  if (/[?&]sent=1\b/.test(window.location.search)) {
    var contact = document.getElementById("contactForm");
    if (contact) showSuccess(contact);
  }

  /* ── YouTube click-to-load facade ─────────────────────────── */
  document.querySelectorAll(".video-facade").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + btn.dataset.yt + "?autoplay=1";
      iframe.title = btn.dataset.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      btn.replaceWith(iframe);
      iframe.focus();
    });
  });

  /* ── Motion ───────────────────────────────────────────────── */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  // Count-up: the final number is already in the HTML.
  function countUp(el) {
    var target = parseInt(el.textContent, 10);
    if (!target) return;
    var real = document.createElement("span");
    real.className = "visually-hidden";
    real.textContent = target;
    var shown = document.createElement("span");
    shown.setAttribute("aria-hidden", "true");
    shown.textContent = "0";
    el.textContent = "";
    el.append(real, shown);

    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / 1200, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      shown.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counts = document.querySelectorAll(".count");
  if (counts.length && "IntersectionObserver" in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        countObserver.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    counts.forEach(function (el) { countObserver.observe(el); });
  }
})();
