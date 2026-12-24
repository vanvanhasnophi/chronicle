/**
 * Layout initialization — deferred, non-blocking.
 * Handles mobile class detection + performance mode.
 * Theme init is kept is:inline for FOUC prevention.
 */

// ── Mobile detection ───────────────────────────────────────
function applyMobileClass() {
  document.documentElement.classList.toggle('is-mobile', window.innerWidth < 768);
}

applyMobileClass();
document.addEventListener('astro:page-load', applyMobileClass);
document.addEventListener('astro:after-swap', applyMobileClass);

// ── System reduced-preference tokens ───────────────────────
// These are independent inputs. Never fold them into data-perf: a device
// performance budget, reduced motion, reduced data and reduced transparency
// answer different questions and may be enabled in any combination.
function mediaPreference(query: string): boolean {
  try { return typeof window.matchMedia === 'function' && window.matchMedia(query).matches; } catch { return false; }
}

function hasSaveData(): boolean {
  try { return Boolean((navigator as any).connection?.saveData); } catch { return false; }
}

function applyReducedPreferences() {
  const root = document.documentElement;
  root.setAttribute('data-reduced-motion', mediaPreference('(prefers-reduced-motion: reduce)') ? 'true' : 'false');
  root.setAttribute('data-reduced-data', mediaPreference('(prefers-reduced-data: reduce)') || hasSaveData() ? 'true' : 'false');
  root.setAttribute('data-reduced-transparency', mediaPreference('(prefers-reduced-transparency: reduce)') ? 'true' : 'false');
  if ((window as any).__chronicleUpdateSplitHero) (window as any).__chronicleUpdateSplitHero();
}

applyReducedPreferences();
document.addEventListener('astro:page-load', applyReducedPreferences);
document.addEventListener('astro:after-swap', applyReducedPreferences);
try {
  for (const query of ['(prefers-reduced-motion: reduce)', '(prefers-reduced-data: reduce)', '(prefers-reduced-transparency: reduce)']) {
    const mql = window.matchMedia(query);
    if (mql.addEventListener) mql.addEventListener('change', applyReducedPreferences);
    else mql.addListener(applyReducedPreferences);
  }
  const connection = (navigator as any).connection;
  if (connection?.addEventListener) connection.addEventListener('change', applyReducedPreferences);
} catch {}

// ── Perf mode ──────────────────────────────────────────────
const PERF_KEY = 'chronicle_performance_mode';

function getPerfOverride(): string | null {
  try { return localStorage.getItem(PERF_KEY); } catch { return null; }
}

function setPerfOverride(v: string) {
  try { localStorage.setItem(PERF_KEY, v); } catch {}
}

function isLowEnd(): boolean {
  try {
    const c = navigator.hardwareConcurrency;
    const m = (navigator as any).deviceMemory;
    if (c && c < 4) return true;
    if (m && m < 4) return true;
  } catch {}
  return false;
}

function resolvePerfMode(): string {
  const ov = getPerfOverride();
  if (ov === 'full' || ov === 'reduced') return ov;
  const def = document.documentElement.dataset.perfDefault || 'auto';
  if (def === 'full') return 'full';
  if (def === 'reduced') return 'reduced';
  return isLowEnd() ? 'reduced' : 'full';
}

function applyPerfMode(m: string) {
  const root = document.documentElement;
  root.setAttribute('data-perf', m);

  if (m === 'reduced') {
    root.style.setProperty('--perf-glow-filter', 'blur(8px)');
    root.style.setProperty('--perf-glow-opacity', '0.45');
    root.style.setProperty('--perf-glow-anim-name', 'none');
  } else {
    root.style.removeProperty('--perf-glow-filter');
    root.style.removeProperty('--perf-glow-opacity');
    root.style.removeProperty('--perf-glow-anim-name');
  }

  const btn = document.getElementById('perf-toggle');
  if (btn) btn.setAttribute('data-perf', m);
  if ((window as any).__chronicleUpdateSplitHero) (window as any).__chronicleUpdateSplitHero();
}

