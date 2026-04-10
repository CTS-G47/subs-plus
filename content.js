(() => {
  const DEFAULTS = {
    fontSize: 115,
    bold: false,
    outlineWidth: 2.5,
    outlineColor: '#000000',
    color: '#ffffff',
    removeDefaultBackground: true
  };

  let styleEl = null;
  let currentPrefs = null;

  const REG_FONT = 

  function getOrCreate() {
    if (styleEl && document.head && document.head.contains(styleEl)) return styleEl;
    if (!document.head) return null;
    styleEl = document.createElement('style');
    styleEl.id = 'pss-style';
    document.head.appendChild(styleEl);
    return styleEl;
  }

  function buildCSS(p) {
    const f = { ...DEFAULTS, ...p };
    return `
@font-face {
  font-family: 'Montserrat';
  src: url('data:font/truetype;base64,${REG_FONT}') format('truetype');
  font-weight: normal;
}
@font-face {
  font-family: 'Montserrat';
  src: url('data:font/truetype;base64,${REG_FONT}') format('truetype');
  font-weight: bold;
}

/* kill amazon default backgrounds */
${f.removeDefaultBackground ? `
[id*="dv-web-player"] span[style*="background-color"],
div[class*="atvwebplayersdk"] span[style*="background-color"],
div[class*="timedTextWindow"] span[style*="background"],
div[class*="timed-text"] span[style*="background"] {
  background-color: transparent !important;
  background: transparent !important;
  box-shadow: none !important;
}` : ''}

/* subtitle text */
div[class*="atvwebplayersdk-timeddisplay"] span,
div[class*="atvwebplayersdk-timeddisplay-text"] span,
div[class*="atvwebplayersdk-captions"] span,
div[class*="timedTextWindow"] span,
div[class*="timed-text"] span,
[id*="dv-web-player"] div[class*="f35bt"] span,
[id*="dv-web-player"] p > span,
.atvwebplayersdk-captions-text span {
  font-family: 'Montserrat', sans-serif !important;
  font-size: ${f.fontSize}% !important;
  font-weight: ${f.bold ? 'bold' : 'normal'} !important;
  color: ${f.color} !important;
  background-color: transparent !important;
  background: transparent !important;
  -webkit-text-stroke: ${f.outlineWidth}px ${f.outlineColor} !important;
  paint-order: stroke fill !important;
  text-shadow: none !important;
  padding: 0 !important;
  border-radius: 0 !important;
}
`.trim();
  }

  function apply(prefs) {
    currentPrefs = prefs;
    const el = getOrCreate();
    if (el) el.textContent = buildCSS(prefs);
  }

  new MutationObserver(() => {
    if (styleEl && !document.head?.contains(styleEl)) {
      styleEl = null;
      if (currentPrefs) apply(currentPrefs);
    }
  }).observe(document.documentElement, { childList: true, subtree: false });

  chrome.storage.sync.get('subtitlePrefs', d => apply(d.subtitlePrefs || DEFAULTS));

  chrome.runtime.onMessage.addListener((msg, _, res) => {
    if (msg.type === 'UPDATE_PREFS') { apply(msg.prefs); res({ ok: true }); }
  });
})();
