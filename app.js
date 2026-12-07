import { FFmpeg } from './vendor/ffmpeg/index.js';

const STR = {
  pt: {
    title: 'Cortador de Vídeo',
    lead: 'Adicione um ou mais vídeos, corte com a tesoura direto na linha do tempo e baixe tudo junto em MP4 ou MP3. Tudo roda no seu navegador e nada é enviado para servidor nenhum.',
    dropTitle: 'Arraste seus vídeos para cá',
    dropHint: 'ou escolha arquivos do seu dispositivo',
    pick: 'Escolher vídeos',
    addVideos: 'Adicionar vídeos',
    videosTitle: 'Vídeos',
    toolSelect: 'Selecionar trechos (V)',
    toolSelectShort: 'Selecionar',
    toolCut: 'Tesoura (C)',
    toolCutShort: 'Tesoura',
    split: 'Dividir no cursor vermelho (S)',
    splitShort: 'Dividir',
    del: 'Apagar o trecho selecionado (Del)',
    delShort: 'Apagar',
    moveLeft: 'Mover trecho para a esquerda',
    moveRight: 'Mover trecho para a direita',
    undo: 'Desfazer (Ctrl+Z)',
    undoShort: 'Desfazer',
    zoomIn: 'Aproximar',
    zoomOut: 'Afastar',
    fit: 'Ajustar',
    play: 'Reproduzir (Espaço)',
    pause: 'Pausar (Espaço)',
    shortcuts: 'Com a tesoura ativa, clique na linha do tempo onde quer cortar. Clique na régua de tempo para mover o cursor. Atalhos: Espaço reproduz, C tesoura, V selecionar, S divide no cursor, Del apaga, Ctrl+Z desfaz.',
    srcAddAgain: 'Colocar de novo no fim da linha do tempo',
    srcRemove: 'Remover vídeo',
    clipDelete: 'Apagar trecho',
    summaryOne: '{n} trecho · {d}',
    summaryMany: '{n} trechos · {d}',
    outTitle: 'Saída',
    format: 'Formato',
    fmtMp4: 'Vídeo MP4',
    fmtMp3: 'Áudio MP3',
    quality: 'Qualidade do vídeo',
    qCopy: 'Original (corte rápido)',
    qHigh: 'Alta',
    qMid: 'Média',
    qLow: 'Baixa',
    resolution: 'Resolução',
    rOrig: 'Original',
    bitrate: 'Qualidade do áudio',
    noteCopy: 'Corte rápido: não reencoda, então é quase instantâneo. Cada corte começa no quadro-chave anterior ao ponto escolhido, então o trecho pode começar 1 ou 2 segundos antes. Para corte exato ao quadro, escolha outra qualidade.',
    noteEncode: 'Qualidade ou resolução diferente da original reencoda o vídeo, com corte exato. É bem mais lento, principalmente em vídeos longos.',
    noteMp3: 'Extrai o áudio de todos os trechos e junta em um único MP3.',
    noteMixed: 'Os vídeos têm tamanhos diferentes, então para juntar eles serão reencodados (mais lento).',
    run: 'Exportar tudo em um arquivo',
    cancel: 'Cancelar',
    resultsTitle: 'Arquivo pronto',
    download: 'Baixar',
    footer: 'Seus arquivos nunca saem do seu computador. O corte é feito aqui mesmo, no navegador.',
    theme: 'Alternar tema',
    loadingEngine: 'Carregando o motor de vídeo (cerca de 30 MB, só na primeira vez)...',
    probing: 'Lendo os vídeos...',
    cutting: 'Processando trecho {i} de {n}...',
    joining: 'Juntando os trechos...',
    done: 'Pronto! Seu arquivo está logo abaixo.',
    failed: 'Algo deu errado ao exportar. Tente outro formato ou menos trechos.',
    cancelled: 'Cancelado.',
    needClip: 'Não há nada na linha do tempo para exportar.',
    tooClose: 'Corte muito perto da borda do trecho.',
    notVideo: 'Esse arquivo não parece ser um vídeo: {name}',
    cantRead: 'Não consegui ler esse vídeo no navegador: {name}. Tente MP4, WebM ou MOV.',
    bigFile: 'Arquivo grande (acima de 2 GB): o navegador pode travar durante a exportação.',
    reencoded: 'Esses vídeos não puderam ser juntados sem reencodar, então foram reencodados (mais lento).',
    previewErr: 'Não consegui mostrar a prévia desse vídeo no navegador.'
  },
  en: {
    title: 'Video Cutter',
    lead: 'Add one or more videos, cut with the scissors right on the timeline and download everything joined as MP4 or MP3. Everything runs in your browser and nothing is sent to any server.',
    dropTitle: 'Drop your videos here',
    dropHint: 'or pick files from your device',
    pick: 'Choose videos',
    addVideos: 'Add videos',
    videosTitle: 'Videos',
    toolSelect: 'Select clips (V)',
    toolSelectShort: 'Select',
    toolCut: 'Scissors (C)',
    toolCutShort: 'Scissors',
    split: 'Split at the red cursor (S)',
    splitShort: 'Split',
    del: 'Delete the selected clip (Del)',
    delShort: 'Delete',
    moveLeft: 'Move clip left',
    moveRight: 'Move clip right',
    undo: 'Undo (Ctrl+Z)',
    undoShort: 'Undo',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fit: 'Fit',
    play: 'Play (Space)',
    pause: 'Pause (Space)',
    shortcuts: 'With the scissors on, click the timeline where you want to cut. Click the time ruler to move the cursor. Shortcuts: Space plays, C scissors, V select, S splits at the cursor, Del deletes, Ctrl+Z undoes.',
    srcAddAgain: 'Add again at the end of the timeline',
    srcRemove: 'Remove video',
    clipDelete: 'Delete clip',
    summaryOne: '{n} clip · {d}',
    summaryMany: '{n} clips · {d}',
    outTitle: 'Output',
    format: 'Format',
    fmtMp4: 'MP4 video',
    fmtMp3: 'MP3 audio',
    quality: 'Video quality',
    qCopy: 'Original (fast cut)',
    qHigh: 'High',
    qMid: 'Medium',
    qLow: 'Low',
    resolution: 'Resolution',
    rOrig: 'Original',
    bitrate: 'Audio quality',
    noteCopy: 'Fast cut: no re-encoding, so it is almost instant. Each cut starts at the keyframe before the chosen point, so a clip may start 1 or 2 seconds earlier. For frame-exact cuts, pick another quality.',
    noteEncode: 'A quality or resolution different from the original re-encodes the video, with exact cuts. It is much slower, especially for long videos.',
    noteMp3: 'Extracts the audio from all clips and joins it into a single MP3.',
    noteMixed: 'The videos have different sizes, so to join them they will be re-encoded (slower).',
    run: 'Export everything as one file',
    cancel: 'Cancel',
    resultsTitle: 'File ready',
    download: 'Download',
    footer: 'Your files never leave your computer. Cutting happens right here in the browser.',
    theme: 'Toggle theme',
    loadingEngine: 'Loading the video engine (about 30 MB, first time only)...',
    probing: 'Reading the videos...',
    cutting: 'Processing clip {i} of {n}...',
    joining: 'Joining clips...',
    done: 'Done! Your file is right below.',
    failed: 'Something went wrong while exporting. Try another format or fewer clips.',
    cancelled: 'Cancelled.',
    needClip: 'There is nothing on the timeline to export.',
    tooClose: 'Cut is too close to the edge of the clip.',
    notVideo: 'This file does not look like a video: {name}',
    cantRead: 'I could not read this video in the browser: {name}. Try MP4, WebM or MOV.',
    bigFile: 'Large file (over 2 GB): the browser may freeze while exporting.',
    reencoded: 'These videos could not be joined without re-encoding, so they were re-encoded (slower).',
    previewErr: 'I could not show a preview of this video in the browser.'
  }
};

