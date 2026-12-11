/* Apply the saved language before first paint to avoid a direction flash. */
(function () {
  var lang = null;
  try {
    var q = new URLSearchParams(window.location.search).get('lang');
    lang = (q === 'en' || q === 'he') ? q : window.localStorage.getItem('gm-lang');
  } catch (e) { lang = null; }
  if (lang === 'en') {
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.setAttribute('dir', 'ltr');
  }
})();
