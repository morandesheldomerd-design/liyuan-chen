(() => {
  'use strict';
  const deck = document.querySelector('#projects .deck');
  const section = deck.closest('#projects');
  const desktop = matchMedia('(min-width:761px) and (any-hover:hover)');
  // Each strip follows its own projects. Keep the wide workflow banner with
  // character artwork on the detail page, never in the AI preview.
  const entries = [
    ['brand','运营','运营视觉与品牌','品牌升级、营销创意与 IP 体系搭建','.br-cover',[
      '02_运营_01_浴缸主视觉','02_运营_02_设定',
      '02_运营_05_太空','02_运营_06_09_快乐寒假','02_运营_06_04_拼图世界',
      '02_运营_06_01_金色许愿树','02_运营_06_02_角色合影','02_运营_06_06_知识就是力量','02_运营_06_08_转盘抽奖',
      '02_运营_08_横移_01','02_运营_08_横移_03','02_运营_08_横移_04','02_运营_08_横移_05',
      ['02_运营_10_海报_03','02_运营_10_海报_04','02_运营_10_海报_05'],
      '02_运营_13_表情_06','02_运营_12_活动主视觉','02_运营_16_横版组合与安全空间',
      ['02_运营_18_应用_02','02_运营_18_应用_04','02_运营_18_应用_05']
    ]],
    ['anime','动漫','动漫','美术风格设定、角色开发与资产制作','.aa-hero',[
      {file:'anime-M18-hd.webp',width:1920,height:832},
      '03_动漫_02_大司命','03_动漫_02_雀神','03_动漫_02_土地','03_动漫_02_财神',
      '03_动漫_03_全员群像','03_动漫_04_神明外卖单封面','03_动漫_05_角色设定',
      '03_动漫_05_阿艳头部四视图','03_动漫_05_阿艳_全身三视图','03_动漫_05_06_全家福',
      '03_动漫_06_静帧_01','03_动漫_06_静帧_02'
    ]],
    ['ai','工作流','AI 工作流','多 Agent 协作与设计流程自动化','.aa-cover',[
      'runtime','stages','repair','skills','documents','knowledge','distill','retrieval','review'
    ].map(key=>({file:'preview-ai-'+key+'.png',width:1200,height:800}))],
    ['cinema','视频','视频短片','原创短片、视觉叙事与镜头语言探索','.cm-lobby',[
      '05_视频_梦境跳跃_美术帧_02','05_视频_梦境跳跃_美术帧_03','05_视频_梦境跳跃_美术帧_04',
      '05_视频_放映厅_美术帧_01','05_视频_放映厅_美术帧_05','05_视频_放映厅_封面_02',
      '05_视频_我敕封神明_美术帧_01','05_视频_我敕封神明_美术帧_02','05_视频_我敕封神明_美术帧_03',
      '05_视频_我敕封神明_美术帧_04','05_视频_放映厅_美术帧_04','05_视频_我敕封神明_美术帧_06',
      '05_视频_逐镜_01_原图','05_视频_逐镜_02_原图','05_视频_放映厅_封面_03',
      '05_视频_逐镜_03_原图','05_视频_借过有妖_美术帧_05','05_视频_借过有妖_美术帧_06'
    ]]
  ];

  function previewFrame(work) {
    // Keep the lettering on tall posters and the full mobile layouts in view.
    if (Array.isArray(work)) return '<span class="preview-series">'+
      work.map(key=>CLY.img(key,'','8vw')).join('')+'</span>';
    if (typeof work==='object') {
      const {file,width,height}=work;
      return `<img src="assets/${file}" width="${width}" height="${height}" loading="lazy" decoding="async" draggable="false" alt="">`;
    }
    if (work==='02_运营_08_横移_04') return CLY.img(work,'','31vw','preview-luck');
    if (work.startsWith('02_运营_06_')) {
      const showTop=/角色合影|知识就是力量|快乐寒假/.test(work);
      return CLY.img(work,'','27vw',showTop?'preview-poster preview-title':'preview-poster');
    }
    if (work==='02_运营_08_横移_01' || work==='02_运营_08_横移_03') return CLY.img(work,'','24vw','preview-mascot');
    const top=work.startsWith('03_动漫_02_') || work==='03_动漫_05_阿艳_全身三视图' || work==='02_运营_12_活动主视觉';
    return CLY.img(work,'','24vw',top?'preview-portrait':'');
  }

  let opening;
  function openProject(event,card,route,target) {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    card.focus({preventScroll:true});
    // Touch, keyboard, older browsers and reduced motion use the native link
    // and existing router immediately, without waiting for a timer.
    if (!desktop.matches || !event.detail || event.pointerType==='touch' || CLY.reduced() || !document.startViewTransition) return;
    const hero = document.querySelector('#'+route+' '+target);
    if (!hero) return;
    event.preventDefault();
    event.stopPropagation();
    if (opening) return;

    const art = card.querySelector('.preview-art');
    const root = document.documentElement;
    const clicked = cards.indexOf(card);
    root.classList.add('preview-opening');
    art.style.viewTransitionName = 'preview-cover';
    hero.style.viewTransitionName = 'preview-cover';
    cards.forEach((sibling,i)=>{
      if (sibling===card) return;
      sibling.style.viewTransitionName = 'preview-other-'+i;
      sibling.style.viewTransitionClass = 'preview-sibling '+(i<clicked?'preview-before':'preview-after');
    });

    const transition = opening = document.startViewTransition(()=>CLY.go(route));
    // Let a wheel event, navigation or a resize finish the visual effect
    // immediately. The browser still processes the input normally.
    const cancel = new AbortController();
    const interrupt = () => transition.skipTransition();
    for (const name of ['wheel','pointerdown','keydown','popstate','resize']) {
      addEventListener(name,interrupt,{passive:true,signal:cancel.signal});
    }
    transition.finished.finally(()=>{
      cancel.abort();
      root.classList.remove('preview-opening');
      art.style.removeProperty('view-transition-name');
      hero.style.removeProperty('view-transition-name');
      cards.forEach(el=>{
        el.style.removeProperty('view-transition-name');
        el.style.removeProperty('view-transition-class');
      });
      opening = null;
    });
  }

  const cards = entries.map(([route,cover,title,summary,hero,works])=>{
    const card = document.createElement('a');
    card.className = 'deck-card';
    card.href = '#'+route;
    card.dataset.id = route;
    card.setAttribute('aria-label','进入'+title+'，'+summary);
    const count = 1+works.length;
    card.innerHTML = '<span class="preview-art" aria-hidden="true">'+
      CLY.img('01_首页_入口_主卡_'+cover,'','(max-width:760px) 45vw, 24vw','is-current')+'</span>'+
      '<span class="copy"><strong>'+title+'</strong><span>'+summary+'</span></span>';
    const art = card.querySelector('.preview-art');
    art.firstElementChild.fetchPriority='low';
    let selected = 0;
    function show(index) {
      selected=index;
      const frame = art.children[index];
      if (!frame || frame.classList.contains('is-current')) return;
      const images=frame.matches('img')?[frame]:[...frame.children];
      if (images.some(img=>!img.complete || !img.naturalWidth)) return;
      art.querySelector('.is-current').classList.remove('is-current');
      frame.classList.add('is-current');
    }
    function prepare() {
      if (!desktop.matches || art.childElementCount>1) return;
      art.insertAdjacentHTML('beforeend',works.map(previewFrame).join('').replaceAll('<img ', '<img fetchpriority="low" '));
      for (const img of art.querySelectorAll('img')) img.addEventListener('load',()=>show(selected),{once:true});
    }
    function browse(event) {
      if (!desktop.matches || event.pointerType==='touch' || opening) return;
      prepare();
      card.classList.add('is-browsing');
      const box=card.getBoundingClientRect();
      const i=Math.floor((event.clientX-box.left)/box.width * count);
      show(Math.max(0,Math.min(count-1,i)));
    }
    function reset() {
      card.classList.remove('is-browsing');
      show(0);
    }
    card.addEventListener('focus',prepare,{once:true});
    reset();
    card.addEventListener('pointerenter', browse);
    card.addEventListener('pointermove', browse);
    // Taking the old view snapshot itself can fire pointerleave. Keep the
    // current artwork until the router hides the deck after that snapshot.
    const leave = () => { if (!opening) reset(); };
    card.addEventListener('pointerleave', leave);
    card.addEventListener('pointercancel', leave);
    card.addEventListener('click',e=>openProject(e,card,route,hero));
    desktop.addEventListener('change',reset);
    document.addEventListener('routechange',reset);
    deck.append(card);
    return card;
  });

  section.addEventListener('keydown',event=>{
    if (event.defaultPrevented || event.metaKey || event.altKey || event.ctrlKey) return;
    const index=cards.indexOf(document.activeElement);
    if (index<0 || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    cards[index+(event.key==='ArrowRight'?1:-1)]?.focus();
  });

  // There is no active card, sticky travel or wheel controller on this grid.
  CLY.deck = {
    start:()=>scrollY+section.getBoundingClientRect().top-document.querySelector('#topbar').getBoundingClientRect().height-20
  };
})();
