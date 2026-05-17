import { COLOR_GROUPS, ANSI_NAMES } from './tokens.js';
import {
  initI18n,
  t,
  formatTokensCount,
  formatOverridesCount,
  formatInvalidCount,
} from './i18n.js';

const HEX6 = /^#[0-9a-f]{6}$/i;
const HEX3 = /^#[0-9a-f]{3}$/i;
const RGB  = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i;
const ANSI_NAMED = /^ansi:([a-zA-Z]+)$/;
const ANSI_256   = /^ansi256\((\d{1,3})\)$/;

function isValidColor(raw) {
  if (!raw) return false;
  const v = raw.trim();
  if (HEX6.test(v) || HEX3.test(v)) return true;
  const rgb = v.match(RGB);
  if (rgb) return [1, 2, 3].every(i => Number(rgb[i]) >= 0 && Number(rgb[i]) <= 255);
  const named = v.match(ANSI_NAMED);
  if (named) return ANSI_NAMES.has(named[1]);
  const idx = v.match(ANSI_256);
  if (idx) { const n = Number(idx[1]); return n >= 0 && n <= 255; }
  return false;
}

function normalizeHexForPicker(raw) {
  if (!raw) return null;
  const v = raw.trim();
  if (HEX6.test(v)) return v.toLowerCase();
  if (HEX3.test(v)) {
    const m = v.slice(1);
    return '#' + m.split('').map(c => c + c).join('').toLowerCase();
  }
  const rgb = v.match(RGB);
  if (rgb) {
    const toHex = n => Math.max(0, Math.min(255, Number(n))).toString(16).padStart(2, '0');
    return '#' + toHex(rgb[1]) + toHex(rgb[2]) + toHex(rgb[3]);
  }
  return null;
}