applyPerfMode(resolvePerfMode());
document.addEventListener('astro:page-load', () => applyPerfMode(resolvePerfMode()));
document.addEventListener('astro:after-swap', () => applyPerfMode(resolvePerfMode()));

// Expose toggler for NavHeader button onclick
(window as any).__chronicleTogglePerf = function () {
  const cur = resolvePerfMode();
  const next = cur === 'full' ? 'reduced' : 'full';
  setPerfOverride(next);
  applyPerfMode(next);
};
(window as any).__chronicleGetPerf = resolvePerfMode;

// ── Background video: fade in over the image once the first frame is ready ──
// Strategy B: video is NOT started at FCP — the 2MB fetch/play would race
// remaining critical resources on slow networks. It starts only after
// window.load (all critical resources done), then fades in over the image.
function initBackgroundVideo() {
  const layer = document.getElementById('chr-bg-layer');
  if (!layer) return;
  const video = layer.querySelector<HTMLVideoElement>('.bg-video');
  if (!video) return;
  if (document.documentElement.dataset.reducedData === 'true') {
    video.preload = 'none';
    video.removeAttribute('src');
    video.style.display = 'none';
    return;
  }

  const autoplay = video.dataset.autoplay !== '0';
  const playbackRate = parseFloat(video.dataset.playbackRate || '1');

  const reducedMotion = document.documentElement.dataset.reducedMotion === 'true';

  const reveal = () => video.classList.add('is-ready');

  // 加载失败 / 格式不支持 → 隐藏视频，露出下层兜底图 / 底色。
  video.addEventListener('error', () => {
    video.style.display = 'none';
  }, { once: true });

  // 缓存 / 快速刷新：readyState 已 >= 2，loadeddata 早已触发过，直接 reveal。
  if (video.readyState >= 2) reveal();
  else video.addEventListener('loadeddata', reveal, { once: true });

  if (Number.isFinite(playbackRate) && playbackRate > 0) {
    video.playbackRate = playbackRate;
  }

  // 不自动播放 / 减动效 → 不 play()；懒加载首帧（metadata）作为静态兜底。
  if (!autoplay || reducedMotion) {
    if (video.readyState < 2) {
      video.preload = 'metadata';
      video.load();
    }
    return;
  }

  // muted + playsinline 自动播放；被拦截时静默忽略。
  video.play().catch(() => {});
}

// Background layer images are emitted as static markup, so only the background
// video needs to be deferred. Wait for first paint, then for window.load, so
// its fetch/play cannot compete with critical resources.
//
// requestIdleCallback is NOT "after FCP" — it fires when the main thread is
// idle, which on slow networks happens before FCP (HTML parsed, waiting on
// network). video.play() then starts the 2MB download while FCP resources
// are still in flight. So gate on the actual first-contentful-paint entry.
function _runAfterFCP(fn: () => void) {
  try {
    const po = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      if (entries.some((e) => e.name === 'first-contentful-paint')) {
        po.disconnect();
        fn();
      }
    });
    po.observe({ type: 'paint', buffered: true });
  } catch {
    // PerformanceObserver unsupported (very old engines) → best-effort delay.
    setTimeout(fn, 1500);
  }
  // Safety net: if FCP never fires (browser quirk / background tab), still
  // start the layer eventually so the site never stays bare.
  setTimeout(fn, 6000);
}

// First load only: the video waits for first paint and then window.load.
// Soft navigations do NOT re-init: the persisted #chr-bg-layer keeps its
// already-loaded video across SPA navigations (transition:persist).
let _bgLayerStarted = false;
function _maybeInitBg() {
  if (_bgLayerStarted) return;
  _bgLayerStarted = true;
  _runAfterFCP(() => {
    if (document.readyState === 'complete') initBackgroundVideo();
    else window.addEventListener('load', initBackgroundVideo, { once: true });
  });
}
document.addEventListener('astro:page-load', _maybeInitBg);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', _maybeInitBg, { once: true });
} else {
  _maybeInitBg();
}
