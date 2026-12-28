/**
 * Drives the planning table (markup: src/build/desk.ts).
 *
 * Scroll is the only clock. Progress through the section picks a point
 * between two chapters; the camera eases between their framings, pulls back a
 * little on the way, and the CNG covers the matching stretch of road. A
 * visitor can also drag the table, or pick up anything marked `data-loose`;
 * the table drifts back under the camera at the next scroll, and a photograph
 * stays wherever it was put.
 *
 * One rAF loop, asleep whenever nothing is moving or the section is out of
 * view. With reduced motion there is no travel at all: the section is one
 * screen tall and the chapter buttons cut between framings.
 */

import { gsap } from 'gsap';
import { qs, qsa } from '../lib/dom';
import { onReducedMotionChange, prefersReducedMotion } from '../lib/viewport';
import { pageVisible } from './curtain';
import { scrollToY } from './scroll';

export interface DeskHandle {
  destroy: () => void;
}

interface Stop {
  x: number;
  y: number;
  w: number;
  h: number;
  mx?: number;
  mw: number;
  mh: number;
  road: [number, number];
}

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
/** Rests on each chapter, then travels. */
const travel = (t: number): number => {
  const u = clamp((t - 0.18) / 0.64, 0, 1);
  return u * u * u * (u * (u * 6 - 15) + 10);
};

const DRAG_THRESHOLD = 6;