const $ = (id) => document.getElementById(id);

const el = {
  dropzone: $('dropzone'),
  fileInput: $('fileInput'),
  pickBtn: $('pickBtn'),
  addBtn: $('addBtn'),
  editor: $('editor'),
  lockAll: $('lockAll'),
  player: $('player'),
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
  moveLeft: $('moveLeft'),
  moveRight: $('moveRight'),
  undoBtn: $('undoBtn'),
  tlScroll: $('tlScroll'),
  tlInner: $('tlInner'),
  ruler: $('ruler'),
  track: $('track'),
  guide: $('guide'),
  playhead: $('playhead'),
  phHead: $('phHead'),
  scissors: $('scissors'),
  srcList: $('srcList'),
  quality: $('quality'),
  resolution: $('resolution'),
  kbps: $('kbps'),
  rowQuality: $('rowQuality'),
  rowRes: $('rowRes'),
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

const MIN_PIECE = 0.1;
const CORE_CDN = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm/';

const state = {
  lang: 'en',
  sources: [],
  clips: [],
  nextSrc: 1,
  nextClip: 1,
  tool: 'cut',
  selected: null,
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
  segDone: 0,
  segTotal: 1
};

const pv = { srcId: null, clipId: null, playing: false, token: 0, busy: false, raf: 0 };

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
  el.langBtn.textContent = lang === 'pt' ? 'EN' : 'PT';
  el.themeBtn.setAttribute('aria-label', t('theme'));
  el.themeBtn.title = t('theme');
  setPlayIcon(pv.playing);
  updateModeUI();
  if (state.sources.length) renderAll();
  renderResult();
}

