import { FFmpeg } from './vendor/ffmpeg/index.js';
import { STR } from './strings.js';

const $ = (id) => document.getElementById(id);

const el = {
  welcome: $('welcome'),
  dropzone: $('dropzone'),
  fileInput: $('fileInput'),
  pickBtn: $('pickBtn'),
  addBtn: $('addBtn'),
  helpBtn: $('helpBtn'),
  helpDlg: $('helpDlg'),
  helpClose: $('helpClose'),
  helpList: $('helpList'),
  dropOverlay: $('dropOverlay'),
  editor: $('editor'),
  stage: $('stage'),
  frame: $('frame'),
  layers: $('layers'),
  outBadge: $('outBadge'),
  playBtn: $('playBtn'),
  timeLabel: $('timeLabel'),
  summary: $('summary'),
  zoomIn: $('zoomIn'),
  zoomOut: $('zoomOut'),
  zoomFit: $('zoomFit'),
  toolSelect: $('toolSelect'),
  toolCut: $('toolCut'),
  splitBtn: $('splitBtn'),
  deleteBtn: $('deleteBtn'),
  rippleBtn: $('rippleBtn'),
  undoBtn: $('undoBtn'),
  silenceBtn: $('silenceBtn'),
  trimBar: $('trimBar'),
  trimAt: $('trimAt'),
  trimStart: $('trimStart'),
  trimEnd: $('trimEnd'),
  setStart: $('setStart'),
  setEnd: $('setEnd'),
  laneHeads: $('laneHeads'),
  tlScroll: $('tlScroll'),
  tlInner: $('tlInner'),
  ruler: $('ruler'),
  track: $('track'),
  guide: $('guide'),
  playhead: $('playhead'),
  phHead: $('phHead'),
  scissors: $('scissors'),
  srcList: $('srcList'),
  fmt: $('fmt'),
  quality: $('quality'),
  resolution: $('resolution'),
  aspect: $('aspect'),
  fit: $('fit'),
  kbps: $('kbps'),
  channels: $('channels'),
  volume: $('volume'),
  fadeIn: $('fadeIn'),
  fadeOut: $('fadeOut'),
  rowQuality: $('rowQuality'),
  rowRes: $('rowRes'),
  rowAspect: $('rowAspect'),
  rowFit: $('rowFit'),
  rowKbps: $('rowKbps'),
  modeNote: $('modeNote'),
  runBtn: $('runBtn'),
  cancelBtn: $('cancelBtn'),
  progressWrap: $('progressWrap'),
  bar: $('bar'),
  progressText: $('progressText'),
  resultsCard: $('resultsCard'),
  resName: $('resName'),
  resSize: $('resSize'),
  resDownload: $('resDownload'),
  resVideo: $('resVideo'),
  resAudio: $('resAudio'),
  toast: $('toast'),
  langBtn: $('langBtn'),
  themeBtn: $('themeBtn')
};

const LANES = 4;
const LANE_H = 66;
const MIN_PIECE = 0.1;
const EPS = 0.002;
const PEAK_RATE = 100;
const SILENCE_LEVEL = 0.01;
const SILENCE_MIN = 0.5;
const SILENCE_PAD = 0.12;
const CORE_CDN = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm/';
const MIME = { mp4: 'video/mp4', mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', ogg: 'audio/ogg', flac: 'audio/flac' };
const DRAG_TYPE = 'application/x-recorte-src';

const HELP_KEYS = [
  ['Space', 'kPlay'],
  ['C', 'kCut'],
  ['V', 'kSelect'],
  ['S', 'kSplit'],
  ['[ / ]', 'kTrim'],
  ['← / →', 'kStep'],
  ['Shift + ← / →', 'kStepFine'],
  ['Del', 'kDelete'],
  ['Shift + Del', 'kRipple'],
  ['Ctrl + Z', 'kUndo'],
  ['Ctrl + scroll', 'kZoom'],
  ['?', 'kHelp']
];

const state = {
  lang: 'en',
  sources: [],
  clips: [],
  nextSrc: 1,
  nextClip: 1,
  tool: 'cut',
  selected: null,
  activeLane: 0,
  lanes: Array.from({ length: LANES }, () => ({ mute: false, hide: false })),
  pps: 60,
  fit: true,
  T: 0,
  history: [],
  ffmpeg: null,
  ffmpegId: 0,
  busy: false,
  cancelled: false,
  result: null,
  toastTimer: 0,
  thumbTimer: 0,
  cfg: null,
  canvas: { W: 1280, H: 720 },
  fmtAuto: false
};

const pv = {
  playing: false,
  raf: 0,
  t0: 0,
  wall0: 0,
  ctx: null,
  master: null,
  media: new Map(),
  active: new Array(LANES).fill(null)
};

let trim = null;
let mv = null;
let lastDragAt = 0;

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    return null;
  }
  return null;
}

function t(key, vars) {
  let s = STR[state.lang][key] ?? key;
  if (vars) for (const k of Object.keys(vars)) s = s.replace(`{${k}}`, vars[k]);
  return s;
}

function detectLang() {
  const saved = store('lang');
  if (saved === 'pt' || saved === 'en') return saved;
  return (navigator.language || 'en').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((node) => {
    const text = t(node.dataset.i18nTitle);
    node.title = text;
    node.setAttribute('aria-label', text);
  });
  document.querySelectorAll('[data-i18n-label]').forEach((node) => {
    node.label = t(node.dataset.i18nLabel);
  });
  el.langBtn.textContent = lang === 'pt' ? 'EN' : 'PT';
  el.themeBtn.setAttribute('aria-label', t('theme'));
  el.themeBtn.title = t('theme');
  renderHelp();
  renderLaneHeads();
  setPlayIcon(pv.playing);
  updateModeUI();
  if (state.sources.length) renderAll();
  renderResult();
}

function renderHelp() {
  const frag = document.createDocumentFragment();
  HELP_KEYS.forEach(([keys, label]) => {
    const dt = document.createElement('dt');
    keys.split(' + ').forEach((k, i) => {
      if (i) dt.append(' + ');
      const kbd = document.createElement('kbd');
      kbd.textContent = k;
      dt.appendChild(kbd);
    });
    const dd = document.createElement('dd');
    dd.textContent = t(label);
    frag.append(dt, dd);
  });
  el.helpList.replaceChildren(frag);
}

function toggleHelp() {
  if (el.helpDlg.open) el.helpDlg.close();
  else el.helpDlg.showModal();
}

function effectiveTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function initTheme() {
  const saved = store('theme');
  document.documentElement.dataset.theme = saved === 'light' ? 'light' : 'dark';
}

function toast(msg, ms = 5000) {
  clearTimeout(state.toastTimer);
  el.toast.textContent = msg;
  el.toast.hidden = false;
  state.toastTimer = setTimeout(() => { el.toast.hidden = true; }, ms);
}

function fmtCs(s) {
  const total = Math.round(Math.max(0, s) * 100);
  const cs = total % 100;
  const sec = Math.floor(total / 100) % 60;
  const min = Math.floor(total / 6000);
  return `${min}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function fmtShort(s) {
  const total = Math.round(Math.max(0, s));
  const sec = total % 60;
  const min = Math.floor(total / 60) % 60;
  const h = Math.floor(total / 3600);
  const head = h ? `${h}:${String(min).padStart(2, '0')}` : `${min}`;
  return `${head}:${String(sec).padStart(2, '0')}`;
}

function fmtDur(s) {
  return s < 10 ? `${s.toFixed(1)}s` : fmtShort(s);
}

function fmtSize(bytes) {
  if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(2)} GB`;
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

function srcById(id) {
  return state.sources.find((s) => s.id === id);
}

function clipById(id) {
  return state.clips.find((c) => c.id === id);
}

function clipDur(c) {
  return c.end - c.start;
}

function srcColor(n) {
  return `hsl(${(n * 67 + 250) % 360} 70% 58%)`;
}

function layout() {
  let total = 0;
  const items = state.clips.map((clip) => {
    const d = clip.end - clip.start;
    const t1 = clip.at + d;
    if (t1 > total) total = t1;
    return { clip, t0: clip.at, t1, d };
  });
  return { items, total };
}

function laneEnd(lane) {
  return state.clips.reduce((m, c) => (c.track === lane ? Math.max(m, c.at + clipDur(c)) : m), 0);
}

function overlapping(id, lane, at, dur) {
  return state.clips.find((o) => o.id !== id && o.track === lane && o.at < at + dur - EPS && o.at + clipDur(o) > at + EPS);
}

function fits(id, lane, at, dur) {
  return at > -EPS && !overlapping(id, lane, at, dur);
}

function freeSpot(id, lane, wanted, dur) {
  let at = Math.max(0, wanted);
  for (let i = 0; i < 1000; i++) {
    const hit = overlapping(id, lane, at, dur);
    if (!hit) return at;
    at = hit.at + clipDur(hit);
  }
  return at;
}

function nearestFree(id, lane, at, dur, reach) {
  if (fits(id, lane, at, dur)) return at;
  const cands = [];
  state.clips.forEach((o) => {
    if (o.id === id || o.track !== lane) return;
    cands.push(o.at + clipDur(o), o.at - dur);
  });
  let best = null;
  for (const c of cands) {
    if (c < 0 || Math.abs(c - at) > reach || !fits(id, lane, c, dur)) continue;
    if (best === null || Math.abs(c - at) < Math.abs(best - at)) best = c;
  }
  return best;
}

function snapValue(id, at, dur) {
  const pts = [0, state.T];
  state.clips.forEach((o) => {
    if (o.id === id) return;
    pts.push(o.at, o.at + clipDur(o));
  });
  const th = 8 / state.pps;
  let best = at;
  let bd = th;
  for (const p of pts) {
    const d1 = Math.abs(at - p);
    if (d1 < bd) { bd = d1; best = p; }
    const d2 = Math.abs(at + dur - p);
    if (d2 < bd) { bd = d2; best = p - dur; }
  }
  return Math.max(0, best);
}

function waitFor(target, okEvent, ms = 8000) {
  return new Promise((resolve, reject) => {
    let done = false;
    const finish = (fn, v) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      target.removeEventListener(okEvent, onOk);
      target.removeEventListener('error', onErr);
      fn(v);
    };
    const onOk = () => finish(resolve);
    const onErr = () => finish(reject, new Error('media error'));
    const timer = setTimeout(() => finish(reject, new Error('timeout')), ms);
    target.addEventListener(okEvent, onOk);
    target.addEventListener('error', onErr);
  });
}

