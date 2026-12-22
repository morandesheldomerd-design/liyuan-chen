(() => {
  const {img, src, movie, reduced} = window.CLY;
  const root = document.getElementById('brand');
  const get = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const pad = n => String(n).padStart(2,'0');
  const each = (n, fn) => Array.from({length:n}, (_,i) => fn(i+1)).join('');
  const key = name => '02_运营_' + name;
  const art = (name, alt='', size='50vw', cls='') => img(key(name), alt, size, cls);
  const enlarged = (name, label, size, cls='') =>
    `<button type="button" class="${cls}" data-zoom="${key(name)}" aria-label="放大查看${label}">${art(name,label,size)}</button>`;
  const tag = (no=1,label='角色') => `<span class="br-tag"><span>${pad(no)}</span><b>${label}</b></span>`;
  const mark = n => `<span aria-hidden="true" class="br-matrix ${n ? 'br-reverse' : ''}">${each(9,()=>'<i></i>')}</span>`;
  const spark = CLY.star('br-spark');
  // Keep the SVG viewBox on the copy grid. The separate x and advance values
  // compensate for the side bearings in ALT Picaro, so the ink lines up too.
  const display = (text, width, advance, x=0, size=68, baseline=59) => {
    const line = size===60 ? 59 : 68;
    return `<svg class="br-en" lang="en" role="img" aria-label="${text}" viewBox="0 0 ${width} ${line}"><text x="${x}" y="${baseline}" textLength="${advance}" lengthAdjust="spacing" font-size="${size}">${text}</text></svg>`;
  };
  const scenes = [
    ['太空','基于频道低优先级背景，复用Q版IP人物组件打造敏捷设计；通过微观世界风格（放大书籍、学习工具等元素）构建亲子向的童话场景，结合62%的亲子家庭用户画像，强化圆角安全感知。沿用人物组件实现活动视觉一贯性，人力成本降低至初期60%，验证「低成本-高复用-用户心智沉淀」的冷启动模型可行性。'],
    ['学习桌','围绕「微观世界」概念，将学习场景趣味化、童话化，通过缩小视角放大情感细节，激发家长与孩子的共情与互动欲望。以童趣化微观场景唤醒家长童年记忆，同时贴合儿童对「巨人国」式奇幻世界的想象，构建双向情感纽带。通过画面中双角色互动行为，隐喻家庭共同参与的场景体验，强化「陪伴」内核。'],
    ['书架','角色与场景成为「快乐学习」的情感符号。通过角色库复用与场景模板化，2套主视觉产出周期压缩至1.5周。微观世界视觉语言持续应用于季度活动，形成「快TV=家庭趣味学习伙伴」的差异化认知。OTT大屏的情感化设计需平衡「奇幻感」与「真实共鸣」，通过微观视角将日常场景转化为童话剧场，让功能入口成为故事情节的一部分。角色资产的持续迭代与场景模板沉淀，既能保证设计质量又可实现资源高效复用，为家庭场景的长线运营提供可持续的创意支持。']
  ];
  const emojiCount = 6;
  const cards = ['金色许愿树','角色合影','星空冒险','拼图世界','会员体验卡','知识就是力量','泡泡浴','转盘抽奖','快乐寒假','快乐寒假'];
  const goodLuck = ['彩色手串','点击手串开启好运','木鱼','毛绒小锤','粉色串珠','点击木鱼开启好运'];
  const cases = [
    [
      ['用户分层  /  双主题','一套玩法，两种风格','活动提供中国风和潮流可爱风两套皮肤，我主导面向年轻用户的潮流可爱版设计。'],
      ['可爱造型','让手串和木鱼有表情','给每颗珠子画上表情，让木鱼长出短腿，再用夸张的动作表现木鱼被敲击的反应。'],
      ['多巴胺色  /  混合材质','用色彩与材质做对比','亮黄背景衬出蓝紫色木鱼，毛绒小锤与黏土质感的珠子形成鲜明的触感对比。']
    ],
    [
      ['签到  /  符号','把对勾融入角色造型','把签到对勾设计成角色额头的橙色印记，即使缩小到入口图标也能认出签到活动。'],
      ['福利大字','用大字突出签到奖励','通过红白对比突出「白拿好礼」四个字，让用户先看清奖励，再看连续打卡条件。'],
      ['奖品  /  实物','用纯色衬托实物奖品','去掉奖品背后的渐变色块和多余的投影，用纯色背景衬出手机的轮廓和奖品细节。']
    ]
  ];
  const caseIntro = idx => {
    const sign = idx===1;
    const summary = sign ? '短周期签到的奖励吸引力有限，难以泛化更多人群，本次“长签玩法”以网赚人群入手，以激进补贴为强激励，给予用户强力的每日打开理由，并利用群体传播效应持续泛化人群' : '2024年暑期，随着「佛系青年」「电子木鱼」等话题热度攀升，年轻用户对精神疗愈类内容的需求日益增长，而快手站内相关内容供给仍显不足。基于这一洞察，我们围绕18岁左右年轻用户的情感需求，以「盘珠子·敲木鱼」为核心，打造沉浸式互动会场，增强用户参与感与留存。';
    const titles = sign ? display('LONG-TERM SIGN-IN',715,714,0,68,60) : `<div class="br-luck-title">${display('G',52,56,-3)}${art('06_衔接配图','O','3vw')}${display('OD LUCK DECIDE',603,606,-1.5)}${spark}</div>`;
    const strips = sign ? [art('11_签到表情','','8vw'), '<b>白拿好礼</b>'+art('12_活动主视觉','','(max-width:760px) 76vw, 21vw'),art('12_活动主视觉','','(max-width:760px) 76vw, 21vw')] : [art('07_角色群像','','8vw'),[1,1,3,4,5].map(i=>art('08_横移_'+pad(i),'','4vw')).join(''),art('08_横移_04','','8vw')];
    const heading = `<div class="br-event"><div class="br-heading">${sign ? tag(3,'激励') : tag(2,'暑期')}<h3>“${sign ? '长签到' : '有好运'}”视觉设计</h3></div>${titles}</div>`;
    const workspace = `<div class="br-workspace">${art('07_工作区',sign ? '' : '有好运视觉设计工作区','(max-width:760px) 92vw, 49vw')}
      ${sign ? `<div class="br-canvas"><div>Board　　 Grid　　 Map　　 Mine</div>${art('11_角色','长签到角色','(max-width:760px) 60vw, 30vw')}</div>` : ''}
    </div>`;
    const posters = `<div class="br-scroll" data-gallery="M13"><div class="br-posters">
      <div class="br-rail" role="region" aria-label="有好运系列视觉" tabindex="0">${goodLuck.map((name,i)=>`<div>${art('08_横移_'+pad(i+1),name,'(max-width:760px) 66vw, 24vw')}</div>`).join('')}</div>
    </div></div>`;
    return `<section class="br-intro ${sign ? 'br-sign' : 'br-luck'}">
      ${sign ? `<div class="br-intro-top">${workspace}<div>${heading}<p>${summary}</p></div></div>` :
        `<div class="br-intro-top">${heading}<p>${summary}</p></div>${posters}${workspace}`}
      <div class="br-notes">${cases[idx].map(([label,title,body],i)=>`
        <div class="br-note"><div><span>${pad(i+1)}</span><b>${label}<span>${strips[i]}</span></b></div>
        <h4>${title}</h4><p>${body}</p></div>`).join('')}
      </div></section>`;
  };
  const controls = label => `<div class="br-arrows">${[-1,1].map(d=>`
      <button type="button" data-direction="${d}" aria-label="${label}${d<0?'向左':'向右'}浏览" ${d<0?'disabled':''}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12H20M13 5L20 12L13 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join('')}</div>`;
  const miHead = (n,title,icon,en,description='') => `
    <div class="br-mi-head"><div><h3>${title}${art('页头_'+icon,'','3vw')}${n===1?tag(4,'品牌'):''}</h3>
    ${display(en,[0,744,686,496][n],[0,744,686,497][n])}</div>${description?`<p>${description}</p>`:''}</div>`;
  const manual = [['标志组合','横竖组合、安全空间与反白'],['品牌色彩','渐变、辅助色与用色比例'],['中西文字体','汉仪旗黑与 MiSans Latin'],['辅助图形','从「妙」字中提取四角星']];
  const appNames = ['登录页','应用引导','上传进度','任务中心','写真分享'];
  // Share phone 03's screen. Only the reminder widget varies between slides.
  const phoneBase = src(key('13_手机_03'));
  const phoneImage = i => {
    // Use the full-brightness originals for the two dimmed endpoint exports.
    const image = i===1 || i===5 ? `assets/phone-${i}.webp` : src(key('13_手机_'+pad(i)));
    return `<div class="br-phone"><img loading="lazy" decoding="async" draggable="false" alt="打卡提醒 ${pad(i)}" src="${image}" width="620" height="880"></div>`;
  };
  const pop = '03_弹窗动画尾帧';
  root.innerHTML = `
    <div class="br-cover">${art('01_浴缸主视觉','泡泡浴 · 角色与小黄鸭','100vw')}</div>
    <section class="br-characters">
      <div>
        <div class="br-heading">${tag()}<h2><span>3D</span>人物组件设计${spark}</h2></div>
        ${display('CHARACTER DESIGN',640,646.5,-2.7,60,52)}
        <div class="br-info"><p><strong>针对运营活动中的轻量化传播场景（弹窗、提示页、小图标等），</strong>构建高适配性、强延展的Q版角色体系，解决主形象在碎片化场景中的识别效率与情感共鸣问题。</p>
          <p lang="en">For lightweight communication scenarios in operational activities (pop-ups, prompt pages, small icons, etc.), a highly adaptable and extensible Q-version character system is built.</p>
        </div>
        <figure>${enlarged('02_四视图','角色四视图','(max-width:760px) 90vw, 36vw')}</figure>
      </div>
      ${enlarged('02_设定','角色设定与模型参数','(max-width:760px) 96vw, 54vw')}
    </section>
    <section class="br-dialog">
      <div class="br-dialog-copy"><h3>弹窗&amp;提示区应用<br><span>3D</span><span class="br-dialog-zh">人物组件设计</span></h3>
        <div class="br-info">
          <p>深入了解各种应用场景，以此为基础来决定设计方向和重点。例如，在弹窗场景下，角色的设计需要更注重简洁、有效性和吸引力，而在氛围图中，角色的设计需要更加有趣、具有情感引导性等特征。</p>
          <p lang="en">We need to have an in-depth understanding of various application scenarios and use this as a basis to decide the design direction and focus.</p>
        </div>
      </div>
      <div class="br-pop">${art(pop,'手机弹窗中的角色与界面设计','(max-width:760px) 100vw, 61vw')}${each(4,()=>art(pop,'','(max-width:760px) 100vw, 61vw'))}</div>
    </section>
    <section class="br-popups" aria-label="弹窗作品">${['上排','下排'].map(row=>`
      <div>${each(10,i=>art('04_'+row+'_'+pad(i),'弹窗'+row+' '+pad(i),'(max-width:760px) 25vw, 9vw'))}</div>`).join('')}
    </section>
    <section class="br-ott">
      <div class="br-heading"><h3><span>OTT</span>大屏频道视觉${mark(true)}<span>CASE 1</span></h3></div>
      <div class="br-ott-layout">
        <div class="br-window">
          <div class="br-bar"><div role="group" aria-label="频道场景">${scenes.map(([s],i)=>`<button aria-label="场景 ${pad(i+1)} · ${s}" aria-pressed="${i===0}">场景 ${pad(i+1)}</button>`).join('')}</div></div>
          <div class="br-scenes">${scenes.map(([s])=>art('05_'+s,'OTT 频道 · '+s,'(max-width:760px) 96vw, 64vw',s==='书架'?'br-bookshelf':'')).join('')}</div>
        </div>
        <div class="br-caption" aria-live="polite"><b title="项目主R：陈俪媛">OTT大屏视觉</b>${scenes.map(([,text],i)=>`<p aria-hidden="${i!==0}">${text}</p>`).join('')}</div>
      </div>
    </section>
    <div class="br-scroll" data-gallery="M12"><section class="br-cards">
      <div class="br-rail" role="region" aria-label="运营卡片" tabindex="0">${cards.map((title,i)=>art('06_'+pad(i+1)+'_'+title,title,'(max-width:760px) 70vw, 21vw')).join('')}</div>
      <div class="br-tools">${controls('运营卡片')}<span><b>01</b> / 10</span></div>
    </section></div>
    ${caseIntro(0)}
    <figure class="br-mg">
      <video aria-label="敲出好运" preload="none" muted loop playsinline width="1920" height="2188"></video>
      <button hidden>播放《敲出好运》</button>
    </figure>
    <section class="br-type" aria-label="字体作品">
      <div>${['盘珠','敲鱼','盘珠子','好运到','敲木鱼'].map((name,i)=>art('10_海报_'+pad(i+1),name,'(max-width:760px) 42vw, 19vw')).join('')}</div>
      <div lang="en"><span>[ fonts work ]</span><span>[ Emotional<span aria-hidden="true">*</span></span><span>[ Reduce costs and increase efficiency ]</span></div>
    </section>
    ${caseIntro(1)}
    <section class="br-daily">
      <div class="br-title"><h3>每日打卡${mark()}</h3></div>
      <div class="br-daily-steps">${[['打卡天数提醒','突出连续打卡的天数'],['金币不足弹窗','情感化的方式提示金币不足'],['活动主视觉','视觉肩负，信息更突出']].map(([h,p],i)=>`<div><b>${pad(i+1)}</b><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>
      ${art('12_打卡天数提醒','连续打卡天数提醒','(max-width:760px) 44vw, 17vw')}
      ${art('12_金币不足弹窗','金币不足弹窗','(max-width:760px) 44vw, 17vw')}
      ${art('12_活动主视觉','每日打卡活动主视觉','(max-width:760px) 94vw, 40vw')}
    </section>
    <div class="br-scroll" data-gallery="M16"><section class="br-feedback">
      <div class="br-title"><h3>让每一次打卡<br>都有表情回应</h3><p>打卡周期中，以情感化方式激励用户持续打卡</p></div>
      <div class="br-phones">
        <div class="br-phones-window br-rail" style="--br-phone-base:url('${phoneBase}')" role="region" aria-label="长签到打卡提醒" tabindex="0">${each(5,phoneImage)}</div>
        <div class="br-dots" role="group" aria-label="切换打卡提醒">${each(5,i=>`<button type="button" aria-label="第 ${i} 台手机" aria-pressed="${i===1}"></button>`)}</div>
      </div>
      </section></div>
    <div class="br-emoji"><b>01 — ${pad(emojiCount)}</b><div>${each(emojiCount,i=>art('13_表情_'+pad(i),'签到表情 '+pad(i),'(max-width:760px) 30vw, 16vw'))}</div></div>
    <section class="br-checkins" aria-label="签到界面">${[1,2,3,4,5,6,7,8,9,7,8,6,9,1,2,4,3,5].map((n,i)=>art('14_界面_'+pad(n),i<9?'签到界面 '+pad(n):'','(max-width:760px) 29vw, 10vw')).join('')}</section>
    <section class="br-mi">
      ${art('15_标志','妙鸭标志','(max-width:760px) 70vw, 37vw','br-enter')}
      <div class="br-mi-foot"><div><h3>${art('15_标准字','妙鸭','(max-width:760px) 24vw, 7vw')} ${display('MIAOYA',265,270,-1)}</h3>
        <p><span>妙鸭相机　 /　 品牌视觉升级</span><span lang="en">Visual Identity　 ·　 3.0</span></p></div>
        <div><h4>你先看到「妙」，还是一颗星？</h4><p>妙鸭是一款 AI 写真应用。为配合产品向影像社区转型，我重新设计了应用图标和中文标准字。取「妙」字传达 AI 写真带来的惊喜感，将象征摄影闪光与 AI 创造力的四角星融入字形，并提取为品牌辅助图形，统一产品界面与运营场景的视觉识别。</p></div></div>
    </section>
    <section class="br-wordmark">
      ${miHead(1,'妙鸭品牌升级','图形编辑','LOGO &amp; WORDMARK','我把四角星嵌进「妙」字，图标和标准字共用这一特征<br>图标单独出现时，仍能从星形和笔画认出妙鸭')}
      <div class="br-plans br-enter">${['横版组合与安全空间','中文标准字与字距'].map(name=>`<div>${art('16_'+name,name,'(max-width:760px) 94vw, 52vw')}</div>`).join('')}</div>
      <p>安全空间与最小尺寸依据品牌手册，图文间距及字形比例由源稿实测。</p>
    </section>
    <section class="br-guidelines">
      ${miHead(2,'品牌规范','版式网格','BRAND GUIDELINES')}
      <div class="br-guide"><div>${manual.map(([t,b])=>`<div><h4>${t}</h4><p>${b}</p></div>`).join('')}<div class="br-palette"></div></div>
        <div class="br-pages">${each(16,i=>art('17_手册_'+pad(i),'妙鸭品牌手册 '+pad(i),'(max-width:760px) 46vw, 17vw'))}</div>
      </div>
    </section>
    <section class="br-usage">
      ${miHead(3,'妙鸭产品应用','多媒体应用','BRAND IN USE','从登录到分享，图标的位置和大小随界面变化。我把「妙」字里的星形用在进度提示里，用品牌色标出主要操作。')}
      <div class="br-apps br-enter">${appNames.map((name,i)=>`<figure style="--n:${i}">${enlarged('18_应用_'+pad(i+1),name,'(max-width:760px) 42vw, 16vw')}<figcaption>${name}</figcaption></figure>`).join('')}</div>
    </section>`;

  // The four character regions are part of one composite. Return to a single unmasked still after revealing them.
  const popFrame = get('.br-pop');
  const popWatch = new IntersectionObserver(([entry], watcher) => {
    if (reduced()) { popFrame.classList.add('br-complete'); watcher.disconnect(); return; }
    if (entry.intersectionRatio >= .5 || (entry.isIntersecting && entry.boundingClientRect.height>2*innerHeight)) {
      popFrame.classList.add('br-show');
    }
    popFrame.classList.toggle('br-paused',!entry.isIntersecting);
  },{threshold:[0,.5]});
  popWatch.observe(popFrame);
  popFrame.lastElementChild.addEventListener('animationend',()=>{ popFrame.classList.add('br-complete'); popWatch.disconnect(); });

  const popupRows = all('.br-popups>div');
  let frame = 0;
  function scrollPopups(){
    if (frame || root.hidden || root.parentElement.hidden) return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const area = get('.br-popups').getBoundingClientRect();
      if (!area.width || area.bottom<0 || area.top>innerHeight) return;
      const phase = Math.max(0,Math.min(1,(innerHeight-area.top)/(innerHeight+area.height)));
      popupRows.forEach((row,i)=>{
        const overflow=Math.max(0,row.scrollWidth-row.clientWidth);
        const t=i?1-phase:phase;
        // The desktop board fits ten columns exactly at the midpoint.
        row.style.transform=overflow>1||reduced()?'':`translate3d(${(.5-t)*9}%,0,0)`;
        if (overflow>1 && !reduced()) row.scrollLeft=t*overflow;
      });
    });
  }
  addEventListener('scroll',scrollPopups,{passive:true});
  addEventListener('resize',scrollPopups);
  document.addEventListener('routechange',scrollPopups);
  scrollPopups();

  const tabs = all('.br-bar button');
  const sceneArt = all('.br-scenes>img');
  const sceneWindow = get('.br-window');
  const captions = all('.br-caption p');
  // Warm the three scenes together shortly before the sticky gallery.
  const sceneLoader = new IntersectionObserver(([entry], observer)=>{
    if (!entry.isIntersecting) return;
    sceneArt.forEach(image=>{ image.loading='eager'; });
    observer.disconnect();
  }, {rootMargin:'1000px 0px'});
  sceneLoader.observe(sceneWindow);
  function showScene(index) {
    const image = sceneArt[index];
    const pending = !image.complete || !image.naturalWidth;
    sceneWindow.setAttribute('aria-busy',pending);
    // Keep the last complete frame, title and description together during a retry.
    if (pending && sceneArt.some(art=>art.matches('.br-active') && art.naturalWidth)) return;
    get('.br-ott h3 span:last-child').textContent = 'CASE '+(index+1);
    tabs.forEach((btn,i)=>{
      btn.setAttribute('aria-pressed',i===index);
      sceneArt[i].classList.toggle('br-active',i===index);
      sceneArt[i].setAttribute('aria-hidden',i!==index);
      captions[i].setAttribute('aria-hidden',i!==index);
    });
  }
  const ott = CLY.sequence(get('.br-ott'), {count:scenes.length,render:showScene});
  sceneArt.forEach((image,i)=>image.addEventListener('load',()=>{
    if (ott.index===i) showScene(i);
  }));
  tabs.forEach((btn,i)=>btn.addEventListener('click',()=>ott.select(i)));
  ott.select(0);

  // Each gallery's extra document height is exactly its horizontal overflow.
  // A normal vertical wheel gesture stays native, including entry and exit.
  const clamp = (value,max) => Math.min(max,Math.max(0,value));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px) and (min-height: 600px)');
  const topbar = document.getElementById('topbar');
  const galleries = all('.br-scroll').map(wrapper=>{
    const stage=wrapper.firstElementChild;
    const strip=stage.querySelector('.br-rail');
    const arrows=[...stage.querySelectorAll('.br-arrows button')];
    const dots=[...stage.querySelectorAll('.br-dots button')];
    const counter=stage.querySelector('.br-tools b');
    let range=0, top=0, pinned=false, progress=0, fraction=0, active=false;
    const setTop=value=>{
      top=value;
      wrapper.style.setProperty('--rail-top',top+'px');
    };
    function display() {
      const pos=strip.scrollLeft;
      progress=range?clamp(pos/range,1):0;
      if(counter) {
        const num=pad(Math.round(progress*(strip.children.length-1))+1);
        if (counter.textContent!==num) counter.textContent=num;
        arrows[0].disabled=pos<.5;
        arrows[1].disabled=pos>=range-.5;
      }
      if(dots.length) {
        const selected=Math.round(progress*(dots.length-1));
        dots.forEach((button,i)=>{
          if(button.ariaPressed!==String(selected===i)) button.setAttribute('aria-pressed',selected===i);
          button.disabled=!range;
        });
      }
    }
    function render() {
      const y=wrapper.getBoundingClientRect().top;
      if(!pinned) {
        const middle=(innerHeight+topbar.offsetHeight)/2;
        active=y<=middle && y+stage.offsetHeight>=middle;
        return;
      }
      const raw=top-y;
      active=raw>=-1 && raw<=range+1;
      const x=clamp(raw,range);
      // Do not rewrite button attributes on every scroll frame for all
      // three galleries, including those thousands of pixels offscreen.
      if(Math.abs(strip.scrollLeft-x)<=.45) return;
      strip.scrollLeft=x;
      display();
    }
    // For a direct interaction just before/after the center, pin the fully
    // visible stage where it already sits. No extra centering scroll is needed.
    function seek(value,align=true) {
      const x=clamp(value,range);
      if(pinned) {
        const box=stage.getBoundingClientRect();
        if(align && Math.abs(box.top-top)>1) {
          setTop(Math.min(innerHeight-box.height,Math.max(topbar.offsetHeight,box.top)));
        }
        const y=scrollY+wrapper.getBoundingClientRect().top-top+x;
        window.scrollTo({top:y,behavior:'instant'});
      }
      strip.scrollLeft=x;
      display();
    }
    function measure(eligible,nav,restore) {
      const saved=progress;
      const h=stage.getBoundingClientRect().height;
      const max=Math.max(0,strip.scrollWidth-strip.clientWidth);
      const usePin=eligible && max>1 && h>0 && h<=innerHeight-nav-32;
      const center=Math.round(nav+(innerHeight-nav-h)/2);
      if(usePin!==pinned || max!==range || wrapper.offsetHeight!==Math.round(h+(usePin?max:0))) {
        pinned=usePin;
        range=max;
        wrapper.classList.toggle('is-driven',pinned);
        wrapper.style.setProperty('--rail-height',(h+range)+'px');
        setTop(center);
        fraction=0;
        if(!pinned) strip.scrollLeft=saved*range;
      } else if(restore) setTop(center);
      display();
    }
    // A resize event arrives after CSS has reflowed. Keep the last rendered
    // active gallery and fraction, not its now-stale absolute page coordinate.
    const snapshot=()=>({active,progress});
    function restore(saved) {
      if(pinned) seek(saved.progress*range,false);
      else {
        const rect=stage.getBoundingClientRect();
        const anchor=Math.max(topbar.offsetHeight,(innerHeight+topbar.offsetHeight-rect.height)/2);
        window.scrollBy(0,rect.top-anchor);
        strip.scrollLeft=saved.progress*range;
        display();
      }
    }
    // Only a predominantly horizontal gesture inside this gallery needs translation.
    stage.addEventListener('wheel',event=>{
      if(!pinned || !event.cancelable || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
      const {deltaMode,deltaX,deltaY}=event;
      if(Math.abs(deltaX)<=Math.abs(deltaY)) return;
      // A gesture can stay latched to an earlier target after it leaves
      // the viewport. At the end of the rail let its vertical part escape.
      const box=stage.getBoundingClientRect();
      if(box.bottom<=topbar.offsetHeight || box.top>=innerHeight ||
        (deltaY && clamp(strip.scrollLeft+deltaX,range)===strip.scrollLeft)) return;
      event.preventDefault();
      if(Math.sign(fraction)!==Math.sign(deltaX)) fraction=0;
      fraction+=deltaX*(deltaMode===1?16:deltaMode===2?strip.clientWidth:1);
      const amount=Math.trunc(fraction);
      fraction-=amount;
      if(!amount || clamp(strip.scrollLeft+amount,range)===strip.scrollLeft) return;
      // When only a sliver is visible, spend only the input distance needed
      // to expose it. Never jump an entire partial row into the viewport.
      const entry=amount>0?Math.max(0,box.bottom-innerHeight):Math.min(0,box.top-topbar.offsetHeight);
      if(Math.abs(entry)>.5) {
        const advance=Math.sign(amount)*Math.min(Math.abs(amount),Math.ceil(Math.abs(entry)));
        window.scrollBy(0,advance);
        if(advance!==amount) seek(strip.scrollLeft+amount-advance);
      } else seek(strip.scrollLeft+amount);
    },{passive:false});
    const step=()=>strip.children[1].offsetLeft-strip.children[0].offsetLeft;
    arrows.forEach(button=>button.addEventListener('click',()=>seek(strip.scrollLeft+Number(button.dataset.direction)*step())));
    dots.forEach((button,i)=>button.addEventListener('click',()=>seek(range*i/(dots.length-1))));
    strip.addEventListener('keydown',event=>{
      const {key}=event;
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(key) || event.altKey || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      seek(key==='Home'?0:key==='End'?range:strip.scrollLeft+(key==='ArrowRight'?1:-1)*step());
    });
    let drag;
    strip.addEventListener('pointerdown',event=>{
      if(event.pointerType!=='mouse'||event.button!==0||!range) return;
      drag={x:event.clientX,left:strip.scrollLeft};
      strip.setPointerCapture(event.pointerId);
    });
    strip.addEventListener('pointermove',event=>{
      if(drag && Math.abs(event.clientX-drag.x)>.5) seek(drag.left+drag.x-event.clientX);
    });
    strip.addEventListener('lostpointercapture',()=>{drag=null});
    strip.addEventListener('scroll',()=>{if(!pinned) display()},{passive:true});
    return {wrapper,stage,measure,render,snapshot,restore};
  });
  const drawGalleries=()=>{
    if(!root.hidden && !root.parentElement.hidden) galleries.forEach(g=>g.render());
  };
  let lastLayout='';
  function layoutBrand() {
    if(!root.offsetWidth) {lastLayout='';return;}
    const nav=topbar.offsetHeight;
    const canPin=finePointer.matches&&!motion.matches&&!matchMedia('(any-pointer:coarse)').matches;
    const layout=[innerWidth,innerHeight,nav,canPin].join('/');
    const preserve=lastLayout && layout!==lastLayout;
    lastLayout=layout;
    const snapshots=preserve?galleries.map(g=>g.snapshot()):[];
    const active=snapshots.findIndex(s=>s.active);
    const before=galleries.filter(g=>g.wrapper.getBoundingClientRect().bottom<=nav).at(-1);
    const oldEnd=before?.wrapper.getBoundingClientRect().bottom;
    galleries.forEach(g=>g.measure(canPin,nav,preserve));
    // Releasing or adding a pin above the reader should not shift later projects.
    if(active>=0) galleries[active].restore(snapshots[active]);
    else if(preserve && before) window.scrollBy(0,before.wrapper.getBoundingClientRect().bottom-oldEnd);
    drawGalleries();
  }
  window.CLY.layoutBrand=layoutBrand;
  addEventListener('scroll',drawGalleries,{passive:true});
  motion.addEventListener('change',scrollPopups);
  finePointer.addEventListener('change',layoutBrand);
  const measureStages=new ResizeObserver(()=>layoutBrand());
  galleries.forEach(g=>measureStages.observe(g.stage));
  document.addEventListener('routechange',()=>{lastLayout='';requestAnimationFrame(drawGalleries)});

  const video=get('.br-mg video');
  const play=get('.br-mg button');
  video.muted=true;
  function playLuck(){
    play.hidden=true;
    if(!video.hasAttribute('src')) video.src=movie('M14');
    else if(video.error) video.load();
    if (!video.dataset.started) {
      video.dataset.started='true';
      if(!reduced() && CLY.bufferPreview(video,syncLuck)) return;
    }
    video.play().catch(err=>{if(err.name!=='AbortError' && !video.error)play.hidden=false;});
  }
  play.addEventListener('click',playLuck);
  video.addEventListener('error',()=>{video.poster=src(key('09_有好运视频底稿'));play.hidden=false;});
  let luckVisible=false;
  function syncLuck() {
    if (!luckVisible || document.hidden) {video.pause();return;}
    if (!video.poster && reduced()) {
      const pixels = video.clientWidth * devicePixelRatio;
      const size = [480,960,1600,2400,3840].find(w=>w>=pixels) || 3840;
      video.poster = 'assets/064-'+size+'.webp';
    }
    if (reduced()) {video.pause();play.hidden=false;}
    else playLuck();
  }
  // Prime the clip just before it scrolls into view. A full-resolution
  // still is needed only if motion is disabled or the movie fails.
  new IntersectionObserver(([entry], observer)=>{
    if (!entry.isIntersecting || reduced() || document.hidden) return;
    if (!video.hasAttribute('src')) {
      video.preload='auto';
      video.src=movie('M14');
    }
    observer.disconnect();
  }, {rootMargin:'600px 0px'}).observe(video);
  new IntersectionObserver(([entry])=>{
    luckVisible=entry.isIntersecting;
    syncLuck();
  }).observe(video);
  motion.addEventListener('change',syncLuck);
  document.addEventListener('visibilitychange',syncLuck);

  const reveal = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('br-show');
        reveal.unobserve(entry.target);
      }
    });
  });
  all('.br-enter').forEach(item=>reveal.observe(item));
})();