function effectiveTheme() {
  const forced = document.documentElement.dataset.theme;
  if (forced) return forced;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function initTheme() {
  const saved = store('theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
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

function srcColor(n) {
  return `hsl(${(n * 67 + 250) % 360} 70% 58%)`;
}

function layout() {
  let acc = 0;
  const items = state.clips.map((clip) => {
    const d = clip.end - clip.start;
    const item = { clip, t0: acc, t1: acc + d, d };
    acc += d;
    return item;
  });
  return { items, total: acc };
}

function itemAt(L, T) {
  for (let i = 0; i < L.items.length; i++) {
    if (T >= L.items[i].t0 && T < L.items[i].t1) return i;
  }
  return L.items.length - 1;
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

function looksLikeVideo(file) {
  if (file.type && file.type.startsWith('video/')) return true;
  return /\.(mp4|m4v|mov|webm|mkv|avi|ogv|3gp)$/i.test(file.name);
}

function inputNameFor(file) {
  const m = file.name.toLowerCase().match(/\.[a-z0-9]{1,5}$/);
  return `in${m ? m[0] : '.mp4'}`;
}

function safeName(name) {
  return name.replace(/[^\p{L}\p{N} ._-]+/gu, '').trim() || 'video';
}

function baseOf(name) {
  return safeName(name.replace(/\.[^.]+$/, ''));
}

async function readMeta(url) {
  const v = document.createElement('video');
  v.muted = true;
  v.preload = 'auto';
  v.playsInline = true;
  const p = waitFor(v, 'loadedmetadata', 20000);
  v.src = url;
  await p;
  if (!Number.isFinite(v.duration) || v.duration <= 0 || !v.videoWidth) throw new Error('bad media');
  return v;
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
  el.dropzone.hidden = show;
  el.editor.hidden = !show;
}

async function addFiles(list) {
  const files = Array.from(list || []);
  if (!files.length) return;
  const wasEmpty = state.clips.length === 0;
  let added = 0;
  for (const file of files) {
    if (!looksLikeVideo(file)) {
      toast(t('notVideo', { name: file.name }));
      continue;
    }
    const url = URL.createObjectURL(file);
    let v;
    try {
      v = await readMeta(url);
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
      width: v.videoWidth,
      height: v.videoHeight,
      thumbs: [],
      tileW: clamp(Math.round(56 * (v.videoWidth / v.videoHeight)), 40, 140),
      color: srcColor(id),
      mountName: inputNameFor(file),
      mounted: 0,
      info: null,
      removed: false
    };
    state.sources.push(src);
    pushHistory();
    state.clips.push({ id: state.nextClip++, srcId: id, start: 0, end: v.duration });
    added++;
    if (file.size > 2 * 1073741824) toast(t('bigFile'), 8000);
    makeThumbs(src, v);
  }
  if (!added) return;
  showEditor(true);
  renderAll();
  if (wasEmpty) await seekTo(0);
}

function removeSource(id) {
  const src = srcById(id);
  if (!src) return;
  pause();
  src.removed = true;
  state.history = [];
  state.clips = state.clips.filter((c) => c.srcId !== id);
  state.sources = state.sources.filter((s) => s.id !== id);
  if (src.mounted && state.ffmpeg && src.mounted === state.ffmpegId) {
    state.ffmpeg.unmount(`/s${id}`).catch(() => {});
  }
  if (pv.srcId === id) {
    pv.srcId = null;
    pv.clipId = null;
    el.player.removeAttribute('src');
    el.player.load();
  }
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

function readdSource(id) {
  const src = srcById(id);
  if (!src) return;
  pushHistory();
  state.clips.push({ id: state.nextClip++, srcId: id, start: 0, end: src.duration });
  renderAll();
}

function afterEdit() {
  if (state.selected && !state.clips.some((c) => c.id === state.selected)) state.selected = null;
  pause();
  const L = layout();
  state.T = Math.min(state.T, L.total);
  renderAll();
  if (L.items.length) seekTo(state.T);
}

function splitAt(T) {
  const L = layout();
  const it = L.items.find((i) => T > i.t0 && T < i.t1);
  if (!it) return false;
  const off = T - it.t0;
  if (off < MIN_PIECE || it.d - off < MIN_PIECE) {
    toast(t('tooClose'));
    return false;
  }
  pushHistory();
  const c = it.clip;
  const mid = c.start + off;
  const second = { id: state.nextClip++, srcId: c.srcId, start: mid, end: c.end };
  c.end = mid;
  state.clips.splice(state.clips.indexOf(c) + 1, 0, second);
  renderAll();
  return true;
}

async function cutAt(T) {
  pause();
  if (splitAt(T)) await seekTo(T);
}

function deleteClip(id) {
  if (!state.clips.some((c) => c.id === id)) return;
  pushHistory();
  state.clips = state.clips.filter((c) => c.id !== id);
  if (state.selected === id) state.selected = null;
  afterEdit();
}

function moveClip(id, dir) {
  const i = state.clips.findIndex((c) => c.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= state.clips.length) return;
  pushHistory();
  const tmp = state.clips[i];
  state.clips[i] = state.clips[j];
  state.clips[j] = tmp;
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

function updateButtons() {
  const idx = state.clips.findIndex((c) => c.id === state.selected);
  el.deleteBtn.disabled = idx < 0;
  el.moveLeft.disabled = idx <= 0;
  el.moveRight.disabled = idx < 0 || idx >= state.clips.length - 1;
  el.undoBtn.disabled = !state.history.length;
  el.splitBtn.disabled = !state.clips.length;
  el.runBtn.disabled = !state.clips.length;
}

function applyFit(total) {
  if (!state.fit) return;
  const avail = Math.max(200, el.tlScroll.clientWidth - 40);
  state.pps = clamp(avail / Math.max(total, 1), 0.05, 400);
}

function renderAll() {
  renderTimeline();
  renderLibrary();
  updateButtons();
  updateModeUI();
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
  L.items.forEach((it) => {
    const src = srcById(it.clip.srcId);
    if (!src) return;
    const width = Math.max(2, it.d * state.pps);
    const div = document.createElement('div');
    div.className = `clip${state.selected === it.clip.id ? ' sel' : ''}`;
    div.dataset.id = it.clip.id;
    div.style.left = `${it.t0 * state.pps}px`;
    div.style.width = `${width}px`;
    div.style.setProperty('--c', src.color);
    div.title = `${src.name} · ${fmtCs(it.clip.start)} - ${fmtCs(it.clip.end)}`;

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
      x.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
      x.addEventListener('click', (ev) => {
        ev.stopPropagation();
        deleteClip(it.clip.id);
      });
      div.appendChild(x);
    }
    frag.appendChild(div);
  });
  el.track.replaceChildren(frag);
}

const ICON_PLUS = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
const ICON_TRASH = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';

function renderLibrary() {
  const frag = document.createDocumentFragment();
  state.sources.forEach((s) => {
    const li = document.createElement('li');
    li.className = 'row';
    li.style.setProperty('--c', s.color);
    const dot = document.createElement('span');
    dot.className = 'dot';
    const name = document.createElement('span');
    name.className = 'rname';
    name.textContent = s.name;
    name.title = s.name;
    const meta = document.createElement('span');
    meta.className = 'rsize';
    meta.textContent = `${fmtShort(s.duration)} · ${s.width}x${s.height} · ${fmtSize(s.file.size)}`;
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'icon-btn';
    again.title = t('srcAddAgain');
    again.setAttribute('aria-label', t('srcAddAgain'));
    again.innerHTML = ICON_PLUS;
    again.addEventListener('click', () => readdSource(s.id));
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

async function loadSource(id) {
  if (pv.srcId === id && el.player.readyState >= 1) return;
  const s = srcById(id);
  if (!s) throw new Error('missing source');
  pv.srcId = id;
  const p = waitFor(el.player, 'loadedmetadata', 20000);
  el.player.src = s.url;
  await p;
}

async function seekTo(T, play = false) {
  const my = ++pv.token;
  const L = layout();
  if (!L.items.length) {
    updatePlayhead(0);
    return false;
  }
  T = clamp(T, 0, L.total);
  const idx = itemAt(L, T);
  const it = L.items[idx];
  const off = clamp(T - it.t0, 0, Math.max(0, it.d - 0.001));
  try {
    await loadSource(it.clip.srcId);
    if (my !== pv.token) return false;
    pv.clipId = it.clip.id;
    const target = it.clip.start + off;
    el.player.currentTime = target;
    if (el.player.seeking) await waitFor(el.player, 'seeked', 4000).catch(() => {});
    if (my !== pv.token) return false;
    updatePlayhead(T);
    if (play) await el.player.play();
  } catch {
    if (my === pv.token) {
      toast(t('previewErr'));
      pause();
    }
    return false;
  }
  return true;
}

function pause() {
  pv.playing = false;
  pv.busy = false;
  if (pv.raf) cancelAnimationFrame(pv.raf);
  pv.raf = 0;
  el.player.pause();
  setPlayIcon(false);
}

async function play() {
  const L = layout();
  if (!L.items.length) return;
  if (state.T >= L.total - 0.05) await seekTo(0);
  else if (!pv.clipId || pv.srcId === null) await seekTo(state.T);
  pv.playing = true;
  setPlayIcon(true);
  try {
    await el.player.play();
  } catch {
    pause();
    return;
  }
  if (!pv.raf) pv.raf = requestAnimationFrame(tick);
}

function togglePlay() {
  if (pv.playing) pause();
  else play();
}

function tick() {
  pv.raf = 0;
  if (!pv.playing) return;
  if (!pv.busy) {
    const L = layout();
    const idx = L.items.findIndex((i) => i.clip.id === pv.clipId);
    if (idx < 0) {
      pause();
      return;
    }
    const it = L.items[idx];
    const ct = el.player.currentTime;
    if (ct >= it.clip.end - 0.03 || el.player.ended) {
      const next = L.items[idx + 1];
      if (!next) {
        pause();
        updatePlayhead(L.total);
        return;
      }
      const continuous = next.clip.srcId === it.clip.srcId && Math.abs(next.clip.start - it.clip.end) < 0.05;
      if (continuous) {
        pv.clipId = next.clip.id;
      } else {
        pv.busy = true;
        seekTo(next.t0, true).finally(() => { pv.busy = false; });
      }
    } else {
      updatePlayhead(it.t0 + Math.max(0, ct - it.clip.start));
    }
  }
  pv.raf = requestAnimationFrame(tick);
}

let scrubbing = false;
let scrubPending = null;
let scrubRunning = false;

function xInTimeline(ev) {
  return ev.clientX - el.tlInner.getBoundingClientRect().left;
}

async function scrubLoop() {
  if (scrubRunning) return;
  scrubRunning = true;
  while (scrubPending !== null) {
    const T = scrubPending;
    scrubPending = null;
    await seekTo(T);
  }
  scrubRunning = false;
}

function scrubTo(T) {
  const total = layout().total;
  T = clamp(T, 0, total);
  updatePlayhead(T, false);
  scrubPending = T;
  scrubLoop();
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
  if (state.busy) return;
  const T = xInTimeline(ev) / state.pps;
  if (state.tool === 'cut') {
    cutAt(T);
    return;
  }
  const clipEl = ev.target.closest('.clip');
  state.selected = clipEl ? Number(clipEl.dataset.id) : null;
  renderTrack();
  updateButtons();
  pause();
  seekTo(T);
});

el.tlScroll.addEventListener('scroll', () => {
  el.scissors.hidden = true;
});

el.playBtn.addEventListener('click', togglePlay);
el.player.addEventListener('click', togglePlay);
el.player.addEventListener('error', () => {
  if (pv.srcId !== null) toast(t('previewErr'));
});

el.toolCut.addEventListener('click', () => setTool('cut'));
el.toolSelect.addEventListener('click', () => setTool('select'));
el.splitBtn.addEventListener('click', () => cutAt(state.T));
el.deleteBtn.addEventListener('click', () => {
  if (state.selected) deleteClip(state.selected);
});
el.moveLeft.addEventListener('click', () => {
  if (state.selected) moveClip(state.selected, -1);
});
el.moveRight.addEventListener('click', () => {
  if (state.selected) moveClip(state.selected, 1);
});
el.undoBtn.addEventListener('click', undo);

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
  if (state.fit && state.sources.length) renderTimeline();
});

document.addEventListener('keydown', (ev) => {
  if (el.editor.hidden || state.busy) return;
  const tag = ev.target.tagName;
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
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
    cutAt(state.T);
  } else if (k === 'delete' || k === 'backspace') {
    if (state.selected) {
      ev.preventDefault();
      deleteClip(state.selected);
    }
  } else if (k === 'arrowleft' || k === 'arrowright') {
    ev.preventDefault();
    pause();
    seekTo(state.T + (k === 'arrowleft' ? -1 : 1));
  }
});

function settings() {
  const kind = document.querySelector('input[name="fmt"]:checked').value;
  const q = el.quality.value;
  const copy = q === 'copy';
  return {
    kind,
    ext: kind,
    copy: kind === 'mp4' && copy,
    crf: copy ? 23 : parseInt(q, 10),
    height: copy ? 0 : parseInt(el.resolution.value, 10),
    kbps: parseInt(el.kbps.value, 10)
  };
}

function usedSources() {
  const ids = [...new Set(state.clips.map((c) => c.srcId))];
  return ids.map(srcById).filter(Boolean);
}

function updateModeUI() {
  const cfg = settings();
  const mp3 = cfg.kind === 'mp3';
  el.rowQuality.hidden = mp3;
  el.rowRes.hidden = mp3;
  el.rowKbps.hidden = !mp3;
  el.resolution.disabled = cfg.copy;
  if (cfg.copy) el.resolution.value = '0';
  let note = mp3 ? t('noteMp3') : cfg.copy ? t('noteCopy') : t('noteEncode');
  if (cfg.copy) {
    const sizes = new Set(usedSources().map((s) => `${s.width}x${s.height}`));
    if (sizes.size > 1) note = `${note} ${t('noteMixed')}`;
  }
  el.modeNote.textContent = note;
}

function setProgress(fraction, text) {
  el.progressWrap.hidden = false;
  el.bar.style.width = `${Math.round(clamp(fraction, 0, 1) * 100)}%`;
  if (text !== undefined) el.progressText.textContent = text;
}

function setBusy(busy) {
  state.busy = busy;
  el.lockAll.inert = busy;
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
  const media = r.kind === 'mp3' ? el.resAudio : el.resVideo;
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

function mergeContiguous(items) {
  const out = [];
  for (const it of items) {
    const last = out[out.length - 1];
    if (last && last.srcId === it.clip.srcId && Math.abs(last.end - it.clip.start) < 0.001) {
      last.end = it.clip.end;
    } else {
      out.push({ srcId: it.clip.srcId, start: it.clip.start, end: it.clip.end });
    }
  }
  return out;
}

async function removeFile(name) {
  try {
    await state.ffmpeg.deleteFile(name);
  } catch {
    return;
  }
}

function targetDims(used, cfg) {
  const ref = used.reduce((a, b) => (b.height > a.height ? b : a));
  let H = cfg.height ? Math.min(cfg.height, ref.height) : ref.height;
  let W = Math.round((H * ref.width) / ref.height);
  W -= W % 2;
  H -= H % 2;
  return { W, H };
}

function segmentArgs(seg, i, mode, cfg, plan) {
  const s = srcById(seg.srcId);
  const dur = seg.end - seg.start;
  const out = `part${i}.${cfg.ext}`;
  const base = ['-y'];
  if (mode === 'mp3') {
    if (s.info.hasAudio) base.push('-ss', seg.start.toFixed(3), '-i', srcPath(s));
    else base.push('-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo');
    base.push('-t', dur.toFixed(3));
    if (s.info.hasAudio) base.push('-vn', '-map', '0:a:0');
    base.push('-ar', '44100', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', `${cfg.kbps}k`, out);
    return { args: base, out };
  }
  base.push('-ss', seg.start.toFixed(3), '-i', srcPath(s));
  if (mode === 'copy') {
    base.push('-t', dur.toFixed(3), '-c', 'copy', '-avoid_negative_ts', 'make_zero', '-movflags', '+faststart', out);
    return { args: base, out };
  }
  if (!s.info.hasAudio) base.push('-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo');
  base.push('-t', dur.toFixed(3));
  if (s.width !== plan.W || s.height !== plan.H) {
    base.push('-vf', `scale=${plan.W}:${plan.H}:force_original_aspect_ratio=decrease,pad=${plan.W}:${plan.H}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`);
  }
  base.push('-map', '0:v:0', '-map', s.info.hasAudio ? '0:a:0' : '1:a:0');
  base.push('-r', String(plan.fps), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(cfg.crf), '-pix_fmt', 'yuv420p');
  base.push('-c:a', 'aac', '-ar', '44100', '-ac', '2', '-b:a', '160k', '-movflags', '+faststart', out);
  return { args: base, out };
}

async function assemble(segments, mode, cfg, used) {
  const ff = state.ffmpeg;
  const total = segments.reduce((a, s) => a + (s.end - s.start), 0);
  const plan = { fps: 30, W: 0, H: 0 };
  if (mode === 'encode') {
    const dims = targetDims(used, cfg);
    plan.W = dims.W;
    plan.H = dims.H;
    plan.fps = clamp(Math.round(used[0].info.fps) || 30, 10, 60);
  }
  const parts = [];
  let done = 0;
  const final = `final.${cfg.ext}`;
  let currentDur = 0;
  const onLog = ({ message }) => {
    const tm = logTime(message);
    if (tm === null) return;
    setProgress(((done + Math.min(tm, currentDur)) / total) * 0.97);
  };
  ff.on('log', onLog);
  try {
    for (let i = 0; i < segments.length; i++) {
      currentDur = segments[i].end - segments[i].start;
      setProgress((done / total) * 0.97, t('cutting', { i: i + 1, n: segments.length }));
      const { args, out } = segmentArgs(segments[i], i, mode, cfg, plan);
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
      const args = ['-y', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy'];
      if (cfg.kind === 'mp4') args.push('-movflags', '+faststart');
      args.push(final);
      const code = await ff.exec(args);
      if (code !== 0) throw new Error(`ffmpeg concat exit ${code}`);
    }
  } finally {
    ff.off('log', onLog);
    for (const p of parts) await removeFile(p);
    await removeFile('list.txt');
  }
  return final;
}

async function run() {
  if (state.busy) return;
  const L = layout();
  if (!L.items.length) return toast(t('needClip'));
  pause();
  const cfg = settings();
  const segments = mergeContiguous(L.items);
  const used = usedSources();
  const notes = { fallback: false };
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
    if (cfg.kind === 'mp3') {
      final = await assemble(segments, 'mp3', cfg, used);
    } else {
      if (cfg.copy && new Set(used.map(copyKey)).size === 1) {
        try {
          final = await assemble(segments, 'copy', cfg, used);
        } catch (err) {
          if (state.cancelled) throw err;
          notes.fallback = true;
          await removeFile(`final.${cfg.ext}`);
        }
      } else if (cfg.copy) {
        notes.fallback = used.length > 1;
      }
      if (!final) final = await assemble(segments, 'encode', cfg, used);
    }
    const data = await state.ffmpeg.readFile(final);
    await removeFile(final);
    const blob = new Blob([data], { type: cfg.kind === 'mp3' ? 'audio/mpeg' : 'video/mp4' });
    const base = used.length === 1 ? baseOf(used[0].name) : 'videos';
    state.result = { name: `${base}_cut.${cfg.ext}`, url: URL.createObjectURL(blob), size: blob.size, kind: cfg.kind };
    setProgress(1, t('done'));
    renderResult();
    toast(notes.fallback ? t('reencoded') : t('done'), notes.fallback ? 8000 : 5000);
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

['dragenter', 'dragover'].forEach((name) => window.addEventListener(name, (ev) => {
  ev.preventDefault();
  if (!el.dropzone.hidden) el.dropzone.classList.add('over');
}));
['dragleave', 'drop'].forEach((name) => window.addEventListener(name, (ev) => {
  ev.preventDefault();
  el.dropzone.classList.remove('over');
}));
window.addEventListener('drop', (ev) => {
  if (state.busy) return;
  addFiles(ev.dataTransfer.files);
});

document.querySelectorAll('input[name="fmt"]').forEach((r) => r.addEventListener('change', updateModeUI));
el.quality.addEventListener('change', updateModeUI);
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

initTheme();
setTool('cut');
applyLang(detectLang());
