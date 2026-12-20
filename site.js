(() => {
  const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const site = window.SITE || { clips: {} };

  // ---- vision modes
  const es = root.lang === 'es', base = new URL('.', document.currentScript.src);
  const SEEN = es ? {
    dark: 'Ves a un guardia.',
    night: 'Visión nocturna. Había dos.',
    thermal: 'Térmica. Pisadas calientes desde la puerta y cuatro teclas que alguien acaba de pulsar.',
    em: 'Electromagnética. Una cámara, cables con corriente y una radio en cada guardia.'
  } : {
    dark: 'You can see one guard.',
    night: 'Night vision. There were two.',
    thermal: 'Thermal. Warm footprints from the door, and four keys someone just pressed.',
    em: 'Electromagnetic. A camera, live wiring, and a radio on each guard.'
  };
  const ALT = es ? {
    start: 'Vista en primera persona de una oficina de noche. Tu mano enguantada sujeta una pistola. ',
    dark: 'Un guardia de espaldas apunta con una linterna a una puerta.',
    night: 'En visión nocturna verde, un segundo guardia te mira desde la oscuridad, a la izquierda.',
    thermal: 'En visión térmica brillan dos guardias, con pisadas en el suelo y teclas calientes en un teclado.',
    em: 'En visión electromagnética brillan en la oscuridad cables, lámparas, un teclado, una pantalla y dos radios.'
  } : {
    start: 'First-person view of a dark office at night. Your gloved hand holds a pistol. ',
    dark: 'A guard with his back to you points a torch at a door.',
    night: 'In green night vision, a second guard faces you from the dark on the left.',
    thermal: 'In thermal vision, two guards glow, with footprints on the floor and warm keys on a keypad.',
    em: 'In electromagnetic vision, wiring, lamps, a keypad, a screen and two radios glow in the dark.'
  };
  const SAY = es ? { trailer: 'Tráiler de Splinter Cell Chaos Theory VR', play: 'Reproducir', pause: 'Pausar' } : { trailer: 'Splinter Cell Chaos Theory VR trailer', play: 'Play', pause: 'Pause' };
  const scene = $('.hero .scene'), source = $('.hero source'), pull = $('.pull'), lens = $('.lens'), radios = $$('[name=vision]');
  const hero = (m, p) => `${base}img/hero-${p ? 'p-' : ''}${m}.webp`;
  const tall = () => matchMedia(source.media).matches;
  const load = src => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const art = $$('[data-art]');
  let mode = 'dark', target = 'dark', turn = 0;

  function apply(m) {
    mode = m;
    root.dataset.vision = m;
    source.srcset = hero(m, true);
    scene.src = hero(m);
    scene.alt = ALT.start + ALT[m];
    art.forEach(i => { i.src = `${base}img/${i.dataset.art}-${m}.webp`; });
    $$('[data-clip] video').forEach(v => { v.poster = `${base}img/${v.dataset.poster}-${m}.webp`; });
    $('#seen').textContent = SEEN[m];
    $('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
    radios.forEach(r => { r.checked = r.value === m; });
  }

  async function look(m) {
    if (m === target) return;
    target = m;
    const me = ++turn, ready = load(hero(m, tall()));
    if (still.matches) { await ready; if (me === turn) apply(m); return; }
    const img = $('.gogs', lens), down = mode === 'dark' && m !== 'dark';
    lens.getAnimations({ subtree: true }).forEach(a => a.cancel());
    lens.style.visibility = 'visible';
    if (down) {
      // the goggles come down over your eyes
      const box = $('.gogs', pull).getBoundingClientRect(), y = Math.max(box.top, -box.height), k = innerWidth / box.width * 2.6;
      if (document.activeElement === pull) radios.find(r => r.value === m).focus({ preventScroll: true });
      pull.style.visibility = 'hidden';
      img.style.visibility = 'visible';
      img.animate([
        { transform: `translate(-50%, ${y}px)` },
        { transform: `translate(-50%, ${innerHeight / 2 - box.height / 2}px) scale(1.25)`, offset: .5, easing: 'ease-in' },
        { transform: `translate(-50%, ${innerHeight / 2 - box.height / 2}px) scale(${k})` }
      ], { duration: 520, easing: 'ease-out', fill: 'forwards' });
      lens.animate([{ background: '#0000' }, { background: '#0000', offset: .6 }, { background: '#000' }], { duration: 520, fill: 'forwards' });
      await wait(530);
    } else {
      img.style.visibility = 'hidden';
      lens.animate([{ background: '#0000' }, { background: '#000' }], { duration: 110, fill: 'forwards' });
      await wait(120);
    }
    await Promise.race([ready, wait(2500)]);
    if (me !== turn) return;
    apply(m);
    pull.style.visibility = '';
    img.style.visibility = 'hidden';
    const hot = getComputedStyle(root).getPropertyValue('--hot').trim();
    lens.animate(m === 'dark' ? [{ background: '#000' }, { background: '#0000' }] : [{ background: '#000' }, { background: hot + '66', offset: .18 }, { background: hot + '00' }], { duration: 480, easing: 'ease-out', fill: 'forwards' })
      .finished.then(() => { lens.style.visibility = 'hidden'; }, () => {});
  }

  radios.forEach(r => r.addEventListener('change', () => look(r.value)));
  // fetch night vision early, so the first pull is instant
  addEventListener('load', () => setTimeout(() => load(hero('night', tall())), 600));

  // pull by dragging, or just press
  let from = null, moved = 0;
  pull.addEventListener('pointerdown', e => { from = e.clientY; moved = 0; pull.setPointerCapture(e.pointerId); pull.classList.add('drag'); });
  pull.addEventListener('pointermove', e => { if (from === null) return; moved = Math.max(0, e.clientY - from); pull.style.setProperty('--drop', Math.min(moved, 220) + 'px'); });
  const drop = () => { from = null; moved = 0; pull.classList.remove('drag'); pull.style.removeProperty('--drop'); };
  pull.addEventListener('pointerup', () => { const far = moved > 60; if (far) look('night').then(drop); else drop(); });
  pull.addEventListener('pointercancel', drop);
  pull.addEventListener('click', () => { if (moved <= 60) look('night'); moved = 0; });

  // ---- trailer (config.js)
  const id = (((es && site.trailerEs) || site.trailer || '').trim().match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/|^)([\w-]{11})(?![\w-])/) || [])[1];
  if (id) {
    root.classList.add('on');
    $('.play').addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      f.title = SAY.trailer;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      const s = $('.screen'); s.classList.add('live'); s.replaceChildren(f); f.focus();
    });
  }

  // ---- clips (config.js): muted loops that play while on screen
  const PLAY = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>';
  const PAUSE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  $$('[data-clip]').forEach(box => {
    const src = (site.clips || {})[box.dataset.clip];
    if (!src) return;
    const img = $('img', box), v = document.createElement('video'), b = document.createElement('button');
    Object.assign(v, { src: new URL(src, base).href, muted: true, loop: true, playsInline: true, preload: 'none', poster: img.src });
    v.dataset.poster = img.dataset.art;
    v.setAttribute('aria-label', img.alt);
    b.type = 'button'; b.className = 'hold';
    const name = box.parentElement.querySelector('h2,h3').textContent;
    const paint = () => { b.innerHTML = v.paused ? PLAY : PAUSE; b.setAttribute('aria-label', `${v.paused ? SAY.play : SAY.pause} clip: ${name}`); };
    let held = still.matches;
    b.addEventListener('click', () => { held = !v.paused; held ? v.pause() : v.play().catch(() => {}); });
    v.addEventListener('play', paint); v.addEventListener('pause', paint); paint();
    // a missing or broken file falls back to the illustration
    v.addEventListener('error', () => box.replaceChildren(img));
    box.replaceChildren(v, b);
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !held) v.play().catch(() => {}); else v.pause(); }, { threshold: .35 }).observe(box);
  });
})();