function mediaKind(file) {
  if (file.type && file.type.startsWith('video/')) return 'video';
  if (file.type && file.type.startsWith('audio/')) return 'audio';
  if (/\.(mp3|wav|ogg|oga|opus|m4a|aac|flac|wma|aiff|aif|mka|weba)$/i.test(file.name)) return 'audio';
  if (/\.(mp4|m4v|mov|webm|mkv|avi|ogv|3gp)$/i.test(file.name)) return 'video';
  return null;
}

function inputNameFor(file) {
  const m = file.name.toLowerCase().match(/\.[a-z0-9]{1,5}$/);
  return `in${m ? m[0] : '.mp4'}`;
}

function safeName(name) {
  return name.replace(/[^\p{L}\p{N} ._-]+/gu, '').trim() || 'recorte';
}

function baseOf(name) {
  return safeName(name.replace(/\.[^.]+$/, ''));
}

async function readMeta(url, kind) {
  const v = document.createElement(kind === 'audio' ? 'audio' : 'video');
  v.muted = true;
  v.preload = 'auto';
  if (kind !== 'audio') v.playsInline = true;
  const p = waitFor(v, 'loadedmetadata', 20000);
  v.src = url;
  await p;
  if (!Number.isFinite(v.duration) || v.duration <= 0) throw new Error('bad media');
  if (kind !== 'audio' && !v.videoWidth) throw new Error('bad media');
  return v;
}

async function computePeaks(src) {
  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!Ctx || src.duration > 7200 || src.file.size > 800 * 1048576) return;
  try {
    const raw = await src.file.arrayBuffer();
    if (src.removed) return;
    const ctx = new Ctx(1, 8000, 8000);
    const audio = await ctx.decodeAudioData(raw);
    if (src.removed) return;
    const bucket = Math.max(1, Math.floor(audio.sampleRate / PEAK_RATE));
    const n = Math.ceil(audio.length / bucket);
    const peaks = new Float32Array(n);
    for (let ch = 0; ch < audio.numberOfChannels; ch++) {
      const data = audio.getChannelData(ch);
      for (let i = 0; i < n; i++) {
        const from = i * bucket;
        const to = Math.min(data.length, from + bucket);
        let m = peaks[i];
        for (let k = from; k < to; k++) {
          const a = data[k] < 0 ? -data[k] : data[k];
          if (a > m) m = a;
        }
        peaks[i] = m;
      }
    }
    let top = 0;
    for (let i = 0; i < n; i++) if (peaks[i] > top) top = peaks[i];
    src.peaks = peaks;
    src.peakRate = audio.sampleRate / bucket;
    src.peakTop = top;
    scheduleTrackRender();
  } catch {
    src.peaks = null;
  }
}

function drawWave(canvas, src, clip, audioOnly) {
  const width = Math.max(1, Math.min(4000, Math.round(clipDur(clip) * state.pps)));
  const h = audioOnly ? 60 : 22;
  canvas.width = width;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const gain = clamp(0.95 / Math.max(src.peakTop, 0.01), 1, 4);
  const per = (clipDur(clip) * src.peakRate) / width;
  const base = clip.start * src.peakRate;
  const peaks = src.peaks;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (let x = 0; x < width; x++) {
    const i0 = Math.floor(base + x * per);
    const i1 = Math.min(peaks.length, Math.max(i0 + 1, Math.floor(base + (x + 1) * per)));
    let m = 0;
    for (let i = i0; i < i1; i++) if (peaks[i] > m) m = peaks[i];
    const amp = Math.min(1, Math.pow(m * gain, 0.75)) * (h / 2 - 1);
    ctx.fillRect(x, h / 2 - amp, 1, Math.max(1, amp * 2));
  }
}

function scheduleTrackRender() {
  if (state.thumbTimer) return;
  state.thumbTimer = setTimeout(() => {
    state.thumbTimer = 0;
    renderTrack();
  }, 300);
}

async function makeThumbs(src, v) {
  const n = Math.max(6, Math.min(60, Math.ceil(src.duration)));
  src.thumbs = new Array(n).fill(null);
  const h = 112;
  const w = Math.max(60, Math.round(h * (src.width / src.height)));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  for (let i = 0; i < n; i++) {
    if (src.removed) break;
    const tm = Math.min(src.duration - 0.05, ((i + 0.5) * src.duration) / n);
    try {
      const p = waitFor(v, 'seeked', 6000);
      v.currentTime = tm;
      await p;
      ctx.drawImage(v, 0, 0, w, h);
      src.thumbs[i] = c.toDataURL('image/jpeg', 0.6);
    } catch {
      continue;
    }
    scheduleTrackRender();
  }
  v.removeAttribute('src');
  v.load();
}

function thumbFor(src, idx) {
  const n = src.thumbs.length;
  for (let d = 0; d < n; d++) {
    if (idx - d >= 0 && src.thumbs[idx - d]) return src.thumbs[idx - d];
    if (idx + d < n && src.thumbs[idx + d]) return src.thumbs[idx + d];
  }
  return null;
}

function pushHistory() {
  state.history.push(JSON.stringify(state.clips));
  if (state.history.length > 100) state.history.shift();
}

function showEditor(show) {
  el.welcome.hidden = show;
  el.editor.hidden = !show;
  if (show) requestAnimationFrame(layoutFrame);
}

function placeClip(srcId, lane, wanted) {
  const src = srcById(srcId);
  const at = freeSpot(0, lane, wanted, src.duration);
  pushHistory();
  const clip = { id: state.nextClip++, srcId, start: 0, end: src.duration, at, track: lane };
  state.clips.push(clip);
  return clip;
}

async function addFiles(list, lane = state.activeLane, at = null) {
  const files = Array.from(list || []);
  if (!files.length) return;
  let cursor = at;
  let added = 0;
  for (const file of files) {
    const kind = mediaKind(file);
    if (!kind) {
      toast(t('notMedia', { name: file.name }));
      continue;
    }
    const url = URL.createObjectURL(file);
    let v;
    try {
      v = await readMeta(url, kind);
    } catch {
      URL.revokeObjectURL(url);
      toast(t('cantRead', { name: file.name }), 8000);
      continue;
    }
    const id = state.nextSrc++;
    const src = {
      id,
      file,
      name: file.name,
      url,
      duration: v.duration,
      audio: kind === 'audio',
      width: kind === 'audio' ? 0 : v.videoWidth,
      height: kind === 'audio' ? 0 : v.videoHeight,
      thumbs: [],
      peaks: null,
      peakRate: PEAK_RATE,
      peakTop: 0,
      tileW: kind === 'audio' ? 60 : clamp(Math.round(60 * (v.videoWidth / v.videoHeight)), 40, 140),
      color: srcColor(id),
      mountName: inputNameFor(file),
      mounted: 0,
      info: null,
      removed: false
    };
    state.sources.push(src);
    const clip = placeClip(id, lane, cursor ?? laneEnd(lane));
    if (cursor !== null) cursor = clip.at + clipDur(clip);
    added++;
    if (file.size > 2 * 1073741824) toast(t('bigFile'), 8000);
    if (src.audio) {
      v.removeAttribute('src');
      v.load();
    } else {
      makeThumbs(src, v);
    }
    computePeaks(src);
  }
  if (!added) return;
  showEditor(true);
  renderAll();
  seekTo(state.T);
}

function dropMedia(media) {
  for (const [key, m] of pv.media) {
    if (m.src.id !== media) continue;
    m.node.pause();
    m.node.remove();
    pv.media.delete(key);
    const i = pv.active.indexOf(m);
    if (i >= 0) pv.active[i] = null;
  }
}

function removeSource(id) {
  const src = srcById(id);
  if (!src) return;
  pause();
  src.removed = true;
  src.peaks = null;
  state.history = [];
  state.clips = state.clips.filter((c) => c.srcId !== id);
  state.sources = state.sources.filter((s) => s.id !== id);
  if (src.mounted && state.ffmpeg && src.mounted === state.ffmpegId) {
    state.ffmpeg.unmount(`/s${id}`).catch(() => {});
  }
  dropMedia(id);
  URL.revokeObjectURL(src.url);
  if (!state.sources.length) {
    state.T = 0;
    state.selected = null;
    clearResult();
    showEditor(false);
    return;
  }
  afterEdit();
}

