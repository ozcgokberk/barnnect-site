// TR/EN geçişi: seçim localStorage'da saklanır; yoksa tarayıcı dili (Türkçe değilse İngilizce).
(function () {
  var KEY = "barnnect-lang";
  function initial() {
    try { var saved = localStorage.getItem(KEY); if (saved === "tr" || saved === "en") return saved; } catch (e) {}
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) { if (/^tr\b/i.test(langs[i])) return "tr"; if (/^en\b/i.test(langs[i])) return "en"; }
    return "en";
  }
  function apply(lang) {
    var root = document.documentElement;
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.getAttribute("content");
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute("aria-pressed", buttons[i].dataset.lang === lang ? "true" : "false");
  }
  var current = initial();
  apply(current);
  document.addEventListener("DOMContentLoaded", function () { apply(document.documentElement.getAttribute("data-lang") || current); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang button");
    if (!b) return;
    try { localStorage.setItem(KEY, b.dataset.lang); } catch (err) {}
    apply(b.dataset.lang);
  });
})();
