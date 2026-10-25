import { findRug, slugFromLocation } from './rugs-data.js';

const activeRug = findRug(slugFromLocation(window.location));
const params = new URLSearchParams(window.location.search);
const selected = activeRug.sizes.find((variant) => variant.id === params.get('size'))
  || activeRug.sizes[Math.min(1, activeRug.sizes.length - 1)];

const eyebrow = document.querySelector('#ar-eyebrow');
const title = document.querySelector('#ar-title');
const status = document.querySelector('#ar-status');
const fallback = document.querySelector('#ar-fallback');
const arViewer = document.querySelector('#ar-rug-viewer');

eyebrow.textContent = activeRug.name;
document.title = `Opening ${activeRug.name} in AR`;

const fallbackUrl = new URL(window.location.href);
if (/\/rugs\//.test(fallbackUrl.pathname)) {
  fallbackUrl.pathname = `/rugs/${activeRug.slug}`;
} else {
  fallbackUrl.pathname = fallbackUrl.pathname.replace(/[^/]*$/, 'index.html');
  fallbackUrl.searchParams.set('rug', activeRug.slug);
}
fallbackUrl.searchParams.set('size', selected.id);
fallbackUrl.searchParams.delete('fallback');
fallback.href = fallbackUrl.href;

const isIos = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const isAndroid = /Android/i.test(navigator.userAgent);

if (isIos) {
  // Do not provide ios-src: model-viewer converts this GLB to a temporary USDZ
  // for Quick Look when the visitor taps the AR button.
  title.textContent = 'Ready for AR';
  status.textContent = `Tap below to open the ${selected.label} rug in Apple AR Quick Look.`;
  arViewer.src = selected.glb;
  arViewer.alt = `${activeRug.name}, ${selected.label}`;
  arViewer.hidden = false;
} else if (isAndroid && !params.has('fallback')) {
  status.textContent = `Opening ${selected.label} in Google Scene Viewer…`;
  const modelUrl = new URL(selected.glb, window.location.href).href;
  const sceneFallback = new URL(window.location.href);
  sceneFallback.searchParams.set('size', selected.id);
  sceneFallback.searchParams.set('fallback', '1');
  const sceneViewer = new URL('https://arvr.google.com/scene-viewer/1.0');
  sceneViewer.searchParams.set('file', modelUrl);
  sceneViewer.searchParams.set('mode', 'ar_only');
  sceneViewer.searchParams.set('resizable', 'false');
  sceneViewer.searchParams.set('title', `${activeRug.name} — ${selected.label}`);
  window.location.href = `intent://${sceneViewer.host}${sceneViewer.pathname}${sceneViewer.search}#Intent;scheme=https;package=com.google.ar.core;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(sceneFallback.href)};end;`;
} else {
  status.textContent = 'AR is not available on this device. You can still view the rug in 3D.';
}
