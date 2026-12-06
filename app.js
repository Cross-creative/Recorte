import { FFmpeg } from './vendor/ffmpeg/index.js';

const STR = {
  pt: {
    title: 'Cortador de Vídeo',
    lead: 'Envie um vídeo, marque os trechos que quer manter e baixe em MP4 ou MP3. Tudo roda no seu navegador e nada é enviado para servidor nenhum.',
    dropTitle: 'Arraste um vídeo para cá',
    dropHint: 'ou escolha um arquivo do seu dispositivo',
    pick: 'Escolher vídeo',
    change: 'Trocar vídeo',
    clipsTitle: 'Trechos',
    startLabel: 'Início',
    endLabel: 'Fim',
    now: 'Tempo atual',
    add: 'Adicionar trecho',
    emptyClips: 'Nenhum trecho ainda. Defina início e fim e clique em Adicionar trecho.',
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
    merge: 'Juntar todos os trechos em um único arquivo',
    noteCopy: 'Corte rápido: não reencoda, então é quase instantâneo. O início pode variar alguns frames, porque o corte acontece no quadro-chave mais próximo.',
    noteEncode: 'Qualidade ou resolução diferente da original exige reencodar o vídeo. Funciona, mas é bem mais lento, principalmente em vídeos longos.',
    noteMp3: 'Extrai o áudio dos trechos e converte para MP3.',
    run: 'Cortar',
    cancel: 'Cancelar',
    resultsTitle: 'Prontos para baixar',
    download: 'Baixar',
    downloadAll: 'Baixar todos',
    footer: 'Seus arquivos nunca saem do seu computador. O corte é feito aqui mesmo, no navegador.',
    play: 'Ver trecho',
    remove: 'Remover',
    theme: 'Alternar tema',
    loadingEngine: 'Carregando o motor de vídeo (cerca de 30 MB, só na primeira vez)...',
    cutting: 'Cortando trecho {i} de {n}...',
    merging: 'Juntando os trechos...',
    done: 'Pronto! Seus arquivos estão logo abaixo.',
    failed: 'Algo deu errado ao cortar. Tente outro formato ou um vídeo menor.',
    cancelled: 'Cancelado.',
    needClip: 'Adicione pelo menos um trecho antes de cortar.',
    badTime: 'Tempo inválido. Use 1:30 ou 0:01:30.5',
    badRange: 'O fim precisa ser maior que o início.',
    outOfRange: 'O início está depois do fim do vídeo.',
    cantRead: 'Não consegui ler esse vídeo no navegador. Tente MP4, WebM ou MOV.',
    notVideo: 'Esse arquivo não parece ser um vídeo.',
    bigFile: 'Arquivo grande (acima de 2 GB): o navegador pode travar durante o corte.',
    reencoded: 'Esse vídeo não permite corte sem reencodar, então foi reencodado (mais lento).',
    clip: 'Trecho'
  },
  en: {
    title: 'Video Cutter',
    lead: 'Upload a video, mark the parts you want to keep and download them as MP4 or MP3. Everything runs in your browser and nothing is sent to any server.',
    dropTitle: 'Drop a video here',
    dropHint: 'or pick a file from your device',
    pick: 'Choose video',
    change: 'Change video',
    clipsTitle: 'Clips',
    startLabel: 'Start',
    endLabel: 'End',
    now: 'Current time',
    add: 'Add clip',
    emptyClips: 'No clips yet. Set a start and an end, then click Add clip.',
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
    merge: 'Join all clips into a single file',
    noteCopy: 'Fast cut: no re-encoding, so it is almost instant. The start may be off by a few frames because the cut lands on the nearest keyframe.',
    noteEncode: 'A quality or resolution different from the original requires re-encoding the video. It works, but it is much slower, especially for long videos.',
    noteMp3: 'Extracts the audio from the clips and converts it to MP3.',
    run: 'Cut',
    cancel: 'Cancel',
    resultsTitle: 'Ready to download',
    download: 'Download',
    downloadAll: 'Download all',
    footer: 'Your files never leave your computer. Cutting happens right here in the browser.',
    play: 'Preview clip',
    remove: 'Remove',
    theme: 'Toggle theme',
    loadingEngine: 'Loading the video engine (about 30 MB, first time only)...',
    cutting: 'Cutting clip {i} of {n}...',
    merging: 'Joining clips...',
    done: 'Done! Your files are right below.',
    failed: 'Something went wrong while cutting. Try another format or a smaller video.',
    cancelled: 'Cancelled.',
    needClip: 'Add at least one clip before cutting.',
    badTime: 'Invalid time. Use 1:30 or 0:01:30.5',
    badRange: 'The end must be later than the start.',
    outOfRange: 'The start is past the end of the video.',
    cantRead: 'I could not read this video in the browser. Try MP4, WebM or MOV.',
    notVideo: 'This file does not look like a video.',
    bigFile: 'Large file (over 2 GB): the browser may freeze while cutting.',
    reencoded: 'This video cannot be cut without re-encoding, so it was re-encoded (slower).',
    clip: 'Clip'
  }
};

