(() => {
  'use strict';
  const {img, src, movie, sequence, go, back, reduced} = window.CLY;
  const hall = document.getElementById('cinema');
  const film = document.getElementById('film');
  const two = n => String(n).padStart(2, '0');
  const time = n => `${two(Math.floor(n / 60))}:${two(Math.floor(n % 60))}`;
  const asset = name => '05_视频_' + name;

  // Match the loudest 400 ms passages across the three original mixes.
  // These levels only apply to the full player. Cover previews stay muted.
  const films = [
    {
      name: '梦境跳跃', title: '梦境跳跃', type: '场景动画', source: 'dream', duration: 26,
      initialVolume: 0.32,
      description: '从泡泡星球出发，穿过荷叶与星海，抵达圣诞苹果屋。\n镜头跟着小人一路向前跑，再把视线交给纸鹤和纸船，\n让六个世界连成一趟奇妙的旅程。',
      cues: [1, 8, 13, 16, 20, 25],
      colors: '02113f 013e8f 99145d 3864c4 40767f 0c8f98 728f19 0993e3 f2672a bf51ca 7285cc 3eafea 6ce5e2 dcde51 efe5e7'
    },
    {
      name: '我敕封神明', title: '我敕封神明', type: '角色短片', source: 'M18', duration: 12,
      initialVolume: 0.38,
      // Only the lobby uses this sharp frame at 00:00.125. The project deck keeps its own still.
      hallCover: 'assets/hall-M18-f003.webp',
      description: '从少女抬手扶眼镜的手势，到白发青年的目光，\n近景把几位角色一一带到观众面前。镜头拉远，\n人物的轮廓和异能的颜色在交锋中显现。',
      // V19 runs at 24 fps. Each thumbnail corresponds to a frame inside
      // its printed second. Seek just inside that frame to avoid rounding down.
      cues: [44, 60, 114, 156, 228, 269].map(frame => (frame + .1) / 24),
      colors: '35050c 222f2f 593429 8c3223 36536a 715343 6c52a7 526c89 cf5b3d 966ccd 748cb2 ad8f81 cd9fef d7b9ab f4e9eb'
    },
    {
      name: '借过有妖', title: '借过，有妖', type: '原创动画 · 开场选段', source: 'zhumo', duration: 17,
      initialVolume: 0.84,
      description: '旧城里，藏着看不见的妖。\u2028傍晚的列车照常驶过旧城。街上行人匆匆，只有分散在城里各处的五名队员察觉到异样，开始向同一个地方集结。',
      cues: [2, 6, 9, 12, 14, 16],
      colors: '030c20 2c0801 34262a 734229 485670 a36d49 f25432 6c7cad ef8755 cd9d50 cb928b 979ae1 e0af69 f6c489 c1cef2'
    }
  ];
  // The two 24 fps masters supply separate gallery stills. The project deck
  // keeps its original exports, while the lightbox uses each full-width frame.
  function galleryFrame(i, frame, height) {
    const id = `gallery-${films[i].source}-f${frame}`;
    window.CLYAssets[id] = [1920, height, id, 'webp', [1920]];
    return [i, frame / 24, id];
  }
  const stills = [
    [0, 20, asset('放映厅_美术帧_01')],
    galleryFrame(1, 109, 832),
    [2, 6, asset('放映厅_美术帧_03')],
    galleryFrame(1, 164, 832),
    galleryFrame(0, 622, 1080)
  ];
  const modes = ['原图', '构图', '明暗', '黑白'];
  const shots = [
    {
      label: '街巷', note: '已调整',
      copy: [
        '以俯瞰全景呈现表世界的平静日常。前景暗墙与阴影中的集装箱框出赤金暮色下的深巷、行人与流浪狗，远处高架桥勾勒城市轮廓。俯瞰视角与下一镜极端仰视形成反差，静巷也为后续群妖聚集铺垫。',
        '色彩与情绪　左侧红墙和右侧冷阴影围住巷道，灰紫、橄榄绿过渡拉开空间纵深，暖金聚焦路面主体，右侧橙红增添张力。',
        '构图，高位俯拍、透视微倾，衬出角色渺小与巷道的压迫感。V 形暗框与对角光带将视线引向光斑中的狗。光照，桥洞透入暖金色夕阳，侧逆光斜切路面。冷蓝天光漫射至右侧暗部，招牌与店铺微光补亮局部。氛围，雨后巷道外冷内暖，一束夕照为孤寂的街景添了暖意，也留下悬念。',
        '黑白灰分布　用逐层包围的漏斗形明暗梯度包围并压缩亮区。'
      ]
    },
    {
      label: '双鸟', note: '声画设想',
      copy: [
        '由 S01 的高位俯拍反转为极低仰角，完成俯拍–仰视的上下空间闭合。并通过巨影推移建立画外巨影惊鸦给观众预兆与警戒，制造危机迫近的不安。',
        '高位俯拍巷道切至极低角度仰望列车，衔接上下空间。列车沿画面对角线压顶而过，营造压迫感与失重感。画外巨影掠过，惊起群鸦，预示危机逼近。',
        '冷暖对比｜左侧钢塔映着赤红余晖，与右侧公寓冷墙形成斜向冷暖分区。夕阳在冷墙上切出一排暖金窗光，既交代层高，也保留日常暖意。05.3–07.6 秒，画外列车的巨影吞没窗光、惊起群鸦，让高空冷影的寒意骤然显现。',
        '黑白灰分布　S02 以对角线切分画面。左下晚霞勾出钢塔剪影，右侧暗楼衬出暖金窗光，上方高架列车以大块暗形压顶。叙事焦点，右前景的电线杆与双鸦在亮部映衬下形成硬边剪影，突出双鸦起飞的关键瞬间。'
      ]
    },
    {
      label: '天桥', note: '调度设想',
      copy: [
        '从封闭的轻轨站台切至开阔的跨江天桥，城市空间在这一镜首次展开。逆光勾勒出人物剪影。借人物向右前方的视线，将观众的注意力引向下一位队员。',
        '从 S01 的巷道夹缝、S02 的井底仰视，到这一镜，视野首次从街巷打开至全城。左侧深色实体稳住重心，右侧江雾留白衬出人物剪影。交错斜线将视线引向人物，再延伸至远方，表现其居高俯瞰、伺机而动的姿态。',
        '约 60% 深蓝灰打底　桥洞、江湾与楼群以低饱和冷暗色稳住画面，保留快剪中的厚重感。约 30% 灰调过渡　暖紫灰江雾与冷灰蓝天空衔接中央暖光，雾中楼群对比减弱，衬出前景人物剪影。约 10% 暖金聚焦　落日与江面纵向反光形成亮度焦点，少量朱红引导视线。',
        '左侧桥廊与人物合为暗部，右侧桥面与桥索退入中灰，左后方的江面落日与逆光天空衬人物剪影。大气透视，逆光江雾降低远处楼群和车流的对比，人物剪影落在明亮光雾与红色护栏的交界处，成为视觉焦点。'
      ]
    }
  ];

  const icons = {
    play: '<path fill="currentColor" d="M6 3 21 12 6 21Z"/>',
    pause: '<path fill="currentColor" d="M5 3h5v18H5zm9 0h5v18h-5z"/>',
    wide: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
    exit: '<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
    sound: '<path d="M3 9h4l5-4v14l-5-4H3zM15 9q3 3 0 6m3-9q6 6 0 12"/>',
    mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
    back: '<path d="M3 12h18M8 7l-5 5 5 5"/>',
    more: '<path d="M3 12h18m-8-8 8 8-8 8"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`;
  const pixels = '<span class="cm-pixels" aria-hidden="true">' + '<i></i>'.repeat(9) + '</span>';
  const tag = name => `<span class="cm-tags">${name}</span>`;
  const workbench = asset('导演拉片_独立示例');
  const labels = list => `<ul>${list.map(([label, color])=>`<li style="--swatch:#${color}">${label}</li>`).join('')}</ul>`;
  const desk = `
    <section class="cm-desk">
      <h2 class="cm-pair">
        <span>${tag('导演拉片')}带着问题，重新看电影${pixels}</span>
        <span>${pixels}我的导演拉片工作台</span>
      </h2>
      <div class="cm-board">
        ${labels([['段落导航','ffc44e'],['原片回放','ffaa51'],['镜头定位','5051d4'],['时间线','727ce9'],['逐帧回看','7573ec'],['播放本段','6956d8']])}
        <button type="button" data-zoom="${workbench}" aria-label="放大查看《特工 327》导演拉片工作台">
          ${img(workbench, '《特工 327》拉片工作台', '(max-width: 760px) 95vw, 64vw')}
        </button>
        ${labels([['本段镜头','74ddbc'],['播放头切镜','ff66bb'],['笔记录入','ffb273'],['本地导出','9c81ff'],['编辑本镜','8b80fe'],['镜头笔记','f7b944']])}
        <p>界面示例　/　《特工 327》</p>
      </div>
      <button class="cm-return" data-hall>${icon('back')}返回放映厅</button>
    </section>`;

  hall.innerHTML = `
    <section class="cm-lobby">
      <h2 class="cm-heading">
        <span>04</span><em>AI</em><span class="cm-zh">视频</span><b aria-hidden="true">${'<i></i>'.repeat(5)}</b><small>01 — ${two(films.length)}</small>
      </h2>
      <div class="cm-posters">
        ${films.map((f,i)=>`
          <button class="cm-cover" id="cm-cover-${i+1}" aria-label="查看《${f.title}》影片">
            <span class="cm-still">
              ${f.hallCover
                ? `<img src="${f.hallCover}" alt="${f.title}" width="1472" height="828" loading="lazy" decoding="async" draggable="false">`
                : img(asset('放映厅_封面_'+two(i+1)), f.title, '(max-width: 760px) 94vw, 32vw')}
              <video muted playsinline disablepictureinpicture preload="none" aria-hidden="true"></video>
              <span class="cm-more">${icon('more')}</span>
              <time>${time(f.duration)}</time>
            </span>
            <strong>${f.title}</strong>
            <span class="cm-meta">${f.type}</span>
          </button>`).join('')}
      </div>
    </section>
    <section class="cm-selection" aria-labelledby="cm-gallery-heading">
      <h3 id="cm-gallery-heading">美术帧选集</h3>
      <div class="cm-gallery">
        ${stills.map(([i,t,key],k)=>{
          return `<button data-zoom="${key}" aria-label="放大《${films[i].title}》${time(t)} 美术帧">
            ${img(key, films[i].title+'美术帧', k<2 ? '(max-width: 760px) 92vw, 45vw' : '(max-width: 760px) 92vw, 30vw')}
            <span>${films[i].title}<time>${time(t)}</time></span>
          </button>`;
        }).join('')}
      </div>
    </section>${desk}`;

  // Only load a preview once the visitor actually hovers or focuses a cover.
  let preview = null;
  function stopPreview() {
    if (!preview) return;
    preview.pause();
    preview.classList.remove('is-playing');
    preview = null;
  }
  const previews = new IntersectionObserver(entries => {
    if (entries.some(e => !e.isIntersecting && e.target === preview)) stopPreview();
  });
  hall.querySelectorAll('.cm-cover').forEach((button, i) => {
    const video = button.querySelector('video');
    function startPreview() {
      if (preview === video) return;
      stopPreview();
      if (reduced() || document.hidden || !button.getClientRects().length) return;
      preview = video;
      if (!video.hasAttribute('src')) video.src = movie(films[i].source);
      video.muted = true;
      video.currentTime = 0;
      video.play().then(() => {
        if (preview === video) video.classList.add('is-playing');
      }).catch(() => {});
    }
    video.onended = () => { if (preview === video) stopPreview(); };
    previews.observe(video);
    let hoverTimer;
    button.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch') hoverTimer = setTimeout(startPreview,160);
    });
    for (const type of ['pointerdown','pointerleave','blur','click']) {
      button.addEventListener(type, () => clearTimeout(hoverTimer));
    }
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) startPreview(); });
    for (const event of ['pointerleave','blur']) button.addEventListener(event, () => {
      if (preview === video) stopPreview();
    });
    button.addEventListener('click', () => {
      if (document.activeElement !== button) button.focus({preventScroll:true});
      stopPreview();
      go('film/'+(i+1));
    });
  });

  film.innerHTML = `
    <article class="cm-detail"></article>
    <div class="cm-story" hidden>
      <section class="cm-review">
        <h2 class="cm-pair">
          <span>${tag('制作复盘')}美术关键帧${pixels}</span>
          <span>${pixels}构图、光影与色彩分析</span>
        </h2>
        <div class="cm-analysis">
          <div class="cm-shots">
            ${shots.map((_,i)=>`<div>
              <button aria-controls="cm-copy-${i}" aria-expanded="false">镜头S${two(i+1)}</button>
              <div class="cm-copy" id="cm-copy-${i}" hidden>
                <span aria-hidden="true">${two(i+1)}</span><p></p>
              </div>
            </div>`).join('')}
          </div>
          <div class="cm-screen">
            <div class="cm-art"></div>
            <div class="cm-legend">
              <span></span>
              <div class="cm-modes" role="group" aria-label="分析模式">
                ${modes.map(mode=>`<button aria-pressed="false">${mode}</button>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer class="cm-review-links">
        <button class="cm-return" data-short>${icon('back')}返回短片</button>
        <button class="cm-return" data-hall>${icon('back')}返回放映厅</button>
      </footer>
    </div>`;
  const detail = film.querySelector('.cm-detail');
  const story = film.querySelector('.cm-story');
  const review = film.querySelector('.cm-review');
  const shotButtons = [...review.querySelectorAll('.cm-shots button')];
  const modeButtons = [...review.querySelectorAll('.cm-modes button')];
  const shotArt = review.querySelector('.cm-art');
  let shot = 0, mode = 0;
  function showShot(i, m) {
    shot = i;
    mode = m;
    shotButtons.forEach((button, index) => {
      const expanded = index === shot;
      button.setAttribute('aria-expanded', expanded);
      const copy = button.nextElementSibling;
      copy.hidden = !expanded;
      if (expanded) {
        const text = shots[shot].copy[mode];
        copy.querySelector('p').textContent = text;
        copy.classList.toggle('cm-long-copy',text.length > 100);
      }
    });
    modeButtons.forEach((button, index) => button.setAttribute('aria-pressed', index === mode));
    const current = shots[shot];
    review.querySelector('.cm-legend span').textContent = current.label + '　 /　 ' + current.note;
    const name = asset('逐镜_'+two(shot+1)+'_'+modes[mode]);
    const next = new Image();
    next.alt = '镜头 S'+two(shot+1)+' · '+ current.label+' · '+ modes[mode];
    next.onload = () => {
      if (shot !== i || mode !== m) return;
      const prior = shotArt.lastElementChild;
      shotArt.replaceChildren(...(prior ? [prior, next] : [next]));
      if (prior && !reduced()) next.animate([{opacity:0},{opacity:1}],{duration:180});
    };
    next.src = src(name);
  }
  const sequenceControl = sequence(review.querySelector('.cm-analysis'), {
    count: shots.length,
    render: i => showShot(i,mode)
  });
  shotButtons.forEach((button,i) => button.onclick = () => sequenceControl.select(i));
  modeButtons.forEach((button,i) => button.onclick = () => showShot(shot,i));
  const scrollTo = target => target.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});
  film.querySelector('[data-short]').onclick = () => scrollTo(detail);
  hall.querySelector('[data-hall]').onclick = () => scrollTo(hall);
  film.querySelector('[data-hall]').onclick = () => back('cinema');

  const playerMarkup = f => `
    <div class="cm-player" tabindex="-1" role="region" aria-label="《${f.title}》播放器">
      <div class="cm-picture">
        <video playsinline preload="metadata" poster="assets/cinema-${f.source}.jpg" aria-label="${f.title}"></video>
        <span class="cm-error" role="status" hidden>影片暂时无法播放，点击画面重试</span>
        <button class="cm-toggle" aria-label="播放">${icon('play')}</button>
      </div>
      <input class="cm-seek" type="range" min="0" max="${f.duration}" step="0.01" value="0" aria-label="播放进度">
      <div class="cm-controls">
        <span><time>00:00</time>　/　${time(f.duration)}</span>
        <button class="cm-play" aria-label="播放">${icon('play')}</button>
        <div>
          <button class="cm-volume" aria-label="静音">${icon('sound')}</button>
          <input class="cm-level" type="range" min="0" max="1" value="${f.initialVolume}" step="0.02" aria-label="音量">
          <button class="cm-wide" aria-label="全屏">${icon('wide')}</button>
        </div>
      </div>
    </div>`;
  const saved = new Map();
  let session = null, activeFilm = -1;
  const pauseOutside = new IntersectionObserver(entries => {
    if (session && entries.some(e => e.target === session.video && !e.isIntersecting) && !session.wide()) {
      session.video.pause();
    }
  });
  function setupPlayer(f, restore) {
    const player = detail.querySelector('.cm-player');
    const video = player.querySelector('video');
    const seek = player.querySelector('.cm-seek');
    const mute = player.querySelector('.cm-volume');
    const level = player.querySelector('.cm-level');
    const wideBtn = player.querySelector('.cm-wide');
    const toggleBtns = player.querySelectorAll('.cm-toggle,.cm-play');
    const status = player.querySelector('.cm-error');
    const wide = () => player.classList.contains('is-wide');
    const setBtn = (btn, name, label) => {
      btn.innerHTML = icon(name);
      btn.setAttribute('aria-label',label);
      btn.title = label;
    };
    function syncPlay() {
      const paused = video.paused;
      status.hidden = !video.error;
      player.classList.toggle('is-paused',paused);
      toggleBtns.forEach(btn => setBtn(btn,paused?'play':'pause',paused?(video.ended?'重播':'播放'):'暂停'));
    }
    let pendingSeek = null;
    function syncTime() {
      const now = pendingSeek ?? video.currentTime;
      player.querySelector('time').textContent = time(now);
      seek.value = now;
      seek.setAttribute('aria-valuetext', time(now));
      seek.style.setProperty('--played', (100*now/Number(seek.max))+'%');
    }
    function syncVolume() {
      const silent = video.muted || video.volume === 0;
      setBtn(mute, silent ? 'mute':'sound', silent?'取消静音':'静音');
      level.value = silent ? 0 : video.volume;
    }
    function play() {
      if (video.error) { status.hidden = true; video.load(); }
      video.play().catch(syncPlay);
    }
    const toggle = () => video.paused ? play() : video.pause();
    toggleBtns.forEach(btn => btn.onclick = toggle);
    // Show the chosen time continuously. Avoid fetching a fresh MP4 byte
    // range for every movement of the thumb while dragging over a slow link.
    seek.oninput = () => {
      pendingSeek = seek.valueAsNumber;
      syncTime();
    };
    function commitSeek() {
      if (pendingSeek === null) return;
      const target = pendingSeek;
      pendingSeek = null;
      video.currentTime = target;
      syncTime();
    }
    seek.onchange = seek.onblur = commitSeek;
    seek.onpointercancel = () => { pendingSeek = null; syncTime(); };
    mute.onclick = () => {
      if (!video.volume) { video.volume = f.initialVolume; video.muted = false; }
      else video.muted = !video.muted;
    };
    level.oninput = () => { video.volume = Number(level.value); video.muted = video.volume === 0; };
    video.onplay = video.onpause = video.onended = video.onerror = syncPlay;
    video.ontimeupdate = syncTime;
    video.onvolumechange = syncVolume;
    video.onloadedmetadata = () => {
      if (Number.isFinite(video.duration)) seek.max = video.duration;
      syncTime();
    };
    function expand(state) {
      // A fixed fullscreen fallback must leave the original player slot intact.
      if (state && !wide()) {
        player.parentElement.style.setProperty('--cm-placeholder',player.offsetHeight+'px');
      }
      player.classList.toggle('is-wide', state);
      document.documentElement.classList.toggle('cm-lock', state);
      setBtn(wideBtn, state?'exit':'wide', state?'退出全屏':'全屏');
    }
    function exit() {
      // Keep the placeholder until the native fullscreen element re-enters
      // normal flow. Otherwise short detail pages temporarily collapse to y=0.
      if (document.fullscreenElement === player) {
        document.exitFullscreen().catch(()=>expand(false));
      } else expand(false);
    }
    let pointerWide = false;
    wideBtn.onclick = event => {
      pointerWide = !!event.detail;
      if (wide()) { exit(); return; }
      // CSS keeps the same player usable on browsers without element fullscreen.
      expand(true);
      if (player.requestFullscreen) player.requestFullscreen().catch(()=>{});
    };
    player.onfullscreenchange = () => {
      if (!player.isConnected) return;
      expand(document.fullscreenElement === player);
      if (pointerWide) player.focus({preventScroll:true});
    };
    // Pointer use should leave Space available for playback. Keyboard users
    // keep normal button focus and can activate each control with Space.
    player.addEventListener('click', e => {
      if (e.detail && e.composedPath().some(node => node instanceof HTMLButtonElement)) player.focus({preventScroll:true});
    });
    const previous = restore && saved.get(f.source);
    video.volume = previous ? previous.volume : f.initialVolume;
    video.muted = previous ? previous.muted : false;
    video.src = movie(f.source);
    if (previous) video.currentTime = previous.time;
    syncPlay();
    syncTime();
    syncVolume();
    pauseOutside.observe(video);
    if (!previous && !reduced() && !document.hidden) play();
    return {
      video, toggle, wide, exit, player,
      destroy() {
        pauseOutside.unobserve(video);
        if (wide()) {
          exit();
          document.documentElement.classList.remove('cm-lock');
        }
        saved.set(f.source,{time:video.currentTime,volume:video.volume,muted:video.muted});
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
    };
  }

  function renderFilm(index, restore) {
    const f = films[index];
    const title = f.title;
    detail.className = 'cm-detail cm-' + f.source;
    detail.innerHTML = `
      <button class="cm-return" data-back>${icon('back')}视频首页</button>
      <div class="cm-title">
        <div><h1>${title}</h1><p>${f.type}<span class="cm-slash">/</span>${time(f.duration)}</p></div>
        <p>${f.description.replace(/[\n\u2028]/g,'<br>')}</p>
      </div>
      <div class="cm-stage">
        ${playerMarkup(f)}
        <div class="cm-cues" role="group" aria-label="美术帧">
          ${f.cues.map((t,i)=>{
            const key = asset(f.name+'_美术帧_'+two(i+1));
            return `<button data-frame="${key}" aria-label="跳至${time(t)} 美术帧">
              ${img(key, title+' '+time(t), '(max-width:760px) 44vw,15vw')}
              <time>${time(t)}</time>
            </button>`;
          }).join('')}
        </div>
      </div>
      <div class="cm-swatches" role="img" aria-label="《${title}》影片色卡">
        ${f.colors.split(' ').map(c=>`<i style="background:#${c}"></i>`).join('')}
      </div>`;
    detail.querySelector('[data-back]').onclick = () => back('cinema');
    session = setupPlayer(f,restore);
    detail.querySelectorAll('[data-frame]').forEach((btn,i) => btn.onclick = event => {
      session.video.currentTime = f.cues[i];
      if (event.detail) session.player.focus({preventScroll:true});
      const rect = session.video.getBoundingClientRect();
      if (rect.bottom <= document.querySelector('header').offsetHeight || rect.top >= innerHeight) {
        session.video.scrollIntoView({block:'center'});
      }
    });
    story.hidden = index !== 2;
    if (index === 2) showShot(restore ? shot : 0,restore ? mode : 0);
  }
  document.addEventListener('routechange', ({detail:route}) => {
    stopPreview();
    const match = /^film\/([123])$/.exec(route.route);
    const next = match ? Number(match[1])-1 : -1;
    if (next === activeFilm) return;
    if (session) { session.destroy(); session = null; }
    activeFilm = next;
    if (next >= 0) renderFilm(next,route.restore);
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    stopPreview();
    session?.video.pause();
  });
  document.addEventListener('keydown', e => {
    if (!session || film.inert || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape' && session.wide()) { session.exit(); return; }
    if (session.wide() && e.key === 'Tab') {
      const focusable = session.player.querySelectorAll('button,input');
      const edge = e.shiftKey ? 0 : focusable.length-1;
      if (document.activeElement === focusable[edge] || (e.shiftKey && document.activeElement === session.player)) {
        e.preventDefault();
        focusable[e.shiftKey ? focusable.length-1 : 0].focus();
      }
    }
    if (e.code !== 'Space' || e.repeat || e.target.closest('input,textarea,select,a,[contenteditable],dialog')) return;
    if (e.target.closest('button')) return;
    const rect = session.player.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= innerHeight) return;
    e.preventDefault();
    session.toggle();
  }, true);
})();
