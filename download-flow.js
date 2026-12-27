// Only a fresh, same-tab request from a real click can start a download on arrival.
// Neither the URL nor browser storage can supply a file location.
const key = 'twilight:install:v1';
const lifetime = 60000;

export function takeRequest(storage, fragment, digest, navigation, now) {
  if (!fragment.startsWith('#start-')) return false;
  try {
    const request = JSON.parse(storage.getItem(key));
    if (!request || typeof request.id !== 'string' || fragment !== '#start-' + request.id) return false;
    storage.removeItem(key);
    const age = now - request.time;
    return navigation === 'navigate' && request.file === digest && Number.isFinite(request.time) &&
      age >= 0 && age < lifetime;
  } catch { return false; }
}

export function wireDownloads(release) {
  const retry = document.getElementById('zip');
  const links = document.querySelectorAll('[data-release-download], .tw-nav-cta[href="download.html"], .tw-hero-actions a[href="download.html"]');
  let leaving = false;
  window.addEventListener('pageshow', () => { leaving = false; });
  for (const link of links) {
    link.href = release.url;
    link.removeAttribute('aria-current');
    if (retry) continue; // Already on the walkthrough. Use an ordinary download.
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !event.isTrusted || link.href !== release.url) return;
      if (leaving) { event.preventDefault(); return; }
      try {
        const id = crypto.randomUUID();
        sessionStorage.setItem(key, JSON.stringify({ id, file: release.sha256, time: Date.now() }));
        location.assign('install.html#start-' + id);
        event.preventDefault();
      } catch {
        // Storage disabled. The browser can still follow the original link in a new tab.
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        setTimeout(() => location.assign('install.html'), 0);
      }
      leaving = true;
    });
  }
  if (!retry) return;
  retry.href = release.url;
  retry.textContent = '下載 ZIP';
  const fragment = location.hash;
  if (!fragment.startsWith('#start-')) return;
  try {
    history.replaceState(null, '', location.pathname + location.search);
    const type = performance.getEntriesByType('navigation')[0]?.type;
    if (!takeRequest(sessionStorage, fragment, release.sha256, type, Date.now())) return;
    document.querySelector('#download-note').textContent = '下載冇開始？';
    retry.textContent = '重新下載';
    // Starting a navigation while modules are loading can cancel the player script.
    window.addEventListener('load', () => retry.click(), { once: true });
  } catch { /* Keep the manual link when storage or history is unavailable. */ }
}