const $ = (id) => document.getElementById(id);

const el = {
  dropzone: $('dropzone'),
  fileInput: $('fileInput'),
  pickBtn: $('pickBtn'),
  editor: $('editor'),
  fileName: $('fileName'),
  fileMeta: $('fileMeta'),
  changeBtn: $('changeBtn'),
  player: $('player'),
  timeline: $('timeline'),
  trackSegs: $('trackSegs'),
  playhead: $('playhead'),
  nowLabel: $('nowLabel'),
  durLabel: $('durLabel'),
  addStart: $('addStart'),
  addEnd: $('addEnd'),
  startNow: $('startNow'),
  endNow: $('endNow'),
  addBtn: $('addBtn'),
  emptyClips: $('emptyClips'),
  clipList: $('clipList'),
  lockClips: $('lockClips'),
  lockSettings: $('lockSettings'),
  quality: $('quality'),
  resolution: $('resolution'),
  kbps: $('kbps'),
  rowQuality: $('rowQuality'),
  rowRes: $('rowRes'),
  rowKbps: $('rowKbps'),
  merge: $('merge'),
  modeNote: $('modeNote'),
  runBtn: $('runBtn'),
  cancelBtn: $('cancelBtn'),
  progressWrap: $('progressWrap'),
  bar: $('bar'),
  progressText: $('progressText'),
  resultsCard: $('resultsCard'),
  results: $('results'),
  downloadAll: $('downloadAll'),
  toast: $('toast'),
  langBtn: $('langBtn'),
  themeBtn: $('themeBtn')
};

const state = {
  lang: 'en',
  file: null,
  url: null,
  inputName: 'input.mp4',
  duration: 0,
  clips: [],
  nextId: 1,
  ffmpeg: null,
  mounted: false,
  busy: false,
  cancelled: false,
  segIndex: 0,
  segTotal: 1,
  stopAt: null,
  results: [],
  toastTimer: null
};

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
  el.langBtn.textContent = lang === 'pt' ? 'EN' : 'PT';
  el.themeBtn.setAttribute('aria-label', t('theme'));
  el.themeBtn.title = t('theme');
  updateModeUI();
  renderClips();
  renderResults();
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

function fmt(s) {
  const total = Math.round(Math.max(0, s) * 1000);
  const ms = total % 1000;
  const sec = Math.floor(total / 1000) % 60;
  const min = Math.floor(total / 60000) % 60;
  const h = Math.floor(total / 3600000);
  const head = h ? `${h}:${String(min).padStart(2, '0')}` : `${min}`;
  return `${head}:${String(sec).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

function fmtShort(s) {
  const total = Math.round(Math.max(0, s));
  const sec = total % 60;
  const min = Math.floor(total / 60) % 60;
  const h = Math.floor(total / 3600);
  const head = h ? `${h}:${String(min).padStart(2, '0')}` : `${min}`;
  return `${head}:${String(sec).padStart(2, '0')}`;
}

function parseTime(text) {
  const raw = String(text).trim().replace(',', '.');
  if (!raw) return null;
  const parts = raw.split(':');
  if (parts.length > 3) return null;
  let total = 0;
  for (const p of parts) {
    if (!/^\d+(\.\d+)?$/.test(p)) return null;
    total = total * 60 + parseFloat(p);
  }
  return Number.isFinite(total) ? total : null;
}

function fmtSize(bytes) {
  if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(2)} GB`;
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function clipColor(i) {
  return `hsl(${(i * 57 + 245) % 360} 70% 55%)`;
}

function baseName() {
  const raw = state.file ? state.file.name.replace(/\.[^.]+$/, '') : 'video';
  const clean = raw.replace(/[^\p{L}\p{N} ._-]+/gu, '').trim();
  return clean || 'video';
}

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
    kbps: parseInt(el.kbps.value, 10),
    merge: el.merge.checked
  };
}