function addSourceHere(id) {
  const src = srcById(id);
  if (!src) return;
  placeClip(id, state.activeLane, state.T);
  renderAll();
}

function afterEdit() {
  if (state.selected && !clipById(state.selected)) state.selected = null;
  pause();
  state.T = Math.min(state.T, layout().total);
  renderAll();
  seekTo(state.T);
}

function splitClip(c, T) {
  const off = T - c.at;
  const d = clipDur(c);
  if (off < MIN_PIECE || d - off < MIN_PIECE) return false;
  const mid = c.start + off;
  const second = { id: state.nextClip++, srcId: c.srcId, start: mid, end: c.end, at: T, track: c.track };
  c.end = mid;
  state.clips.splice(state.clips.indexOf(c) + 1, 0, second);
  return true;
}

function cutOnLane(lane, T) {
  const c = state.clips.find((x) => x.track === lane && T > x.at && T < x.at + clipDur(x));
  if (!c) return;
  pause();
  const off = T - c.at;
  if (off < MIN_PIECE || clipDur(c) - off < MIN_PIECE) return toast(t('tooClose'));
  pushHistory();
  splitClip(c, T);
  renderAll();
}

function splitAtCursor() {
  const T = state.T;
  let targets = state.clips.filter((c) => T > c.at && T < c.at + clipDur(c));
  const sel = targets.find((c) => c.id === state.selected);
  if (sel) targets = [sel];
  targets = targets.filter((c) => T - c.at >= MIN_PIECE && clipDur(c) - (T - c.at) >= MIN_PIECE);
  if (!targets.length) return toast(t('tooClose'));
  pause();
  pushHistory();
  targets.forEach((c) => splitClip(c, T));
  renderAll();
}

function deleteClip(id) {
  if (!clipById(id)) return;
  pushHistory();
  state.clips = state.clips.filter((c) => c.id !== id);
  if (state.selected === id) state.selected = null;
  afterEdit();
}

function rippleDelete(id) {
  const c = clipById(id);
  if (!c) return;
  pushHistory();
  const d = clipDur(c);
  const end = c.at + d;
  state.clips = state.clips.filter((x) => x.id !== id);
  state.clips.forEach((x) => {
    if (x.track === c.track && x.at >= end - EPS) x.at = Math.max(0, x.at - d);
  });
  if (state.selected === id) state.selected = null;
  afterEdit();
}

function undo() {
  if (!state.history.length) return;
  const prev = JSON.parse(state.history.pop());
  state.clips = prev.filter((c) => srcById(c.srcId));
  state.selected = null;
  afterEdit();
}

function setTool(name) {
  state.tool = name;
  el.toolCut.setAttribute('aria-pressed', String(name === 'cut'));
  el.toolSelect.setAttribute('aria-pressed', String(name === 'select'));
  el.track.classList.toggle('cutting', name === 'cut');
  if (name !== 'cut') hideCutGuide();
}

function hideCutGuide() {
  el.scissors.hidden = true;
  el.guide.hidden = true;
}

function setActiveLane(lane) {
  state.activeLane = clamp(lane, 0, LANES - 1);
  el.track.querySelectorAll('.lane').forEach((n) => {
    n.classList.toggle('active', Number(n.dataset.lane) === state.activeLane);
  });
  updateLaneHeads();
}

function selectClipDom(id) {
  state.selected = id;
  const c = clipById(id);
  if (c) setActiveLane(c.track);
  el.track.querySelectorAll('.clip').forEach((n) => {
    n.classList.toggle('sel', Number(n.dataset.id) === id);
  });
  updateButtons();
}

function updateButtons() {
  const sel = clipById(state.selected);
  el.deleteBtn.disabled = !sel;
  el.rippleBtn.disabled = !sel;
  el.undoBtn.disabled = !state.history.length;
  el.splitBtn.disabled = !state.clips.length;
  el.silenceBtn.disabled = !state.clips.length;
  el.runBtn.disabled = !state.clips.length;
  updateTrimBar();
}

function updateTrimBar() {
  const c = clipById(state.selected);
  el.trimBar.hidden = !c;
  if (!c) return;
  if (document.activeElement !== el.trimAt) el.trimAt.value = fmtCs(c.at);
  if (document.activeElement !== el.trimStart) el.trimStart.value = fmtCs(c.start);
  if (document.activeElement !== el.trimEnd) el.trimEnd.value = fmtCs(c.end);
}

function parseTime(str) {
  const text = str.trim().replace(',', '.');
  if (!text) return null;
  const parts = text.split(':');
  if (parts.length > 3) return null;
  let total = 0;
  for (const p of parts) {
    if (!/^\d+(\.\d+)?$/.test(p)) return null;
    total = total * 60 + parseFloat(p);
  }
  return total;
}

function neighborLimits(c) {
  let prevEnd = 0;
  let nextAt = Infinity;
  const end = c.at + clipDur(c);
  state.clips.forEach((o) => {
    if (o.id === c.id || o.track !== c.track) return;
    const oe = o.at + clipDur(o);
    if (oe <= c.at + EPS && oe > prevEnd) prevEnd = oe;
    if (o.at >= end - EPS && o.at < nextAt) nextAt = o.at;
  });
  return { prevEnd, nextAt };
}

function commitTrimInput(which) {
  const c = clipById(state.selected);
  if (!c) return;
  const src = srcById(c.srcId);
  const input = which === 'at' ? el.trimAt : which === 'start' ? el.trimStart : el.trimEnd;
  const v = parseTime(input.value);
  const d = clipDur(c);
  const lim = neighborLimits(c);
  let ok = v !== null;
  if (ok && which === 'start') ok = v >= 0 && v <= c.end - MIN_PIECE;
  if (ok && which === 'end') ok = v >= c.start + MIN_PIECE && v <= src.duration + 0.001 && c.at + (Math.min(v, src.duration) - c.start) <= lim.nextAt + EPS;
  if (ok && which === 'at') ok = fits(c.id, c.track, v, d);
  if (ok && which === 'start') ok = c.at + (c.end - v) <= lim.nextAt + EPS;
  if (!ok) {
    toast(t('trimInvalid'));
    input.value = fmtCs(which === 'at' ? c.at : which === 'start' ? c.start : c.end);
    return;
  }
  pushHistory();
  if (which === 'at') c.at = v;
  else if (which === 'start') c.start = v;
  else c.end = Math.min(v, src.duration);
  updateTrimBar();
  afterEdit();
}

function trimToCursor(side) {
  const T = state.T;
  let c = clipById(state.selected);
  if (!c || T <= c.at || T >= c.at + clipDur(c)) {
    const here = state.clips.filter((x) => T > x.at && T < x.at + clipDur(x));
    c = here.find((x) => x.track === state.activeLane) || here[0];
  }
  if (!c) return toast(t('noClipAtCursor'));
  const off = T - c.at;
  if (off < MIN_PIECE || clipDur(c) - off < MIN_PIECE) return toast(t('tooClose'));
  pushHistory();
  if (side === 'start') {
    c.start += off;
    c.at = T;
  } else {
    c.end = c.start + off;
  }
  state.selected = c.id;
  state.T = side === 'start' ? c.at : Math.max(c.at, c.at + clipDur(c) - 0.05);
  afterEdit();
}

function removeSilences() {
  const sel = clipById(state.selected);
  const pool = sel ? [sel] : state.clips;
  const replace = new Map();
  let removed = 0;
  let analyzed = 0;
  for (const clip of pool) {
    const src = srcById(clip.srcId);
    if (!src || !src.peaks) continue;
    analyzed++;
    const rate = src.peakRate;
    const i0 = Math.floor(clip.start * rate);
    const i1 = Math.min(src.peaks.length, Math.ceil(clip.end * rate));
    const minRun = Math.ceil(SILENCE_MIN * rate);
    const gaps = [];
    let runStart = -1;
    for (let i = i0; i <= i1; i++) {
      const quiet = i < i1 && src.peaks[i] < SILENCE_LEVEL;
      if (quiet && runStart < 0) runStart = i;
      if (!quiet && runStart >= 0) {
        if (i - runStart >= minRun) {
          const a = Math.max(clip.start, runStart / rate + SILENCE_PAD);
          const b = Math.min(clip.end, i / rate - SILENCE_PAD);
          if (b - a >= 0.2) gaps.push([a, b]);
        }
        runStart = -1;
      }
    }
    if (!gaps.length) continue;
    removed += gaps.length;
    const pieces = [];
    let cursor = clip.start;
    for (const [a, b] of gaps) {
      if (a - cursor >= MIN_PIECE) pieces.push([cursor, a]);
      cursor = b;
    }
    if (clip.end - cursor >= MIN_PIECE) pieces.push([cursor, clip.end]);
    replace.set(clip.id, pieces);
  }
  if (!analyzed) return toast(t('silenceNoWave'));
  if (!removed) return toast(t('silenceNone'));
  pushHistory();
  const next = [];
  for (const clip of state.clips) {
    const pieces = replace.get(clip.id);
    if (!pieces) {
      next.push(clip);
      continue;
    }
    let at = clip.at;
    pieces.forEach(([a, b], i) => {
      next.push({ id: i === 0 ? clip.id : state.nextClip++, srcId: clip.srcId, start: a, end: b, at, track: clip.track });
      at += b - a;
    });
  }
  state.clips = next;
  state.selected = null;
  afterEdit();
  toast(t('silenceDone', { n: removed }));
}

