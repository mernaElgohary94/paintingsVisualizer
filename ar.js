import { findRug, slugFromLocation } from './rugs-data.js';
import { balanceRugMaterials } from './rug-materials.js';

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
  // No ios-src: model-viewer creates a temporary USDZ from this GLB for Quick
  // Look, avoiding the Blender-authored USDZ while retaining the selected size.
  title.textContent = 'Ready for AR';
  status.textContent = `Tap below to view the ${selected.label} rug in your room.`;
  arViewer.addEventListener('load', () => balanceRugMaterials(arViewer));
  arViewer.src = selected.glb;
  arViewer.alt = `${activeRug.name}, ${selected.label}`;
  arViewer.hidden = false;
} else if (isAndroid && !params.has('fallback')) {
  // Native Android flow, retained unchanged from the original implementation.
  status.textContent = `Opening ${selected.label} in Google Scene Viewer…`;

  const modelUrl = new URL(selected.androidGlb || selected.glb, window.location.href).href;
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
  status.textContent = 'Open this link on a compatible iPhone, iPad, or Android browser to view the rug in AR.';
}