function updateModeUI() {
  const cfg = settings();
  const mp3 = cfg.kind === 'mp3';
  el.rowQuality.hidden = mp3;
  el.rowRes.hidden = mp3;
  el.rowKbps.hidden = !mp3;
  el.resolution.disabled = cfg.copy;
  if (cfg.copy) el.resolution.value = '0';
  el.modeNote.textContent = mp3 ? t('noteMp3') : cfg.copy ? t('noteCopy') : t('noteEncode');
}

function renderTimeline() {
  el.trackSegs.textContent = '';
  if (!state.duration) return;
  state.clips.forEach((c, i) => {
    const bar = document.createElement('div');
    bar.className = 'seg-bar';
    bar.style.setProperty('--c', clipColor(i));
    bar.style.left = `${(c.start / state.duration) * 100}%`;
    bar.style.width = `${((c.end - c.start) / state.duration) * 100}%`;
    bar.title = `${t('clip')} ${i + 1}`;
    el.trackSegs.appendChild(bar);
  });
}

function iconButton(label, svg, cls) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `icon-btn ${cls || ''}`.trim();
  b.title = label;
  b.setAttribute('aria-label', label);
  b.innerHTML = svg;
  return b;
}

const ICON_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>';
const ICON_TRASH = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
const ICON_DOWN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>';

function renderClips() {
  el.clipList.textContent = '';
  el.emptyClips.hidden = state.clips.length > 0;
  state.clips.forEach((c, i) => {
    const li = document.createElement('li');
    li.className = 'row';
    li.style.setProperty('--c', clipColor(i));

    const dot = document.createElement('span');
    dot.className = 'dot';
    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = `#${i + 1}`;

    const s = document.createElement('input');
    s.className = 'time';
    s.value = fmt(c.start);
    s.setAttribute('inputmode', 'decimal');
    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.textContent = '→';
    const e = document.createElement('input');
    e.className = 'time';
    e.value = fmt(c.end);
    e.setAttribute('inputmode', 'decimal');

    const len = document.createElement('span');
    len.className = 'len';
    len.textContent = fmtShort(c.end - c.start);

    const spacer = document.createElement('span');
    spacer.className = 'spacer';

    const play = iconButton(t('play'), ICON_PLAY);
    const del = iconButton(t('remove'), ICON_TRASH, 'del');

    const commit = () => {
      const ns = parseTime(s.value);
      const ne = parseTime(e.value);
      if (ns === null || ne === null) {
        toast(t('badTime'));
      } else if (ns >= state.duration) {
        toast(t('outOfRange'));
      } else if (ne <= ns) {
        toast(t('badRange'));
      } else {
        c.start = ns;
        c.end = Math.min(ne, state.duration);
      }
      renderClips();
      renderTimeline();
    };
    s.addEventListener('change', commit);
    e.addEventListener('change', commit);
    play.addEventListener('click', () => previewClip(c));
    del.addEventListener('click', () => {
      state.clips = state.clips.filter((x) => x.id !== c.id);
      renderClips();
      renderTimeline();
    });

    li.append(dot, num, s, arrow, e, len, spacer, play, del);
    el.clipList.appendChild(li);
  });
}

function previewClip(c) {
  el.player.currentTime = c.start;
  state.stopAt = c.end;
  el.player.play().catch(() => {});
}

