(() => {
  'use strict';
  const links = [
    ['brand', 'anime', '动漫美术', 'ANIME ART'],
    ['anime', 'ai', 'AI 工作流', 'AI WORKFLOW'],
    ['ai', 'cinema', '原创视频', 'ORIGINAL FILMS'],
    ['cinema', 'home', '返回首页', 'BACK HOME']
  ];
  const grid = '<span class="br-matrix" aria-hidden="true">' + '<i></i>'.repeat(9) + '</span>';
  const star = CLY.star('aa-star');
  const endings = [];
  links.forEach(([from,to,title,english],i) => {
    const home = to === 'home';
    const link = document.createElement('a');
    link.className = 'project-link';
    link.id = 'after-' + from;
    link.href = '#' + to;
    link.setAttribute('aria-label',home ? title : '下一个项目，' + title);
    const label = home ? '原创视频' : '下一个项目';
    link.innerHTML = `
      <span class="project-sheet"><span class="project-link-inner">
        <span class="project-link-title">
          <span class="project-link-kicker">${grid}${label}<span><b>0${home ? 4 : i+2}</b> / 04</span></span>
          <strong>${title}${star}</strong>
          <span lang="en">${english}</span>
        </span>
        <span class="project-link-action" aria-hidden="true">
          <span>${home ? '重新浏览' : '继续下滑'}</span>
          <svg class="project-link-arrow" viewBox="0 0 132 132" fill="none">
            <circle cx="66" cy="66" r="66" fill="currentColor"/>
            <path d="M66 34v64M37 69l29 29 29-29" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </span></span>`;
    document.getElementById(from).after(link);
    if (home) return;
    endings.push(link);
    link.addEventListener('click',event=>{
      if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || !event.detail) return;
      event.preventDefault();
      play({turn:link, direction:1},()=>CLY.go(to));
    });
  });

  const work = document.getElementById('work');
  const bar = document.getElementById('topbar');
  const root = document.documentElement;
  let animation = null;
  const available = () => !work.hidden && !work.inert && !document.fullscreenElement &&
    !document.querySelector('dialog[open]');

  // Use physical positions, including when arriving from below. The same
  // wheel stream that lands on the white page cannot start the reveal.
  function stop(dy) {
    if (!available()) return null;
    const nav = bar.getBoundingClientRect().bottom;
    const direction = Math.sign(dy);
    for (let i=0; i<endings.length; i++) {
      const turn = endings[direction>0 ? i : endings.length-1-i];
      const box = turn.getBoundingClientRect();
      const from = direction>0 ? box.top : box.bottom;
      const to = direction>0 ? box.bottom : box.top;
      if ((to-nav)*direction <= 1) continue;
      const entry = (from-nav)*direction > 1;
      return {y:Math.round(scrollY+(entry ? from : to)-nav), direction,
        entry, boundary:true, turn:entry ? null : turn};
    }
    return null;
  }

  // Scroll gestures retain the current history entry. Explicit links use
  // the normal router so Back restores the precise pre-click position.
  function play(target, change) {
    if (animation) return;
    const {turn,direction,y} = target;
    const commit = change || (() => {
      window.scrollTo(0,y);
      if (turn === document.activeElement || turn.nextElementSibling === document.activeElement) {
        const focus = direction>0 ? turn.nextElementSibling : turn;
        if (focus!==turn) focus.tabIndex = -1;
        focus.focus({preventScroll:true});
      }
    });
    if (CLY.reduced() || !document.startViewTransition) return commit();
    const effect = direction>0 ? 'project-lift' : 'project-return';
    root.classList.add(effect);
    const transition = animation = document.startViewTransition(commit);
    transition.finished.finally(()=>{
      root.classList.remove(effect);
      animation = null;
    });
  }
  function near(margin) {
    if (work.hidden) return false;
    const nav = bar.getBoundingClientRect().bottom;
    return endings.some(link=>{
      const box = link.getBoundingClientRect();
      return box.top-nav <= margin && box.bottom-nav >= -margin;
    });
  }
  CLY.turns = {stop,play,near,get active(){return !!animation}};
  addEventListener('resize',()=>animation?.skipTransition());
  addEventListener('popstate',()=>animation?.skipTransition());

  // Page and arrow keys first stop at the same boundary. Keep native
  // scrolling and shortcuts inside the work's independent readers.
  document.addEventListener('keydown',event=>{
    if (!available() || event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey ||
        event.target.closest('input,textarea,select,button,[contenteditable],[data-inner-scroll],.aa-wiki-page')) return;
    const direction = {ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1,' ':event.shiftKey?-1:1}[event.key];
    if (!direction) return;
    if (animation) { event.preventDefault(); return; }
    const target = stop(direction);
    if (!target) return;
    const step = event.key.startsWith('Arrow') ? 40 : innerHeight-bar.offsetHeight;
    if (target.entry && Math.abs(target.y-scrollY)>step+1) return;
    event.preventDefault();
    if (target.entry || !event.repeat) window.scrollTo(0,target.y);
  });

  // Let a touch fling travel normally up to the first boundary. A fresh
  // vertical swipe on that boundary plays the same single transition.
  let swipe;
  document.addEventListener('touchstart',event=>{
    swipe = null;
    if (!available() || event.touches.length!==1 ||
        event.target.closest('[data-inner-scroll],.aa-wiki-page,dialog')) return;
    const {clientX:x,clientY:y} = event.touches[0];
    swipe = {x,y,start:scrollY,up:stop(-1),down:stop(1),touching:true};
  },{passive:true});
  document.addEventListener('touchmove',event=>{
    if (!swipe || event.touches.length!==1) { swipe = null; return; }
    if (swipe.taken || animation) {
      if (event.cancelable) event.preventDefault();
      return;
    }
    const point = event.touches[0], dy = swipe.y-point.clientY;
    if (!dy || Math.abs(dy)<Math.abs(swipe.x-point.clientX)) return;
    const target = dy>0 ? swipe.down : swipe.up;
    if (!target || !event.cancelable) return;
    // During the last part of the approach, stop under the finger without
    // exposing even a strip of the following page on every touchmove.
    if (target.entry) {
      if (Math.abs(target.y-swipe.start)>innerHeight) return;
      event.preventDefault();
      const reached = Math.abs(dy)>=Math.abs(target.y-swipe.start);
      window.scrollTo(0,reached ? target.y : swipe.start+dy);
      swipe.taken = reached;
      return;
    }
    event.preventDefault();
    if (Math.abs(dy)<10) return;
    swipe.taken = true;
    play(target);
  },{passive:false});
  addEventListener('scroll',()=>{
    if (!swipe || swipe.taken || animation) return;
    const target = scrollY>swipe.start ? swipe.down : swipe.up;
    if (target?.entry && (scrollY-target.y)*target.direction>0) window.scrollTo(0,target.y);
  },{passive:true});
  const clearSwipe = () => {swipe=null};
  document.addEventListener('touchend',()=>{if (swipe) swipe.touching=false},{passive:true});
  document.addEventListener('scrollend',()=>{if (!swipe?.touching) clearSwipe()});
  for (const type of ['touchcancel','routechange','keydown','wheel','pointerdown'])
    document.addEventListener(type,clearSwipe,{passive:true});
})();
