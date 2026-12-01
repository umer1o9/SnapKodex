/* Snap Kodex cookie consent. Google Analytics stays off until the visitor accepts.
   The choice is kept in localStorage (no cookie) for 12 months. */
(function () {
  "use strict";
  var GA_ID = "G-KY185RDQ32";
  var KEY = "sk-consent";
  var MAX_AGE = 365 * 24 * 60 * 60 * 1000;
  var banner = null;
  var gaLoaded = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // Consent Mode v2 defaults: everything denied until the visitor chooses.
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  function readChoice() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "null");
      if (o && (o.v === "granted" || o.v === "denied") && typeof o.t === "number" && Date.now() - o.t < MAX_AGE) return o.v;
    } catch (e) {}
    return null;
  }
  function saveChoice(v) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  function loadGA() {
    window.gtag("consent", "update", { analytics_storage: "granted" });
    if (gaLoaded) return;
    gaLoaded = true;
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  function clearGaCookies() {
    var host = location.hostname;
    var parts = host.split(".");
    var domains = ["", host, "." + host];
    if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
    else domains.push("." + host);
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0 || name === "_gid" || name.indexOf("_gat") === 0) {
        domains.forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }

  function closeBanner() {
    if (banner) { banner.hidden = true; }
    document.documentElement.classList.remove("has-consent-banner");
    document.documentElement.style.removeProperty("--cb-h");
  }

  function choose(v) {
    saveChoice(v);
    if (v === "granted") loadGA();
    else {
      window.gtag("consent", "update", { analytics_storage: "denied" });
      clearGaCookies();
    }
    var opener = banner && banner.__opener;
    closeBanner();
    if (opener && opener.focus) opener.focus();
  }

  function buildBanner() {
    if (banner) return banner;
    banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.id = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.innerHTML =
      '<p class="cookie-banner__text">We use Google Analytics cookies to understand how the site is used, only if you accept. ' +
      '<a href="/privacy/">Privacy policy</a></p>' +
      '<div class="cookie-banner__actions">' +
      '<button type="button" class="cookie-banner__btn" data-consent="denied">Reject</button>' +
      '<button type="button" class="cookie-banner__btn" data-consent="granted">Accept</button>' +
      "</div>";
    banner.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-consent]");
      if (b) choose(b.getAttribute("data-consent"));
    });
    banner.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && readChoice()) { closeBanner(); if (banner.__opener) banner.__opener.focus(); }
    });
    document.body.appendChild(banner);
    return banner;
  }

  function showBanner(opener, focus) {
    buildBanner();
    banner.__opener = opener || null;
    banner.hidden = false;
    document.documentElement.classList.add("has-consent-banner");
    document.documentElement.style.setProperty("--cb-h", banner.offsetHeight + "px");
    if (focus) {
      var first = banner.querySelector("button");
      if (first) first.focus();
    }
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-cookie-settings]");
    if (a) { e.preventDefault(); showBanner(a, true); }
  });

  function init() {
    var c = readChoice();
    if (c === "granted") loadGA();
    else if (c === null) showBanner(null, false);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