function addClip() {
  const s = parseTime(el.addStart.value);
  const e = parseTime(el.addEnd.value);
  if (s === null || e === null) return toast(t('badTime'));
  if (s >= state.duration) return toast(t('outOfRange'));
  if (e <= s) return toast(t('badRange'));
  state.clips.push({ id: state.nextId++, start: s, end: Math.min(e, state.duration) });
  state.clips.sort((a, b) => a.start - b.start);
  el.addStart.value = fmt(Math.min(e, state.duration));
  el.addEnd.value = fmt(state.duration);
  renderClips();
  renderTimeline();
}

function updatePlayhead() {
  if (!state.duration) return;
  const cur = el.player.currentTime || 0;
  el.playhead.style.left = `${(cur / state.duration) * 100}%`;
  el.nowLabel.textContent = fmtShort(cur);
}

function seekFromEvent(ev) {
  const rect = el.timeline.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
  el.player.currentTime = ratio * state.duration;
}

function showResultsCard(show) {
  el.resultsCard.hidden = !show;
}

function revokeResults() {
  for (const r of state.results) URL.revokeObjectURL(r.url);
  state.results = [];
  el.results.textContent = '';
  showResultsCard(false);
}

function renderResults() {
  el.results.textContent = '';
  for (const r of state.results) {
    const li = document.createElement('li');
    li.className = 'row';
    const name = document.createElement('span');
    name.className = 'rname';
    name.textContent = r.name;
    const size = document.createElement('span');
    size.className = 'rsize';
    size.textContent = fmtSize(r.size);
    const a = document.createElement('a');
    a.className = 'btn primary small';
    a.href = r.url;
    a.download = r.name;
    a.innerHTML = ICON_DOWN;
    const label = document.createElement('span');
    label.textContent = t('download');
    a.appendChild(label);
    li.append(name, size, a);
    el.results.appendChild(li);
  }
  el.downloadAll.hidden = state.results.length < 2;
}

function setProgress(fraction, text) {
  el.progressWrap.hidden = false;
  el.bar.style.width = `${Math.round(Math.min(1, Math.max(0, fraction)) * 100)}%`;
  if (text !== undefined) el.progressText.textContent = text;
}

function setBusy(busy) {
  state.busy = busy;
  el.lockClips.inert = busy;
  el.lockSettings.inert = busy;
  el.runBtn.hidden = busy;
  el.cancelBtn.hidden = !busy;
  el.changeBtn.disabled = busy;
}

function safeName(name) {
  return name.replace(/[^\p{L}\p{N} ._-]+/gu, '').trim() || 'file';
}

function inputNameFor(file) {
  const m = file.name.toLowerCase().match(/\.[a-z0-9]{1,5}$/);
  return `input${m ? m[0] : '.mp4'}`;
}

async function ensureFFmpeg() {
  if (state.ffmpeg) return;
  setProgress(0, t('loadingEngine'));
  const ff = new FFmpeg();
  ff.on('progress', ({ progress }) => {
    if (!state.busy) return;
    const p = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
    setProgress((state.segIndex + p) / state.segTotal);
  });
  const base = new URL('./vendor/core/', location.href);
  await ff.load({
    coreURL: new URL('ffmpeg-core.js', base).href,
    wasmURL: new URL('ffmpeg-core.wasm', base).href
  });
  state.ffmpeg = ff;
  state.mounted = false;
}

async function ensureMounted() {
  if (state.mounted) return;
  try {
    await state.ffmpeg.createDir('/input');
  } catch {
  }
  await state.ffmpeg.mount('WORKERFS', { blobs: [{ name: state.inputName, data: state.file }] }, '/input');
  state.mounted = true;
}

async function dropMount() {
  if (state.ffmpeg && state.mounted) {
    try {
      await state.ffmpeg.unmount('/input');
    } catch {
    }
  }
  state.mounted = false;
}

function encodeArgs(crf, height) {
  const a = [];
  if (height) a.push('-vf', `scale=-2:'min(ih,${height})'`);
  a.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart');
  return a;
}

async function removeFile(name) {
  try {
    await state.ffmpeg.deleteFile(name);
  } catch {
  }
}