export function initDesk(scope: ParentNode = document): DeskHandle {
  const desk = qs<HTMLElement>('[data-desk]', scope);
  const stage = desk && qs<HTMLElement>('[data-stage]', desk);
  const world = desk && qs<HTMLElement>('[data-world]', desk);
  const route = desk && qs<SVGPathElement>('[data-route]', desk);
  const cng = desk && qs<SVGGElement>('[data-cng]', desk);
  if (!desk || !stage || !world || !route || !cng) return { destroy: () => {} };

  const stops = JSON.parse(desk.dataset.stops ?? '[]') as Stop[];
  const chapters = qsa<HTMLElement>('[data-chapter]', desk);
  const dots = qsa<HTMLButtonElement>('[data-goto]', desk);
  const last = stops.length - 1;
  const abort = new AbortController();
  const { signal } = abort;

  // Where on the road each chapter is, as a distance along it. Searched
  // forwards only, so a road that passes near itself cannot send the CNG back.
  const length = route.getTotalLength();
  let from = 0;
  const marks = stops.map(({ road: [x, y] }) => {
    let best = from;
    let bestD = Infinity;
    for (let s = from; s <= length; s += 12) {
      const p = route.getPointAtLength(s);
      const d = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    from = best;
    return best;
  });

  let reduced = prefersReducedMotion();
  let picked = 0; // the chapter, when buttons rather than scroll choose it
  let vw = 1;
  let vh = 1;
  let shown = -1;
  let frame = 0;
  let live = false;
  let lastScroll = window.scrollY;

  const now = { x: stops[0].x, y: stops[0].y, z: 0, s: marks[0], tx: 0, ty: 0 };
  const pan = { x: 0, y: 0, vx: 0, vy: 0 };
  const tilt = { x: 0, y: 0 };
  let panning = false;

  const measure = (): void => {
    vw = stage.clientWidth;
    vh = stage.clientHeight;
  };

  /** Camera centre and zoom that frame a chapter beside (or above) its card. */
  const framing = (s: Stop, i: number): { x: number; y: number; z: number } => {
    // Upright tablets frame like phones: the card sits under the scene, not beside it.
    const phone = vw < 768 || (vw <= 1100 && vh > vw);
    const card = i > 0;
    if (phone) {
      const top = 76;
      const room = card ? vh * 0.6 - top : vh - top - (vw < 768 ? 76 : 150);
      const z = Math.min((vw * 0.96) / s.mw, room / s.mh);
      return { x: s.mx ?? s.x, y: s.y + (vh / 2 - top - room / 2) / z, z };
    }
    const left = card ? Math.min(vw * 0.34, 470) : 0;
    // Clear of the header above and, on a chapter, the buttons below.
    const top = card ? 88 : 66;
    const room = vh - top - (card ? 84 : 0);
    const z = Math.min(((vw - left) * 0.97) / s.w, room / s.h, 1.35);
    return { x: s.x - left / 2 / z, y: s.y + (vh / 2 - top - room / 2) / z, z };
  };

  const progress = (): number => {
    if (reduced) return picked;
    const run = desk.offsetHeight - vh;
    return run > 0 ? clamp((-desk.getBoundingClientRect().top / run) * last, 0, last) : 0;
  };

  const show = (i: number): void => {
    if (i === shown) return;
    shown = i;
    chapters.forEach((c, n) => c.classList.toggle('is-on', n + 1 === i));
    dots.forEach((d, n) => {
      if (n < i) d.classList.add('is-done');
      if (n === i) d.setAttribute('aria-current', 'step');
      else d.removeAttribute('aria-current');
    });
  };

  const placeCng = (s: number): void => {
    const a = route.getPointAtLength(clamp(s - 3, 0, length));
    const b = route.getPointAtLength(clamp(s + 3, 0, length));
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90;
    cng.setAttribute('transform', `translate(${((a.x + b.x) / 2).toFixed(1)} ${((a.y + b.y) / 2).toFixed(1)}) rotate(${angle.toFixed(1)}) scale(1.12)`);
  };

  const paint = (snap = false): boolean => {
    const p = progress();
    const i = Math.min(Math.floor(p), last - 1);
    const t = travel(p - i);
    const a = framing(stops[i], i);
    const b = framing(stops[i + 1], i + 1);
    const pull = 1 - 0.2 * Math.sin(Math.PI * t);
    const goal = {
      x: mix(a.x, b.x, t),
      y: mix(a.y, b.y, t),
      z: Math.exp(mix(Math.log(a.z), Math.log(b.z), t)) * pull,
      s: mix(marks[i], marks[i + 1], t),
      tx: tilt.x,
      ty: tilt.y,
    };

    const k = snap || reduced ? 1 : 0.14;
    let moving = false;
    (Object.keys(goal) as (keyof typeof goal)[]).forEach((key) => {
      const d = goal[key] - now[key];
      now[key] += d * k;
      if (Math.abs(d) > (key === 'z' ? 0.0004 : key === 'tx' || key === 'ty' ? 0.01 : 0.25)) moving = true;
    });

    if (!panning) {
      pan.x += pan.vx;
      pan.y += pan.vy;
      pan.vx *= 0.93;
      pan.vy *= 0.93;
      if (Math.abs(pan.vx) + Math.abs(pan.vy) > 0.1) moving = true;
      if (Math.abs(window.scrollY - lastScroll) > 1 && (pan.x || pan.y)) {
        pan.x *= 0.86;
        pan.y *= 0.86;
        if (Math.abs(pan.x) + Math.abs(pan.y) < 1) pan.x = pan.y = 0;
      }
    }
    lastScroll = window.scrollY;
    pan.x = clamp(pan.x, now.x - 4500, now.x + 100);
    pan.y = clamp(pan.y, now.y - 2900, now.y + 100);

    world.style.transform =
      `rotateX(${now.ty.toFixed(2)}deg) rotateY(${now.tx.toFixed(2)}deg) scale(${now.z.toFixed(4)}) ` +
      `translate3d(${(pan.x - now.x).toFixed(1)}px, ${(pan.y - now.y).toFixed(1)}px, 0)`;
    placeCng(now.s);
    show(Math.round(p));
    return moving || panning;
  };

  const loop = (): void => {
    frame = 0;
    if (paint()) wake();
  };
  function wake(): void {
    if (!frame && live && !document.hidden) frame = requestAnimationFrame(loop);
  }

  /* --- hands ------------------------------------------------------------------- */

  let hold: { id: number; x: number; y: number; item: HTMLElement | null; dx: number; dy: number; moved: boolean } | null = null;
  let suppressClick = false;

  stage.addEventListener(
    'pointerdown',
    (e) => {
      suppressClick = false;
      if (e.button !== 0) return;
      const el = e.target as HTMLElement;
      if (el.closest('.desk__chapter, .desk__dots, .btn, .handset a')) return;
      const item = el.closest<HTMLElement>('[data-loose]');
      hold = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        item: item && e.pointerType !== 'touch' ? item : null,
        dx: parseFloat(item?.style.getPropertyValue('--dx') || '0'),
        dy: parseFloat(item?.style.getPropertyValue('--dy') || '0'),
        moved: false,
      };
      pan.vx = pan.vy = 0;
    },
    { signal },
  );

  stage.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse' && !reduced) {
        tilt.x = (e.clientX / vw - 0.5) * 3.2;
        tilt.y = -(e.clientY / vh - 0.5) * 2.4;
        wake();
      }
      if (!hold || e.pointerId !== hold.id) return;
      const mx = e.clientX - hold.x;
      const my = e.clientY - hold.y;
      if (!hold.moved) {
        if (Math.hypot(mx, my) < DRAG_THRESHOLD) return;
        hold.moved = true;
        stage.setPointerCapture(e.pointerId);
        stage.classList.add('is-dragging');
        hold.item?.classList.add('is-held');
      }
      if (hold.item) {
        hold.item.style.setProperty('--dx', `${hold.dx + mx / now.z}px`);
        hold.item.style.setProperty('--dy', `${hold.dy + my / now.z}px`);
        return;
      }
      panning = true;
      pan.vx = e.movementX / now.z;
      // A finger moving up the page is scrolling it; only a mouse pans both ways.
      pan.vy = e.pointerType === 'touch' ? 0 : e.movementY / now.z;
      pan.x += pan.vx;
      pan.y += pan.vy;
      wake();
    },
    { signal },
  );

  const release = (): void => {
    if (!hold) return;
    suppressClick = hold.moved;
    hold.item?.classList.remove('is-held');
    stage.classList.remove('is-dragging');
    hold = null;
    panning = false;
    wake();
  };
  stage.addEventListener('pointerup', release, { signal });
  stage.addEventListener('pointercancel', release, { signal });
  // Letting go of a photograph must not open the page it links to.
  stage.addEventListener(
    'click',
    (e) => {
      if (!suppressClick) return;
      suppressClick = false;
      e.preventDefault();
      e.stopPropagation();
    },
    { signal, capture: true },
  );

  /* --- navigation ----------------------------------------------------------------- */

  const goTo = (i: number): void => {
    pan.x = pan.y = pan.vx = pan.vy = 0;
    if (reduced) {
      picked = i;
      paint(true);
      return;
    }
    const top = desk.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + ((desk.offsetHeight - vh) * i) / last);
  };
  dots.forEach((d) => d.addEventListener('click', () => goTo(Number(d.dataset.goto)), { signal }));

  // Tabbing to something off camera brings the camera to it.
  world.addEventListener(
    'focusin',
    (e) => {
      const el = e.target as HTMLElement;
      if (!el.matches(':focus-visible')) return;
      stage.scrollTo(0, 0);
      const box = el.getBoundingClientRect();
      const frameBox = stage.getBoundingClientRect();
      const inside = box.left > 0 && box.right < vw && box.top > frameBox.top && box.bottom < frameBox.top + vh;
      if (inside) return;
      const wx = now.x - pan.x + (box.left + box.width / 2 - vw / 2) / now.z;
      const wy = now.y - pan.y + (box.top + box.height / 2 - frameBox.top - vh / 2) / now.z;
      let near = 0;
      stops.forEach((s, n) => {
        const d = (q: Stop): number => (q.x - wx) ** 2 + (q.y - wy) ** 2;
        if (d(s) < d(stops[near])) near = n;
      });
      goTo(near);
    },
    { signal },
  );
  // Focus can still make the browser scroll the clipped stage itself.
  stage.addEventListener('scroll', () => stage.scrollTo(0, 0), { signal });

  /* --- the visitor's own name on the screen -------------------------------------------- */

  const input = qs<HTMLInputElement>('[data-brand-input]', desk);
  const screen = qs<HTMLElement>('[data-brand-screen]', desk);
  const name = qs<HTMLElement>('[data-brand-name]', desk);
  const wa = qs<HTMLAnchorElement>('[data-brand-wa]', desk);
  const placeholder = name?.textContent ?? '';
  const waDefault = wa?.href ?? '';
  // Nothing typed here leaves the page unless the visitor presses WhatsApp.
  input?.addEventListener(
    'input',
    () => {
      const brand = input.value.trim();
      if (!name || !screen) return;
      name.textContent = brand || placeholder;
      // The longest word has to fit the width; the whole name has to fit two lines.
      const longest = Math.max(...(brand || placeholder).split(/\s+/).map((w) => w.length));
      screen.style.setProperty('--fit', String(Math.round(Math.min(118, 1010 / longest, 1500 / (brand || placeholder).length))));
      screen.classList.toggle('is-lit', brand !== '');
      if (wa) {
        wa.href = brand
          ? `${waDefault.split('?')[0]}?text=${encodeURIComponent(`Hello AD PRO, I would like to see ${brand} on a screen like Gulshan Circle-1. Cities and dates: `)}`
          : waDefault;
      }
    },
    { signal },
  );

  /* --- life --------------------------------------------------------------------------- */

  window.addEventListener('scroll', wake, { signal, passive: true });
  document.addEventListener('visibilitychange', wake, { signal });
  window.addEventListener('resize', () => { measure(); paint(true); }, { signal });

  const seen = new IntersectionObserver(([entry]) => {
    live = entry.isIntersecting;
    desk.classList.toggle('is-live', live);
    wake();
  });
  seen.observe(desk);

  onReducedMotionChange((r) => {
    if (signal.aborted) return;
    reduced = r;
    picked = Math.max(0, shown);
    measure();
    paint(true);
  });

  measure();
  paint(true);

  // The table is laid as the curtain clears: each thing dropped from above.
  const near = qsa<HTMLElement>('.desk__item', world).filter((el) => {
    const x = parseFloat(el.style.getPropertyValue('--x'));
    const y = parseFloat(el.style.getPropertyValue('--y'));
    return Math.abs(x - stops[0].x) < 900 && Math.abs(y - stops[0].y) < 620;
  });
  let drop: gsap.core.Tween | null = null;
  if (!reduced && window.scrollY < 40) {
    gsap.set(near, { '--lift': '620px', opacity: 0 });
    void pageVisible().then(() => {
      if (signal.aborted) return;
      drop = gsap.to(near, {
        '--lift': '0px',
        opacity: 1,
        duration: 0.7,
        ease: 'power3.in',
        stagger: 0.07,
        clearProps: 'opacity,--lift',
      });
    });
  }

  return {
    destroy: () => {
      abort.abort();
      seen.disconnect();
      drop?.kill();
      cancelAnimationFrame(frame);
    },
  };
}
