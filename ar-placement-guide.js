const DISPLAY_DURATION_MS = 3000;

export function attachArPlacementGuide(viewer) {
  const guide = viewer.querySelector('.ar-placement-guide');
  if (!guide) return;

  let dismissTimer;
  const hideGuide = () => {
    window.clearTimeout(dismissTimer);
    guide.classList.remove('is-visible');
  };

  // ar-status events are emitted only by browser-based WebXR sessions. Native
  // Scene Viewer and Quick Look own their UI, so this guide is never shown there.
  viewer.addEventListener('ar-status', ({ detail }) => {
    if (detail.status !== 'session-started') {
      hideGuide();
      return;
    }

    hideGuide();
    guide.classList.add('is-visible');
    dismissTimer = window.setTimeout(hideGuide, DISPLAY_DURATION_MS);
  });
}