async function cutOne(clip, i, cfg, notes) {
  const ff = state.ffmpeg;
  const out = `part${i}.${cfg.ext}`;
  const src = `/input/${state.inputName}`;
  const head = ['-y', '-ss', clip.start.toFixed(3), '-i', src, '-t', (clip.end - clip.start).toFixed(3)];
  let code;
  if (cfg.kind === 'mp3') {
    code = await ff.exec([...head, '-vn', '-c:a', 'libmp3lame', '-b:a', `${cfg.kbps}k`, out]);
  } else if (cfg.copy) {
    code = await ff.exec([...head, '-c', 'copy', '-avoid_negative_ts', 'make_zero', '-movflags', '+faststart', out]);
    if (code !== 0) {
      notes.reencoded = true;
      await removeFile(out);
      code = await ff.exec([...head, ...encodeArgs(23, 0), out]);
    }
  } else {
    code = await ff.exec([...head, ...encodeArgs(cfg.crf, cfg.height), out]);
  }
  if (code !== 0) throw new Error(`ffmpeg exit ${code}`);
  return out;
}

async function collect(fsName, finalName, cfg) {
  const data = await state.ffmpeg.readFile(fsName);
  await removeFile(fsName);
  const mime = cfg.kind === 'mp3' ? 'audio/mpeg' : 'video/mp4';
  const blob = new Blob([data], { type: mime });
  state.results.push({ name: finalName, url: URL.createObjectURL(blob), size: blob.size });
}

async function run() {
  if (state.busy) return;
  if (!state.clips.length) return toast(t('needClip'));
  const cfg = settings();
  const clips = state.clips.map((c) => ({ ...c }));
  const notes = { reencoded: false };
  state.cancelled = false;
  revokeResults();
  setBusy(true);
  try {
    await ensureFFmpeg();
    await ensureMounted();
    state.segTotal = clips.length + (cfg.merge && clips.length > 1 ? 1 : 0);
    const parts = [];
    for (let i = 0; i < clips.length; i++) {
      state.segIndex = i;
      setProgress(i / state.segTotal, t('cutting', { i: i + 1, n: clips.length }));
      parts.push(await cutOne(clips[i], i, cfg, notes));
    }
    const base = baseName();
    if (cfg.merge && parts.length > 1) {
      state.segIndex = clips.length;
      setProgress(clips.length / state.segTotal, t('merging'));
      const list = parts.map((p) => `file '${p}'`).join('\n');
      await state.ffmpeg.writeFile('list.txt', new TextEncoder().encode(list));
      const merged = `merged.${cfg.ext}`;
      const code = await state.ffmpeg.exec(['-y', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', merged]);
      if (code !== 0) throw new Error(`ffmpeg exit ${code}`);
      for (const p of parts) await removeFile(p);
      await removeFile('list.txt');
      await collect(merged, safeName(`${base}_merged.${cfg.ext}`), cfg);
    } else {
      for (let i = 0; i < parts.length; i++) {
        await collect(parts[i], safeName(`${base}_clip-${i + 1}.${cfg.ext}`), cfg);
      }
    }
    setProgress(1, t('done'));
    renderResults();
    showResultsCard(true);
    toast(notes.reencoded ? t('reencoded') : t('done'));
  } catch (err) {
    if (state.cancelled) {
      setProgress(0, t('cancelled'));
      toast(t('cancelled'));
    } else {
      console.error(err);
      setProgress(0, t('failed'));
      toast(t('failed'));
      if (state.ffmpeg) {
        try {
          state.ffmpeg.terminate();
        } catch {
        }
        state.ffmpeg = null;
        state.mounted = false;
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
  }
  state.ffmpeg = null;
  state.mounted = false;
}

function looksLikeVideo(file) {
  if (file.type && file.type.startsWith('video/')) return true;
  return /\.(mp4|m4v|mov|webm|mkv|avi|ogv|3gp)$/i.test(file.name);
}

async function loadFile(file) {
  if (!file) return;
  if (!looksLikeVideo(file)) return toast(t('notVideo'));
  revokeResults();
  await dropMount();
  if (state.url) URL.revokeObjectURL(state.url);
  state.file = file;
  state.inputName = inputNameFor(file);
  state.url = URL.createObjectURL(file);
  state.clips = [];
  state.duration = 0;
  state.stopAt = null;
  el.progressWrap.hidden = true;
  el.player.src = state.url;
  el.fileName.textContent = file.name;
  el.fileMeta.textContent = fmtSize(file.size);
  el.dropzone.hidden = true;
  el.editor.hidden = false;
  renderClips();
  renderTimeline();
  if (file.size > 2 * 1073741824) toast(t('bigFile'), 8000);
}

el.player.addEventListener('loadedmetadata', () => {
  const d = el.player.duration;
  if (!Number.isFinite(d) || d <= 0) return toast(t('cantRead'));
  state.duration = d;
  el.durLabel.textContent = fmtShort(d);
  el.fileMeta.textContent = `${fmtShort(d)} · ${fmtSize(state.file.size)}`;
  el.addStart.value = fmt(0);
  el.addEnd.value = fmt(d);
  renderTimeline();
  updatePlayhead();
});

el.player.addEventListener('error', () => {
  if (state.file) toast(t('cantRead'), 8000);
});

el.player.addEventListener('timeupdate', () => {
  updatePlayhead();
  if (state.stopAt !== null && el.player.currentTime >= state.stopAt) {
    state.stopAt = null;
    el.player.pause();
  }
});

el.player.addEventListener('seeked', updatePlayhead);

let dragging = false;
el.timeline.addEventListener('pointerdown', (ev) => {
  dragging = true;
  el.timeline.setPointerCapture(ev.pointerId);
  state.stopAt = null;
  seekFromEvent(ev);
});
el.timeline.addEventListener('pointermove', (ev) => {
  if (dragging) seekFromEvent(ev);
});
el.timeline.addEventListener('pointerup', () => { dragging = false; });
el.timeline.addEventListener('pointercancel', () => { dragging = false; });
el.timeline.addEventListener('keydown', (ev) => {
  if (ev.key === 'ArrowLeft') el.player.currentTime = Math.max(0, el.player.currentTime - 1);
  if (ev.key === 'ArrowRight') el.player.currentTime = Math.min(state.duration, el.player.currentTime + 1);
});

el.startNow.addEventListener('click', () => { el.addStart.value = fmt(el.player.currentTime); });
el.endNow.addEventListener('click', () => { el.addEnd.value = fmt(el.player.currentTime); });
el.addBtn.addEventListener('click', addClip);
[el.addStart, el.addEnd].forEach((inp) => inp.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter') addClip();
}));

el.pickBtn.addEventListener('click', (ev) => {
  ev.stopPropagation();
  el.fileInput.click();
});
el.dropzone.addEventListener('click', () => el.fileInput.click());
el.dropzone.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter' || ev.key === ' ') {
    ev.preventDefault();
    el.fileInput.click();
  }
});
el.changeBtn.addEventListener('click', () => el.fileInput.click());
el.fileInput.addEventListener('change', () => {
  const f = el.fileInput.files[0];
  el.fileInput.value = '';
  loadFile(f);
});

