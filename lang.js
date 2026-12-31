// Show Japanese, English, Spanish or Italian. Order: ?lang=, the visitor's
// last choice, then the browser language (English if it is none of these).
(function () {
  var KEY = 'wingshot_page_lang';
  var q = (location.search.match(/[?&]lang=(ja|en|es|it)/) || [])[1];
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  var m = /^(ja|es|it)/i.exec(nav);
  var ui = q || saved || (m ? m[1].toLowerCase() : 'en');
  function apply(l) {
    document.documentElement.setAttribute('data-ui', l);
    document.documentElement.lang = l;
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }
  apply(ui);
  window.setLang = function (l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    apply(l);
  };
})();
