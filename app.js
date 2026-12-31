'use strict';

// Official Deutsche Post & DHL National (Germany) tariffs (Stand 2025/2026)
const TIERS = [
  {
    id: 'standardbrief',
    name: { en: 'Standardbrief', de: 'Standardbrief' },
    carrier: 'Deutsche Post',
    priceCents: 95,
    min: [140, 90, 0.1],
    max: [235, 125, 5],
    maxWeightG: 20,
    minRatioLB: 1.4,
    tracked: false,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'kompaktbrief',
    name: { en: 'Kompaktbrief', de: 'Kompaktbrief' },
    carrier: 'Deutsche Post',
    priceCents: 110,
    min: [100, 70, 0.1],
    max: [235, 125, 10],
    maxWeightG: 50,
    minRatioLB: 1.4,
    tracked: false,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'grossbrief',
    name: { en: 'Großbrief', de: 'Großbrief' },
    carrier: 'Deutsche Post',
    priceCents: 180,
    min: [100, 70, 0.1],
    max: [353, 250, 20],
    maxWeightG: 500,
    minRatioLB: 0,
    tracked: false,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'warensendung1000',
    name: { en: 'Warensendung (BüWa 1000)', de: 'Warensendung (BüWa 1000)' },
    carrier: 'Deutsche Post',
    priceCents: 270,
    min: [100, 70, 0.1],
    max: [353, 250, 50],
    maxWeightG: 1000,
    minRatioLB: 0,
    tracked: false,
    buwa: true,
    onlineOnly: false
  },
  {
    id: 'maxibrief',
    name: { en: 'Maxibrief', de: 'Maxibrief' },
    carrier: 'Deutsche Post',
    priceCents: 290,
    min: [100, 70, 0.1],
    max: [353, 250, 50],
    maxWeightG: 1000,
    minRatioLB: 0,
    tracked: false,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'warensendung2000',
    name: { en: 'Warensendung 2000 (BüWa)', de: 'Warensendung 2000 (BüWa)' },
    carrier: 'Deutsche Post',
    priceCents: 355,
    min: [100, 70, 0.1],
    max: [353, 250, 50],
    maxWeightG: 2000,
    minRatioLB: 0,
    tracked: false,
    buwa: true,
    onlineOnly: false
  },
  {
    id: 'paeckchen_s',
    name: { en: 'DHL Päckchen S', de: 'DHL Päckchen S' },
    carrier: 'DHL',
    priceCents: 419,
    min: [150, 110, 10],
    max: [350, 250, 100],
    maxWeightG: 2000,
    minRatioLB: 0,
    tracked: false,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'paeckchen_m',
    name: { en: 'DHL Päckchen M', de: 'DHL Päckchen M' },
    carrier: 'DHL',
    priceCents: 519,
    min: [150, 110, 10],
    max: [600, 300, 150],
    maxWeightG: 2000,
    minRatioLB: 0,
    tracked: false,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'paket_2kg',
    name: { en: 'DHL Paket bis 2 kg (Online)', de: 'DHL Paket bis 2 kg (Online)' },
    carrier: 'DHL',
    priceCents: 619,
    min: [150, 110, 10],
    max: [600, 300, 150],
    maxWeightG: 2000,
    minRatioLB: 0,
    tracked: true,
    buwa: false,
    onlineOnly: true
  },
  {
    id: 'paket_5kg',
    name: { en: 'DHL Paket bis 5 kg', de: 'DHL Paket bis 5 kg' },
    carrier: 'DHL',
    priceCents: 769,
    min: [150, 110, 10],
    max: [1200, 600, 600],
    maxWeightG: 5000,
    minRatioLB: 0,
    tracked: true,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'paket_10kg',
    name: { en: 'DHL Paket bis 10 kg', de: 'DHL Paket bis 10 kg' },
    carrier: 'DHL',
    priceCents: 1049,
    min: [150, 110, 10],
    max: [1200, 600, 600],
    maxWeightG: 10000,
    minRatioLB: 0,
    tracked: true,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'paket_20kg',
    name: { en: 'DHL Paket bis 20 kg', de: 'DHL Paket bis 20 kg' },
    carrier: 'DHL',
    priceCents: 1899,
    min: [150, 110, 10],
    max: [1200, 600, 600],
    maxWeightG: 20000,
    minRatioLB: 0,
    tracked: true,
    buwa: false,
    onlineOnly: false
  },
  {
    id: 'paket_31_5kg',
    name: { en: 'DHL Paket bis 31,5 kg', de: 'DHL Paket bis 31,5 kg' },
    carrier: 'DHL',
    priceCents: 2399,
    min: [150, 110, 10],
    max: [1200, 600, 600],
    maxWeightG: 31500,
    minRatioLB: 0,
    tracked: true,
    buwa: false,
    onlineOnly: false
  }
];

