import { findRug, slugFromLocation } from './rugs-data.js';
import { balanceRugMaterials } from './rug-materials.js';

const activeRug = findRug(slugFromLocation(window.location));
const params = new URLSearchParams(window.location.search);
const selected = activeRug.sizes.find((variant) => variant.id === params.get('size'))
  || activeRug.sizes[Math.min(1, activeRug.sizes.length - 1)];
const modelUrl = new URL(selected.glb, window.location.origin).href;

const eyebrow = document.querySelector('#ar-eyebrow');
const title = document.querySelector('#ar-title');
const status = document.querySelector('#ar-status');
const fallback = document.querySelector('#ar-fallback');
const arViewer = document.querySelector('#ar-rug-viewer');
const androidLaunch = document.querySelector('#android-ar-launch');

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
  arViewer.src = modelUrl;
  arViewer.alt = `${activeRug.name}, ${selected.label}`;
  arViewer.hidden = false;
} else if (isAndroid && !params.has('fallback')) {
  // Android requires a user action before Chrome may hand off to another app.
  // This matters when the URL was opened from the desktop QR code.
  title.textContent = 'Ready for AR';
  status.textContent = `Tap below to open the ${selected.label} rug in Google Scene Viewer.`;
  // Retain the normal inline 3D preview while the user decides whether to
  // launch the native AR viewer.
  arViewer.src = modelUrl;
  arViewer.alt = `${activeRug.name}, ${selected.label}`;
  arViewer.hidden = false;
  androidLaunch.hidden = false;
  androidLaunch.addEventListener('click', () => arViewer.activateAR());
} else if (isAndroid) {
  // Keep a usable in-browser 3D preview if Google Scene Viewer is unavailable.
  title.textContent = '3D preview';
  status.textContent = 'Google Scene Viewer could not open. You can still inspect the selected rug here.';
  arViewer.src = modelUrl;
  arViewer.alt = `${activeRug.name}, ${selected.label}`;
  arViewer.hidden = false;
} else {
  status.textContent = 'Open this link on a compatible iPhone, iPad, or Android browser to view the rug in AR.';
}
