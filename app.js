import { attachArPlacementGuide } from './ar-placement-guide.js';
import { findRug, slugFromLocation } from './rugs-data.js';

const activeRug = findRug(slugFromLocation(window.location));

const viewer = document.querySelector('#rug-viewer');
const options = document.querySelector('#size-options');
const colorPicker = document.querySelector('#color-picker');
const colorOptions = document.querySelector('#color-options');
const selectedLabel = document.querySelector('#selected-size-label');
const selectedImperial = document.querySelector('#selected-size-imperial');
const launchButton = document.querySelector('#launch-ar');
const qrDialog = document.querySelector('#qr-dialog');
const qrImage = document.querySelector('#qr-image');
const qrSize = document.querySelector('#qr-size');
const productName = document.querySelector('#product-name');
const productCollection = document.querySelector('#product-collection');
const productDescription = document.querySelector('#product-description');

attachArPlacementGuide(viewer);

document.title = `${activeRug.name} — Boccara Rugs`;
productName.textContent = activeRug.name;
productCollection.textContent = activeRug.collection;
productDescription.textContent = activeRug.description;

const colorways = Array.isArray(activeRug.colors) ? activeRug.colors : [];
const requestedColorId = new URLSearchParams(window.location.search).get('color');
let activeColor = colorways.find((color) => color.id === requestedColorId) || colorways[0] || null;

function availableSizes() {
  return activeColor ? activeColor.sizes : activeRug.sizes;
}

let activeVariant = availableSizes()[Math.min(1, availableSizes().length - 1)];

const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const isIosDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const AR_LAUNCH_TIMEOUT_MS = 15000;
const MODEL_LOAD_TIMEOUT_MS = 30000;
let launchButtonResetTimer;
let launchButtonLoadingReason = null;
let pendingModelUrl = null;

function arLaunchLabel() {
  return `View ${activeVariant.label} in your room`;
}

function resetArLaunchButton() {
  window.clearTimeout(launchButtonResetTimer);
  launchButtonLoadingReason = null;
  pendingModelUrl = null;
  launchButton.disabled = false;
  launchButton.classList.remove('is-loading');
  launchButton.removeAttribute('aria-busy');
  launchButton.textContent = arLaunchLabel();
}

function setArLaunchLoading() {
  if (launchButtonLoadingReason) return false;

  launchButtonLoadingReason = 'ar';
  launchButton.disabled = true;
  launchButton.classList.add('is-loading');
  launchButton.setAttribute('aria-busy', 'true');
  launchButton.textContent = 'Loading…';
  launchButtonResetTimer = window.setTimeout(resetArLaunchButton, AR_LAUNCH_TIMEOUT_MS);
  return true;
}

function setModelLoading(modelUrlToLoad) {
  window.clearTimeout(launchButtonResetTimer);
  launchButtonLoadingReason = 'model';
  pendingModelUrl = modelUrlToLoad;
  launchButton.disabled = true;
  launchButton.classList.add('is-loading');
  launchButton.setAttribute('aria-busy', 'true');
  launchButton.textContent = 'Loading…';
  launchButtonResetTimer = window.setTimeout(resetArLaunchButton, MODEL_LOAD_TIMEOUT_MS);
}

viewer.addEventListener('ar-status', ({ detail }) => {
  if (detail.status === 'failed' && launchButtonLoadingReason === 'ar') resetArLaunchButton();
});

viewer.addEventListener('load', () => {
  if (launchButtonLoadingReason === 'model' && viewer.src === pendingModelUrl) {
    resetArLaunchButton();
  }
});

viewer.addEventListener('error', () => {
  if (launchButtonLoadingReason === 'model') resetArLaunchButton();
});

function productUrl(variant) {
  const url = new URL(window.location.href);
  if (/\/rugs\//.test(url.pathname)) {
    url.pathname = `/rugs/${activeRug.slug}`;
  } else {
    // Fallback for local/dev use without the /rugs/:slug rewrite (see vercel.json).
    url.pathname = url.pathname.replace(/[^/]*$/, 'index.html');
    url.searchParams.set('rug', activeRug.slug);
  }
  if (activeColor) {
    url.searchParams.set('color', activeColor.id);
  } else {
    url.searchParams.delete('color');
  }
  url.searchParams.set('size', variant.id);
  return url.href;
}

function directArUrl(variant) {
  const url = new URL(window.location.href);
  if (/\/rugs\//.test(url.pathname)) {
    url.pathname = `/rugs/${activeRug.slug}/ar`;
  } else {
    url.pathname = url.pathname.replace(/[^/]*$/, 'ar.html');
    url.searchParams.set('rug', activeRug.slug);
  }
  if (activeColor) {
    url.searchParams.set('color', activeColor.id);
  } else {
    url.searchParams.delete('color');
  }
  url.searchParams.set('size', variant.id);
  return url.href;
}