function startTrim(ev, id, side) {
  if (state.busy || state.tool !== 'select') return;
  ev.preventDefault();
  ev.stopPropagation();
  const c = clipById(id);
  if (!c) return;
  pause();
  selectClipDom(id);
  trim = { id, side, x0: ev.clientX, at: c.at, start: c.start, end: c.end, pps: state.pps, pushed: false };
}

function moveTrim(ev) {
  const c = clipById(trim.id);
  const src = c && srcById(c.srcId);
  if (!c || !src) return;
  const px = ev.clientX - trim.x0;
  if (!trim.pushed) {
    if (Math.abs(px) < 3) return;
    pushHistory();
    trim.pushed = true;
  }
  const dx = px / trim.pps;
  const lim = neighborLimits({ id: c.id, track: c.track, at: trim.at, start: trim.start, end: trim.end });
  if (trim.side === 'l') {
    const lowest = Math.max(0, trim.start - (trim.at - lim.prevEnd));
    const s = clamp(trim.start + dx, lowest, trim.end - MIN_PIECE);
    c.start = s;
    c.at = trim.at + (s - trim.start);
  } else {
    const dur0 = trim.end - trim.start;
    const room = lim.nextAt === Infinity ? Infinity : lim.nextAt - (trim.at + dur0);
    c.end = clamp(trim.end + dx, trim.start + MIN_PIECE, Math.min(src.duration, trim.end + room));
  }
  renderAll();
  seekTo(trim.side === 'l' ? c.at : Math.max(c.at, c.at + clipDur(c) - 0.05));
}

function startMove(ev, id) {
  if (state.busy || state.tool !== 'select') return;
  if (ev.button !== 0 || ev.target.closest('.handle') || ev.target.closest('.x')) return;
  const c = clipById(id);
  if (!c) return;
  pause();
  selectClipDom(id);
  mv = { id, x0: ev.clientX, y0: ev.clientY, at: c.at, track: c.track, pps: state.pps, moved: false };
}

function moveMv(ev) {
  const c = clipById(mv.id);
  if (!c) return;
  const dx = ev.clientX - mv.x0;
  const dy = ev.clientY - mv.y0;
  if (!mv.moved) {
    if (Math.hypot(dx, dy) < 5) return;
    pushHistory();
    mv.moved = true;
  }
  const d = clipDur(c);
  const lane = clamp(mv.track + Math.round(dy / LANE_H), 0, LANES - 1);
  const wanted = snapValue(c.id, Math.max(0, mv.at + dx / mv.pps), d);
  const at = nearestFree(c.id, lane, wanted, d, 24 / mv.pps);
  if (at === null) return;
  c.at = at;
  c.track = lane;
  state.activeLane = lane;
  renderAll();
}

function endDrag() {
  if (trim) {
    const moved = trim.pushed;
    trim = null;
    if (moved) {
      lastDragAt = Date.now();
      afterEdit();
    }
  }
  if (mv) {
    const moved = mv.moved;
    mv = null;
    if (moved) {
      lastDragAt = Date.now();
      afterEdit();
    }
  }
}

window.addEventListener('pointermove', (ev) => {
  if (trim) moveTrim(ev);
  else if (mv) moveMv(ev);
});
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);

function applyFit(total) {
  if (!state.fit || trim || mv) return;
  const avail = Math.max(200, el.tlScroll.clientWidth - 40);
  state.pps = clamp(avail / Math.max(total, 1), 0.05, 400);
}

function renderAll() {
  renderTimeline();
  renderLibrary();
  updateButtons();
  updateModeUI();
  updateLaneHeads();
  const L = layout();
  const key = L.items.length === 1 ? 'summaryOne' : 'summaryMany';
  el.summary.textContent = t(key, { n: L.items.length, d: fmtShort(L.total) });
}

function renderTimeline() {
  const L = layout();
  applyFit(L.total);
  const w = Math.max(el.tlScroll.clientWidth, L.total * state.pps + 40);
  el.tlInner.style.width = `${w}px`;
  renderRuler(L.total);
  renderTrack(L);
  updatePlayhead(Math.min(state.T, L.total), false);
}

function renderRuler(total) {
  const steps = [0.1, 0.25, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1800, 3600, 7200, 14400];
  const step = steps.find((s) => s * state.pps >= 80) || 14400;
  const frag = document.createDocumentFragment();
  const count = Math.min(4000, Math.floor(total / step + 1e-6));
  for (let i = 0; i <= count; i++) {
    const x = i * step;
    const tick = document.createElement('span');
    tick.className = 'tick';
    tick.style.left = `${x * state.pps}px`;
    tick.textContent = step >= 1 ? fmtShort(x) : fmtCs(x);
    frag.appendChild(tick);
  }
  el.ruler.replaceChildren(frag);
}

function renderTrack(L = layout()) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < LANES; i++) {
    const lane = document.createElement('div');
    lane.className = `lane${state.activeLane === i ? ' active' : ''}`;
    lane.dataset.lane = String(i);
    lane.style.top = `${i * LANE_H}px`;
    frag.appendChild(lane);
  }
  L.items.forEach((it) => {
    const src = srcById(it.clip.srcId);
    if (!src) return;
    const width = Math.max(2, it.d * state.pps);
    const div = document.createElement('div');
    div.className = `clip${state.selected === it.clip.id ? ' sel' : ''}${src.audio ? ' audio' : ''}`;
    div.dataset.id = it.clip.id;
    div.style.top = `${it.clip.track * LANE_H + 3}px`;
    div.style.left = `${it.t0 * state.pps}px`;
    div.style.width = `${width}px`;
    div.style.setProperty('--c', src.color);
    div.title = `${src.name} · ${fmtCs(it.clip.start)} - ${fmtCs(it.clip.end)}`;

    if (!src.audio) {
      const tiles = document.createElement('div');
      tiles.className = 'tiles';
      const tileW = Math.max(src.tileW, width / 60);
      const n = Math.ceil(width / tileW);
      for (let k = 0; k < n; k++) {
        const tm = it.clip.start + Math.min(((k + 0.5) * tileW) / state.pps, it.d - 0.001);
        const idx = clamp(Math.floor((tm / src.duration) * src.thumbs.length), 0, Math.max(0, src.thumbs.length - 1));
        const url = src.thumbs.length ? thumbFor(src, idx) : null;
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.style.width = `${tileW}px`;
        if (url) tile.style.backgroundImage = `url(${url})`;
        tiles.appendChild(tile);
      }
      div.appendChild(tiles);
    }

    if (src.peaks) {
      const wave = document.createElement('canvas');
      wave.className = 'wave';
      drawWave(wave, src, it.clip, src.audio);
      div.appendChild(wave);
    }

    const label = document.createElement('div');
    label.className = 'label';
    label.textContent = `${src.name} · ${fmtDur(it.d)}`;
    div.appendChild(label);

    if (width >= 48) {
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'x';
      x.title = t('clipDelete');
      x.setAttribute('aria-label', t('clipDelete'));
      x.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
      x.addEventListener('click', (ev) => {
        ev.stopPropagation();
        deleteClip(it.clip.id);
      });
      div.appendChild(x);
    }
    if (width >= 28) {
      ['l', 'r'].forEach((side) => {
        const handle = document.createElement('div');
        handle.className = `handle ${side}`;
        handle.addEventListener('pointerdown', (ev) => startTrim(ev, it.clip.id, side));
        div.appendChild(handle);
      });
    }
    div.addEventListener('pointerdown', (ev) => startMove(ev, it.clip.id));
    frag.appendChild(div);
  });
  el.track.replaceChildren(frag);
}

const ICON_PLUS = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
const ICON_TRASH = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
const ICON_VOL = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path class="on" d="M15.5 8.5a5 5 0 0 1 0 7"/><path class="on" d="M18.5 5.5a9 9 0 0 1 0 13"/><path class="off" d="m16 9 6 6"/><path class="off" d="m22 9-6 6"/></svg>';
const ICON_EYE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/><path class="off" d="m3 3 18 18"/></svg>';

function renderLibrary() {
  const frag = document.createDocumentFragment();
  state.sources.forEach((s) => {
    const li = document.createElement('li');
    li.className = 'row';
    li.style.setProperty('--c', s.color);
    li.draggable = true;
    li.addEventListener('dragstart', (ev) => {
      ev.dataTransfer.setData(DRAG_TYPE, String(s.id));
      ev.dataTransfer.effectAllowed = 'copy';
    });
    const dot = document.createElement('span');
    dot.className = 'dot';
    const name = document.createElement('span');
    name.className = 'rname';
    name.textContent = s.name;
    name.title = s.name;
    const meta = document.createElement('span');
    meta.className = 'rsize';
    meta.textContent = s.audio
      ? `${fmtShort(s.duration)} · ${fmtSize(s.file.size)}`
      : `${fmtShort(s.duration)} · ${s.width}x${s.height} · ${fmtSize(s.file.size)}`;
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'icon-btn';
    again.title = t('srcAddAgain');
    again.setAttribute('aria-label', t('srcAddAgain'));
    again.innerHTML = ICON_PLUS;
    again.addEventListener('click', () => addSourceHere(s.id));
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'icon-btn del';
    del.title = t('srcRemove');
    del.setAttribute('aria-label', t('srcRemove'));
    del.innerHTML = ICON_TRASH;
    del.addEventListener('click', () => removeSource(s.id));
    li.append(dot, name, meta, again, del);
    frag.appendChild(li);
  });
  el.srcList.replaceChildren(frag);
}