const PRESETS = {
  lang: { l: 220, b: 110, h: 4, w: 18 },
  c5: { l: 229, b: 162, h: 12, w: 120 },
  c4: { l: 324, b: 229, h: 35, w: 450 },
  packs: { l: 300, b: 200, h: 90, w: 1200 },
  paket5: { l: 400, b: 300, h: 200, w: 3200 }
};

function normalizeDimensions(l, b, h) {
  const nums = [Number(l), Number(b), Number(h)];
  if (nums.some(n => !Number.isFinite(n) || n <= 0)) return null;
  const sorted = [...nums].sort((a, c) => c - a);
  return {
    l: sorted[0],
    b: sorted[1],
    h: sorted[2],
    rotated: sorted[0] !== nums[0] || sorted[1] !== nums[1] || sorted[2] !== nums[2]
  };
}

function evaluateTiers(input, options = {}) {
  const includeBuwa = options.includeBuwa !== false;
  const trackedOnly = options.trackedOnly === true;
  const weight = Number(input?.w);
  const norm = normalizeDimensions(input?.l, input?.b, input?.h);
  const valid = Boolean(norm && Number.isFinite(weight) && weight > 0);

  const matching = [];
  const excluded = [];

  for (const tier of TIERS) {
    const reasons = [];
    if (!valid) {
      reasons.push({ code: 'invalid' });
    } else {
      if (trackedOnly && !tier.tracked) reasons.push({ code: 'notTracked' });
      if (!includeBuwa && tier.buwa) reasons.push({ code: 'noBuwa' });
      if (norm.l < tier.min[0] || norm.b < tier.min[1] || norm.h < tier.min[2]) {
        reasons.push({ code: 'tooSmall', min: tier.min });
      }
      if (norm.l > tier.max[0]) reasons.push({ code: 'tooBigL', max: tier.max[0] });
      if (norm.b > tier.max[1]) reasons.push({ code: 'tooBigB', max: tier.max[1] });
      if (norm.h > tier.max[2]) reasons.push({ code: 'tooBigH', max: tier.max[2] });
      if (weight > tier.maxWeightG) reasons.push({ code: 'tooHeavy', max: tier.maxWeightG });
      if (tier.minRatioLB > 0 && norm.l + 1e-9 < tier.minRatioLB * norm.b) {
        reasons.push({ code: 'ratio' });
      }
    }

    if (reasons.length === 0) {
      matching.push({
        tier,
        margin: {
          l: Math.floor((tier.max[0] - norm.l) * 10) / 10,
          b: Math.floor((tier.max[1] - norm.b) * 10) / 10,
          h: Math.floor((tier.max[2] - norm.h) * 10) / 10,
          w: Math.floor((tier.maxWeightG - weight) * 10) / 10
        }
      });
    } else {
      excluded.push({ tier, reasons });
    }
  }

  matching.sort((a, b) => a.tier.priceCents - b.tier.priceCents);
  return {
    valid,
    norm,
    weight: valid ? weight : null,
    best: matching[0] || null,
    matching,
    excluded
  };
}

function formatEur(cents) {
  return (cents / 100).toFixed(2).replace('.', ',') + ' €';
}

function formatNumber(n) {
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(1)));
}

