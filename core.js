(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = $('#topbar');
  // Both entry documents share one navigation tree and the same route state.
  header.innerHTML = `
  <a href="#home" class="wordmark" aria-label="Liyuan 首页"><img src="assets/mark.svg" alt="" width="30" height="31"><span>Liyuan</span></a>
  <nav aria-label="作品栏目">
    <a id="overview-return" href="#projects">项目入口</a><a href="#brand">运营视觉与品牌</a><a href="#anime">动漫美术</a><a href="#ai">AI 工作流</a>
  </nav>
  <a href="#contact" class="reach"><svg viewBox="0 0 28 22" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M2 2H26V20H2ZM2 3L14 12L26 3"/></svg>Contact Me</a>
  <button id="menu" aria-controls="directory" aria-expanded="false" aria-label="打开目录"><i></i><i></i></button>`;
  const navHeight = () => header.getBoundingClientRect().height;
  const escape = x => String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  const file = (data,w) => 'assets/'+data[2]+'-'+(w || data[0])+'.'+data[3];
  function meta(key) {
    const data = window.CLYAssets[key];
    if (!data) throw new Error('Missing image: '+key);
    return data;
  }
  const src = key => file(meta(key));
  function img(key,alt='',sizes='100vw',cls='') {
    const data = meta(key);
    const variants=data[4].length>1?' srcset="'+data[4].map(w=>file(data,w)+' '+w+'w').join(', ')+'" sizes="'+escape(sizes)+'"':'';
    const priority=/^(02_运营_01|01_首页)/.test(key)?'':' fetchpriority="low"';
    return '<img'+priority+' class="'+escape(cls)+'" loading="lazy" decoding="async" draggable="false" alt="'+escape(alt)+'" width="'+data[0]+'" height="'+data[1]+'" src="'+file(data)+'"'+variants+'>';
  }
  const movie=key=>'assets/'+key+'.mp4';
  // Count overlapping requests once, and ignore browser cache hits.
  function linkSpeed() {
    const rows=[...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')].filter(r=>
      r.transferSize>1000 && r.responseStart && r.responseEnd>r.responseStart &&
      r.name.startsWith(location.origin+'/') && r.responseEnd>performance.now()-20000
    ).sort((a,b)=>a.responseStart-b.responseStart);
    let bytes=0,ms=0,end=0;
    for (const r of rows) {
      ms+=Math.max(0,r.responseEnd-Math.max(end,r.responseStart));
      end=Math.max(end,r.responseEnd);
      bytes+=r.transferSize;
    }
    return bytes>90000 && ms>200 ? bytes*.008/ms : Infinity;
  }
  // On slow links, build a short buffer before autoplay. Never substitute a smaller frame.
  const rates={'home-opening':4.85,dream:2.65,M18:3.8,zhumo:3.4,M14:3.9,M20:3.95,M23:3.0,M25:4.1,M26:2.9};
  function bufferPreview(v,resume) {
    const key=v.src.split('/').pop().split('.')[0];
    const speed=linkSpeed(), rate=rates[key];
    if (!rate || speed>rate*1.18 || v.currentTime>0 || v.error) return false;
    const source=v.src;
    const isIntro=key==='home-opening';
    let done=false;
    const events=['progress','loadeddata','canplaythrough','play','error','abort','seeking'];
    function finish(event) {
      if(done) return;
      v.removeEventListener('suspend',check);
      done=true;
      clearTimeout(timeout);
      for(const type of events)v.removeEventListener(type,check);
      if(source===v.src && v.isConnected && v.paused && !v.error && !['play','abort','seeking'].includes(event?.type)) resume();
    }
    function check(event) {
      if (['play','abort','seeking','error'].includes(event.type)) return finish(event);
      if (event?.type==='suspend' && v.readyState>=2) return finish(event);
      if(!v.buffered.length || !Number.isFinite(v.duration))return;
      const goal=Math.min(v.duration-.08,Math.max(.9,1.2+v.duration*(1-speed/(rate*1.12))));
      if (v.buffered.end(0)>=goal) finish(event);
    }
    // Start promptly if the browser suspends preloading instead of filling the buffer.
    const timeout=setTimeout(finish,Math.min(isIntro ? 3400 : 10000,Math.max(2200,9500*(rate/speed-.6))));
    v.addEventListener('suspend',check,{once:true});
    for(const type of events)v.addEventListener(type,check);
    v.preload='auto';
    return true;
  }
  // A long page can stay open while the loopback server is restarted.
  // Failed lazy images do not retry on their own when they re-enter the viewport.
  const retryImages=document.createElement('button');
  retryImages.type='button';
  retryImages.id='retry-images';
  retryImages.hidden=true;
  retryImages.textContent='部分图片未加载，点击重试';
  document.body.append(retryImages);
  let imageTimer=0;
  const brokenImages=()=>[...document.querySelectorAll('img[data-load-error][src]')];
  function updateRetries() {
    const failed=brokenImages();
    retryImages.hidden=!failed.some(el=>+el.dataset.loadError>=3 && el.getClientRects().length);
    if (document.hidden || imageTimer || !failed.length) return;
    const attempts=Math.min(...failed.map(el=>+el.dataset.loadError));
    imageTimer=setTimeout(reloadImages,Math.min(12000,500*2**(attempts-1)));
  }
  function reloadImages() {
    clearTimeout(imageTimer);
    imageTimer=0;
    if (document.hidden) return;
    for (const image of brokenImages()) {
      // Reassign the source without discarding the responsive candidate list.
      if (image.complete && !image.naturalWidth) image.src=image.getAttribute('src');
    }
  }
  document.addEventListener('error',({target})=>{
    if (!(target instanceof HTMLImageElement) || !target.getAttribute('src')) return;
    target.dataset.loadError=String(Number(target.dataset.loadError||0)+1);
    updateRetries();
  },true);
  document.addEventListener('load',({target})=>{
    if (!(target instanceof HTMLImageElement) || !target.hasAttribute('data-load-error')) return;
    delete target.dataset.loadError;
    updateRetries();
  },true);
  retryImages.onclick=reloadImages;
  window.addEventListener('online',reloadImages);
  document.addEventListener('visibilitychange',reloadImages);
  document.addEventListener('routechange',updateRetries);
  // The small inset leaves all eight square tips inside the viewBox at any angle.
  const star = cls => `<svg class="${cls}" viewBox="-25 -25 50 50" aria-hidden="true"><path d="M0-24V24M-24 0H24M-17-17L17 17M-17 17L17-17" fill="none" stroke="currentColor" stroke-width="9"/></svg>`;
  const workRoutes=['brand','anime','ai'];
  function addEndCards(){
    const grid='<span class="br-matrix" aria-hidden="true">'+'<i></i>'.repeat(9)+'</span>';
    workRoutes.forEach((id,index)=>{
      const title=header.querySelector('nav a[href="#'+id+'"]').textContent;
      const card=document.createElement('footer');
      card.className='column-end';
      card.innerHTML=`<div>
        <div class="end-index">${grid}栏目结束 <span><b>0${index+1}</b> / 0${workRoutes.length}</span></div>
        <strong>${title}${star('aa-star')}</strong>
      </div>
      <span class="end-note">用顶部导航切换栏目，或从右侧目录回看作品。</span>`;
      document.getElementById(id).append(card);
    });
  }
  const homeRoutes=['home','resume','projects','contact'];
  // Deep links use the same document and history stack as the main links.
  const details=new Map([
    ['characters','.br-characters'],['popups','.br-pop'],['ott','.br-ott'],
    ['miaoya','.br-mi'],
    ['posters','.aa-posters'],['delivery','.aa-delivery .aa-split'],['stills','.aa-stills'],
    ['stages','.aa-stage'],['skills','.aa-library'],['wiki','.aa-wiki']
  ]);
  const workRoute=r=>details.has(r) || workRoutes.includes(r);
  const valid=r=>homeRoutes.includes(r)||workRoute(r)||/^film\/[123]$/.test(r);
  function routeName() {
    const route=location.hash.slice(1);
    // Old bookmarks now open the homepage where the three shorts live.
    if(route==='cinema'||route==='after-cinema'){
      history.replaceState(history.state,'','#projects');
      return 'projects';
    }
    return valid(route)?route:'home';
  }
  const pageName=r=>workRoute(r)?'work':homeRoutes.includes(r)?'home':'film';
  const locations = new Map();
  let key=0, serial=0, current, lastFocus;
  let navFrame=0;
  const drawer=$('#directory'), menu=$('#menu'), veil=$('#veil'), light=$('#lightbox');
  // Sticky distance is local to one component. Native page position is the only
  // timeline, including touch momentum, keyboard scrolling and reverse travel.
  const controllers = [];
  const coarse = matchMedia('(pointer: coarse)');
  const lowMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function sequence(panel, {track, count, render, touch=false}) {
    if (!track) {
      track = document.createElement('div');
      panel.before(track);
      track.append(panel);
    }
    track.classList.add('scene-track');
    panel.classList.add('scene-panel');
    let index = 0, pitch = 0, offset = 0, paint = true;
    const clamp = n => Math.max(0, Math.min(count - 1, n));
    function commit(i) {
      if (!paint && i === index) return;
      paint = false;
      index = i;
      render(i);
    }
    const progress = () => (offset - track.getBoundingClientRect().top) / pitch;
    const control = {
      panel,
      get index(){ return index },
      start(){ return pitch ? scrollY - pitch * progress() : null },
      inRange() {
        if (!pitch) return true;
        const pos = progress() * pitch;
        return pos >= -1 && pos <= pitch * (count - 1) + 1;
      },
      wheelStop(dy) {
        if (!pitch || !track.isConnected) return null;
        const first = Math.round(control.start());
        const last = first + pitch * (count - 1);
        // Arriving at the panel consumes a gesture of its own, even though
        // its first (or last) picture was already visible on the approach.
        if (scrollY < first - 1) return dy > 0 ? {y:first, entry:true, panel} : null;
        if (scrollY > last + 1) return dy < 0 ? {y:last, entry:true, panel} : null;
        const next = Math.round((scrollY - first) / pitch) + Math.sign(dy);
        return next === clamp(next) ? {y:first + next * pitch, entry:false, panel} : null;
      },
      layout() {
        const h = panel.getBoundingClientRect().height;
        if (!h) { pitch = 0; paint = true; return; }
        const nav = navHeight(), available = innerHeight - nav;
        const pin = !reduced() && (touch || (!coarse.matches && innerWidth > 760))
          && h <= available + 1 && available >= 270;
        // Leave about half a viewport of reading distance between stops.
        pitch = pin ? Math.round(Math.max(300, Math.min(540, available * .46))) : 0;
        const space = Math.max(0, available - h);
        const top = nav + space / 2;
        offset = top - (parseFloat(getComputedStyle(panel).marginTop) || 0);
        track.classList.toggle('scene-pinned', pin);
        track.style.setProperty('--travel', pitch * (count - 1) + 'px');
        track.style.setProperty('--pin-top', top + 'px');
      },
      update(margin) {
        if (!pitch || !track.isConnected) return false;
        const pos = progress();
        commit(clamp(Math.round(pos)));
        return pos*pitch >= -margin && (pos-count+1)*pitch <= margin;
      },
      select(i) {
        if (!Number.isInteger(i) || i < 0 || i >= count) return false;
        resetWheel();
        if (pitch) {
          // A click and the next scroll share the very same physical location.
          const pos = progress();
          if (clamp(Math.round(pos)) !== i) window.scrollBy(0, (i - pos) * pitch);
        }
        commit(i);
        return true;
      }
    };
    controllers.push(control);
    return control;
  }
  // A wheel stream owns at most one stop, including the first/last stop
  // on entry. Keep the position itself native for touch, keys and history.
  let push;
  function resetWheel() { push = null; }
  function wheelPixels(event) {
    return event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
  }
  // A wheel notch may have a small or accelerated pixel delta even when its
  // legacy tick count is constant. A precision swipe can also hit 120 once,
  // so use this only alongside cadence and the history of this push.
  function tickHint(event) {
    if (event.momentum || event.deltaX) return false;
    if (event.deltaMode) return true;
    const units = Math.abs(event.wheelDeltaY);
    return units > 0 && (units % 120 === 0 || (units * devicePixelRatio) % 120 === 0)
      && Math.abs(units - 3 * Math.abs(event.deltaY)) > 1;
  }
  function rememberPush(event, dy) {
    const now = event.timeStamp, amount = Math.abs(dy);
    push = {
      start:now, last:now, direction:Math.sign(dy), amount, peak:amount,
      momentum:!!event.momentum, tick:tickHint(event), distance:0, uniform:true, weak:0, rising:0,
      windowStart:now, sum:amount, samples:1, mean:Infinity
    };
  }
  function updatePush(event, dy) {
    if (!push) return false;
    const now = event.timeStamp, gap = now - push.last;
    const amount = Math.abs(dy), prev = push.amount;
    // On macOS Chrome exposes the OS momentum flag. It is authoritative:
    // coalesced inertia can accelerate, come in late or change axis.
    if (event.momentum) {
      push.momentum = true;
      push.last = now;
      return true;
    }
    // Decoding the first image can delay even the second sample of a fling.
    // Don't use the rolling sample count here: it resets every 380ms.
    const falling = push.last > push.start || (push.panel && prev >= 300);
    const delayedFall = gap < 340 && falling && prev > 32 && amount < prev * .8;
    if (push.momentum || (gap > 150 && !delayedFall) || event.deltaMode !== 0) return false;
    if (Math.sign(dy) !== push.direction) return false;
    push.reverse = 0;

    // A smaller lead-in can precede the notch that lands on a panel. A
    // repeated full-strength detent at the peak can then take the next step.
    // Do not split flat tails, which are weaker than the original peak.
    if (push.entry && !push.uniform && push.tick && tickHint(event) &&
        amount === prev && amount === push.peak && amount >= 20 && gap >= 35) return false;
    // A notch landing on the first/last frame is still a notch. Decide
    // before merging a second sample, including at the home opening.
    if ((push.panel || push.reading || push.boundary) && push.uniform && !event.deltaX) {
      const ticks = push.tick && tickHint(event);
      if (amount === prev && ((ticks && (amount >= 5 || gap >= 26)) ||
          (amount >= 32 && gap >= 24 && Math.abs(event.wheelDeltaY) !== amount * 3) ||
          (amount >= 20 && amount % 20 === 0 && gap >= 40))) return false;
      // Near entry require spaced, comparable pulses. A steep ramp or a
      // decaying fling must still consume only its original stop.
      const high = Math.max(amount,prev), low = Math.min(amount,prev);
      if (ticks && high <= 240 && (push.entry
          ? gap >= 60 && low >= 20 && high <= low * 1.65
          : gap >= (low >= 20 ? 40 : 65) && high <= low * 2.5)) return false;
    }

    // Unmarked streams: neither a single valley nor a flat, quantized
    // tail is a second swipe. Require several weak samples before accepting
    // a new impulse, or a sustained rise out of the tail.
    push.uniform &&= amount === prev;
    if (push.stopped || push.reading) {
      if (push.weak >= 4) {
        push.rising = amount > prev ? push.rising + 1 : 0;
        const impulse = prev <= 4 && amount >= 48 && (gap >= 25 || now - push.start >= 200);
        if (impulse) return false;
        if (push.rising >= 3 && amount >= 10) {
          // Several rising samples after decay identify another swipe.
          // Retain that evidence when handing it a fresh stop.
          rememberPush(event,dy);
          push.uniform = push.tick = false;
          return true;
        }
      }
      if (amount <= Math.min(16,push.peak*.22)) push.weak++;
      else if (!push.rising) push.weak = 0;

      // Repeated detents at full strength remain usable without a pause.
      // Never infer a tick from equal 1–3px samples following a fling.
      const age = now - push.start;
      if (push.uniform && amount >= 5 &&
          ((amount >= 8 && gap >= 75) || (push.samples >= 2 && age >= 175))) return false;

      // A continuous, non-fading input must also make progress. Compare
      // windows, not a single late uptick in a long deceleration.
      push.sum += amount;
      push.samples++;
      if (now - push.windowStart >= 380) {
        const mean = push.sum / push.samples;
        // Even very gentle continuous motion must eventually progress. Only
        // consider this escape for a level stream, never on a timer alone.
        const sustained = mean >= 4 || age >= 1900;
        if (sustained && mean >= push.mean * .85) return false;
        push.mean = mean;
        push.windowStart = now;
        push.sum = push.samples = 0;
      }
    }
    push.last = now;
    push.amount = amount;
    push.peak = Math.max(push.peak,amount);
    return true;
  }

  function canRead(el,dy) {
    return dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 1;
  }
  function wheelTarget(dy) {
    let stop = null;
    for (const controller of controllers) {
      const target = controller.wheelStop(dy);
      if (target && (!stop || Math.abs(target.y-scrollY) < Math.abs(stop.y-scrollY))) stop = target;
    }
    return stop;
  }
  function onWheel(event) {
    if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || light.open || !drawer.inert || document.fullscreenElement ||
        document.documentElement.classList.contains('cm-lock') || !event.deltaY) return;
    let dy = wheelPixels(event);
    const direction = Math.sign(dy);
    // A scrollbar drag, restored position or native scroll may have already
    // left the stop. Its gesture cannot hold a different part of the page.
    if (push?.heldY != null && Math.abs(scrollY-push.heldY)>1) resetWheel();
    const diagonal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    // Do not let a sideways sample leak vertical pixels through a stop or
    // break up a vertical gesture. Horizontal galleries handle their own input.
    if (diagonal && push && (event.momentum || event.timeStamp - push.last <= 150)) {
      push.last = event.timeStamp;
      if (event.momentum) push.momentum = true;
      event.preventDefault();
      return;
    }
    // A small opposite pulse in a burst of detents must not undo a full
    // step. Accumulate a genuine slow reversal and let a full one act now.
    if (push?.stopped && !push.momentum && !event.momentum && direction !== push.direction &&
        event.timeStamp - push.last < (push.panel && push.tick ? 150 : 100)) {
      const threshold = push.panel && push.tick && push.uniform
        ? Math.min(push.amount,Math.max(10,Math.min(40,push.amount*.4))) : 10;
      push.reverse = (push.reverse || 0) + dy;
      if (Math.abs(push.reverse) < threshold) {
        event.preventDefault();
        return;
      }
      dy = push.reverse;
    }
    if (!updatePush(event,dy)) resetWheel();
    if (push && (push.stopped || push.direction !== direction)) {
      event.preventDefault();
      return;
    }

    const hit = document.elementFromPoint(event.clientX,event.clientY) || event.target;
    const reading = hit.closest('[data-inner-scroll],.aa-wiki-page');
    const opening = CLY.home?.canSwitch(direction);
    const stop = opening ? {y:0} : wheelTarget(dy);
    if (diagonal) {
      if (opening || (stop && (!stop.entry || Math.abs(stop.y-scrollY) <= Math.max(innerHeight,Math.abs(dy)))))
        event.preventDefault();
      return;
    }
    // Keep a document swipe in its original scroller through the inertial tail.
    // A fresh push at an edge can then advance the panel or leave it normally.
    if (push?.reading || (reading && !push?.approach && canRead(reading,dy))) {
      if (!push?.reading && reading && !reading.closest('.scene-pinned')) return resetWheel();
      event.preventDefault();
      if (!push?.reading) {
        if (!push) rememberPush(event,dy);
        push.reading = reading;
        push.heldY = scrollY;
        push.remaining = Infinity;
        push.top = reading.scrollTop;
      }
      const scroller = push.reading;
      const step = Math.min(push.remaining,Math.abs(dy));
      push.remaining -= step;
      push.top += direction * step;
      scroller.scrollTop = push.top;
      push.stopped = !push.remaining || !canRead(scroller,dy);
      return;
    }

    const distance = stop ? Math.abs(stop.y - scrollY) : Infinity;
    if (!stop || (stop.entry && distance > Math.abs(dy) + 1)) {
      // Chrome may make the rest of a physical gesture non-cancelable if
      // its first sample goes native. On approach, pass precise input through
      // 1:1 from the first pixel so the crossing can still stop at the edge.
      // A trackpad delta can coincide with a detent. Near the edge keep
      // all pixel input cancelable, even on that ambiguous first sample.
      const precise = push?.approach || Math.abs(dy) < 40 || event.deltaX ||
        Math.abs(event.wheelDeltaY) % 120 || event.momentum;
      const approaching = stop && event.deltaMode === 0 &&
        (distance <= 300 || (precise && distance <= innerHeight * 2));
      if (approaching) {
        event.preventDefault();
        if (!push) rememberPush(event,dy);
        push.approach = true;
        const intended = scrollY + dy + (push.fraction || 0);
        window.scrollTo(0,intended);
        push.fraction = intended - scrollY;
        return;
      }
      resetWheel();
      if (direction < 0 && scrollY > 1 && scrollY + dy <= 0 && document.body.dataset.page === 'home') {
        rememberPush(event,dy);
        push.stopped = true;
      }
      return;
    }
    event.preventDefault();
    if (!push) rememberPush(event,dy);
    push.distance += Math.abs(dy);
    if (push.distance < 10 && !stop.entry && !push.tick) return;
    push.stopped = true;
    push.panel = stop.panel;
    push.entry = stop.entry;
    push.boundary = opening;
    if (opening) CLY.home.switchOpening(direction);
    else {
      window.scrollTo(0,stop.y);
      push.heldY = scrollY;
      refresh();
    }
  }
  // A non-passive document listener makes even uncancelled wheel events
  // wait for the main thread. Mount it only on approach to an interaction.
  // Ordinary stretches (e.g. check-ins through Miaoya) stay compositor-native.
  let wheelAttached = false;
  function listenForStops(needed) {
    if (needed === wheelAttached) return;
    wheelAttached = needed;
    if (needed) document.addEventListener('wheel',onWheel,{passive:false});
    else {
      document.removeEventListener('wheel',onWheel);
      resetWheel();
    }
  }
  document.addEventListener('pointerdown',resetWheel,{passive:true});
  document.addEventListener('keydown',resetWheel);
  document.addEventListener('touchstart',resetWheel,{passive:true});
  function measure() {
    resetWheel();
    controllers.forEach(c=>c.layout());
    // Gallery restoration must see the updated travel of the OTT scenes above it.
    if (document.body.dataset.page === 'work') CLY.layoutBrand?.();
  }
  function refresh() {
    navFrame=0;
    // Arm before the two-screen precision approach starts. Reuse the
    // geometry read needed for rendering instead of hit-testing every tick.
    const margin = innerHeight * 2 + 320;
    let needed = document.body.dataset.page === 'home' && scrollY <= margin;
    for (const c of controllers) if (c.update(margin)) needed = true;
    listenForStops(needed);
    if(document.body.dataset.page==='home'){
      const box=$('#projects').getBoundingClientRect();
      const middle=(innerHeight+navHeight())/2;
      highlight(box.top<=middle && box.bottom>=middle?'projects':null);
    }
  }
  const reflow=()=>{measure();refresh();};
  addEventListener('resize',reflow);
  coarse.addEventListener('change',reflow);
  lowMotion.addEventListener('change',reflow);
  document.fonts.ready.then(reflow);

  function openDrawer(show) {
    if (show===!drawer.inert) return;
    if (show) lastFocus=document.activeElement;
    drawer.inert=!show;
    drawer.setAttribute('aria-hidden',String(!show));
    menu.setAttribute('aria-expanded',String(show));
    menu.setAttribute('aria-label',show?'关闭目录':'打开目录');
    document.body.classList.toggle('menu-open',show);
    for(const m of document.querySelectorAll('main')) m.inert=show;
    if(show) drawer.querySelector('a').focus({preventScroll:true});
    else (lastFocus||menu).focus({preventScroll:true});
  }
  menu.onclick=()=>openDrawer(drawer.inert);
  veil.onclick=()=>openDrawer(false);
  let highlighted;
  function highlight(active) {
    if(highlighted===active)return;
    highlighted=active;
    for(const a of header.querySelectorAll('nav a')) {
      if(a.hash==='#'+active)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  function savePosition(){
    if(current)locations.set(key,{
      y:scrollY,focus:document.activeElement,scene:CLY.home?.scene,slide:CLY.deck?.selected
    });
  }
  function show(route,restore=false) {
    if(light.open)light.close();
    openDrawer(false);
    current=route;
    const page=pageName(route);
    for(const m of document.querySelectorAll('body>main'))m.hidden=m.id!==page;
    document.body.dataset.page=page;
    const detail=details.get(route);
    const dest=detail ? $(detail) : document.getElementById(page==='film'?'film':route);
    // Only the selected project contributes to the scroll range. Resolve
    // chapter links before measuring sticky panels or restoring history.
    const project=dest.closest('#work > section');
    for(const id of workRoutes) document.getElementById(id).hidden=id!==project?.id;
    highlight(project?.id);
    const saved=restore?locations.get(key):undefined;
    document.dispatchEvent(new CustomEvent('routechange',{detail:{route,restore,saved}}));
    measure();
    const inset=parseFloat(getComputedStyle(dest).scrollMarginTop)||0;
    const start=route==='miaoya' ? scrollY+$('.br-mi-foot').getBoundingClientRect().top-navHeight()-innerHeight*.045
      :detail ? (controllers.find(c=>c.panel===dest)?.start() ??
        scrollY+dest.getBoundingClientRect().top-navHeight()-Math.max(0,(innerHeight-navHeight()-dest.offsetHeight)/2))
      :route==='projects'?CLY.deck.start()
      :route==='contact'?Math.min(document.documentElement.scrollHeight-innerHeight,
        $('#contact .qr-row').getBoundingClientRect().top+scrollY-navHeight()-24)
      :null;
    const y=saved?.y ?? start ?? (dest.getBoundingClientRect().top+scrollY-navHeight()-inset);
    const target=Math.max(0,Math.round(y));
    window.scrollTo(0,target);
    // On mobile the remounted resume can grow before the first paint,
    // leaving the short-film row outside the initial scroll range.
    if(page==='home' && (saved?.focus?.closest('#projects') || route==='projects')){
      const visit=key, initialY=scrollY;
      requestAnimationFrame(()=>{
        if(key!==visit || scrollY!==initialY)return;
        const destination=saved?.y ?? CLY.deck.start();
        if(Math.abs(scrollY-destination)>1)window.scrollTo(0,destination);
      });
    }
    refresh();
    const focus=saved?.focus;
    if(focus?.isConnected&&focus!==document.body&&!focus.closest('[hidden],[inert]'))focus.focus({preventScroll:true});
    else {
      if (!dest.matches('a')) dest.tabIndex=-1;
      dest.focus({preventScroll:true});
    }

  }
  function go(route){
    if(!valid(route))return;
    openDrawer(false);
    savePosition();
    const prev=current;
    key=++serial;
    const fromDeck=pageName(prev)==='home' && pageName(route)!=='home' && !!document.activeElement.closest('#projects')
    history.pushState({key,prev,fromDeck},'','#'+route);
    show(route);
  }
  history.scrollRestoration='manual';
  addEventListener('popstate',e=>{
    savePosition();
    key=e.state?.key??++serial;
    if(e.state?.key==null)history.replaceState({key},'',location.href);
    show(routeName(),true);
  });
  addEventListener('scroll',()=>{ if(!navFrame)navFrame=requestAnimationFrame(refresh); },{passive:true});
  document.addEventListener('click',e=>{
    if (e.defaultPrevented) return;
    const button=e.target.closest('[data-zoom]');
    if(button){zoom(button.dataset.zoom,button.querySelector('img')?.alt||button.getAttribute('aria-label'));return;}
    const a=e.target.closest('a[href^="#"]');
    if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const route=a.hash.slice(1);
    if(valid(route)){e.preventDefault();go(route);}
  });

  addEventListener('keydown',e=>{
    if(!drawer.inert){
      if(e.key==='Escape'){openDrawer(false);e.preventDefault();}
      if(e.key==='Tab'){
        const last=drawer.querySelector('footer a'),first=header.querySelector('.wordmark');
        if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
        else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      }
      return;
    }
  });

  // The same native dialog serves art sheets, film stills and character lineups.
  let z=1, x=0, y=0, distance=0,returnFocus;
  const pointers=new Map(), big=light.querySelector('img'), zoomLabel=$('#zoom-label');
  function draw(){
    const maxX=Math.max(0,(big.clientWidth*z-innerWidth)/2+20);
    const maxY=Math.max(0,(big.clientHeight*z-innerHeight)/2+28);
    x=Math.max(-maxX,Math.min(maxX,x));y=Math.max(-maxY,Math.min(maxY,y));
    big.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';
    zoomLabel.textContent=Math.round(z*100)+'%';
    big.style.cursor=z>1?'grab':'zoom-in';
  }
  function scale(value,cx=innerWidth/2,cy=innerHeight/2){
    const next=Math.min(5,Math.max(1,value));
    x=(x-(cx-innerWidth/2))*next/z+(cx-innerWidth/2);
    y=(y-(cy-innerHeight/2))*next/z+(cy-innerHeight/2);
    z=next;if(z===1)x=y=0;draw();
  }
  function zoom(key,alt='作品大图'){
    returnFocus=document.activeElement;
    const [width,height]=meta(key);big.width=width;big.height=height;big.src=src(key);big.alt=alt;
    light.showModal();document.body.classList.add('zoom-open');
    scale(1);
  }
  light.onclose=()=>{document.body.classList.remove('zoom-open');pointers.clear();big.removeAttribute('src');delete big.dataset.loadError;updateRetries();returnFocus?.focus({preventScroll:true});};
  light.onclick=e=>{
    if(e.target===light||e.target.closest('[data-close]'))light.close();
    if(e.target.closest('[data-plus]'))scale(z*1.35);
    if(e.target.closest('[data-minus]'))scale(z/1.35);
    if(e.target===zoomLabel)scale(1);
  };
  light.onwheel=e=>{e.preventDefault();scale(z*Math.exp(-e.deltaY*.0025),e.clientX,e.clientY);};
  const span=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y);};
  big.onpointerdown=e=>{
    big.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2)distance=span();
  };
  big.onpointermove=e=>{
    const prev=pointers.get(e.pointerId);if(!prev)return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2){const d=span();if(distance)scale(z*d/distance);distance=d;}
    else if(z>1){x+=e.clientX-prev.x;y+=e.clientY-prev.y;draw();}
  };
  big.onpointerup=big.onpointercancel=e=>pointers.delete(e.pointerId);
  big.ondblclick=e=>scale(z===1?2:1,e.clientX,e.clientY);
  light.onkeydown=e=>{if(e.key==='+'||e.key==='=')scale(z*1.35);if(e.key==='-')scale(z/1.35);};
  const returnToDeck=()=>history.state?.fromDeck ? history.back() : go('projects');
  // A direct visit always lands on the project selector. Coming back from a
  // card restores that exact cover, including on a small touchscreen.
  $('#overview-return').addEventListener('click',e=>{
    if(!history.state?.fromDeck||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    returnToDeck();
  });
  window.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||e.repeat||e.defaultPrevented||!drawer.inert||light.open||
       !history.state?.fromDeck||document.fullscreenElement||document.documentElement.classList.contains('cm-lock')||
       document.querySelector('.pe-hint.visible,.aa-menu-list:not([hidden]),.aa-doc:not([hidden]),[data-preview][aria-expanded="true"]'))return;
    e.preventDefault();
    returnToDeck();
  },true);
  window.CLY={linkSpeed,bufferPreview,panelStart:panel=>controllers.find(c=>c.panel===panel)?.start(),returnToDeck,src,img,movie,star,go,sequence,zoom,reduced};
  addEventListener('DOMContentLoaded',()=>{
    addEndCards();
    history.replaceState({key:0},'',location.href);
    show(routeName());

  });
})();