function renderLaneHeads() {
  const frag = document.createDocumentFragment();
  const spacer = document.createElement('div');
  spacer.className = 'lane-spacer';
  frag.appendChild(spacer);
  for (let i = 0; i < LANES; i++) {
    const head = document.createElement('div');
    head.className = 'lane-head';
    head.dataset.lane = String(i);
    head.title = t('laneActive');
    const name = document.createElement('span');
    name.className = 'lane-name';
    name.textContent = t('lane', { n: i + 1 });
    const mute = document.createElement('button');
    mute.type = 'button';
    mute.className = 'lane-btn';
    mute.dataset.kind = 'mute';
    mute.title = t('laneMute');
    mute.setAttribute('aria-label', t('laneMute'));
    mute.innerHTML = ICON_VOL;
    const hide = document.createElement('button');
    hide.type = 'button';
    hide.className = 'lane-btn';
    hide.dataset.kind = 'hide';
    hide.title = t('laneHide');
    hide.setAttribute('aria-label', t('laneHide'));
    hide.innerHTML = ICON_EYE;
    const btns = document.createElement('span');
    btns.className = 'lane-btns';
    btns.append(mute, hide);
    head.append(name, btns);
    head.addEventListener('click', (ev) => {
      const b = ev.target.closest('.lane-btn');
      if (b) {
        const lane = state.lanes[i];
        if (b.dataset.kind === 'mute') lane.mute = !lane.mute;
        else lane.hide = !lane.hide;
        updateLaneHeads();
        updateModeUI();
        syncPreview(state.T, true);
        return;
      }
      setActiveLane(i);
    });
    frag.appendChild(head);
  }
  el.laneHeads.replaceChildren(frag);
  updateLaneHeads();
}

function updateLaneHeads() {
  el.laneHeads.querySelectorAll('.lane-head').forEach((head) => {
    const i = Number(head.dataset.lane);
    head.classList.toggle('active', i === state.activeLane);
    head.classList.toggle('has', state.clips.some((c) => c.track === i));
    head.querySelector('[data-kind="mute"]').setAttribute('aria-pressed', String(state.lanes[i].mute));
    head.querySelector('[data-kind="hide"]').setAttribute('aria-pressed', String(state.lanes[i].hide));
  });
}

function updatePlayhead(T, follow = true) {
  state.T = T;
  const x = T * state.pps;
  el.playhead.style.left = `${x}px`;
  el.timeLabel.textContent = `${fmtCs(T)} / ${fmtCs(layout().total)}`;
  if (follow && pv.playing) {
    const sl = el.tlScroll.scrollLeft;
    const cw = el.tlScroll.clientWidth;
    if (x > sl + cw - 30 || x < sl) el.tlScroll.scrollLeft = Math.max(0, x - 60);
  }
}

function setPlayIcon(playing) {
  el.playBtn.dataset.playing = String(playing);
  const key = playing ? 'pause' : 'play';
  el.playBtn.title = t(key);
  el.playBtn.setAttribute('aria-label', t(key));
}

function parseAspect(v) {
  const m = String(v).match(/^(\d+):(\d+)$/);
  return m ? parseInt(m[1], 10) / parseInt(m[2], 10) : 0;
}

function even(n) {
  const v = Math.max(2, Math.round(n));
  return v - (v % 2);
}

function canvasDims(cfg) {
  const vids = state.clips
    .filter((c) => !state.lanes[c.track].hide)
    .map((c) => srcById(c.srcId))
    .filter((s) => s && !s.audio);
  const ref = vids.length ? vids.reduce((a, b) => (b.height > a.height ? b : a)) : null;
  let H = cfg.height || (ref ? ref.height : 720);
  if (ref && cfg.height) H = Math.min(cfg.height, ref.height);
  const ratio = cfg.aspect === 'auto' ? (ref ? ref.width / ref.height : 16 / 9) : parseAspect(cfg.aspect);
  return { W: even(H * ratio), H: even(H) };
}

function layoutFrame() {
  const d = state.canvas;
  const aw = el.stage.clientWidth;
  const ah = el.stage.clientHeight;
  if (!aw || !ah) return;
  const r = d.W / d.H;
  let w = aw;
  let h = aw / r;
  if (h > ah) {
    h = ah;
    w = ah * r;
  }
  el.frame.style.width = `${Math.floor(w)}px`;
  el.frame.style.height = `${Math.floor(h)}px`;
}

function estimateSize(cfg, total) {
  if (cfg.isVideo || !total) return '';
  let bytes;
  if (cfg.kind === 'wav') bytes = total * 44100 * 2 * cfg.channels;
  else if (cfg.kind === 'flac') bytes = total * 44100 * 2 * cfg.channels * 0.6;
  else bytes = (total * cfg.kbps * 1000) / 8;
  return ` · ~${fmtSize(bytes)}`;
}

function updateFrame() {
  const cfg = state.cfg;
  if (!cfg) return;
  state.canvas = canvasDims(cfg);
  const hasVideo = state.clips.some((c) => { const s = srcById(c.srcId); return s && !s.audio; });
  el.frame.classList.toggle('cover', cfg.fit === 'cover');
  el.frame.classList.toggle('audio-only', !hasVideo);
  const total = layout().total;
  const parts = [t('outLabel')];
  if (cfg.isVideo) {
    parts.push(`${state.canvas.W}×${state.canvas.H}`, 'MP4');
    if (cfg.copy) parts.push(t('quickCut'));
  } else {
    parts.push(cfg.kind.toUpperCase());
    if (cfg.kind !== 'wav' && cfg.kind !== 'flac') parts.push(`${cfg.kbps} kbps`);
  }
  parts.push(cfg.channels === 1 ? t('chMono') : t('chStereo'));
  if (total) parts.push(fmtShort(total));
  el.outBadge.textContent = parts.join(' · ') + estimateSize(cfg, total);
  layoutFrame();
}

function ensureAudio() {
  if (!pv.ctx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    pv.ctx = new Ctx();
    pv.master = pv.ctx.createGain();
    pv.master.connect(pv.ctx.destination);
    pv.media.forEach(hookAudio);
    applyMono();
  }
  if (pv.ctx.state === 'suspended') pv.ctx.resume().catch(() => {});
}

function hookAudio(m) {
  if (!pv.ctx || m.source) return;
  try {
    m.source = pv.ctx.createMediaElementSource(m.node);
    m.gain = pv.ctx.createGain();
    m.source.connect(m.gain);
    m.gain.connect(pv.master);
  } catch {
    m.source = null;
  }
}

function applyMono() {
  if (!pv.master || !state.cfg) return;
  pv.master.channelCount = state.cfg.channels === 1 ? 1 : 2;
  pv.master.channelCountMode = 'explicit';
  pv.master.channelInterpretation = 'speakers';
}

function getMedia(src, lane) {
  const key = `${src.id}:${lane}`;
  let m = pv.media.get(key);
  if (m) return m;
  const node = document.createElement(src.audio ? 'audio' : 'video');
  node.preload = 'auto';
  node.playsInline = true;
  node.src = src.url;
  node.className = 'layer';
  node.style.zIndex = String(LANES - lane);
  node.style.display = 'none';
  if (!src.audio) el.layers.appendChild(node);
  m = { key, node, src, lane, gain: null, source: null, want: null };
  node.addEventListener('loadedmetadata', () => {
    if (m.want !== null) {
      node.currentTime = m.want;
      m.want = null;
    }
  });
  pv.media.set(key, m);
  hookAudio(m);
  return m;
}

function setMediaTime(m, target) {
  if (m.node.readyState >= 1) {
    try {
      m.node.currentTime = target;
    } catch {
      m.want = target;
    }
  } else {
    m.want = target;
  }
}

function deactivate(m) {
  m.node.pause();
  m.node.style.display = 'none';
}

function envelope(T, total) {
  const cfg = state.cfg;
  let g = cfg ? cfg.volume : 1;
  if (cfg && cfg.fadeIn > 0) g *= Math.min(1, T / cfg.fadeIn);
  if (cfg && cfg.fadeOut > 0) g *= Math.min(1, Math.max(0, (total - T) / cfg.fadeOut));
  return g;
}

function syncPreview(T, force) {
  const L = layout();
  const g = envelope(T, L.total);
  if (pv.master) pv.master.gain.value = g;
  for (let lane = 0; lane < LANES; lane++) {
    const it = L.items.find((i) => i.clip.track === lane && T >= i.t0 && T < i.t1);
    const cur = pv.active[lane];
    if (!it) {
      if (cur) {
        deactivate(cur);
        pv.active[lane] = null;
      }
      continue;
    }
    const src = srcById(it.clip.srcId);
    if (!src) continue;
    const m = getMedia(src, lane);
    const fresh = cur !== m;
    if (cur && fresh) deactivate(cur);
    pv.active[lane] = m;
    m.node.style.display = src.audio || state.lanes[lane].hide ? 'none' : 'block';
    const muted = state.lanes[lane].mute;
    if (m.gain) m.gain.gain.value = muted ? 0 : 1;
    else m.node.volume = muted ? 0 : clamp(g, 0, 1);
    const target = it.clip.start + (T - it.t0);
    if (pv.playing) {
      if (fresh || force || Math.abs(m.node.currentTime - target) > 0.3) setMediaTime(m, target);
      if (m.node.paused) m.node.play().catch(() => {});
    } else {
      if (!m.node.paused) m.node.pause();
      if (fresh || force || Math.abs(m.node.currentTime - target) > 0.02) setMediaTime(m, target);
    }
  }
}

