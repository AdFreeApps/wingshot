// Show Japanese or English. Order: ?lang=ja|en, the visitor's last choice,
// then the browser language (Japanese if it starts with "ja", else English).
(function () {
  var KEY = 'wingshot_page_lang';
  var q = (location.search.match(/[?&]lang=(ja|en)/) || [])[1];
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  var ui = q || saved || (/^ja/i.test(nav) ? 'ja' : 'en');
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
