import { attachArPlacementGuide } from './ar-placement-guide.js';
import { findRug, slugFromLocation } from './rugs-data.js';

const activeRug = findRug(slugFromLocation(window.location));
const params = new URLSearchParams(window.location.search);
const colorways = Array.isArray(activeRug.colors) ? activeRug.colors : [];
const selectedColor = colorways.find((color) => color.id === params.get('color')) || colorways[0] || null;
const availableSizes = selectedColor ? selectedColor.sizes : activeRug.sizes;
const selected = availableSizes.find((variant) => variant.id === params.get('size'))
  || availableSizes[Math.min(1, availableSizes.length - 1)];
const assetUrl = (path) => new URL(path, window.location.origin).href;
const modelUrl = assetUrl(selected.glb);
const usdzUrl = selected.usdz ? assetUrl(selected.usdz) : null;

const eyebrow = document.querySelector('#ar-eyebrow');
const title = document.querySelector('#ar-title');
const status = document.querySelector('#ar-status');
const fallback = document.querySelector('#ar-fallback');
const arViewer = document.querySelector('#ar-rug-viewer');
const arLaunch = document.querySelector('#ar-launch');

attachArPlacementGuide(arViewer);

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
if (selectedColor) {
  fallbackUrl.searchParams.set('color', selectedColor.id);
} else {
  fallbackUrl.searchParams.delete('color');
}
fallbackUrl.searchParams.delete('fallback');
fallback.href = fallbackUrl.href;

const isIos = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const isAndroid = /Android/i.test(navigator.userAgent);
const AR_LAUNCH_TIMEOUT_MS = 15000;
let arLaunchResetTimer;
let isArLaunching = false;

function resetArLaunchButton() {
  window.clearTimeout(arLaunchResetTimer);
  isArLaunching = false;
  arLaunch.disabled = false;
  arLaunch.classList.remove('is-loading');
  arLaunch.removeAttribute('aria-busy');
  arLaunch.textContent = 'View in your room';
}

function setArLaunchLoading() {
  if (isArLaunching || arLaunch.disabled) return false;

  isArLaunching = true;
  arLaunch.disabled = true;
  arLaunch.classList.add('is-loading');
  arLaunch.setAttribute('aria-busy', 'true');
  arLaunch.textContent = 'Loading…';
  arLaunchResetTimer = window.setTimeout(resetArLaunchButton, AR_LAUNCH_TIMEOUT_MS);
  return true;
}

arViewer.addEventListener('ar-status', ({ detail }) => {
  if (detail.status === 'failed' && isArLaunching) resetArLaunchButton();
});

function prepareArButton() {
  arLaunch.hidden = false;
  arLaunch.disabled = true;
  arLaunch.classList.add('is-loading');
  arLaunch.setAttribute('aria-busy', 'true');
  arLaunch.textContent = 'Loading…';

  arViewer.addEventListener('load', resetArLaunchButton, { once: true });
  arViewer.addEventListener('error', () => {
    arLaunch.disabled = true;
    arLaunch.classList.remove('is-loading');
    arLaunch.removeAttribute('aria-busy');
    arLaunch.textContent = 'Model unavailable';
    status.textContent = 'This rug could not be loaded. Please return to the product preview and try again.';
  }, { once: true });
  arLaunch.addEventListener('click', () => {
    if (!setArLaunchLoading()) return;
    try {
      const activation = arViewer.activateAR();
      activation?.catch?.(resetArLaunchButton);
    } catch {
      resetArLaunchButton();
    }
  });
}

if (isIos) {
  // Quick Look opens the authored USDZ, while the GLB remains the page preview.
  title.textContent = 'Ready for AR';
  status.textContent = `Tap below to view the ${selected.label} rug in your room.`;
  prepareArButton();
  arViewer.src = modelUrl;
  if (usdzUrl) arViewer.setAttribute('ios-src', usdzUrl);
  arViewer.alt = `${activeRug.name}, ${selected.label}`;
  arViewer.hidden = false;
} else if (isAndroid && !params.has('fallback')) {
  // Android requires a user action before Chrome may hand off to another app.
  // This matters when the URL was opened from the desktop QR code.
  title.textContent = 'Ready for AR';
  status.textContent = `Tap below to open the ${selected.label} rug in Google Scene Viewer.`;
  // Retain the normal inline 3D preview while the user decides whether to
  // launch the native AR viewer.
  prepareArButton();
  arViewer.src = modelUrl;
  arViewer.alt = `${activeRug.name}, ${selected.label}`;
  arViewer.hidden = false;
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
