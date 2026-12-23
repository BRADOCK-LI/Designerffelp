(() => {
  const page = document.currentScript.dataset.page;
  if (location.origin !== 'https://bradock-li.github.io' || !location.pathname.startsWith('/Designerffelp/') ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  function count() {
    if (document.visibilityState !== 'visible' || document.prerendering) return;
    document.removeEventListener('visibilitychange', count);
    document.removeEventListener('prerenderingchange', count);
    fetch('https://felpdesigner-visitas.felinellama16.chatgpt.site/' + page, {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true
    }).catch(() => {});
  }
  document.addEventListener('visibilitychange', count);
  document.addEventListener('prerenderingchange', count);
  count();
})();