function seekTo(T) {
  const total = layout().total;
  T = clamp(T, 0, total);
  updatePlayhead(T, false);
  if (pv.playing) {
    pv.t0 = T;
    pv.wall0 = performance.now();
  }
  syncPreview(T, true);
  return true;
}

function pause() {
  pv.playing = false;
  if (pv.raf) cancelAnimationFrame(pv.raf);
  pv.raf = 0;
  pv.active.forEach((m) => { if (m) m.node.pause(); });
  setPlayIcon(false);
}

function play() {
  const total = layout().total;
  if (!total) return;
  ensureAudio();
  if (state.T >= total - 0.05) state.T = 0;
  pv.playing = true;
  pv.t0 = state.T;
  pv.wall0 = performance.now();
  setPlayIcon(true);
  syncPreview(state.T, true);
  pv.raf = requestAnimationFrame(tick);
}

function togglePlay() {
  if (pv.playing) pause();
  else play();
}

function tick() {
  pv.raf = 0;
  if (!pv.playing) return;
  const total = layout().total;
  const T = pv.t0 + (performance.now() - pv.wall0) / 1000;
  if (T >= total) {
    pause();
    updatePlayhead(total);
    syncPreview(total, true);
    return;
  }
  updatePlayhead(T);
  syncPreview(T, false);
  pv.raf = requestAnimationFrame(tick);
}

let scrubbing = false;

function xInTimeline(ev) {
  return ev.clientX - el.tlInner.getBoundingClientRect().left;
}

function laneAt(ev) {
  return clamp(Math.floor((ev.clientY - el.track.getBoundingClientRect().top) / LANE_H), 0, LANES - 1);
}

function scrubTo(T) {
  seekTo(clamp(T, 0, layout().total));
}

function startScrub(ev, target) {
  scrubbing = true;
  target.setPointerCapture(ev.pointerId);
  pause();
  scrubTo(xInTimeline(ev) / state.pps);
}

function moveCutGuide(ev) {
  if (state.tool !== 'cut' || state.busy) return;
  el.scissors.hidden = false;
  el.scissors.style.transform = `translate(${ev.clientX}px, ${ev.clientY}px)`;
  el.guide.hidden = false;
  el.guide.style.left = `${xInTimeline(ev)}px`;
}

el.ruler.addEventListener('pointerdown', (ev) => startScrub(ev, el.ruler));
el.phHead.addEventListener('pointerdown', (ev) => {
  ev.stopPropagation();
  startScrub(ev, el.phHead);
});
[el.ruler, el.phHead].forEach((node) => {
  node.addEventListener('pointermove', (ev) => {
    if (scrubbing) scrubTo(xInTimeline(ev) / state.pps);
  });
  node.addEventListener('pointerup', () => { scrubbing = false; });
  node.addEventListener('pointercancel', () => { scrubbing = false; });
});

el.track.addEventListener('pointermove', moveCutGuide);
el.track.addEventListener('pointerenter', moveCutGuide);
el.track.addEventListener('pointerleave', hideCutGuide);
el.track.addEventListener('click', (ev) => {
  if (state.busy || Date.now() - lastDragAt < 80 || ev.target.closest('.handle')) return;
  const T = xInTimeline(ev) / state.pps;
  const lane = laneAt(ev);
  if (state.tool === 'cut') {
    setActiveLane(lane);
    cutOnLane(lane, T);
    seekTo(T);
    return;
  }
  const clipEl = ev.target.closest('.clip');
  if (clipEl) {
    selectClipDom(Number(clipEl.dataset.id));
  } else {
    state.selected = null;
    setActiveLane(lane);
    el.track.querySelectorAll('.clip.sel').forEach((n) => n.classList.remove('sel'));
    updateButtons();
  }
  pause();
  seekTo(T);
});

el.track.addEventListener('dragover', (ev) => {
  if (!Array.from(ev.dataTransfer.types).includes(DRAG_TYPE)) return;
  ev.preventDefault();
  ev.dataTransfer.dropEffect = 'copy';
  el.guide.hidden = false;
  el.guide.style.left = `${xInTimeline(ev)}px`;
});
el.track.addEventListener('dragleave', hideCutGuide);
el.track.addEventListener('drop', (ev) => {
  const id = Number(ev.dataTransfer.getData(DRAG_TYPE));
  if (!id || !srcById(id)) return;
  ev.preventDefault();
  hideCutGuide();
  const lane = laneAt(ev);
  placeClip(id, lane, Math.max(0, xInTimeline(ev) / state.pps));
  state.activeLane = lane;
  renderAll();
});

el.tlScroll.addEventListener('scroll', () => {
  el.scissors.hidden = true;
});

el.tlScroll.addEventListener('wheel', (ev) => {
  if (!ev.ctrlKey && !ev.metaKey) return;
  ev.preventDefault();
  const px = ev.clientX - el.tlScroll.getBoundingClientRect().left;
  const at = (el.tlScroll.scrollLeft + px) / state.pps;
  state.fit = false;
  state.pps = clamp(state.pps * (ev.deltaY < 0 ? 1.25 : 0.8), 0.05, 800);
  renderTimeline();
  el.tlScroll.scrollLeft = Math.max(0, at * state.pps - px);
}, { passive: false });

el.playBtn.addEventListener('click', togglePlay);
el.frame.addEventListener('click', togglePlay);

el.toolCut.addEventListener('click', () => setTool('cut'));
el.toolSelect.addEventListener('click', () => setTool('select'));
el.splitBtn.addEventListener('click', splitAtCursor);
el.deleteBtn.addEventListener('click', () => {
  if (state.selected) deleteClip(state.selected);
});
el.rippleBtn.addEventListener('click', () => {
  if (state.selected) rippleDelete(state.selected);
});
el.undoBtn.addEventListener('click', undo);
el.silenceBtn.addEventListener('click', removeSilences);
el.setStart.addEventListener('click', () => trimToCursor('start'));
el.setEnd.addEventListener('click', () => trimToCursor('end'));
el.trimAt.addEventListener('change', () => commitTrimInput('at'));
el.trimStart.addEventListener('change', () => commitTrimInput('start'));
el.trimEnd.addEventListener('change', () => commitTrimInput('end'));

function zoom(factor) {
  const oldPps = state.pps;
  const off = state.T * oldPps - el.tlScroll.scrollLeft;
  state.fit = false;
  state.pps = clamp(oldPps * factor, 0.05, 800);
  renderTimeline();
  el.tlScroll.scrollLeft = Math.max(0, state.T * state.pps - off);
}

el.zoomIn.addEventListener('click', () => zoom(1.5));
el.zoomOut.addEventListener('click', () => zoom(1 / 1.5));
el.zoomFit.addEventListener('click', () => {
  state.fit = true;
  renderTimeline();
  el.tlScroll.scrollLeft = 0;
});
window.addEventListener('resize', () => {
  layoutFrame();
  if (state.fit && state.sources.length) renderTimeline();
});
new ResizeObserver(layoutFrame).observe(el.stage);

el.helpBtn.addEventListener('click', toggleHelp);
el.helpClose.addEventListener('click', () => el.helpDlg.close());
el.helpDlg.addEventListener('click', (ev) => {
  if (ev.target === el.helpDlg) el.helpDlg.close();
});

document.addEventListener('keydown', (ev) => {
  const tag = ev.target.tagName;
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
  if (ev.key === '?' && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
    ev.preventDefault();
    toggleHelp();
    return;
  }
  if (el.editor.hidden || state.busy || el.helpDlg.open) return;
  const k = ev.key.toLowerCase();
  if ((ev.ctrlKey || ev.metaKey) && k === 'z') {
    ev.preventDefault();
    undo();
    return;
  }
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (k === ' ') {
    if (tag === 'BUTTON') return;
    ev.preventDefault();
    togglePlay();
  } else if (k === 'c') {
    setTool('cut');
  } else if (k === 'v') {
    setTool('select');
  } else if (k === 's') {
    splitAtCursor();
  } else if (k === '[') {
    trimToCursor('start');
  } else if (k === ']') {
    trimToCursor('end');
  } else if (k === 'delete' || k === 'backspace') {
    if (state.selected) {
      ev.preventDefault();
      if (ev.shiftKey) rippleDelete(state.selected);
      else deleteClip(state.selected);
    }
  } else if (k === 'arrowleft' || k === 'arrowright') {
    ev.preventDefault();
    pause();
    const step = ev.shiftKey ? 0.1 : 1;
    seekTo(state.T + (k === 'arrowleft' ? -step : step));
  }
});

function usedSources() {
  const ids = [...new Set(state.clips.map((c) => c.srcId))];
  return ids.map(srcById).filter(Boolean);
}

function copyPlan() {
  const L = layout();
  if (!L.items.length) return null;
  const lane = L.items[0].clip.track;
  if (L.items.some((i) => i.clip.track !== lane)) return null;
  if (state.lanes[lane].mute || state.lanes[lane].hide) return null;
  const items = L.items.slice().sort((a, b) => a.t0 - b.t0);
  let cursor = 0;
  for (const it of items) {
    if (Math.abs(it.t0 - cursor) > EPS) return null;
    const src = srcById(it.clip.srcId);
    if (!src || src.audio) return null;
    cursor = it.t1;
  }
  const segs = [];
  for (const it of items) {
    const last = segs[segs.length - 1];
    if (last && last.srcId === it.clip.srcId && Math.abs(last.end - it.clip.start) < 0.001) last.end = it.clip.end;
    else segs.push({ srcId: it.clip.srcId, start: it.clip.start, end: it.clip.end });
  }
  return segs;
}

