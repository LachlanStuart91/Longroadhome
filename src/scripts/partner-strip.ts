// Start a new tab at a random partner, then give each partner the first position
// once per rotation as the visitor reloads or returns in that tab.
function chooseFirstPartner(cards: HTMLElement[]) {
  let first = Math.floor(Math.random() * cards.length);
  try {
    const key = 'lrh-first-partner';
    const previous = sessionStorage.getItem(key);
    const index = cards.findIndex(card => card.dataset.partnerId === previous);
    if (index >= 0) first = (index + 1) % cards.length;
    sessionStorage.setItem(key, cards[first].dataset.partnerId!);
  } catch {
    // Storage can be unavailable in private browsing. The random start still works.
  }
  return first;
}

export function startPartnerStrip(strip: HTMLUListElement, button: HTMLButtonElement) {
  const cards = Array.from(strip.querySelectorAll<HTMLElement>('[data-partner-id]'));
  if (cards.length < 2) return;
  strip.append(...cards.slice(0, chooseFirstPartner(cards)));

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pixelsPerSecond = 26;
  let stride = 0;
  let canLoop = false;
  let visible = false;
  let paused = false;
  let hovering = false;
  let touching = false;
  let frame = 0;
  let lastTime = 0;
  let remainder = 0;

  function advance(now: number) {
    const elapsed = lastTime ? Math.min(now - lastTime, 64) : 0;
    lastTime = now;
    remainder += elapsed * pixelsPerSecond / 1000;
    const pixels = Math.floor(remainder);
    remainder -= pixels;
    if (pixels) {
      let position = Math.max(0, strip.scrollLeft) + pixels;
      // Reuse the actual link once it's off-screen. Focus and accessible names
      // belong to one set of cards, even when the visual loop crosses its seam.
      while (position >= stride) {
        strip.append(strip.firstElementChild!);
        position -= stride;
      }
      strip.scrollLeft = position;
    }
    frame = requestAnimationFrame(advance);
  }

  function sync() {
    const enabled = canLoop && !reducedMotion.matches;
    button.hidden = !enabled;
    strip.toggleAttribute('data-rolling', enabled);
    const running = enabled && visible && !document.hidden && !paused &&
      !hovering && !touching && !strip.contains(document.activeElement);
    if (running && !frame) frame = requestAnimationFrame(advance);
    if (!running && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }
  }

  function measure() {
    const [first, second] = strip.children;
    stride = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    canLoop = stride > 0 && strip.scrollWidth - strip.clientWidth >= stride;
    sync();
  }

  button.addEventListener('click', () => {
    paused = !paused;
    button.textContent = paused ? 'Play' : 'Pause';
    button.setAttribute('aria-label', paused ? 'Play partner logos' : 'Pause partner logos');
    button.toggleAttribute('data-paused', paused);
    sync();
  });
  strip.addEventListener('pointerenter', event => { hovering = event.pointerType === 'mouse'; sync(); });
  strip.addEventListener('pointerleave', () => { hovering = false; sync(); });
  strip.addEventListener('pointerdown', () => { touching = true; sync(); });
  function release() {
    if (touching) { touching = false; sync(); }
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  strip.addEventListener('focusin', sync);
  strip.addEventListener('focusout', () => queueMicrotask(sync));
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
  new ResizeObserver(measure).observe(strip);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(strip);
  measure();
}
