import { release, releaseIsLive } from './content.js';
import { icon } from './site.js';

const live = releaseIsLive(release);
setupPlayer();
setupVerifier();

function setupPlayer() {
  const player = document.querySelector('.demo');
  const screen = player.querySelector('.screen');
  const scenes = [...screen.querySelectorAll('.scene')];
  const steps = [...document.querySelectorAll('.directions li')];
  const play = player.querySelector('#play');
  const back = player.querySelector('#prev');
  const next = player.querySelector('#next');
  const meter = player.querySelector('.seek div');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const lengths = [7300, 6900, 8200, 12400, 7800, 10200];
  const buttons = steps.map((step, i) => {
    const title = step.querySelector('h2');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title.textContent;
    button.setAttribute('aria-controls', 'explain-' + i);
    step.querySelector('p').id = 'explain-' + i;
    button.addEventListener('click', () => select(i));
    title.replaceChildren(button);
    return button;
  });
  let index = 0, elapsed = 0, previous = null, frame = 0, animations = [];
  let continuous = true, running = false;
  const number = n => String(n).padStart(2, '0');
  player.hidden = false;
  player.tabIndex = 0;
  player.setAttribute('role', 'group');
  player.setAttribute('aria-label', '安裝動畫。用左右方向鍵轉步驟，空白鍵播放或暫停。');
  document.querySelector('.setup-body').classList.add('interactive');

  function paint() {
    const fraction = elapsed / lengths[index];
    meter.style.transform = 'scaleX(' + (index + fraction) / steps.length + ')';
    for (const animation of animations) animation.currentTime = elapsed;
  }
  function playback(on) {
    running = on;
    previous = null;
    cancelAnimationFrame(frame);
    const ended = elapsed >= lengths[index];
    play.replaceChildren(icon(on ? 'Pause' : 'Play'), on ? '暫停' : ended ? '由頭播放' : '播放');
    if (on) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    elapsed = Math.min(lengths[index], elapsed + (previous === null ? 0 : now - previous));
    previous = now;
    paint();
    if (elapsed < lengths[index]) frame = requestAnimationFrame(tick);
    else if (continuous && index < steps.length - 1) show(index + 1, true, true);
    else playback(false);
  }
  function show(i, auto, animate) {
    index = i;
    continuous = auto;
    elapsed = 0;
    steps.forEach((step, j) => {
      step.querySelector('p').hidden = j !== i;
      buttons[j].setAttribute('aria-expanded', String(j === i));
      scenes[j].hidden = j !== i;
    });
    // A fragment targets the list item without JS. With JS, keep its animation visible too.
    const offset = steps[i].getBoundingClientRect().top - player.getBoundingClientRect().top;
    steps[i].style.scrollMarginTop = Math.max(0, offset + 6) + 'px';
    screen.dataset.view = scenes[i].dataset.view;
    screen.style.setProperty('--duration', lengths[i] + 'ms');
    player.querySelector('.step-count').textContent = number(i + 1) + ' / ' + number(steps.length);
    back.disabled = i === 0;
    next.disabled = i === steps.length - 1;
    animations = screen.getAnimations({ subtree: true });
    for (const animation of animations) animation.pause();
    if (!animate) elapsed = lengths[i];
    paint();
    playback(animate);
  }
  function select(i) {
    if (i < 0 || i >= steps.length) return;
    show(i, false, !motion.matches);
    history.replaceState(null, '', '#' + steps[i].id);
    if (player.getBoundingClientRect().top < 62) player.scrollIntoView({ block: 'start' });
  }
  function toggle() {
    if (running) playback(false);
    else if (elapsed >= lengths[index]) {
      history.replaceState(null, '', location.pathname + location.search);
      show(0, true, true);
    }
    else { continuous = true; playback(true); }
  }
  play.addEventListener('click', toggle);
  back.addEventListener('click', () => select(index - 1));
  next.addEventListener('click', () => select(index + 1));
  player.querySelector('#replay').addEventListener('click', () => show(index, false, true));
  player.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft') select(index - 1);
    else if (event.key === 'ArrowRight') select(index + 1);
    else if (event.key === ' ' && event.target === player) toggle();
    else return;
    event.preventDefault();
  });
  function jump() {
    const link = location.hash.slice(1);
    const target = steps.findIndex(step => step.id === link);
    if (target >= 0) {
      show(target, false, !motion.matches);
      player.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (link) {
      playback(false);
      const details = document.getElementById(link);
      if (details?.tagName === 'DETAILS') details.open = true;
    }
  }
  // Handle step links here to prevent the browser from scrolling past the player.
  // Opening a details link again should work even if its fragment hasn't changed.
  document.querySelectorAll('.setup a[href^="#"], .setup-help a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, '', link.hash);
      jump();
      const target = document.getElementById(link.hash.slice(1));
      if (target?.tagName === 'DETAILS') target.scrollIntoView({ block: 'start' });
    });
  });
  window.addEventListener('hashchange', jump);
  // A native fragment scroll can run after deferred scripts, below the player on mobile.
  window.addEventListener('load', () => requestAnimationFrame(() => {
    if (location.hash === '#' + steps[index].id)
      player.scrollIntoView({ block: 'start', behavior: 'instant' });
  }), { once: true });
  motion.addEventListener('change', () => show(index, false, false));
  document.addEventListener('visibilitychange', () => { if (document.hidden) playback(false); });
  document.querySelectorAll('.setup-help details').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) playback(false);
  }));
  show(0, true, !motion.matches);
  jump();
}

// A local equality check, not a signature or malware scan. Never open or upload the ZIP.
function setupVerifier() {
  if (!live || !window.crypto?.subtle) return;
  const input = document.querySelector('#local-zip');
  const status = document.querySelector('#verdict');
  input.closest('.checker').hidden = false;
  let ticket = 0;
  input.addEventListener('change', async () => {
    const file = input.files[0];
    const current = ++ticket;
    input.value = '';
    if (!file) return;
    status.dataset.result = '';
    if (!/\.zip$/i.test(file.name) || !file.size || file.size > 512 * 1024 ** 2) {
      status.textContent = '請揀原裝 ZIP。大過 512 MB 嘅檔案請用下面嘅終端機指令核對。';
      return;
    }
    status.textContent = '喺呢部 Mac 核對緊…';
    try {
      const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      if (current !== ticket) return;
      const matches = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('') === release.sha256;
      status.dataset.result = matches ? 'same' : 'different';
      status.textContent = matches ? '核對碼相同。確認來源可信，就可以繼續解壓。' : '核對碼唔同，唔好開啟。請由官網重新下載。';
    } catch {
      if (current === ticket) status.textContent = '讀唔到呢個檔案。請用下面嘅指令核對。';
    }
  });
}
