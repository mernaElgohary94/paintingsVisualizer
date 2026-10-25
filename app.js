import { findRug, slugFromLocation } from './rugs-data.js';
import { balanceRugMaterials } from './rug-materials.js';

const activeRug = findRug(slugFromLocation(window.location));

const viewer = document.querySelector('#rug-viewer');
const options = document.querySelector('#size-options');
const selectedLabel = document.querySelector('#selected-size-label');
const selectedImperial = document.querySelector('#selected-size-imperial');
const launchButton = document.querySelector('#launch-ar');
const modelArTrigger = document.querySelector('#model-ar-trigger');
const qrDialog = document.querySelector('#qr-dialog');
const qrImage = document.querySelector('#qr-image');
const qrSize = document.querySelector('#qr-size');
const productName = document.querySelector('#product-name');
const productCollection = document.querySelector('#product-collection');
const productDescription = document.querySelector('#product-description');

document.title = `${activeRug.name} — Boccara Rugs`;
productName.textContent = activeRug.name;
productCollection.textContent = activeRug.collection;
productDescription.textContent = activeRug.description;

let activeVariant = activeRug.sizes[Math.min(1, activeRug.sizes.length - 1)];

const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const isIosDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const isAndroidDevice = /Android/i.test(navigator.userAgent);

function productUrl(variant) {
  const url = new URL(window.location.href);
  if (/\/rugs\//.test(url.pathname)) {
    url.pathname = `/rugs/${activeRug.slug}`;
  } else {
    // Fallback for local/dev use without the /rugs/:slug rewrite (see vercel.json).
    url.pathname = url.pathname.replace(/[^/]*$/, 'index.html');
    url.searchParams.set('rug', activeRug.slug);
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
  url.searchParams.set('size', variant.id);
  return url.href;
}

function modelUrl(variant) {
  // Catalog paths are relative for local development. Resolve them from the
  // site origin so rewritten /rugs/:slug pages and QR routes still fetch the
  // real /assets/... file rather than a nonexistent /rugs/assets/... file.
  return new URL(variant.glb, window.location.origin).href;
}

function openAndroidSceneViewer(variant) {
  const sourceUrl = modelUrl(variant);
  const fallbackUrl = new URL(directArUrl(variant));
  fallbackUrl.searchParams.set('fallback', '1');

  const sceneViewer = new URL('https://arvr.google.com/scene-viewer/1.2');
  sceneViewer.searchParams.set('file', sourceUrl);
  sceneViewer.searchParams.set('mode', 'ar_preferred');
  sceneViewer.searchParams.set('resizable', 'false');
  sceneViewer.searchParams.set('disable_occlusion', 'true');
  sceneViewer.searchParams.set('title', `${activeRug.name} — ${variant.label}`);

  // Match model-viewer's native Android handoff: Chrome reliably honors a
  // clicked intent link, whereas assigning an intent URI to location may be
  // blocked or immediately dismissed on some Android browsers.
  const link = document.createElement('a');
  link.href = `intent://${sceneViewer.host}${sceneViewer.pathname}${sceneViewer.search}#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(fallbackUrl.href)};end;`;
  link.hidden = true;
  document.body.append(link);
  link.click();
  setTimeout(() => link.remove(), 0);
}

function openArOrQr() {
  if (isAndroidDevice) {
    openAndroidSceneViewer(activeVariant);
    return;
  }

  if (isMobileDevice) {
    viewer.activateAR();
    return;
  }

  const url = directArUrl(activeVariant);
  qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&format=svg&data=${encodeURIComponent(url)}`;
  qrImage.alt = `QR code to open the ${activeVariant.label} ${activeRug.name} on mobile`;
  qrSize.textContent = `${activeVariant.label} selected`;
  qrDialog.showModal();
}

function selectVariant(variant) {
  activeVariant = variant;
  viewer.src = modelUrl(variant);
  // With no ios-src, model-viewer converts the loaded GLB to a temporary USDZ
  // when iOS Quick Look opens. This matches the furniture configurator and
  // avoids using the Blender-authored USDZ files for iPhone AR.
  viewer.removeAttribute('ios-src');
  viewer.alt = `${activeRug.name}, ${variant.label}`;
  selectedLabel.textContent = variant.label;
  if (selectedImperial) selectedImperial.textContent = variant.imperial;
  launchButton.textContent = `View ${variant.label} in AR`;
  window.history.replaceState({}, '', productUrl(variant));
}

const urlSize = new URLSearchParams(window.location.search).get('size');
const initialVariant = activeRug.sizes.find((variant) => variant.id === urlSize) || activeVariant;

options.replaceChildren();
activeRug.sizes.forEach((variant) => {
  const label = document.createElement('label');
  label.className = 'size-option';
  label.innerHTML = `
    <input type="radio" name="rug-size" value="${variant.id}" ${variant.id === initialVariant.id ? 'checked' : ''}>
    <span>${variant.label}</span>`;
  label.querySelector('input').addEventListener('change', () => selectVariant(variant));
  options.append(label);
});

// Quick Look uses the browser-rendered material. Scene Viewer downloads the
// original GLB directly, so Android compatibility must be handled at export.
if (isIosDevice) {
  viewer.addEventListener('load', () => balanceRugMaterials(viewer));
}
selectVariant(initialVariant);
launchButton.addEventListener('click', openArOrQr);
modelArTrigger.addEventListener('click', openArOrQr);
qrDialog.querySelector('.dialog-close').addEventListener('click', () => qrDialog.close());
