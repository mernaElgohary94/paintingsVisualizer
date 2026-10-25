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

arViewer.addEventListener('load', () => balanceRugMaterials(arViewer));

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

const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

if (isMobile) {
  // This matches the furniture visualizer: WebXR on compatible Android browsers
  // and an on-demand GLB-to-USDZ conversion for iPhone/iPad Quick Look.
  title.textContent = 'Ready for AR';
  status.textContent = `Tap below to view the ${selected.label} rug in your room.`;
  arViewer.src = selected.glb;
  arViewer.alt = `${activeRug.name}, ${selected.label}`;
  arViewer.hidden = false;
} else {
  status.textContent = 'Open this link on a compatible iPhone, iPad, or Android browser to view the rug in AR.';
}
