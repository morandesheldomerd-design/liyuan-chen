(() => {
  const body = document.querySelector('.cv-scroll');
  body.innerHTML = `
  <article id="cv-about">
    <header class="print-name">陈俪媛 <small>视觉设计师</small></header>
    <h3>个人简介</h3>
    <h4>AI Native 设计 · 美术定调与风格把控 · 运营视觉与创意设计 · 品牌视觉设计 · AI 原创视频制作</h4>
    <p>26 岁（2000.06）<span class="cv-phone">手机 <a href="tel:15222803590">15222803590</a></span><br>微信 lzty1900　邮箱 <a href="mailto:1195870599@qq.com">1195870599@qq.com</a></p>
    <p>现于优酷负责动漫美术定调与风格把控，主导项目美学定义，搭建 AI Native 角色设计体系。</p>
    <p>搭建项目设计 Wiki，构建可持续演进的设计知识体系，推动美学规范、设计决策与生产方法的系统化沉淀及跨项目复用。</p>
    <p>曾负责优酷旗下 AI 相机 App「妙鸭」的品牌升级，围绕业务转型重构品牌视觉识别体系与营销应用规范。</p>
    <p>在快手负责节庆营销、频道运营、互动游戏、赛事竞猜与签到激励的视觉创意，服务拉新、促活、留存与召回。</p>
  </article>
  <article id="cv-work">
    <h3>工作经历</h3>
    <h3 id="cv-youku">阿里巴巴集团 · 优酷 <time>2025.06 至今</time></h3>
    <div>AI 技术-动漫美术 <b>2025 年绩效 3.75</b></div>
    <h4>AI Native 角色设计体系</h4>
    <p>将项目美学定义拆解为造型、配色与材质规范，开发 Lineup Skill，批量生成群像草图。将阵容评审前置至草图阶段，先从整体风格与个体辨识度两个维度筛选方案，再逐一细化角色并定稿。设计多 Agent 协作方案，通过 Harness 共享美术规范与定稿参考，由总控 Agent 按角色分发制作任务并汇总质检结果。</p>
    <h4>《敕封神明》　都市异能 · 神话新编</h4>
    <p>主导项目美学定义与角色视觉体系构建，基于世界观制定三大阵营的差异化视觉策略。搭建项目级 Wiki 知识库，沉淀美学规范、设计决策与生产经验，支持 Agent 按需检索与调用。结合 Agent Harness 架构设计，保障设计意图贯穿 AI 创意探索、资产生产与质量评审全链路。</p>
    <h4>《神明外卖单》　都市奇幻 · 轻喜剧</h4>
    <p>负责立项短片核心角色开发，按叙事权重制定资产分级标准。将职业着装设为共性约束，年龄、体态与站姿设为个体变量，形成 Lineup Skill 的群像生成规则。项目通过立项评审。</p>
    <h4>《沧海行》　古风异能 · 热血竞技</h4>
    <p>负责主角团角色开发与风格把控，以袖型与动作剪影区分门派。提炼 AI 群像草图评审标准，在角色细化前校验阵容风格一致性与个体辨识度。</p>
    <h4>妙鸭品牌升级</h4>
    <p>围绕业务转型重构品牌视觉识别体系（VIS）。建立「核心识别固定、营销表达可变」的设计规则，以新版 Logo 与品牌色统一品牌识别，将星形辅助图形延展至宠粉季、七夕写真等不同主题，形成可跨活动复用的视觉资产。</p>
  </article>
  <article id="cv-kuaishou">
    <h3>北京快手科技有限公司 <time>2023.06 至 2025.06</time></h3>
    <div>用户增长部 · 视觉设计师 <b>连续两次获 A 级绩效</b></div>
    <h4>增长业务视觉</h4>
    <p>负责用户增长业务的创意策略与运营视觉设计。基于用户动机与增长机制提炼创意主张，统筹入口触达、活动承接与回访激励各环节的视觉表达，沉淀可跨活动复用的 IP 资产。</p>
    <h4>长签到项目（S 级）</h4>
    <p>独立负责活动主视觉与 IP 设计。以勾选、圈记为图形视觉母题，统一签到场景的多触点识别。针对高频提醒易引发用户抵触的问题，以拟人化 IP 为主视觉核心，将签到状态映射为角色表情与动作，以情感化反馈弱化催签压力、强化打卡后的正向激励。结合连签进度与桌面组件引导回访。<br>项目 A/B 实验显示，双端去重 DAU 增加 131 万，极速版 DAU 增加 132 万。<br>项目视觉获 2024 年增长部门创新务实奖。</p>
    <h4>亚运会竞猜项目（S 级）</h4>
    <p>负责活动主视觉、入口挂件与页面延展设计。围绕拉新与召回，以实物奖品为视觉焦点，在入口前置竞猜利益点，活动页延续奖励预期。项目新增及回流用户目标为 3 万，实际达到 30 万。</p>
    <h4>Q 版 IP 组件库及春节运营</h4>
    <p>将角色动作、弹窗与引导素材组件化，独立完成约 90% 的资产，延展 4 套春节服装。基于存量 IP 素材构建训练集，定向微调生图模型，支持跨场景批量生成同风格角色素材。</p>
  </article>
  <article id="cv-education">
    <h3>教育经历</h3><h3>天津美术学院 <time>2018.09 至 2023.06</time></h3><p>工艺美术系｜本科</p>
  </article>
  <article>
    <h3>专业能力</h3>
    <h4>AI Native 设计</h4><p>将创意意图与审美判断转化为 AI 生成约束和评审标准。设计多 Agent 协作方案，将风格验证前置至草图阶段，由 AI 批量探索方案，设计师主导方向取舍与质量把控。</p>
    <h4>美术定调与风格把控</h4><p>从叙事与受众定位出发，定义造型、光色与材质基准，把控跨场景风格一致性。</p>
    <h4>运营视觉与创意设计</h4><p>从用户洞察与增长目标中提炼创意概念，以主视觉和多触点设计强化利益感知。设计运营 IP 形象，搭建跨活动复用的角色组件库。</p>
    <h4>品牌视觉设计</h4><p>基于品牌定位构建视觉识别体系，制定标志、品牌色与辅助图形的跨场景应用规范。</p>
    <h4>AI 原创视频制作</h4><p>从原创概念与视听分镜出发，将运镜、表演和节奏拆解为 AI 镜头生成指令，逐镜校验角色一致性与动作衔接，通过剪辑与调色统一成片节奏和影调。</p>
  </article>`;
  // macOS can hide overlay scrollbars at rest. Keep the native scrolling
  // region for gestures, text selection and keyboard navigation, and use
  // its measured position as the only source of truth for the visible thumb.
  const track = document.querySelector('.cv-track');
  const thumb = track.querySelector('.cv-thumb');
  let range = 0, travel = 0, drag;
  function syncThumb() {
    const ratio = range ? Math.max(0, Math.min(1, body.scrollTop / range)) : 0;
    thumb.style.transform = 'translateY(' + (travel * ratio) + 'px)';
    track.setAttribute('aria-valuenow', Math.round(ratio * 100));
  }
  function sizeThumb() {
    range = Math.max(0, body.scrollHeight - body.clientHeight);
    track.hidden = !range;
    if (!range) return;
    const height = track.clientHeight;
    const grip = Math.min(height, Math.max(34, height * body.clientHeight / body.scrollHeight));
    travel = height - grip;
    thumb.style.height = grip + 'px';
    syncThumb();
  }
  function seekGrip(y) {
    if (!travel) return;
    const top = y - track.getBoundingClientRect().top - drag.offset;
    body.scrollTop = range * Math.min(1, Math.max(0, top / travel));
    syncThumb();
  }
  track.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || !range) return;
    event.preventDefault();
    const grip = thumb.getBoundingClientRect();
    const inside = event.clientY >= grip.top && event.clientY <= grip.bottom;
    drag = {id:event.pointerId, offset:inside ? event.clientY - grip.top : grip.height / 2};
    track.setPointerCapture(event.pointerId);
    track.classList.add('dragging');
    seekGrip(event.clientY);
  });
  track.addEventListener('pointermove', event => {
    if (event.pointerId === drag?.id) seekGrip(event.clientY);
  });
  track.addEventListener('lostpointercapture', () => {
    drag = null;
    track.classList.remove('dragging');
  });
  track.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = body.clientHeight * .9;
    const delta = {Home:-range, End:range, PageUp:-step, PageDown:step, ArrowUp:-40, ArrowDown:40}[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    body.scrollTop += delta;
  });
  // The thumb reflects wheel, keyboard, category and drag changes alike.
  body.addEventListener('scroll', syncThumb, {passive:true});
  const resizer = new ResizeObserver(sizeThumb);
  resizer.observe(body);
  for (const article of body.children) resizer.observe(article);
  document.fonts.ready.then(sizeThumb);
  sizeThumb();

  const tabs = document.querySelectorAll('[data-cv]');
  tabs.forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.cv;
    const t=document.getElementById('cv-'+id);
    body.scrollTo({top:id==='about'?0:t.getBoundingClientRect().top-body.getBoundingClientRect().top+body.scrollTop-12,behavior:CLY.reduced()?'instant':'smooth'});
    tabs.forEach(el=>el.classList.toggle('selected',el.dataset.cv===id||el.dataset.cv==='work'&&['youku','kuaishou'].includes(id)));
  });
  const skills=[
    ['美术定调','结合项目定位与叙事需求，定视觉方向，制定色彩、造型与材质的设计规范，为团队后续创作提供统一的美术标准。'],
    ['角色视觉开发','从剧本与世界观建立角色视觉体系。通过造型、色彩与材质塑造人物差异，独立完成从概念设计到资产的开发。'],
    ['AI 设计工作流','将项目中的设计经验转化为可复用的 AI 技能，搭建从概念探索到资产交付的自动化工作流，减少重复制作，让团队更早介入方案评审。'],
    ['运营视觉与品牌','基于品牌调性与目标用户的审美偏好，探索差异化的视觉表达与创意形式，在多场景应用中保持品牌辨识度。']
  ];
  const list=document.querySelector('.skills-list');
  list.innerHTML=skills.map(([title,copy],i)=>'<button><strong>'+title+'</strong><span><b>0'+(i+1)+'</b>'+copy+'</span></button>').join('');
  function select(i){
    if(!skills[i])return false;
    [...list.children].forEach((btn,n)=>btn.setAttribute('aria-expanded',String(i===n)));
    return true;
  }
  const cv=CLY.sequence(document.querySelector('.cv-panes'),{count:4,render:select});
  CLY.cv=cv;
  [...list.children].forEach((btn,i)=>btn.onclick=()=>cv.select(i));
  select(0);
})();
