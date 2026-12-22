(() => {
  'use strict'
  const { img, src, movie, sequence } = window.CLY
  const anime = document.getElementById('anime')
  const ai = document.getElementById('ai')
  const art = key => '03_动漫_' + key
  const work = key => '04_工作流_' + key
  const num = v => String(v).padStart(2, '0')
  const join = (arr, fn) => arr.map(fn).join('')
  const star = CLY.star('aa-star')
  const gridIcon = '<span aria-hidden="true" class="aa-icon"><i></i><i></i><i></i><i></i></span>'
  // Keep mixed-language rows independent. The display face uses its actual tracking
  // and baseline rather than stretching an approximate SVG font to the line length.
  const display = (text,width) => `<span class="aa-display" lang="en" style="--width:${width}">${text}</span>`
  const imgButton = (key, title, size='100vw', alt=title) => `<button type="button" class="aa-zoom" data-zoom="${key}" aria-label="放大查看${title}">${img(key, alt, size)}</button>`

  const stills = [
    ['06_静帧_01','披甲武士'],
    ['06_静帧_02','持杖少年'],
    ['06_半夏','半夏']
  ]

  const designs = [
    ['05_角色设定','角色群像','Character Ensemble Section', '40vw'],
    ['05_阿艳_全身三视图','角色资产','Character Assets','27vw'],
    ['05_阿艳头部四视图','面部三视图','Three-view','30vw']
  ]
  const mini = (key,position) => `<i aria-hidden="true" style="--pos:${position}">${img(art(key),'','150px')}</i>`
  const ribbons = [
    [mini('05_阿艳头部四视图','0% 20%'),mini('05_阿艳头部四视图','0% 64%')],
    ['<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>',join([20,48,67,81,99],x=>mini('05_角色设定',x+'% 0%'))],
    [star,mini('05_角色设定','0% 0%')+'<i></i><i></i>'+mini('05_阿艳头部四视图','4% 26%')]
  ]
  const contributions = [
    ['CHARACTER','主角团设计','负责主角团角色的视觉设计、群集角色通过服装、体态与配色建立人物辨识度。'],
    ['LINEUP','群像差异化','将外卖员、职场人与神明置于同一都市语境，用职业特征与造型反差塑造轻喜剧气质。'],
    ['WORKFLOW','批量角色开发','面对紧张的 PV 制作周期，将群集角色草图制作整理为标准流程，批量产出设计候选。']
  ]
  anime.innerHTML = `
    <article class="aa-gods">
      <div class="aa-hero">
        <video muted playsinline loop preload="none" disablepictureinpicture aria-label="我敕封神明 · 角色短片" data-lazy-poster="assets/anime-M18-hd.webp" data-movie="M18"></video>
        <div class="aa-media-controls"><button type="button" data-action="mute">开启声音</button></div>
      </div>
      <header class="aa-intro">
        <h2><span class="aa-line">「我敕封神明」奇幻现实主义</span><span class="aa-urban">${display('URBAN SUPERNATURAL',833)}</span><span>${display('I DECREE THE GODS',716)}${star}</span></h2>
        <p>一部面向年轻观众的 S 级现代都市异能动画，对标腾讯动画《斩神》。以“神权人授”重构封神神话，神明的权柄由人赋予。神明与异能潜藏在杭州的地铁、便利店和写字楼里。一群年轻人携手重整旧秩序，故事兼具成长爽感与轻喜剧色彩<br>我在项目中为美术指导<br>主要负责美术定调，角色设计全流程执行与项目推进</p>
      </header>
      <div class="aa-posters">${join(['大司命','雀神','土地','财神'],name=>imgButton(art('02_'+name),name+' · 角色海报','(max-width: 760px) 47vw, 24vw'))}</div>
      <h3 class="aa-lineup-label"><span lang="en">Character Ensemble Section</span><span>角色群像</span></h3>
      ${imgButton(art('03_全员群像'),'我敕封神明 · 全员群像')}
    </article>
    <article class="aa-delivery">
      <div class="aa-split">
        <div>
          <h2><span class="aa-line">「神明外卖单」 - 都市</span><span class="aa-line">异能${display('"GODS PEED"',469)}${star}</span></h2>
          <p>「神明外卖单」定位为 A 级动画项目，采用 AI 制作流程，需快速完成 PV 以推动立项。首轮 PV 需求涵盖 15 个角色、12 个独立场景和 22 件重要道具，团队需在有限工期内统一角色设计标准。整体氛围定位为轻喜感，角色在荒诞处境中保持烟火气和幽默感，以打工人的实用逻辑解构超现实。</p>
        </div>
        <div class="aa-clip">
          <video muted playsinline loop disablepictureinpicture disableremoteplayback preload="none" aria-label="神明外卖单" data-lazy-poster="${src(art('04_神明外卖单封面'))}" data-movie="M20"></video>
        </div>
      </div>
      <div class="aa-tasks">${join(contributions,([label,title,copy],i)=>`
        <div><div class="aa-ribbon"><span>${num(i+1)}</span><b>${ribbons[i][0]}${label}${i===1 ? '<i aria-hidden="true" class="aa-enter">↵</i>' : ''}<em aria-hidden="true">${ribbons[i][1]}</em></b></div>
        <h3>${title}</h3><p>${copy}</p></div>`)}</div>
      <div class="aa-sheets">${join(designs,([key,title,label,size])=>`
        <figure>${imgButton(art(key),title,'(max-width: 760px) 92vw, '+size)}
        <figcaption><span>${title}</span><span lang="en">${label}</span></figcaption></figure>`)}</div>
    </article>
    <article class="aa-ocean">
      ${imgButton(art('05_06_全家福'),'沧海行 · 全家福')}
      <div class="aa-stills">
        <div class="aa-split">
          <h2><span class="aa-line">沧海行 · 古风异能<i class="aa-art-icon" aria-hidden="true"></i></span><span class="aa-line aa-crafts">魂匠、器匠、骨匠</span><span class="aa-line">${star}三类匠人的造型设计</span></h2>
          <p>这是我加入动漫团队后的首个正式项目，需通过 AI 制作快速完成立项 PV。项目以古风异能与少年竞技为核心，强调三类匠人的能力差异与东方机关美学。前期角色造型偏传统仙侠，同质化明显，面临延期风险。我中途接手角色设计，重新确立美型方向，强化三类匠人的视觉辨识度，按期完成交付。</p>
        </div>
        <div class="aa-still-stage">
          ${join(stills,([key,title])=>imgButton(art(key),'沧海行 · '+title,'(max-width:760px) 94vw, min(98vw, 135vh)',''))}
          <div class="aa-still-tabs" role="group" aria-label="沧海行美术静帧">${join(stills,([,title],i)=>
            `<button type="button" data-still="${i}" aria-label="查看${title}静帧"></button>`)}</div>
        </div>
      </div>
    </article>`

  const gallery = anime.querySelector('.aa-stills')
  const images = gallery.querySelectorAll('.aa-zoom')
  const controls = gallery.querySelectorAll('[data-still]')
  // Keep the current illustration until its replacement is ready. A late
  // load must never undo a subsequent click or scroll in the other direction.
  let requestedStill = 0
  const ready = button => button.firstElementChild.naturalWidth > 0 && button.firstElementChild.complete
  function paintStill() {
    let index = requestedStill
    if (!ready(images[index])) {
      if ([...images].some(button=>!button.hidden && ready(button))) return
      const fallback = [...images].findIndex(ready)
      if (fallback >= 0) index = fallback
    }
    images.forEach((image,i)=>image.hidden=i!==index)
    controls.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
  }
  images.forEach(button=>button.firstElementChild.addEventListener('load',paintStill))
  function showStill(index) {
    requestedStill = index
    paintStill()
  }
  showStill(stills.length-1)
  const artSequence = sequence(gallery,{count:stills.length,render:showStill})
  controls.forEach((button,i)=>button.addEventListener('click',()=>artSequence.select(i)))

  const observe = (element, fn, threshold=0) => {
    const observer = new IntersectionObserver(([entry])=>{
      fn(entry.isIntersecting && entry.intersectionRatio >= threshold && !!entry.boundingClientRect.width)
    }, { threshold })
    observer.observe(element)
    return observer
  }
  const posters = anime.querySelector('.aa-posters')
  const fade = observe(posters, visible=>{
    if (visible) { posters.classList.add('aa-seen'); fade.disconnect() }
  })
  // AI workflow. The two ensembles share a single accordion step.
  const stageData = [
    ['美学定义','美学定义','我以杭州街巷为日常背景，用空间错位表现神力介入。异能色在日常里只占 5%，战斗时提高到 30%。'],
    ['AI 阵容开发','阵容开发','我从剧本里拆出人物关系，用剪影、体态和服装区分阵营，再用 AI 并排试出多组造型，挑出站在一起也好认的角色。'],
    ['角色资产制作','资产制作','我先用四宫格对比不同角度，核对脸型、发色和耳机位置，再把选定的造型做成半身图，作为后续视频的角色参考。'],
    ['角色视频测试','视频测试','我用面部特写测试角色表演，先看视线落点和眨眼节奏，再检查表情变化时，五官和发丝能否保持稳定。']
  ]
  const castData = [
    ['主角团','主角团 MAIN CAST','我确立角色设计基准，Agent 解析角色弧光与阵营关系，推演差异化造型开发，最终由我统筹阵容定稿。'],
    ['群演','阵容 Agent','依据剧本与美学规范拆解群演需求，调用 Lineup Skill 生成整组候选。']
  ]
  const stageMotion = (key,poster,title,rate=1) => `<div class="aa-pane" hidden>
    <video playsinline muted loop preload="none" disablepictureinpicture data-rate="${rate}" aria-label="${title}" data-lazy-poster="${src(work(poster))}" data-movie="${key}"></video>
    <div class="aa-transport" role="group" aria-label="${title}播放控制">
      <button type="button" aria-label="播放" title="播放">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6 3 21 12 6 21Z"/><path d="M5 3h5v18H5zm9 0h5v18h-5z"/>
        </svg>
      </button>
      <input type="range" min="0" max="1" step="0.01" value="0" aria-label="播放进度" disabled>
    </div>
  </div>`
  const previewBar = (title,n) => `<div class="aa-toolbar"><b>${title}</b><span>阶段预览</span><span>${num(n)} &nbsp;/&nbsp; 04</span></div>`
  const menuButton = title => `<button class="aa-menu" type="button" aria-label="${title}" aria-expanded="false"><span></span></button>`
  const overview = `<article class="aa-overview">
    <section class="flow-banner aa-cover" aria-label="AI 工作流"></section>
    <header class="aa-project">
      <h2><span class="aa-line"><span class="aa-tag">项目总览</span>从美学定义${gridIcon}</span><span class="aa-line">${gridIcon}到整组角色</span></h2>
      <p><small>我的职责</small>设定美术方向，开发角色，设计 AI 创作流程。</p>
    </header>
    <div class="aa-stage-track"><div class="aa-stage long-panel">
      <div class="aa-accordion">${join(stageData,([label,,copy],i)=>`
        <div><button type="button" data-show="${[0,1,3,4][i]}" aria-expanded="${!i}">${label}</button>
        <div class="aa-stage-note"><b aria-hidden="true">${num(i+1)}</b><p>${copy}</p></div></div>`)}</div>
      <div class="aa-monitor aa-window">
        <div class="aa-bar">${previewBar('美学定义',1)}${menuButton('选择预览阶段')}</div>
        <div class="aa-menu-list" hidden>${join(['美学定义','主角团','群演','角色资产制作','角色视频测试'],(label,i)=>`<button type="button" data-show="${i}">${label}</button>`)}</div>
        <div class="aa-screen">
          ${stageMotion('M23','01_美学定义1','美学定义')}
          ${join(castData,([key,title,copy])=>`<figure class="aa-pane" hidden>
            ${img(work('02_'+key),key,'(max-width:760px) 92vw, 60vw')}
            <figcaption><b>${title}</b><span>${copy}</span></figcaption></figure>`)}
          ${stageMotion('M25','03_角色资产封面','角色资产制作',1.2)}
          ${stageMotion('M26','04_视频测试封面','角色视频测试')}
        </div>
        <div class="aa-cast-buttons" hidden><button type="button" data-show="1">主角团</button><button type="button" data-show="2">群演</button></div>
      </div>
    </div></div>
  </article>`

  const flowData = [
    ['美学定义','我 · 美术指导','确定风格和用色规则'],
    ['阵容开发','阵容 Agent','主角团与群众角色分组开发'],
    ['人工定稿','我 · 设计与筛选','指定局部替换，复核定稿'],
    ['并行制作','资产 Agent','按角色生成多角度资产'],
    ['动态质检','质检 Agent + 人工','复核表情和五官稳定性'],
    ['资产交付','交付 Agent','整理全身与面部三视图']
  ]
  const flow = `<article class="aa-flow">
    <h2><span class="aa-line">多${display('AGENT',251)}自动化${gridIcon}角色生产</span></h2>
    <p class="aa-flow-caption">角色开发经验<span>　/　</span>人工确定设计方向与定稿，Agent 分担重复操作。</p>
    <div class="aa-board">
      <div class="aa-flow-row"><b>运行底座</b><div>共享上下文<small>剧本 · 美学标准 · 参考版本</small></div><div>总控 Agent<small>拆分任务 · 汇总验收</small></div><div>Harness<small>版本注入 · 并行队列 · 返工路由</small></div></div>
      <div class="aa-node-labels"><span>项目级  /  整组开发</span><span>角色级  /  按角色并行</span><span class="aa-hint">悬停图片查看大图</span></div>
      <div class="aa-nodes">${join(flowData,([title,role,desc],i)=>`
        <div class="aa-node"><button type="button" data-preview="${i}" aria-expanded="false" aria-label="查看${title}大图">
          ${img(work('流程_缩略图_'+num(i+1)+'_'+title),title,'(max-width:760px) 42vw, 12vw')}</button>
          <h3>${title}</h3><p>${role}</p><small>${desc}</small>${i===4 ? '<span class="aa-pass">通过</span>' : ''}
          ${i<flowData.length-1 ? '<svg class="aa-connector" aria-hidden="true" viewBox="0 0 33 12"><path d="M0 6H33M14 1l5 5-5 5" vector-effect="non-scaling-stroke"/></svg>' : ''}</div>`)}</div>
      <div class="aa-flow-branches"><span>Harness 分发角色工单</span><span>未通过</span><i></i><i></i><i></i></div>
      <div class="aa-flow-row"><b>定向返工</b><div><small>局部偏差</small>局部修复 → 单角色复验</div><div><small>角色结构失效</small>重做该角色母稿 → 再预演</div><div><small>整组同类偏差</small>回到阵容评审</div></div>
    </div>
    <div class="aa-floating" hidden></div>
  </article>`


  // These are summaries of the visible SKILL.md previews. No full source documents were provided.
  const docs = [
    ['美术风格提炼','art-style-agent','统一剧本驱动的 CG 电影角色概念生成系统中的美术风格。'],
    ['概念设计','concept-design-workflow','解析设计简报，组织影视与游戏制作中的 AI 概念设计流程。'],
    ['角色视觉设定','cvaa-v3','通过十个维度搭建角色视觉资产，推演具有电影感与视觉冲突的角色。'],
    ['剧本造型设计','mj-script-character-concept','依据剧本、世界观、角色关系和生产约束建立服装命题，迭代中文 Midjourney 角色概念提示词。'],
    ['MJ角色概念设计','mj-character-concept','读取项目人设、美学和阵营资料，将角色性转译为具体造型，再根据出图反馈优化。'],
    ['混合风格特效','stylized-3d-hybrid-vfx','结合 3D 主体、2D 图形化特效与涂鸦笔触，生成混合风格的视觉提示词。'],
    ['角色剪影','script-to-character-silhouettes','从剧本、分场或角色设定中提取人物，按指定美术风格设计可对比的全身剪影与廓形。'],
    ['群像阵容设计','character-lineup','用一条提示词生成多位角色的全身阵容草图，覆盖统一人群、路人、NPC 与配角群像。'],
    ['角色设计','character-design','设计轮廓清晰、容易记住且能引起情感共鸣的游戏角色，兼顾不同尺寸和场景。'],
    ['角色协同设计','character-design-studio','通过多 Agent 协作，把简短的角色描述扩展为详细的角色概念。'],
    ['角色视觉开发','ai-character-design-workflow','从剧本和角色资料着手，建立系统化的 AI 角色设计流程。'],
    ['概念提示词优化','character-concept-prompt-engineering','把角色设定、视觉参考与审美约束转译为 Midjourney 可以执行的提示词。'],
    ['草图转3D','character-sketch-to-3d','将单张或批量角色草图转为写实电影级 3D 图生图提示词。保留人物与服装设计，依据回图定点修正。'],
    ['CG资产还原','cg-character-asset-prompts','依据角色参考图编写或修订中文 CG 建模、材质贴图与渲染质感提示词，推导侧背视角。'],
    ['过场角色精修','cinematic-cg-character-v3','依据参考图编写、验证或迭代游戏 CG 过场角色提示词，保持角色身份、服装和原有审美。'],
    ['服装反推','服装反推提示词','从角色图或文字描述反推服装提示词，经过解析、分配编号、改写定妆照提示词与质检，输出结构化文件。'],
    ['服装修复','garment-restoration-cards','从模糊服装图中识别修复范围、服装分区、材料和工艺，生成任务卡与材质卡。'],
    ['服装资产入库','服装生图入库','读取服装反推后的中间文件，串行生成正面和侧背视图，下载、重命名并处理人脸遮挡。'],
    ['故事与剧本写作','anine-guided-story-writing','将点子、梗概、大纲或现有草稿发展为剧集、电影、小说、游戏剧情等不同形式的故事。'],
    ['小说转剧本','novel-to-script','把小说或网文转为可拍摄、剪辑、分镜和配音的漫剧或剧本。'],
    ['导演编剧审稿','director-screenwriter-review','兼顾编剧顾问与导演视角，审核剧本、导演阐述、分场分镜和前制输入，定位戏剧因果与执行断点。'],
    ['导演拉片','director-scene-analysis','从导演视角分析运镜、调度、声音及前后镜头的配合，支持关键镜头组分析与完整逐镜拆解。'],
    ['逐镜拆解','director-shot-breakdown','依据影片、CG 短片、预告、广告、动画或连续图像，逐镜整理画面证据。'],
    ['AI导演','omniailab-ai-director','通过全流程 AI 导演方法协助创作者判断作品形态和创作方向。'],
    ['角色动态预演','character-motion-previs','由角色草图或资产推导性格，生成棚拍与场景版 5 秒动态预演提示词。'],
    ['角色站位图','tig-blocking-map','用彩色轮廓示意图说明角色站位和调度关系，适用于 Seedance 与 Higgsfield。'],
    ['实拍广告分镜','jimeng-live-action-director','分析参考图、成片、音频、剧本与商品利益点，检查用于写实广告或剧情插播的资产是否齐全。'],
    ['镜头灯光设计','seedance-lighting','用于镜头打光设计。'],
    ['镜头反推','video-prompt-reverse','由已有视频反推逐镜描述和视频生成提示词，关注镜头运动。'],
    ['视频生成导演','jimeng-seedance-director-pro','面向即梦、Dreamina 的视频生成导演工作。'],
    ['美学评审','aesthetic-reviewer','对 AI CG 关键帧进行审美审查。'],
    ['多方案比选','aesthetic-museum-critic','按照审美分类审核和比较角色设计方案。'],
    ['回图诊断','aesthetic-museum-critic-execution','审核返回的角色设计图。'],
    ['自动遮脸','自动挡脸','检测人像照片中从眉毛到下巴的五官区域并进行遮挡。'],
    ['声音与画面同步','seedance-audio','对齐对白、口型与动作，按镜头节奏安排音效和音乐。'],
    ['生成视频质检','seedance-troubleshoot','排查画面抖动、角色变形与动作偏差，定位问题并提出修改建议。']
  ]
  const skills = [
    ['美学定义',0,1,2,3],
    ['阵容开发',6,7,['角色概念设计',4],['游戏角色设计',8]],
    ['人工定稿',30,31,32,11],
    ['并行制作',['草图转 3D',12],['CG 资产还原',13],14,24],
    ['动态质检',35,'面部表情测试','服装穿模检测','动作稳定性测试'],
    ['资产精修','2D 转 3D','角色三视图生成','局部造型修正','服装材质优化']
  ]
  const categories = ['剧本与导演','风格与概念','角色与阵容','服装与资产','动态与镜头','评审与交付']
  const groups = [1,1,2,1,2,1,2,2,2,2,2,1,3,3,3,3,3,3,0,0,0,0,0,0,4,4,4,4,4,4,5,5,5,5,4,5]
  const skillPaths = [
    'M3 17 17 3l4 4L7 21H3z M14 6l4 4',
    'M1.5 4h21v16h-21z M2 15l6-6 8 8m-2-2 3-3 5 5',
    'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10',
    'M1.5 5h21v14h-21z M10 9l5 3-5 3z',
    'M2 5h8l3 3h9v12H2z'
  ]
  const skillItem = (item,i) => {
    const icon=`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${skillPaths[i%skillPaths.length]}"/></svg>`
    if (typeof item === 'string') return `<span>${icon}${item}</span>`
    const [title,index] = Array.isArray(item) ? item : [docs[item][0],item]
    return `<button type="button" data-doc="${index}">${icon}${title}</button>`
  }
  const library = `<article class="aa-library">
    <h2 class="aa-chapter"><span class="aa-line">${display('AI',71)}创作技能库${gridIcon}</span><span class="aa-line">${display('CREATIVE SKILLS LIBRARY',932)}</span></h2>
    <div class="aa-window aa-library-frame" data-view="0">
      <div class="aa-bar"><div class="aa-dots" aria-hidden="true"></div>
        <div class="aa-toolbar"><b>创作技能</b><span>按阶段</span><span>24 项</span></div>
        ${menuButton('选择技能分类')}
      </div>
      <div class="aa-menu-list" hidden>${join(categories,(name,i)=>`<button type="button" data-category="${i}">${name}</button>`)}</div>
      <div class="aa-tabs"><button type="button" data-view="0" aria-pressed="true">角色生产</button><button type="button" data-view="1" aria-pressed="false">技能文档</button><span>01　/ 02</span></div>
      <div class="aa-library-pages">
        <div class="aa-skills">${join(skills,([label,...items],i)=>`<div class="aa-skill-row">
          <h3><small>${num(i+1)}</small>${label}</h3>${join(items,(item,j)=>skillItem(item,i+j))}</div>`)}</div>
        <div class="aa-summary" hidden>
          <div class="aa-files" data-inner-scroll>${join(docs,([title,key,summary],i)=>`<button type="button" data-doc="${i}">
            <span>● ● ●　 SKILL.md</span><b>${title}</b><small>${key}<br>${summary}</small></button>`)}</div>
          <div class="aa-categories"><button type="button" data-category="-1">36 份技能文档</button>${join(categories,(c,i)=>`<button type="button" data-category="${i}">${c}</button>`)}</div>
        </div>
        <div class="aa-doc" hidden><button type="button" class="aa-close-doc">返回列表</button><div data-inner-scroll tabindex="0"></div></div>
      </div>
    </div>
  </article>`
  const wikiData = [
    ['共享知识','让知识和经验有共同的出处','个人知识库','我和 Agent 共享的，是跨领域的设计经验。',
      '读过的书、做过的项目、修改过的方案，我和 Agent 都能从同一份 Wiki 里查到。每条方法都能追溯到原文或项目记录。',
      `<div class="aa-knowledge">${join([
        ['角色设计','群像生图与对照测试'],['平面设计','版式网格与信息层级设计'],
        ['品牌识别','Logo 光学校正与尺寸适配'],['色彩与光影','色彩脚本与情绪光影演进'],
        ['声音设计','声音如何改变镜头时间感'],['AI 工作流','Agent、Skill 与 Harness']
      ],([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`)}</div>`],
    ['共同整理','把资料和复盘写成可用的方法','整理记录','我判断哪些经验值得保留，Agent 整理成笔记。',
      '我选出有参考价值的资料和项目改稿，说明当时为什么这样改。Agent 核对出处，关联已有笔记，经我确认后更新 Wiki。',
      `<div class="aa-distill"><div><small>Ingest　整理资料</small><b>从书里提取设计方法</b><p>标明原文出处和方法适用的条件</p></div>
      <div><small>Distill　提炼经验</small><b>从改稿中复盘设计取舍</b><p>对照前后两版，记录修改理由</p></div></div>
      <small>共享 Wiki　/　整理结果</small><h4>换个项目，这条经验还适用吗？</h4><p>下次遇到类似问题，我能回看当时的限制、方案和取舍，再决定是否沿用。</p>`],
    ['渐进式披露','按任务逐层查找相关经验','知识检索机制　/　Progressive Disclosure','知识库持续增长，上下文按需加载。',
      '我把知识库分成索引、概念和原文三层。Agent 先看索引，再按任务需要逐层查阅。信息足够时就停下，避免无关资料占用上下文。',
      `<div class="aa-context"><b>Context　任务上下文</b>明确当前目标、背景与约束条件</div>
      <ol class="aa-index"><li><span>索引</span>浏览知识目录，定位相关主题</li><li><span>概念</span>查阅设计方法，了解适用条件</li><li><span>原文</span>需要核实细节时，回到原始资料</li></ol>`],
    ['设计应用','把经验用到具体的设计决策中','设计决策与复盘　/　Design Review','过去的经验，这次还适用吗？',
      'Agent 整理以往方案的选择依据和适用条件。我结合这次的设计目标，决定哪些经验可以沿用，哪些需要重新验证。',
      `<table><thead><tr><th>阶段</th><th>Agent</th><th>我</th></tr></thead><tbody>
        <tr><th>明确标准</th><td>梳理需求与过往经验</td><td>确定优先满足的视觉目标</td></tr>
        <tr><th>比较方案</th><td>按同一标准列出差异</td><td>权衡得失，决定修改方向</td></tr>
        <tr><th>验证结果</th><td>对照修改前后的变化</td><td>判断问题是否解决，确认定稿</td></tr>
      </tbody></table><div class="aa-writeback"><small>复盘写回 Wiki</small>记录为什么这样选，以及在什么条件下有效。</div>`]
  ]
  const wiki = `<article class="aa-wiki">
    <header><h2><span>LLM– WIKI</span>我和Agent共同成长${gridIcon}</h2><p>个人知识库</p></header>
    <div class="aa-wiki-grid"><div class="aa-wiki-tabs">${join(wikiData,([title,caption],i)=>`<button type="button" data-wiki="${i}" aria-pressed="${!i}">
      <span>${num(i+1)}</span><strong>${title}</strong><small>${caption}</small></button>`)}</div>
      <div class="aa-windows">${join(wikiData,([title,,topic,headline,copy,body],i)=>`
        <div class="aa-window aa-wiki-card" data-wiki-card="${i}">
          <div class="aa-bar">${previewBar(title,i+1)}${menuButton('选择成长阶段')}</div>
          <div class="aa-menu-list" hidden>${join(wikiData,([name],n)=>`<button type="button" data-wiki="${n}">${name}</button>`)}</div>
          <div class="aa-wiki-page"><h3>${headline}</h3><p>${copy}</p>${body}</div>
        </div>`)}</div>
    </div>
  </article>`
  ai.innerHTML = overview + flow + library + wiki


  const stage = ai.querySelector('.aa-stage')
  const panes = [...stage.querySelectorAll('.aa-pane')]
  const flowBoard = ai.querySelector('.aa-board')
  const frame = ai.querySelector('.aa-library-frame')
  const growth = ai.querySelector('.aa-wiki-grid')
  const narrow = matchMedia('(max-width:760px)')
  // Only visible, selected clips play. Keep the native poster and loop.
  const players = [...document.querySelectorAll('#anime video, #ai video')]
  const postersNearView = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const clip = entry.target
      if (clip.dataset.lazyPoster) clip.poster = clip.dataset.lazyPoster
      observer.unobserve(clip)
    }
  }, {rootMargin:'480px 0px'})
  players.forEach(clip => postersNearView.observe(clip))
  const records = new Map()
  const topbar = document.getElementById('topbar')
  for (const video of players) {
    const box = video.parentElement
    // Reloading a failed media source resets the speed to its default.
    if (video.dataset.rate) video.defaultPlaybackRate = video.playbackRate = Number(video.dataset.rate)
    const mute = box.querySelector('[data-action="mute"]')
    const threshold = box.classList.contains('aa-pane') ? .35 : .001
    const retry = document.createElement('button')
    retry.type = 'button'
    retry.className = 'aa-retry'
    retry.hidden = true
    box.append(retry)
    // A visitor's pause belongs to this clip, independent of visibility pauses.
    let visible = false, timer = 0, delay = 750, userPaused = false, scrubbing = false
    const active = () => visible && !userPaused && !scrubbing && !document.hidden && !video.closest('[hidden]')
    function clearRetry() {
      clearTimeout(timer)
      timer = 0
      delay = 750
      retry.hidden = true
    }
    function failed() {
      if (!active() || timer) return
      retry.textContent = '加载失败，点击重试'
      retry.hidden = false
      timer = setTimeout(()=>{ timer = 0; sync() },delay)
      delay = Math.min(delay*2,12000)
    }
    function sync() {
      if (!active()) {
        clearRetry()
        video.pause()
        return
      }
      if (timer) return
      // play() alone cannot recover a failed media request after the local
      // preview restarts. Reload only the failed element, never a paused clip.
      if (!video.hasAttribute('src')) {
        video.src=movie(video.dataset.movie)
        if (CLY.bufferPreview(video,sync)) return
      }
      else if (video.error) video.load()
      if (!video.paused) return
      video.play().catch(error=>{
        if (!active() || error.name==='AbortError') return
        if (error.name!=='NotAllowedError') return failed()
        if (!video.muted) {
          video.muted = true
          return sync()
        }
        retry.textContent = '播放视频'
        retry.hidden = false
      })
    }
    function visibility(entry) {
      if (!entry.isIntersecting || !entry.intersectionRect.height) visible=false
      else if (entry.intersectionRatio>=threshold) visible=true
      sync()
    }
    const resume = () => { clearRetry(); sync() }
    records.set(video,{sync,visibility,resume})
    video.addEventListener('playing',clearRetry)
    video.addEventListener('error',failed)
    retry.addEventListener('click',resume)
    const controls = box.querySelector('.aa-transport')
    if (controls) {
      const toggle = controls.querySelector('button')
      const seek = controls.querySelector('input')
      let progressFrame = 0
      function paintTime() {
        if (seek.disabled) return
        if (!scrubbing) seek.value = video.currentTime
        seek.style.setProperty('--played', 100 * seek.valueAsNumber / video.duration + '%')
      }
      function syncDuration() {
        seek.disabled = !Number.isFinite(video.duration) || video.duration <= 0 || !!video.error
        seek.max = seek.disabled ? 1 : video.duration
        if (seek.disabled) {
          seek.value = 0
          seek.style.removeProperty('--played')
          seek.removeAttribute('aria-valuetext')
        } else paintTime()
      }
      function describeTime() {
        if (!seek.disabled) seek.setAttribute('aria-valuetext',`${seek.value} 秒，共 ${+video.duration.toFixed(2)} 秒`)
      }
      // The shortest preview lasts just over two seconds. A timeupdate event
      // alone would move its thumb in large jumps.
      function tick() {
        paintTime()
        progressFrame = requestAnimationFrame(tick)
      }
      function paintPlayback() {
        const playing = !video.paused && !video.error
        controls.classList.toggle('is-playing',playing)
        toggle.title = playing ? '暂停' : '播放'
        toggle.setAttribute('aria-label',toggle.title)
        cancelAnimationFrame(progressFrame)
        if (playing) tick()
        else paintTime()
      }
      toggle.addEventListener('click',()=>{
        userPaused = !video.paused && !video.error
        // A visible button can be pressed before the autoplay threshold.
        if (!userPaused) visible = true
        resume()
      })
      seek.addEventListener('input',()=>{
        if (!scrubbing) video.currentTime = seek.valueAsNumber
        paintTime()
        describeTime()
      })
      seek.addEventListener('pointerdown',event=>{
        if (!event.isPrimary || event.button !== 0 || seek.disabled) return
        scrubbing = true
        video.pause()
        seek.setPointerCapture(event.pointerId)
      })
      seek.addEventListener('lostpointercapture',()=>{
        if (scrubbing && !seek.disabled) video.currentTime = seek.valueAsNumber
        scrubbing = false
        sync()
      })
      for (const name of ['play','pause','error','emptied']) video.addEventListener(name,paintPlayback)
      for (const name of ['durationchange','error','emptied']) video.addEventListener(name,syncDuration)
      video.addEventListener('seeked',paintTime)
      video.addEventListener('timeupdate',describeTime)
    }
    if (mute) {
      mute.addEventListener('click',()=>{video.muted=!video.muted;sync()})
      video.addEventListener('volumechange',()=>mute.textContent=video.muted?'开启声音':'静音')
    }
  }
  let mediaObserver
  function updateMediaViewport() {
    mediaObserver?.disconnect()
    mediaObserver=new IntersectionObserver(entries=>{
      for (const entry of entries) records.get(entry.target).visibility(entry)
    },{rootMargin:`-${topbar.offsetHeight}px 0px 0px`,threshold:[0,.001,.35]})
    players.forEach(v=>mediaObserver.observe(v))
  }
  updateMediaViewport()
  new ResizeObserver(updateMediaViewport).observe(topbar)
  document.addEventListener('visibilitychange',()=>records.forEach(record=>record.sync()))
  window.addEventListener('online',()=>records.forEach(record=>record.resume()))
  window.addEventListener('pageshow',()=>records.forEach(record=>record.sync()))

  let openMenu
  // Five stops share one window. Both cast stills identify as stage 02.
  let phase = -1
  function switchPhase(next) {
    if (next===phase) return
    closeMenu()
    panes[phase]?.querySelector('video')?.pause()
    phase=next
    const selected = [0,1,1,2,3][phase]
    panes.forEach((pane,i)=>pane.hidden=i!==phase)
    records.get(panes[phase].querySelector('video'))?.sync()
    stage.querySelectorAll('.aa-accordion>div').forEach((item,i)=>{
      item.classList.toggle('aa-open',selected===i)
      item.querySelector('button').setAttribute('aria-expanded',String(selected===i))
    })
    stage.querySelector('.aa-toolbar').outerHTML = previewBar(stageData[selected][1],selected+1)
    stage.querySelector('.aa-cast-buttons').hidden = selected!==1
    stage.querySelectorAll('.aa-cast-buttons button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.show===phase)))
  }
  switchPhase(0)
  const stages = sequence(stage,{track:stage.parentElement,count:panes.length,render:switchPhase})
  stage.addEventListener('click',e=>{
    const dest=e.target.closest('[data-show]')
    if (!dest) return
    const next=+dest.dataset.show
    stages.select(next===1 && phase===1 && dest.closest('.aa-accordion') ? 2 : next)
  })

  // A single floating preview is repositioned for each of the six unscaled thumbnails.
  const floating = ai.querySelector('.aa-floating')
  const hint = ai.querySelector('.aa-hint')
  const showHint=observe(flowBoard,visible=>{
    if (visible) {
      setTimeout(()=>hint.classList.add('aa-faded'),4000)
      showHint.disconnect()
    }
  },.3)
  let previewButton
  function closePreview() {
    if (!previewButton) return
    previewButton.setAttribute('aria-expanded','false')
    previewButton=null
    floating.hidden=true
  }
  function showPreview(button) {
    closePreview()
    const n=+button.dataset.preview
    const label=flowData[n][0]
    const rect=button.getBoundingClientRect()
    const nav=document.getElementById('topbar')?.offsetHeight||0
    const ratio=[1,2].includes(n) ? 872/1312 : 738/1312
    const above=rect.top-nav-22
    const below=innerHeight-rect.bottom-22
    const onTop=above>160 || above>=below
    const w=Math.max(1,Math.min(656,innerWidth-28,Math.max(130,(onTop ? above : below))/ratio))
    floating.style.width=w+'px'
    floating.style.left=Math.max(14,Math.min(innerWidth-w-14,rect.x+rect.width/2-w/2))+'px'
    floating.style.top=(onTop ? rect.top-12-w*ratio : rect.bottom+12)+'px'
    const preview = new Image()
    preview.src=src(work('流程_'+num(n+1)+'_悬停_'+label))
    preview.alt=label+'大图'
    floating.replaceChildren(preview)
    floating.hidden=false
    button.setAttribute('aria-expanded','true')
    previewButton=button
  }
  for(const b of flowBoard.querySelectorAll('[data-preview]')) {
    b.onpointerenter=e=>{ if(e.pointerType==='mouse')showPreview(b) }
    b.onpointerleave=e=>{ if(e.pointerType==='mouse')closePreview() }
    b.onfocus=()=>{ if (b.matches(':focus-visible')) showPreview(b) }
    b.onblur=()=>{ if(previewButton===b)closePreview() }
    b.onclick=()=>showPreview(b)
  }
  addEventListener('scroll',closePreview,{passive:true})
  addEventListener('resize',closePreview)

  // Library and document excerpts share a window and restore the originating control and scroll offset.
  const lists=[frame.querySelector('.aa-skills'),frame.querySelector('.aa-summary')]
  const files=frame.querySelector('.aa-files')
  const doc=frame.querySelector('.aa-doc')
  const docBody=doc.querySelector('[data-inner-scroll]')
  const backButton=doc.querySelector('button')
  let tab=0,category=-1,fromCard=null,fromY=0
  function displayTab(next,filter=-1) {
    tab=next
    category=filter
    frame.dataset.view=String(tab)
    doc.hidden=true
    lists.forEach((list,i)=>list.hidden=tab!==i)
    frame.querySelectorAll('.aa-tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===tab)))
    frame.querySelector('.aa-tabs span').textContent=num(tab+1)+'　/ 02'
    files.querySelectorAll('button').forEach((b,i)=>b.hidden=filter!==-1 && groups[i]!==filter)
    frame.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.category===filter)))
    const count=filter===-1 ? docs.length : groups.filter(group=>group===filter).length
    frame.querySelector('.aa-toolbar').innerHTML=`<b>创作技能</b><span>${tab ? categories[filter]||'全览' : '按阶段'}</span><span>${tab? count+' 份':'24 项'}</span>`
    files.classList.toggle('aa-filtered',filter!==-1)
    files.scrollTop=0
  }
  function openDocument(button) {
    const index=+button.dataset.doc
    const [title,key,summary]=docs[index]
    const cat=groups[index]
    if(doc.hidden) {fromCard=button;fromY=files.scrollTop}
    lists.forEach(list=>list.hidden=true)
    frame.dataset.view='doc'
    doc.hidden=false
    docBody.innerHTML=`<div class="aa-excerpt"><small>${categories[cat]}　/　SKILL.md 摘要</small>
      <h3>${title}</h3><code>${key}</code><p>${summary}</p>
      <h4>相关技能</h4>${join(docs,([name,,desc],i)=>groups[i]===cat && i!==index ? `<button type="button" data-doc="${i}"><b>${name}</b><span>${desc}</span></button>`:'')}</div>`
    docBody.scrollTop=0
    backButton.focus({preventScroll:true})
  }
  function returnToList() {
    displayTab(tab,category)
    files.scrollTop=fromY
    fromCard?.focus({preventScroll:true})
  }
  displayTab(0)
  const librarySequence = sequence(frame.closest('.aa-library'),{count:2,render:next=>{
    closeMenu()
    displayTab(next)
  }})
  function selectTab(next,filter=-1) {
    // Selecting the current tab can also dismiss a document or clear a filter.
    const same = librarySequence.index===next
    librarySequence.select(next)
    if (same || filter!==-1) displayTab(next,filter)
  }
  frame.addEventListener('click',e=>{
    const b=e.target.closest('button')
    if (!b) return
    if (b===backButton) returnToList()
    else if (b.dataset.view!=null) selectTab(+b.dataset.view)
    else if (b.dataset.doc!=null) openDocument(b)
    else if (b.dataset.category!=null) selectTab(1,+b.dataset.category)
  })
  frame.addEventListener('keydown',e=>{
    if (e.key==='Escape' && !doc.hidden && frame.querySelector('.aa-menu-list').hidden) returnToList()
  })

  let wikiStep=0
  function pickWiki(i) {
    if(i<0||i>=wikiData.length||narrow.matches) return false
    closeMenu()
    wikiStep=i
    growth.style.setProperty('--step',i)
    growth.querySelectorAll('.aa-wiki-tabs button').forEach((btn,n)=>{
      btn.setAttribute('aria-pressed',String(n===i))
      if (n>1) btn.querySelector('small').textContent=i<2 ? wikiData[n][1] : n===2 ? '分层组织知识，按需加载上下文' : '把经验转化为设计判断'
    })
    ai.querySelector('.aa-wiki header p').textContent=wikiData[i][2]
    growth.querySelectorAll('.aa-wiki-card').forEach((card,n)=>card.hidden=i!==n)
    return true
  }
  function layoutWiki(){
    if (!narrow.matches) pickWiki(wikiStep)
    else growth.querySelectorAll('.aa-wiki-card').forEach(card=>card.hidden=false)
  }
  narrow.addEventListener('change',layoutWiki)
  layoutWiki()
  const wikiSequence = sequence(growth.closest('.aa-wiki'),{count:wikiData.length,render:pickWiki})
  growth.addEventListener('click',e=>{
    const b=e.target.closest('[data-wiki]')
    if(b)wikiSequence.select(+b.dataset.wiki)
  })

  function closeMenu(focus=false) {
    if (!openMenu) return
    openMenu.setAttribute('aria-expanded','false')
    openMenu.closest('.aa-window').querySelector('.aa-menu-list').hidden=true
    if (focus) openMenu.focus({preventScroll:true})
    openMenu=null
  }
  document.addEventListener('click',e=>{
    if (!e.target.closest('[data-preview]')) closePreview()
    const b=e.target.closest('#ai .aa-menu')
    const wasOpen=b===openMenu
    closeMenu()
    if (b && !wasOpen) {
      b.setAttribute('aria-expanded','true')
      b.closest('.aa-window').querySelector('.aa-menu-list').hidden=false
      openMenu=b
    }
  })
  document.addEventListener('keydown',e=>{if (e.key==='Escape'){closeMenu(true);closePreview()}})
  document.addEventListener('routechange',()=>{closePreview();closeMenu()})
})()