function settings() {
  const kind = el.fmt.value;
  const isVideo = kind === 'mp4';
  const q = el.quality.value;
  const cfg = {
    kind,
    ext: kind,
    isVideo,
    crf: q === 'copy' ? 23 : parseInt(q, 10),
    height: parseInt(el.resolution.value, 10),
    aspect: el.aspect.value,
    fit: el.fit.value,
    kbps: parseInt(el.kbps.value, 10),
    channels: parseInt(el.channels.value, 10),
    volume: parseFloat(el.volume.value),
    fadeIn: parseFloat(el.fadeIn.value),
    fadeOut: parseFloat(el.fadeOut.value)
  };
  const plain = cfg.volume === 1 && !cfg.fadeIn && !cfg.fadeOut && cfg.channels === 2 && cfg.aspect === 'auto' && cfg.height === 0 && cfg.fit === 'contain';
  cfg.copy = isVideo && q === 'copy' && plain && copyPlan() !== null;
  return cfg;
}

function updateModeUI() {
  const hasVideo = state.clips.some((c) => {
    const s = srcById(c.srcId);
    return s && !s.audio;
  });
  el.fmt.querySelector('option[value="mp4"]').disabled = !hasVideo;
  if (!hasVideo && el.fmt.value === 'mp4') {
    el.fmt.value = 'mp3';
    state.fmtAuto = true;
  } else if (hasVideo && state.fmtAuto) {
    el.fmt.value = 'mp4';
    state.fmtAuto = false;
  }
  const cfg = settings();
  state.cfg = cfg;
  const out = !cfg.isVideo;
  const lossless = cfg.kind === 'wav' || cfg.kind === 'flac';
  el.rowQuality.hidden = out;
  el.rowRes.hidden = out;
  el.rowAspect.hidden = out;
  el.rowFit.hidden = out;
  el.rowKbps.hidden = !out || lossless;
  let note;
  if (out) note = t('noteAudio');
  else if (cfg.copy) note = t('noteCopy');
  else if (el.quality.value === 'copy') note = t('noteReenc');
  else note = t('noteEncode');
  el.modeNote.textContent = note;
  applyMono();
  updateFrame();
}

function setProgress(fraction, text) {
  el.progressWrap.hidden = false;
  el.bar.style.width = `${Math.round(clamp(fraction, 0, 1) * 100)}%`;
  if (text !== undefined) el.progressText.textContent = text;
}

function setBusy(busy) {
  state.busy = busy;
  document.querySelectorAll('.lockable').forEach((node) => { node.inert = busy; });
  el.runBtn.hidden = busy;
  el.cancelBtn.hidden = !busy;
  if (busy) hideCutGuide();
}

function clearResult() {
  if (state.result) URL.revokeObjectURL(state.result.url);
  state.result = null;
  renderResult();
}

function renderResult() {
  const r = state.result;
  el.resultsCard.hidden = !r;
  el.resVideo.hidden = true;
  el.resAudio.hidden = true;
  el.resVideo.removeAttribute('src');
  el.resAudio.removeAttribute('src');
  if (!r) return;
  el.resName.textContent = r.name;
  el.resSize.textContent = fmtSize(r.size);
  el.resDownload.href = r.url;
  el.resDownload.download = r.name;
  const media = r.kind === 'mp4' ? el.resVideo : el.resAudio;
  media.src = r.url;
  media.hidden = false;
}

function logTime(message) {
  const m = message.match(/time=(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) return null;
  return parseInt(m[1], 10) * 3600 + parseInt(m[2], 10) * 60 + parseFloat(m[3]);
}

async function loadCore(ff) {
  const local = new URL('./vendor/core/', location.href).href;
  let hasLocal = false;
  try {
    hasLocal = (await fetch(`${local}ffmpeg-core.wasm`, { method: 'HEAD' })).ok;
  } catch {
    hasLocal = false;
  }
  if (hasLocal) {
    await ff.load({ coreURL: `${local}ffmpeg-core.js`, wasmURL: `${local}ffmpeg-core.wasm` });
    return;
  }
  const grab = async (file, type) => {
    const res = await fetch(`${CORE_CDN}${file}`);
    if (!res.ok) throw new Error(`fetch ${res.status}`);
    return URL.createObjectURL(new Blob([await res.arrayBuffer()], { type }));
  };
  await ff.load({
    coreURL: await grab('ffmpeg-core.js', 'text/javascript'),
    wasmURL: await grab('ffmpeg-core.wasm', 'application/wasm')
  });
}

async function ensureFFmpeg() {
  if (state.ffmpeg) return;
  setProgress(0, t('loadingEngine'));
  const ff = new FFmpeg();
  await loadCore(ff);
  state.ffmpeg = ff;
  state.ffmpegId += 1;
}

async function mountSource(s) {
  if (s.mounted === state.ffmpegId) return;
  const ff = state.ffmpeg;
  const dir = `/s${s.id}`;
  try {
    await ff.createDir(dir);
  } catch {
    s.mounted = 0;
  }
  await ff.mount('WORKERFS', { blobs: [{ name: s.mountName, data: s.file }] }, dir);
  s.mounted = state.ffmpegId;
}

function srcPath(s) {
  return `/s${s.id}/${s.mountName}`;
}

async function probeSource(s) {
  if (s.info) return;
  const ff = state.ffmpeg;
  const lines = [];
  const handler = ({ message }) => lines.push(message);
  ff.on('log', handler);
  await ff.exec(['-hide_banner', '-i', srcPath(s)]).catch(() => {});
  ff.off('log', handler);
  const vline = lines.find((l) => / Video: /.test(l) && !/attached pic/.test(l)) || '';
  const aline = lines.find((l) => / Audio: /.test(l)) || '';
  const dims = vline.match(/,\s*(\d{2,5})x(\d{2,5})/);
  s.info = {
    vcodec: (vline.match(/Video: (\w+)/) || [])[1] || '',
    pix: (vline.match(/,\s*([a-z0-9]+)(?:\([^)]*\))?,\s*\d{2,5}x\d{2,5}/) || [])[1] || '',
    w: dims ? dims[1] : '',
    h: dims ? dims[2] : '',
    fps: parseFloat((vline.match(/([\d.]+) fps/) || [])[1]) || 30,
    hasAudio: Boolean(aline),
    acodec: (aline.match(/Audio: (\w+)/) || [])[1] || '',
    hz: (aline.match(/(\d+) Hz/) || [])[1] || '',
    ch: (aline.match(/Hz, ([^,]+)/) || [])[1] || ''
  };
}

function copyKey(s) {
  const i = s.info;
  return [i.vcodec, i.pix, i.w, i.h, Math.round(i.fps), i.hasAudio, i.acodec, i.hz, i.ch].join('|');
}

async function removeFile(name) {
  try {
    await state.ffmpeg.deleteFile(name);
  } catch {
    return;
  }
}

function audioCodecArgs(cfg) {
  if (cfg.kind === 'wav') return ['-c:a', 'pcm_s16le'];
  if (cfg.kind === 'flac') return ['-c:a', 'flac'];
  if (cfg.kind === 'm4a') return ['-c:a', 'aac', '-b:a', `${cfg.kbps}k`];
  if (cfg.kind === 'ogg') return ['-c:a', 'libvorbis', '-b:a', `${cfg.kbps}k`];
  return ['-c:a', 'libmp3lame', '-b:a', `${cfg.kbps}k`];
}

function collectPieces() {
  const L = layout();
  const items = L.items.slice().sort((a, b) => a.clip.track - b.clip.track || a.t0 - b.t0);
  const pieces = [];
  for (const it of items) {
    const c = it.clip;
    const last = pieces[pieces.length - 1];
    if (last && last.track === c.track && last.srcId === c.srcId && Math.abs(last.at + last.dur - it.t0) < EPS && Math.abs(last.start + last.dur - c.start) < EPS) {
      last.dur += it.d;
    } else {
      pieces.push({ track: c.track, srcId: c.srcId, at: it.t0, start: c.start, dur: it.d });
    }
  }
  return { pieces, total: L.total };
}

