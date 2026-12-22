(() => {
  'use strict';
  const {src, movie, reduced} = CLY;
  const hero = document.querySelector('.hero');
  const content = hero.querySelector('.hero-content');
  const opening = hero.querySelector('.opening');
  const video = opening.querySelector('video');
  const host = hero.querySelector('.lanyard');
  const tools = hero.querySelector('.opening-tools');
  const playButton = tools.querySelector('.play-opening');
  const dropButton = tools.querySelector('.show-badge');
  const peek = hero.querySelector('.peek');
  const actions = content.querySelector('.hero-actions');
  window.CLYAssets['wechat-card'] = [888,1131,'wechat-card','jpg',[888]];
  // Only schedule below-the-fold home images when their section approaches.
  for (const el of document.querySelectorAll('[data-art]')) el.dataset.src = src('01_首页_' + el.dataset.art);
  function loadImages(section) {
    for (const image of section.querySelectorAll('img[data-src]')) {
      image.src = image.dataset.src;
      delete image.dataset.src;
    }
  }
  const near = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) if (entry.isIntersecting) {
      loadImages(entry.target);
      observer.unobserve(entry.target);
    }
  }, {rootMargin:'650px 0px'});
  document.addEventListener('DOMContentLoaded', () => {
    near.observe(document.getElementById('projects'));
    near.observe(document.getElementById('contact'));
  });

  function measure() {
    if (hero.offsetWidth) {
      const top = Math.ceil(actions.getBoundingClientRect().bottom - hero.getBoundingClientRect().top);
      hero.style.setProperty('--tape-top', top + 10 + 'px');
    }
  }
  new ResizeObserver(measure).observe(content.querySelector('.intro'));
  addEventListener('resize', measure);
  document.fonts.ready.then(measure);
  measure();

  let scene = 'off', badge, attempt = 0, underlay, visible = false, visited = false;
  function setScene(next) {
    scene = hero.dataset.scene = next;
    const intro = ['playing','blocked','failed'].includes(next);
    hero.classList.toggle('play-intro', intro);
    hero.classList.toggle('reveal', next === 'reveal');
    if (next === 'card' || next === 'reveal') loadImages(peek);
    peek.hidden = next !== 'card' && next !== 'reveal';
    tools.hidden = !intro || next === 'playing';
    tools.querySelector('[role=status]').hidden = next !== 'failed';
    playButton.textContent = next === 'failed' ? '重试' : '播放开场';

    if (next !== 'reveal') {
      underlay?.remove();
      underlay = null;
    }
  }

  function stopPlayback() {
    cancelRecovery();
    preparing = false;
    ++attempt;
    video.pause();
    // A skipped opening must not compete with the next project or movie.
    if (!document.hidden && video.networkState === HTMLMediaElement.NETWORK_LOADING && !video.ended) {
      setTimeout(() => {
        if (scene === 'playing' || !video.paused || video.networkState !== HTMLMediaElement.NETWORK_LOADING) return;
        video.removeAttribute('src');
        video.load();
      }, 520);
    }
  }
  let compatible = !video.canPlayType('video/mp4; codecs="hvc1.1.6.L120.B0"');
  let preparing = false;
  function play() {
    if (preparing) return;
    const id = ++attempt;
    setScene('playing');
    video.muted = true;
    // The homepage cut starts 62 frames into the film. Keep the cinema master intact.
    if (!video.hasAttribute('src')) {
      video.src = compatible ? movie('home-opening') + '?v=19' : 'assets/hevc/home-opening.mp4';
      if (!document.hidden && CLY.bufferPreview(video, () => {
        if (id !== attempt) return;
        preparing = false;
        if (scene === 'playing' && visible && !document.hidden) play();
      })) { preparing = true; return; }
    } else if (video.error) video.load();
    if (document.hidden) return;
    video.play().catch(error => {
      if (id !== attempt || scene !== 'playing') return;
      setScene(error.name === 'NotAllowedError' ? 'blocked' : 'failed');
    });
  }
  // The browser may initially suspend preloading after just half a second.
  // If actual playback runs dry, let it build a reserve before resuming.
  let cancelRecovery = () => {};
  video.addEventListener('waiting', () => {
    if (preparing || video.paused || video.currentTime < .05 || video.seeking ||
        scene !== 'playing' || document.hidden || !visible || !Number.isFinite(video.duration)) return;
    const id = attempt;
    const left = video.duration - video.currentTime;
    const ratio = CLY.linkSpeed() / (compatible ? 4.85 : 3.75);
    const target = Math.min(left - .05, Math.max(1.75, left * (1 - ratio) + 1.95));
    if (target <= .1) return;
    preparing = true;
    video.pause();
    const timer = setTimeout(resume, 8500);
    function clear() {
      clearTimeout(timer);
      video.removeEventListener('progress', progress);
      video.removeEventListener('error', clear);
      cancelRecovery = () => {};
      preparing = false;
    }
    function resume() {
      clear();
      if (attempt === id && scene === 'playing' && visible && !document.hidden && !video.error) play();
    }
    function progress() {
      if (video.buffered.length && video.buffered.end(0) >= video.currentTime + target) resume();
    }
    cancelRecovery = clear;
    video.addEventListener('progress', progress);
    video.addEventListener('error', clear);
  });
  function startIntro() {
    badge?.hide();
    stopPlayback();
    if (!video.poster) video.poster = 'assets/home-opening.webp';
    if (video.readyState) video.currentTime = 0;
    if (reduced()) setScene('blocked');
    else play();
  }
  // Keep the WebGL bundle off the opening video's critical request path.
  let badgeLoading = false;
  function getBadge(animate = false) {
    if (badge) return badge;
    loadImages(peek);
    if (window.createBadge) {
      badge = window.createBadge(host, [
        src('01_首页_工牌_01_正面'), 'assets/badge-back.webp', src('01_首页_工牌_03_挂绳')
      ]);
      return badge;
    }
    if (badgeLoading) return;
    badgeLoading = true;
    const script = document.createElement('script');
    script.src = 'badge.js?v=long-14.1';
    script.fetchPriority = animate ? 'high' : 'low';
    script.onload = () => {
      badgeLoading = false;
      if (!visible || document.hidden || scene === 'off') return;
      const card = getBadge();
      if (scene === 'card' || scene === 'reveal') card?.show(scene === 'reveal');
    };
    script.onerror = () => {
      badgeLoading = false;
      script.remove();
      if (!host.dataset.retried && visible) {
        host.dataset.retried = 'true';
        setTimeout(()=>{ if (visible && !document.hidden) syncVisibility(); },1000);
      }
    };
    document.head.append(script);
  }
  // Decode the two faces and prepare the local 3D scene before the first drop.
  video.addEventListener('playing', () => {
    const prepare = () => { if (scene === 'playing' && !document.hidden) getBadge(); };
    // Let the opening build a buffer before fetching the interactive card.
    setTimeout(() => {
      if (window.requestIdleCallback) requestIdleCallback(prepare,{timeout:1200});
      else requestAnimationFrame(prepare);
    }, 15500);
  }, {once: true});
  function enterCard(animate) {
    stopPlayback();
    if (!animate || reduced()) {
      setScene('card');
      if (visible && !document.hidden && host.hidden) getBadge()?.show(false);
      return;
    }
    // Keep the text fixed and reveal its dark version with the expanding white surface.
    underlay = content.cloneNode(true);
    underlay.inert = true;
    opening.append(underlay);
    setScene('reveal');
    getBadge(true)?.show(true);
  }
  function finishReveal(event) {
    if (event.animationName !== 'spread' || scene !== 'reveal') return;
    setScene('card');
    syncVisibility();
  }
  content.addEventListener('animationend', finishReveal);
  content.addEventListener('animationcancel', finishReveal);
  video.addEventListener('ended', () => {
    if (scene === 'playing' && video.ended) enterCard(true);
  });
  video.addEventListener('error', () => {
    preparing = false;
    if (scene !== 'playing') return;
    if (!compatible) {
      compatible = true;
      video.removeAttribute('src');
      play();
    } else setScene('failed');
  });
  playButton.onclick = play;
  dropButton.onclick = event => {
    enterCard(true);
    if (!event.detail) host.querySelector('.id-card')?.focus({preventScroll: true});
  };

  function syncVisibility() {
    if (scene === 'off') return;
    if (!visible || document.hidden) {
      if (scene === 'playing') {
        stopPlayback();
        if (!visible && !document.hidden && scrollY>0) setScene('card');
      }
      badge?.hide();
    } else if (scene === 'playing' && video.paused && !video.ended) {
      play();
    } else if (scene === 'card' && host.hidden) {
      getBadge()?.show(false);
    }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncVisibility();
  }).observe(hero);
  document.addEventListener('visibilitychange', syncVisibility);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', e => {
    if (e.matches && scene === 'playing') {
      stopPlayback();
      setScene('blocked');
    }
  });
  // The video and badge share one viewport. Consume only the gesture that
  // changes the opening scene. Once on the badge, downward scroll is native.
  const home = document.getElementById('home');
  const topbar = document.getElementById('topbar');
  const atTop = () => scene !== 'off' && !home.inert && scrollY <= 1;
  const isIntro = () => hero.classList.contains('play-intro');
  function switchOpening(direction) {
    if (direction > 0 && isIntro()) enterCard(true);
    else if (direction < 0 && !isIntro()) startIntro();
  }
  // The same wheel gesture detector drives the opening and the four tracks.
  const canSwitch = direction => atTop() && (direction > 0 ? isIntro() : !isIntro());
  let finger;
  function onTouchStart(event) {
    finger = null;
    if (!atTop() || event.touches.length !== 1 || event.target.closest('.id-card,[data-inner-scroll]')) return;
    const point = event.touches[0];
    finger = {x:point.clientX, y:point.clientY, consumed:false};
  }
  function onTouchMove(event) {
    if (!finger || event.defaultPrevented || !event.cancelable) return;
    if (event.touches.length !== 1 || !atTop()) { finger = null; return; }
    if (finger.consumed) { event.preventDefault(); return; }
    const point = event.touches[0], dy = finger.y - point.clientY;
    if (!dy || Math.abs(point.clientX - finger.x) > Math.abs(dy)) return;
    if (dy > 0 && scene === 'card' || dy < 0 && isIntro()) { finger = null; return; }
    event.preventDefault();
    if (Math.abs(dy) < 8) return;
    finger.consumed = true;
    switchOpening(Math.sign(dy));
  }
  const endTouch = () => { finger = null; };
  for (const area of [home,topbar]) {
    area.addEventListener('touchstart',onTouchStart,{passive:true});
    area.addEventListener('touchmove',onTouchMove,{passive:false});
    area.addEventListener('touchend',endTouch,{passive:true});
    area.addEventListener('touchcancel',endTouch,{passive:true});
  }
  addEventListener('keydown', event => {
    if (!atTop() || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest('input,textarea,select,[contenteditable],[data-inner-scroll]')) return;
    if (event.key === ' ' && event.target.closest('button,[role=button]')) return;
    const direction = {PageUp:-1,ArrowUp:-1,PageDown:1,ArrowDown:1,' ':event.shiftKey?-1:1}[event.key];
    if (!direction) return;
    if (!event.repeat && (direction > 0 && scene === 'card' || direction < 0 && isIntro())) return;
    event.preventDefault();
    if (!event.repeat) switchOpening(direction);
  });

  document.addEventListener('routechange', ({detail: {route, saved}}) => {
    finger = null;
    if (document.body.dataset.page !== 'home') {
      stopPlayback();
      badge?.hide();
      setScene('off');
      return;
    }
    if (route === 'projects' || route === 'contact') loadImages(document.getElementById(route));
    measure();
    const firstVisit = !visited && route === 'home' && !saved;
    visited = true;
    const leftDuringVideo = saved?.y <= 1 && ['playing','blocked','failed'].includes(saved.scene);
    if (firstVisit || leftDuringVideo) startIntro();
    else enterCard(false);
  });
  CLY.home = {canSwitch, switchOpening, get scene(){return scene;}};
})();