function assetUrl(path) {
  // Catalog paths are relative for local development. Resolve them from the
  // site origin so rewritten /rugs/:slug pages and QR routes still fetch the
  // real /assets/... file rather than a nonexistent /rugs/assets/... file.
  return new URL(path, window.location.origin).href;
}

function modelUrl(variant) {
  return assetUrl(variant.glb);
}

function colorThumbnailUrl(color) {
  return assetUrl(color.thumbnail);
}

function openArOrQr() {
  if (isMobileDevice) {
    // model-viewer owns the supported Scene Viewer intent, including its
    // native fallback behavior on Android.
    if (!setArLaunchLoading()) return;
    try {
      const activation = viewer.activateAR();
      activation?.catch?.(resetArLaunchButton);
    } catch {
      resetArLaunchButton();
    }
    return;
  }

  const url = directArUrl(activeVariant);
  qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&format=svg&data=${encodeURIComponent(url)}`;
  qrImage.alt = `QR code to open the ${activeVariant.label} ${activeRug.name} on mobile`;
  qrSize.textContent = `${activeVariant.label} selected`;
  qrDialog.showModal();
}

function selectVariant(variant, { showLoading = true } = {}) {
  activeVariant = variant;
  const nextModelUrl = modelUrl(variant);
  if (showLoading) setModelLoading(nextModelUrl);
  viewer.src = nextModelUrl;
  // Quick Look receives the authored USDZ; Scene Viewer continues to receive
  // the GLB supplied by src on Android.
  if (isIosDevice && variant.usdz) {
    viewer.setAttribute('ios-src', assetUrl(variant.usdz));
  } else {
    viewer.removeAttribute('ios-src');
  }
  viewer.alt = `${activeRug.name}, ${variant.label}`;
  selectedLabel.textContent = variant.label;
  if (selectedImperial) selectedImperial.textContent = variant.imperial;
  if (!launchButton.disabled) launchButton.textContent = arLaunchLabel();
  window.history.replaceState({}, '', productUrl(variant));
}

const urlSize = new URLSearchParams(window.location.search).get('size');
const initialVariant = availableSizes().find((variant) => variant.id === urlSize) || activeVariant;
activeVariant = initialVariant;

// Show model-viewer's built-in touch/drag hand once, then keep the preview clean.
viewer.addEventListener('load', () => {
  window.setTimeout(() => viewer.setAttribute('interaction-prompt', 'none'), 3000);
}, { once: true });

function renderColorOptions() {
  if (!activeColor) {
    colorPicker.hidden = true;
    return;
  }

  colorPicker.hidden = false;
  colorOptions.replaceChildren();
  colorways.forEach((color) => {
    const label = document.createElement('label');
    label.className = 'color-option';

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'rug-color';
    input.value = color.id;
    input.checked = color.id === activeColor.id;
    input.addEventListener('change', () => selectColor(color));

    const thumbnail = document.createElement('img');
    thumbnail.className = 'color-thumbnail';
    thumbnail.src = colorThumbnailUrl(color);
    thumbnail.alt = '';
    thumbnail.width = 54;
    thumbnail.height = 54;
    thumbnail.loading = 'lazy';

    const text = document.createElement('span');
    text.textContent = color.label;
    label.append(input, thumbnail, text);
    colorOptions.append(label);
  });
}

function renderSizeOptions() {
  options.replaceChildren();
  availableSizes().forEach((variant) => {
    const label = document.createElement('label');
    label.className = 'size-option';
    label.innerHTML = `
      <input type="radio" name="rug-size" value="${variant.id}" ${variant.id === activeVariant.id ? 'checked' : ''}>
      <span>${variant.label}</span>`;
    label.querySelector('input').addEventListener('change', () => selectVariant(variant));
    options.append(label);
  });
}

function selectColor(color) {
  const currentSizeId = activeVariant?.id;
  activeColor = color;
  activeVariant = availableSizes().find((variant) => variant.id === currentSizeId)
    || availableSizes()[Math.min(1, availableSizes().length - 1)];
  renderColorOptions();
  renderSizeOptions();
  selectVariant(activeVariant);
}

renderColorOptions();
renderSizeOptions();
selectVariant(initialVariant, { showLoading: false });
launchButton.addEventListener('click', openArOrQr);
qrDialog.querySelector('.dialog-close').addEventListener('click', () => qrDialog.close());