function sanitizeFilename(name) {
  const cleaned = (name || '').trim().replace(/[\\/:*?"<>|]/g, '-');
  return (cleaned || 'my-theme') + '.json';
}

const state = {
  name: '',
  base: 'dark',
  values: new Map(),
};

for (const group of COLOR_GROUPS) {
  for (const tk of group.tokens) {
    state.values.set(tk.name, { raw: '', valid: true, dirty: false });
  }
}

const els = {
  name: document.getElementById('theme-name'),
  baseRadios: document.querySelectorAll('input[name="base"]'),
  groups: document.getElementById('groups'),
  preview: document.getElementById('preview'),
  pill: document.getElementById('status-pill'),
  downloadBtn: document.getElementById('download-btn'),
  copyBtn: document.getElementById('copy-btn'),
  resetAllBtn: document.getElementById('reset-all-btn'),
};

function groupLabel(group) {
  return t(`group.${group.id}`, null, group.label);
}

function tokenDesc(token) {
  return t(`token.${token.name}.desc`, null, token.desc);
}

function renderGroups() {
  const frag = document.createDocumentFragment();
  for (const group of COLOR_GROUPS) {
    const details = document.createElement('details');
    details.className = 'group';
    if (group.open) details.open = true;

    const summary = document.createElement('summary');
    const labelSpan = document.createElement('span');
    labelSpan.textContent = groupLabel(group);
    const countSpan = document.createElement('span');
    countSpan.className = 'group-count';
    countSpan.dataset.groupCount = group.id;
    countSpan.textContent = formatTokensCount(group.tokens.length);
    summary.append(labelSpan, countSpan);
    details.appendChild(summary);

    const list = document.createElement('div');
    list.className = 'token-list';
    for (const tk of group.tokens) {
      list.appendChild(renderTokenRow(tk));
    }
    details.appendChild(list);
    frag.appendChild(details);
  }
  els.groups.innerHTML = '';
  els.groups.appendChild(frag);

  // Restore user-entered values into the freshly rendered rows.
  for (const [name, v] of state.values) {
    if (!v.dirty && !v.raw) continue;
    const row = els.groups.querySelector(`.token-row[data-token="${CSS.escape(name)}"]`);
    if (!row) continue;
    const hex = row.querySelector('.token-hex');
    const picker = row.querySelector('.token-picker');
    if (v.raw) hex.value = v.raw;
    const asHex = normalizeHexForPicker(v.raw);
    if (asHex) picker.value = asHex;
    hex.classList.toggle('invalid', !v.valid && v.dirty);
    hex.classList.toggle('dirty', v.valid && v.dirty);
  }
}

function renderTokenRow(token) {
  const row = document.createElement('div');
  row.className = 'token-row';
  row.dataset.token = token.name;

  const nameEl = document.createElement('div');
  nameEl.className = 'token-name';
  const nameLine = document.createElement('span');
  nameLine.title = token.name;
  nameLine.textContent = token.name;
  const descLine = document.createElement('span');
  descLine.className = 'desc';
  descLine.textContent = tokenDesc(token);
  nameEl.append(nameLine, descLine);
  row.appendChild(nameEl);

  const hex = document.createElement('input');
  hex.type = 'text';
  hex.className = 'token-hex';
  hex.placeholder = t('token.placeholder');
  hex.spellcheck = false;
  hex.autocomplete = 'off';
  hex.addEventListener('input', () => onHexInput(token.name, hex, picker));
  hex.addEventListener('blur', () => onHexBlur(token.name, hex));
  row.appendChild(hex);

  const picker = document.createElement('input');
  picker.type = 'color';
  picker.className = 'token-picker';
  picker.value = '#a78bfa';
  picker.addEventListener('input', () => onPickerInput(token.name, hex, picker));
  row.appendChild(picker);

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'reset-btn';
  reset.textContent = t('token.reset');
  reset.addEventListener('click', () => onReset(token.name, hex, picker));
  row.appendChild(reset);

  return row;
}

function onHexInput(name, hexEl, pickerEl) {
  const raw = hexEl.value;
  const valid = raw === '' ? true : isValidColor(raw);
  const dirty = raw !== '';
  state.values.set(name, { raw: raw.trim(), valid, dirty });
  hexEl.classList.toggle('invalid', !valid);
  hexEl.classList.toggle('dirty', dirty && valid);
  const asHex = normalizeHexForPicker(raw);
  if (asHex) pickerEl.value = asHex;
  schedulePreview();
}

function onHexBlur(name, hexEl) {
  const cur = state.values.get(name);
  if (cur.raw && cur.valid && (HEX6.test(cur.raw) || HEX3.test(cur.raw))) {
    const normalized = cur.raw.toLowerCase();
    if (normalized !== hexEl.value) {
      hexEl.value = normalized;
      state.values.set(name, { ...cur, raw: normalized });
    }
  }
}

function onPickerInput(name, hexEl, pickerEl) {
  const hex = pickerEl.value.toLowerCase();
  hexEl.value = hex;
  state.values.set(name, { raw: hex, valid: true, dirty: true });
  hexEl.classList.remove('invalid');
  hexEl.classList.add('dirty');
  schedulePreview();
}

function onReset(name, hexEl, pickerEl) {
  hexEl.value = '';
  pickerEl.value = '#a78bfa';
  hexEl.classList.remove('invalid', 'dirty');
  state.values.set(name, { raw: '', valid: true, dirty: false });
  schedulePreview();
}

function resetAll() {
  for (const row of els.groups.querySelectorAll('.token-row')) {
    const name = row.dataset.token;
    const hex = row.querySelector('.token-hex');
    const picker = row.querySelector('.token-picker');
    hex.value = '';
    picker.value = '#a78bfa';
    hex.classList.remove('invalid', 'dirty');
    state.values.set(name, { raw: '', valid: true, dirty: false });
  }
  schedulePreview();
}

function buildThemeJSON() {
  const overrides = {};
  let invalidCount = 0;
  for (const [name, v] of state.values) {
    if (v.dirty && !v.valid) invalidCount++;
    if (v.dirty && v.valid && v.raw) overrides[name] = v.raw;
  }
  const theme = {
    name: state.name || 'my-theme',
    base: state.base,
    overrides,
  };
  return { json: JSON.stringify(theme, null, 2), overrideCount: Object.keys(overrides).length, invalidCount };
}

let previewTimer = null;
function schedulePreview() {
  if (previewTimer) cancelAnimationFrame(previewTimer);
  previewTimer = requestAnimationFrame(updatePreview);
}

function updatePreview() {
  const { json, overrideCount, invalidCount } = buildThemeJSON();
  els.preview.textContent = json;
  if (invalidCount > 0) {
    els.pill.className = 'status-pill warn';
    els.pill.textContent = `${formatOverridesCount(overrideCount)} · ${formatInvalidCount(invalidCount)}`;
  } else {
    els.pill.className = 'status-pill ok';
    els.pill.textContent = formatOverridesCount(overrideCount);
  }
  els.downloadBtn.textContent = t('action.download', { filename: sanitizeFilename(state.name) });
}

function download() {
  const { json } = buildThemeJSON();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = sanitizeFilename(state.name);
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(t('toast.saved', { filename: sanitizeFilename(state.name) }));
}

async function copy() {
  const { json } = buildThemeJSON();
  try {
    await navigator.clipboard.writeText(json);
    toast(t('toast.copied'));
  } catch {
    const ta = document.createElement('textarea');
    ta.value = json;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast(t('toast.copied')); }
    catch { toast(t('toast.copyFailed')); }
    ta.remove();
  }
}

let toastEl = null;
let toastTimer = null;
function toast(msg) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1600);
}

function attachGlobalHandlers() {
  els.name.addEventListener('input', () => {
    state.name = els.name.value;
    schedulePreview();
  });
  els.baseRadios.forEach(r => r.addEventListener('change', () => {
    if (r.checked) {
      state.base = r.value;
      schedulePreview();
    }
  }));
  els.downloadBtn.addEventListener('click', download);
  els.copyBtn.addEventListener('click', copy);
  els.resetAllBtn.addEventListener('click', resetAll);

  window.addEventListener('i18n:change', () => {
    renderGroups();
    updatePreview();
  });
}

initI18n();
renderGroups();
attachGlobalHandlers();
updatePreview();