function formatReason(reason, t) {
  switch (reason.code) {
    case 'invalid': return t.reasonInvalid;
    case 'tooSmall': return `${t.reasonTooSmall} (${reason.min[0]}×${reason.min[1]}×${formatNumber(reason.min[2])} mm)`;
    case 'tooBigL': return t.reasonTooBigL.replace('{max}', String(reason.max));
    case 'tooBigB': return t.reasonTooBigB.replace('{max}', String(reason.max));
    case 'tooBigH': return t.reasonTooBigH.replace('{max}', String(reason.max));
    case 'tooHeavy': return t.reasonTooHeavy.replace('{max}', String(reason.max));
    case 'ratio': return t.reasonRatio;
    case 'noBuwa': return t.reasonNoBuwa;
    case 'notTracked': return t.reasonNotTracked;
    default: return '';
  }
}

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);
  const langKey = 'de-pfand-porto.language';
  const stateKey = 'de-pfand-porto.state';
  const language = el('language');
  const dialog = document.querySelector('dialog');
  const toast = el('toast');
  let toastTimer = 0;
  let undoTimer = 0;
  let lastSnapshot = null;

  function showToast(message, durationMs = 1800) {
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = String(message ?? '');
    if (typeof toast.showPopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      try { toast.showPopover(); } catch {}
    }
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      if (typeof toast.hidePopover === 'function') {
        try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      }
    }, durationMs);
  }

  function showErrorFallback(err) {
    const banner = el('errorBanner');
    if (!banner) return;
    const text = el('errorText');
    if (text && err?.message) text.dataset.err = err.message;
    banner.hidden = false;
  }

  window.addEventListener('error', e => showErrorFallback(e.error));
  window.addEventListener('unhandledrejection', e => showErrorFallback(e.reason));
  el('recoverBtn').onclick = () => {
    try { localStorage.removeItem(stateKey); } catch {}
    try { localStorage.removeItem(langKey); } catch {}
    choice = null;
    Object.assign(state, { ...PRESETS.lang, buwa: true, tracked: false });
    el('errorBanner').hidden = true;
    syncInputsFromState();
    translate();
  };

  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { choice ||= matchLanguage(localStorage.getItem(langKey)); } catch {}

  const versionEl = el('version');
  versionEl.textContent = '';
  const relSpan = document.createElement('span');
  relSpan.textContent = RELEASE + ' · Beta';
  const authorSpan = document.createElement('span');
  authorSpan.className = 'author-tag';
  authorSpan.textContent = ' by TaiOne';
  versionEl.append(relSpan, authorSpan);

  language.add(new Option('', 'auto'));
  for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

  const state = {
    l: PRESETS.lang.l,
    b: PRESETS.lang.b,
    h: PRESETS.lang.h,
    w: PRESETS.lang.w,
    buwa: true,
    tracked: false
  };

  function loadInitialState() {
    let saved = null;
    try {
      const raw = localStorage.getItem(stateKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.schemaVersion === 1) saved = parsed;
      }
    } catch {}
    if (saved) {
      if (Number.isFinite(Number(saved.l)) && Number(saved.l) > 0) state.l = Number(saved.l);
      if (Number.isFinite(Number(saved.b)) && Number(saved.b) > 0) state.b = Number(saved.b);
      if (Number.isFinite(Number(saved.h)) && Number(saved.h) > 0) state.h = Number(saved.h);
      if (Number.isFinite(Number(saved.w)) && Number(saved.w) > 0) state.w = Number(saved.w);
      if (typeof saved.buwa === 'boolean') state.buwa = saved.buwa;
      if (typeof saved.tracked === 'boolean') state.tracked = saved.tracked;
    }
    if (location.hash && location.hash.length > 1) {
      const hp = new URLSearchParams(location.hash.slice(1));
      const hl = Number(hp.get('l'));
      const hb = Number(hp.get('b'));
      const hh = Number(hp.get('h'));
      const hw = Number(hp.get('w'));
      if (Number.isFinite(hl) && hl > 0 && hl <= 3000) state.l = hl;
      if (Number.isFinite(hb) && hb > 0 && hb <= 3000) state.b = hb;
      if (Number.isFinite(hh) && hh > 0 && hh <= 3000) state.h = hh;
      if (Number.isFinite(hw) && hw > 0 && hw <= 50000) state.w = hw;
      if (hp.has('buwa')) state.buwa = hp.get('buwa') === '1';
      if (hp.has('tracked')) state.tracked = hp.get('tracked') === '1';
    }
  }

  function persistState() {
    try {
      localStorage.setItem(stateKey, JSON.stringify({
        schemaVersion: 1,
        l: state.l,
        b: state.b,
        h: state.h,
        w: state.w,
        buwa: state.buwa,
        tracked: state.tracked
      }));
    } catch {}
  }

  const PRESET_IDS = {
    'presetLang': 'lang',
    'presetC5': 'c5',
    'presetC4': 'c4',
    'presetPackS': 'packs',
    'presetPaket5': 'paket5'
  };

  function syncInputsFromState() {
    el('len').value = String(state.l);
    el('wid').value = String(state.b);
    el('hei').value = String(state.h);
    el('wt').value = String(state.w);
    el('toggleBuwa').setAttribute('aria-pressed', String(state.buwa));
    el('toggleTracked').setAttribute('aria-pressed', String(state.tracked));
    for (const [id, presetKey] of Object.entries(PRESET_IDS)) {
      const p = PRESETS[presetKey];
      const match = p && p.l === state.l && p.b === state.b && p.h === state.h && p.w === state.w;
      el(id).classList.toggle('is-active', Boolean(match));
    }
  }

  function currentLang() {
    return choice || detectLanguage(navigator.languages, navigator.language);
  }

  function createPill(text, extraClass) {
    const span = document.createElement('span');
    span.className = 'pill' + (extraClass ? ' ' + extraClass : '');
    span.textContent = text;
    return span;
  }

  function renderRichParagraph(node, raw) {
    node.textContent = '';
    const parts = String(raw || '').split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        const strong = document.createElement('strong');
        strong.textContent = part.slice(2, -2);
        node.append(strong);
      } else {
        node.append(document.createTextNode(part));
      }
    }
  }

  function render() {
    const code = currentLang();
    const t = messages[code];
    const res = evaluateTiers(state, { includeBuwa: state.buwa, trackedOnly: state.tracked });

    const normText = res.valid
      ? `${formatNumber(res.norm.l)} × ${formatNumber(res.norm.b)} × ${formatNumber(res.norm.h)} mm · ${formatNumber(res.weight)} g`
      : t.reasonInvalid;
    el('normalizedDims').textContent = normText;

    const resultCard = document.querySelector('.result-card');
    const badges = el('bestBadges');
    badges.replaceChildren();

    if (res.best) {
      resultCard.classList.remove('is-empty');
      const tier = res.best.tier;
      el('bestName').textContent = tier.name[code] || tier.name.en;
      el('bestPrice').textContent = formatEur(tier.priceCents);
      el('bestSpecs').textContent = `Max. ${tier.max[0]} × ${tier.max[1]} × ${tier.max[2]} mm · ≤ ${tier.maxWeightG} g`;
      badges.append(createPill(tier.tracked ? t.badgeTracked : t.badgeUntracked, tier.tracked ? 'is-tracked' : ''));
      if (tier.buwa) badges.append(createPill(t.badgeBuwa, 'is-buwa'));
      if (tier.onlineOnly) badges.append(createPill(t.badgeOnlineOnly, ''));
      if (res.norm.rotated) badges.append(createPill(t.badgeRotated, ''));

      const m = res.best.margin;
      const parts = [];
      if (m.l > 0) parts.push(`+${formatNumber(m.l)} mm L`);
      if (m.b > 0) parts.push(`+${formatNumber(m.b)} mm B`);
      if (m.h > 0) parts.push(`+${formatNumber(m.h)} mm H`);
      if (m.w > 0) parts.push(`+${formatNumber(m.w)} g`);
      el('bestHeadroom').textContent = parts.length ? t.headroomPrefix + parts.join(' · ') : t.headroomNone;
      el('shareResult').disabled = false;
    } else {
      resultCard.classList.add('is-empty');
      el('bestName').textContent = t.noMatchTitle;
      el('bestPrice').textContent = t.noMatchPrice;
      el('bestSpecs').textContent = t.noMatchSpecs;
      badges.append(createPill(res.valid ? t.noMatchingList : t.reasonInvalid, 'is-warn'));
      el('bestHeadroom').textContent = '';
      el('shareResult').disabled = true;
    }

    const matchList = el('matchingList');
    matchList.replaceChildren();
    if (!res.matching.length) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'tier-item';
      const emptyText = document.createElement('span');
      emptyText.className = 'tier-sub';
      emptyText.textContent = t.noMatchingList;
      emptyLi.append(emptyText);
      matchList.append(emptyLi);
    } else {
      res.matching.forEach((item, idx) => {
        const li = document.createElement('li');
        li.className = 'tier-item' + (idx === 0 ? ' is-best' : '');
        const main = document.createElement('div');
        main.className = 'tier-main';

        const title = document.createElement('div');
        title.className = 'tier-title';
        const nameSpan = document.createElement('span');
        nameSpan.textContent = item.tier.name[code] || item.tier.name.en;
        title.append(nameSpan);
        if (idx === 0) title.append(createPill(t.badgeBest, 'is-tracked'));
        if (item.tier.buwa) title.append(createPill(t.badgeBuwa, 'is-buwa'));
        if (item.tier.tracked && idx > 0) title.append(createPill(t.badgeTracked, 'is-tracked'));

        const sub = document.createElement('div');
        sub.className = 'tier-sub';
        sub.textContent = `${item.tier.carrier} · ≤ ${item.tier.max[0]}×${item.tier.max[1]}×${item.tier.max[2]} mm · ≤ ${item.tier.maxWeightG} g`;

        main.append(title, sub);
        const price = document.createElement('div');
        price.className = 'tier-price';
        price.dir = 'ltr';
        price.textContent = formatEur(item.tier.priceCents);
        li.append(main, price);
        matchList.append(li);
      });
    }

    const exclList = el('excludedList');
    exclList.replaceChildren();
    el('excludedCount').textContent = String(res.excluded.length);
    for (const item of res.excluded) {
      const li = document.createElement('li');
      li.className = 'tier-item';
      const main = document.createElement('div');
      main.className = 'tier-main';
      const title = document.createElement('div');
      title.className = 'tier-title';
      title.textContent = item.tier.name[code] || item.tier.name.en;
      const reason = document.createElement('div');
      reason.className = 'tier-reason';
      reason.textContent = item.reasons.map(r => formatReason(r, t)).filter(Boolean).join(' · ');
      main.append(title, reason);
      const price = document.createElement('div');
      price.className = 'tier-price';
      price.dir = 'ltr';
      price.textContent = formatEur(item.tier.priceCents);
      li.append(main, price);
      exclList.append(li);
    }
  }

  function translate() {
    const code = currentLang();
    const t = messages[code];
    document.documentElement.lang = code;
    document.documentElement.dir = 'ltr';
    document.title = t.appTitle;
    language.options[0].textContent = t.auto;
    language.value = choice || 'auto';
    for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (key === 'helpHowBody' || key === 'helpNotesBody') renderRichParagraph(node, t[key]);
      else node.textContent = t[key];
    }
    const fb = el('feedback');
    if (fb) {
      const ver = typeof RELEASE === 'string' ? RELEASE : '';
      const params = new URLSearchParams({ app: 'de-pfand-porto', v: ver, lang: code });
      fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
    }
    render();
  }

  language.onchange = () => {
    choice = matchLanguage(language.value);
    try {
      if (choice) localStorage.setItem(langKey, choice);
      else localStorage.removeItem(langKey);
    } catch {}
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    translate();
  };
  window.addEventListener('languagechange', () => { if (!choice) translate(); });

  for (const [id, key] of [['len', 'l'], ['wid', 'b'], ['hei', 'h'], ['wt', 'w']]) {
    el(id).addEventListener('input', () => {
      const val = Number(el(id).value);
      state[key] = Number.isFinite(val) ? val : 0;
      for (const [pid, presetKey] of Object.entries(PRESET_IDS)) {
        const p = PRESETS[presetKey];
        el(pid).classList.toggle('is-active', Boolean(p && p.l === state.l && p.b === state.b && p.h === state.h && p.w === state.w));
      }
      persistState();
      render();
    });
  }

  for (const [pid, presetKey] of Object.entries(PRESET_IDS)) {
    el(pid).addEventListener('click', () => {
      const p = PRESETS[presetKey];
      if (!p) return;
      state.l = p.l;
      state.b = p.b;
      state.h = p.h;
      state.w = p.w;
      syncInputsFromState();
      persistState();
      render();
    });
  }

  el('toggleBuwa').addEventListener('click', () => {
    state.buwa = !state.buwa;
    syncInputsFromState();
    persistState();
    render();
  });

  el('toggleTracked').addEventListener('click', () => {
    state.tracked = !state.tracked;
    syncInputsFromState();
    persistState();
    render();
  });

  el('reset').addEventListener('click', () => {
    lastSnapshot = { ...state };
    state.l = PRESETS.lang.l;
    state.b = PRESETS.lang.b;
    state.h = PRESETS.lang.h;
    state.w = PRESETS.lang.w;
    state.buwa = true;
    state.tracked = false;
    syncInputsFromState();
    persistState();
    render();
    const undoBtn = el('undoReset');
    undoBtn.hidden = false;
    clearTimeout(undoTimer);
    undoTimer = setTimeout(() => { undoBtn.hidden = true; }, 5000);
    showToast(messages[currentLang()].resetToast, 2200);
  });

  el('undoReset').addEventListener('click', () => {
    if (!lastSnapshot) return;
    Object.assign(state, lastSnapshot);
    lastSnapshot = null;
    clearTimeout(undoTimer);
    el('undoReset').hidden = true;
    syncInputsFromState();
    persistState();
    render();
    showToast(messages[currentLang()].undoToast, 1800);
  });

  el('shareResult').addEventListener('click', async () => {
    const code = currentLang();
    const t = messages[code];
    const res = evaluateTiers(state, { includeBuwa: state.buwa, trackedOnly: state.tracked });
    if (!res.best) return;
    const tierName = res.best.tier.name[code] || res.best.tier.name.en;
    const price = formatEur(res.best.tier.priceCents);
    const dims = `${formatNumber(res.norm.l)}×${formatNumber(res.norm.b)}×${formatNumber(res.norm.h)} mm, ${formatNumber(res.weight)} g`;
    const shareHash = `#l=${formatNumber(state.l)}&b=${formatNumber(state.b)}&h=${formatNumber(state.h)}&w=${formatNumber(state.w)}&buwa=${state.buwa ? 1 : 0}&tracked=${state.tracked ? 1 : 0}`;
    const shareUrl = location.protocol === 'file:' ? '' : `${location.origin}${location.pathname}${shareHash}`;
    const summary = shareUrl
      ? `${tierName} · ${price} (${dims})\n${shareUrl}`
      : `${tierName} · ${price} (${dims})`;

    if (typeof navigator.share === 'function' && location.protocol !== 'file:') {
      try {
        await navigator.share({ title: t.shareTitle, text: `${tierName} · ${price} (${dims})`, url: shareUrl });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.copiedToast, 1800);
        return;
      } catch {}
    }
    showToast(t.copyFallbackToast, 2200);
  });

  el('help').onclick = () => dialog.showModal();
  document.addEventListener('keydown', e => {
    if (e.key === '?' && !dialog.open && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      dialog.showModal();
    }
  });

  loadInitialState();
  syncInputsFromState();
  translate();
}

if (typeof module !== 'undefined') {
  module.exports = { TIERS, PRESETS, normalizeDimensions, evaluateTiers, formatEur };
}

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