async function assembleCopy(segs, cfg) {
  const ff = state.ffmpeg;
  const total = segs.reduce((a, s) => a + (s.end - s.start), 0);
  const parts = [];
  let done = 0;
  let currentDur = 0;
  const final = `final.${cfg.ext}`;
  const onLog = ({ message }) => {
    const tm = logTime(message);
    if (tm === null) return;
    setProgress(((done + Math.min(tm, currentDur)) / total) * 0.97);
  };
  ff.on('log', onLog);
  try {
    for (let i = 0; i < segs.length; i++) {
      const seg = segs[i];
      const s = srcById(seg.srcId);
      currentDur = seg.end - seg.start;
      setProgress((done / total) * 0.97, t('cutting', { i: i + 1, n: segs.length }));
      const out = `part${i}.${cfg.ext}`;
      const args = ['-y', '-ss', seg.start.toFixed(3), '-i', srcPath(s), '-t', currentDur.toFixed(3), '-c', 'copy', '-avoid_negative_ts', 'make_zero', '-movflags', '+faststart', out];
      const code = await ff.exec(args);
      if (code !== 0) throw new Error(`ffmpeg exit ${code}`);
      parts.push(out);
      done += currentDur;
    }
    if (parts.length === 1) {
      await ff.rename(parts[0], final);
    } else {
      setProgress(0.97, t('joining'));
      const list = parts.map((p) => `file '${p}'`).join('\n');
      await ff.writeFile('list.txt', new TextEncoder().encode(list));
      const code = await ff.exec(['-y', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', '-movflags', '+faststart', final]);
      if (code !== 0) throw new Error(`ffmpeg concat exit ${code}`);
    }
  } finally {
    ff.off('log', onLog);
    for (const p of parts) await removeFile(p);
    await removeFile('list.txt');
  }
  return final;
}

async function renderComposite(cfg, used) {
  const ff = state.ffmpeg;
  const { pieces, total } = collectPieces();
  const { W, H } = canvasDims(cfg);
  const firstVideo = used.find((s) => !s.audio);
  const fps = firstVideo ? clamp(Math.round(firstVideo.info.fps) || 30, 10, 60) : 30;
  const final = `final.${cfg.ext}`;
  const args = ['-y'];
  pieces.forEach((p) => {
    args.push('-ss', p.start.toFixed(3), '-t', p.dur.toFixed(3), '-i', srcPath(srcById(p.srcId)));
  });
  const f = [];
  if (cfg.isVideo) {
    f.push(`color=c=black:s=${W}x${H}:r=${fps}:d=${total.toFixed(3)}[b0]`);
    let cur = 'b0';
    let n = 0;
    const vids = pieces
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => !srcById(p.srcId).audio && !state.lanes[p.track].hide)
      .sort((a, b) => b.p.track - a.p.track || a.p.at - b.p.at);
    vids.forEach(({ p, i }) => {
      const scale = cfg.fit === 'cover'
        ? `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`
        : `scale=${W}:${H}:force_original_aspect_ratio=decrease:force_divisible_by=2`;
      f.push(`[${i}:v:0]${scale},setsar=1,fps=${fps},setpts=PTS-STARTPTS+${p.at.toFixed(3)}/TB[v${i}]`);
      f.push(`[${cur}][v${i}]overlay=x=(W-w)/2:y=(H-h)/2:eof_action=pass[o${n}]`);
      cur = `o${n}`;
      n++;
    });
    f.push(`[${cur}]format=yuv420p[vout]`);
  }
  const aud = pieces
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => srcById(p.srcId).info.hasAudio && !state.lanes[p.track].mute);
  aud.forEach(({ p, i }) => {
    const ms = Math.round(p.at * 1000);
    const delay = ms > 0 ? `,adelay=${ms}|${ms}` : '';
    f.push(`[${i}:a:0]aresample=44100,aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo,asetpts=PTS-STARTPTS${delay}[a${i}]`);
  });
  if (!aud.length) f.push('anullsrc=r=44100:cl=stereo[am]');
  else if (aud.length === 1) f.push(`[a${aud[0].i}]anull[am]`);
  else f.push(`${aud.map(({ i }) => `[a${i}]`).join('')}amix=inputs=${aud.length}:duration=longest:normalize=0:dropout_transition=0[am]`);
  const post = [];
  if (cfg.volume !== 1) post.push(`volume=${cfg.volume}`);
  if (cfg.fadeIn > 0) post.push(`afade=t=in:st=0:d=${Math.min(cfg.fadeIn, total).toFixed(3)}`);
  if (cfg.fadeOut > 0) {
    const d = Math.min(cfg.fadeOut, total);
    post.push(`afade=t=out:st=${Math.max(0, total - d).toFixed(3)}:d=${d.toFixed(3)}`);
  }
  f.push(`[am]${post.length ? post.join(',') : 'anull'}[aout]`);
  args.push('-filter_complex', f.join(';'));
  if (cfg.isVideo) {
    args.push('-map', '[vout]', '-map', '[aout]', '-r', String(fps), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(cfg.crf), '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k');
  } else {
    args.push('-map', '[aout]', ...audioCodecArgs(cfg));
  }
  args.push('-ar', '44100', '-ac', String(cfg.channels), '-t', total.toFixed(3));
  if (cfg.kind === 'mp4' || cfg.kind === 'm4a') args.push('-movflags', '+faststart');
  args.push(final);
  const onLog = ({ message }) => {
    const tm = logTime(message);
    if (tm !== null) setProgress((Math.min(tm, total) / total) * 0.98);
  };
  setProgress(0, t('rendering'));
  ff.on('log', onLog);
  try {
    const code = await ff.exec(args);
    if (code !== 0) throw new Error(`ffmpeg exit ${code}`);
  } finally {
    ff.off('log', onLog);
  }
  return final;
}

async function run() {
  if (state.busy) return;
  const L = layout();
  if (!L.items.length) return toast(t('needClip'));
  pause();
  const cfg = settings();
  const used = usedSources();
  let fallback = false;
  state.cancelled = false;
  clearResult();
  setBusy(true);
  try {
    await ensureFFmpeg();
    setProgress(0, t('probing'));
    for (const s of used) {
      await mountSource(s);
      await probeSource(s);
    }
    let final = null;
    if (cfg.copy) {
      const segs = copyPlan();
      if (segs && new Set(used.map(copyKey)).size === 1) {
        try {
          final = await assembleCopy(segs, cfg);
        } catch (err) {
          if (state.cancelled) throw err;
          fallback = true;
          await removeFile(`final.${cfg.ext}`);
        }
      } else {
        fallback = used.length > 1;
      }
    }
    if (!final) final = await renderComposite(cfg, used);
    const data = await state.ffmpeg.readFile(final);
    await removeFile(final);
    const blob = new Blob([data], { type: MIME[cfg.kind] });
    const base = used.length === 1 ? baseOf(used[0].name) : 'recorte';
    state.result = { name: `${base}_cut.${cfg.ext}`, url: URL.createObjectURL(blob), size: blob.size, kind: cfg.kind };
    setProgress(1, t('done'));
    renderResult();
    toast(fallback ? t('reencoded') : t('done'), fallback ? 8000 : 5000);
  } catch (err) {
    if (state.cancelled) {
      setProgress(0, t('cancelled'));
      toast(t('cancelled'));
    } else {
      console.error(err);
      setProgress(0, t('failed'));
      toast(t('failed'), 8000);
      if (state.ffmpeg) {
        try {
          state.ffmpeg.terminate();
        } catch {
          state.ffmpeg = null;
        }
        state.ffmpeg = null;
      }
    }
  } finally {
    setBusy(false);
  }
}

function cancelRun() {
  if (!state.busy || !state.ffmpeg) return;
  state.cancelled = true;
  try {
    state.ffmpeg.terminate();
  } catch {
    state.ffmpeg = null;
  }
  state.ffmpeg = null;
}

el.pickBtn.addEventListener('click', (ev) => {
  ev.stopPropagation();
  el.fileInput.click();
});
el.addBtn.addEventListener('click', () => el.fileInput.click());
el.dropzone.addEventListener('click', () => el.fileInput.click());
el.dropzone.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter' || ev.key === ' ') {
    ev.preventDefault();
    el.fileInput.click();
  }
});
el.fileInput.addEventListener('change', () => {
  const files = Array.from(el.fileInput.files);
  el.fileInput.value = '';
  addFiles(files);
});

let dragDepth = 0;

function hasFiles(ev) {
  return Array.from(ev.dataTransfer?.types || []).includes('Files');
}

function setDragUI(on) {
  el.dropzone.classList.toggle('over', on && !el.welcome.hidden);
  el.dropOverlay.hidden = !(on && el.welcome.hidden && !state.busy);
}

window.addEventListener('dragenter', (ev) => {
  if (!hasFiles(ev)) return;
  ev.preventDefault();
  dragDepth++;
  setDragUI(true);
});
window.addEventListener('dragover', (ev) => {
  if (!hasFiles(ev)) return;
  ev.preventDefault();
});
window.addEventListener('dragleave', (ev) => {
  if (!hasFiles(ev)) return;
  dragDepth = Math.max(0, dragDepth - 1);
  if (!dragDepth) setDragUI(false);
});
window.addEventListener('drop', (ev) => {
  if (!hasFiles(ev)) return;
  ev.preventDefault();
  dragDepth = 0;
  setDragUI(false);
  if (state.busy) return;
  const onTrack = ev.target.closest && ev.target.closest('#track');
  if (onTrack) {
    addFiles(ev.dataTransfer.files, laneAt(ev), Math.max(0, xInTimeline(ev) / state.pps));
  } else {
    addFiles(ev.dataTransfer.files);
  }
});

[el.quality, el.resolution, el.aspect, el.fit, el.kbps, el.channels, el.volume, el.fadeIn, el.fadeOut].forEach((node) => {
  node.addEventListener('change', updateModeUI);
});
el.fmt.addEventListener('change', () => {
  state.fmtAuto = false;
  updateModeUI();
});
el.runBtn.addEventListener('click', run);
el.cancelBtn.addEventListener('click', cancelRun);

el.langBtn.addEventListener('click', () => {
  const next = state.lang === 'pt' ? 'en' : 'pt';
  store('lang', next);
  applyLang(next);
});

el.themeBtn.addEventListener('click', () => {
  const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  store('theme', next);
});

document.documentElement.style.setProperty('--lane-h', `${LANE_H}px`);
initTheme();
setTool('cut');
applyLang(detectLang());