['dragenter', 'dragover'].forEach((name) => el.dropzone.addEventListener(name, (ev) => {
  ev.preventDefault();
  el.dropzone.classList.add('over');
}));
['dragleave', 'drop'].forEach((name) => el.dropzone.addEventListener(name, (ev) => {
  ev.preventDefault();
  el.dropzone.classList.remove('over');
}));
el.dropzone.addEventListener('drop', (ev) => loadFile(ev.dataTransfer.files[0]));
window.addEventListener('dragover', (ev) => ev.preventDefault());
window.addEventListener('drop', (ev) => {
  ev.preventDefault();
  if (ev.target !== el.dropzone && !el.dropzone.contains(ev.target) && ev.dataTransfer.files[0]) loadFile(ev.dataTransfer.files[0]);
});

document.querySelectorAll('input[name="fmt"]').forEach((r) => r.addEventListener('change', updateModeUI));
el.quality.addEventListener('change', updateModeUI);

el.runBtn.addEventListener('click', run);
el.cancelBtn.addEventListener('click', cancelRun);

el.downloadAll.addEventListener('click', () => {
  state.results.forEach((r, i) => {
    setTimeout(() => {
      const a = document.createElement('a');
      a.href = r.url;
      a.download = r.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }, i * 400);
  });
});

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
applyLang(detectLang());
