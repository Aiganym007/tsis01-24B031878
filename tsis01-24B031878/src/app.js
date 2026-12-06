/* app.js — application logic: language switching, persistence, mobile menu.
   Depends on the global TRANSLATIONS object from translations.js. */

"use strict";

(function () {
  var SUPPORTED_LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "portfolio-lang";

  var activeLang = DEFAULT_LANG;

  /* --- Storage helpers --- */

  function readStoredLang() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* Storage failure does not interrupt interface functionality. */
    }
  }

  /* --- Language helpers --- */

  function resolveLang(candidate) {
    return SUPPORTED_LANGS.indexOf(candidate) !== -1
      ? candidate
      : DEFAULT_LANG;
  }

  function getNested(obj, path) {
    var current = obj;

    for (var i = 0; i < path.length; i += 1) {
      if (current == null || typeof current !== "object") {
        return undefined;
      }

      current = current[path[i]];
    }

    return current;
  }

  function setPressedState(lang) {
    var buttons = document.querySelectorAll(
      ".lang-switch [data-lang]"
    );

    for (var i = 0; i < buttons.length; i += 1) {
      var isActive =
        buttons[i].getAttribute("data-lang") === lang;

      buttons[i].setAttribute(
        "aria-pressed",
        isActive ? "true" : "false"
      );
    }
  }

  /* --- Shared mobile menu localization --- */

  function updateMenuLabel() {
    var menuLabel = document.querySelector(
      ".menu-toggle-label"
    );

    var menuButton = document.querySelector(
      ".menu-toggle"
    );

    var dict = TRANSLATIONS[activeLang];

    if (!menuLabel || !menuButton || !dict) {
      return;
    }

    var expanded =
      menuButton.getAttribute("aria-expanded") === "true";

    menuLabel.textContent = expanded
      ? dict.menuClose
      : dict.menuOpen;
  }

  /* --- Language application --- */

  function applyTranslations(lang) {
    var dict = TRANSLATIONS[lang];

    if (!dict) return;

    var nodes = document.querySelectorAll("[data-i18n]");

    for (var i = 0; i < nodes.length; i += 1) {
      var path = nodes[i]
        .getAttribute("data-i18n")
        .split(".");

      var value = getNested(dict, path);

      if (typeof value === "string") {
        nodes[i].textContent = value;
      }
    }

    var attributeNodes = document.querySelectorAll(
      "[data-i18n-attr]"
    );

    for (var j = 0; j < attributeNodes.length; j += 1) {
      var instruction = attributeNodes[j]
        .getAttribute("data-i18n-attr")
        .split(":");

      if (
        instruction.length !== 2 ||
        !instruction[0] ||
        !instruction[1]
      ) {
        continue;
      }

      var attributeValue = getNested(
        dict,
        instruction[1].split(".")
      );

      if (typeof attributeValue === "string") {
        attributeNodes[j].setAttribute(
          instruction[0],
          attributeValue
        );
      }
    }

    document.documentElement.setAttribute(
      "lang",
      dict.meta.htmlLang
    );

    document.title = dict.meta.title;

    var metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        dict.meta.description
      );
    }

    updateMenuLabel();

    setPressedState(lang);
  }

  function setLang(lang, options) {
    var resolved = resolveLang(lang);

    activeLang = resolved;

    applyTranslations(resolved);

    if (!options || options.persist !== false) {
      storeLang(resolved);
    }
  }

  function initLanguage() {
    var urlLang = new URLSearchParams(
      window.location.search
    ).get("lang");

    var stored = readStoredLang();

    var initial = resolveLang(
      urlLang || stored || DEFAULT_LANG
    );

    setLang(initial);

    var buttons = document.querySelectorAll(
      ".lang-switch [data-lang]"
    );

    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener("click", function (event) {
        setLang(
          event.currentTarget.getAttribute("data-lang")
        );
      });
    }
  }

  /* --- Mobile navigation menu --- */

  function initMobileMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var list = document.getElementById("nav-menu");

    if (!toggle || !list) return;

    function setMenu(open) {
      toggle.setAttribute(
        "aria-expanded",
        open ? "true" : "false"
      );

      list.classList.toggle("is-open", open);

      updateMenuLabel();
    }

    toggle.addEventListener("click", function () {
      var isOpen =
        toggle.getAttribute("aria-expanded") === "true";

      setMenu(!isOpen);
    });

    list.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        toggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !event.target.closest(".site-nav")
      ) {
        setMenu(false);
      }
    });
  }

  /* --- Boot --- */

  document.addEventListener("DOMContentLoaded", function () {
    initLanguage();
    initMobileMenu();
  });
})();
