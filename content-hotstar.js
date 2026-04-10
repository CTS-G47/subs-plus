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

  const REG_FONT = "";

  function getOrCreate() {
    if (styleEl && document.head && document.head.contains(styleEl)) return styleEl;
    if (!document.head) return null;
    styleEl = document.createElement('style');
    styleEl.id = 'pss-style-hotstar';
    document.head.appendChild(styleEl);
    return styleEl;
  }

  function buildCSS(p) {
    const f = { ...DEFAULTS, ...p };

    // Build font-face only if REG_FONT is populated
    const fontFace = REG_FONT ? `
@font-face {
  font-family: 'Montserrat';
  src: url('data:font/truetype;base64,${REG_FONT}') format('truetype');
  font-weight: normal;
}
@font-face {
  font-family: 'Montserrat';
  src: url('data:font/truetype;base64,${REG_FONT}') format('truetype');
  font-weight: bold;
}` : '';

    const fontFamily = REG_FONT ? "'Montserrat', sans-serif" : "sans-serif";

    return `
${fontFace}

/* ============================================
   JioHotstar Subtitle Overrides
   ============================================ */

/* Remove default subtitle backgrounds */
${f.removeDefaultBackground ? `
/* Shaka player subtitle containers */
.shaka-text-container span,
.shaka-text-container div,
.shaka-text-wrapper span {
  background-color: transparent !important;
  background: transparent !important;
  box-shadow: none !important;
}

/* Bitmovin player subtitle containers */
.bmpui-ui-subtitle-overlay span,
.bmpui-subtitle-region-container span,
.bmpui-ui-subtitle-label {
  background-color: transparent !important;
  background: transparent !important;
  box-shadow: none !important;
}

/* Generic VTT / native text track cue containers */
video::cue {
  background-color: transparent !important;
  background: transparent !important;
}

/* Hotstar custom player subtitle elements */
div[class*="subtitle"] span,
div[class*="Subtitle"] span,
div[class*="caption"] span,
div[class*="Caption"] span,
div[class*="cue"] span,
div[class*="Cue"] span,
div[class*="text-track"] span,
div[class*="TextTrack"] span,
div[class*="timedtext"] span,
div[class*="TimedText"] span {
  background-color: transparent !important;
  background: transparent !important;
  box-shadow: none !important;
}

/* Hotstar player-specific containers (soul player / internal player) */
div[class*="player"] div[class*="sub"] span,
div[class*="player"] div[class*="cc"] span,
div[class*="playerComponent"] div[class*="text"] span,
div[data-testid*="subtitle"] span,
div[data-testid*="caption"] span {
  background-color: transparent !important;
  background: transparent !important;
  box-shadow: none !important;
}
` : ''}

/* ============================================
   Subtitle Text Styling
   ============================================ */

/* Shaka player */
.shaka-text-container span,
.shaka-text-container div[class*="cue"],
.shaka-text-wrapper span {
  font-family: ${fontFamily} !important;
  font-size: ${f.fontSize}% !important;
  font-weight: ${f.bold ? 'bold' : 'normal'} !important;
  color: ${f.color} !important;
  -webkit-text-stroke: ${f.outlineWidth}px ${f.outlineColor} !important;
  paint-order: stroke fill !important;
  text-shadow: none !important;
  padding: 0 !important;
  border-radius: 0 !important;
}

/* Bitmovin player */
.bmpui-ui-subtitle-overlay span,
.bmpui-subtitle-region-container span,
.bmpui-ui-subtitle-label {
  font-family: ${fontFamily} !important;
  font-size: ${f.fontSize}% !important;
  font-weight: ${f.bold ? 'bold' : 'normal'} !important;
  color: ${f.color} !important;
  -webkit-text-stroke: ${f.outlineWidth}px ${f.outlineColor} !important;
  paint-order: stroke fill !important;
  text-shadow: none !important;
  padding: 0 !important;
  border-radius: 0 !important;
}

/* Native VTT cues */
video::cue {
  font-family: ${fontFamily} !important;
  font-size: ${f.fontSize}% !important;
  font-weight: ${f.bold ? 'bold' : 'normal'} !important;
  color: ${f.color} !important;
  text-shadow: ${f.outlineWidth > 0
    ? `${f.outlineWidth}px ${f.outlineWidth}px 0 ${f.outlineColor}, -${f.outlineWidth}px -${f.outlineWidth}px 0 ${f.outlineColor}, ${f.outlineWidth}px -${f.outlineWidth}px 0 ${f.outlineColor}, -${f.outlineWidth}px ${f.outlineWidth}px 0 ${f.outlineColor}`
    : 'none'} !important;
}

/* Hotstar custom / generic subtitle elements */
div[class*="subtitle"] span,
div[class*="Subtitle"] span,
div[class*="caption"] span,
div[class*="Caption"] span,
div[class*="cue"] span,
div[class*="Cue"] span,
div[class*="text-track"] span,
div[class*="TextTrack"] span,
div[class*="timedtext"] span,
div[class*="TimedText"] span {
  font-family: ${fontFamily} !important;
  font-size: ${f.fontSize}% !important;
  font-weight: ${f.bold ? 'bold' : 'normal'} !important;
  color: ${f.color} !important;
  -webkit-text-stroke: ${f.outlineWidth}px ${f.outlineColor} !important;
  paint-order: stroke fill !important;
  text-shadow: none !important;
  padding: 0 !important;
  border-radius: 0 !important;
}

/* Hotstar internal player containers */
div[class*="player"] div[class*="sub"] span,
div[class*="player"] div[class*="cc"] span,
div[class*="playerComponent"] div[class*="text"] span,
div[data-testid*="subtitle"] span,
div[data-testid*="caption"] span {
  font-family: ${fontFamily} !important;
  font-size: ${f.fontSize}% !important;
  font-weight: ${f.bold ? 'bold' : 'normal'} !important;
  color: ${f.color} !important;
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

  // Re-inject if style element gets removed (SPA navigation, player reload)
  new MutationObserver(() => {
    if (styleEl && !document.head?.contains(styleEl)) {
      styleEl = null;
      if (currentPrefs) apply(currentPrefs);
    }
  }).observe(document.documentElement, { childList: true, subtree: false });

  // Also watch for player DOM changes (Hotstar is a SPA with heavy dynamic rendering)
  const bodyObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType === 1 && (
          node.className?.toString().match(/subtitle|caption|shaka|bmpui|text-track|timedtext/i) ||
          node.querySelector?.('[class*="subtitle"], [class*="caption"], [class*="shaka-text"], [class*="bmpui"]')
        )) {
          // Subtitle container appeared — re-apply styles
          if (currentPrefs) apply(currentPrefs);
          break;
        }
      }
    }
  });

  if (document.body) {
    bodyObserver.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      bodyObserver.observe(document.body, { childList: true, subtree: true });
    });
  }

  // Load saved preferences
  chrome.storage.sync.get('subtitlePrefs', d => apply(d.subtitlePrefs || DEFAULTS));

  // Listen for live updates from popup
  chrome.runtime.onMessage.addListener((msg, _, res) => {
    if (msg.type === 'UPDATE_PREFS') { apply(msg.prefs); res({ ok: true }); }
  });
})();
