// 疏密汇流. The original drawing and timing are in src/疏密汇流/疏密汇流.html.
// Keep both canvases and the six tool buttons local to the workflow opening.
(() => {
  'use strict';
  const root = document.querySelector('#ai .flow-banner');
  if (!root) return;
  const names = ['Claude','ChatGPT','Obsidian','LibTV','Antigravity','即梦'];
  const icons = ['claude.svg','openai.svg','obsidian.svg','libtv.png','antigravity.svg','jimeng.svg']
    .map(name=>'flow/icons/'+name);
  root.innerHTML = `
    <div class="flow-frame">
      <div class="flow-stage">
        <canvas width="1920" height="832" aria-hidden="true"></canvas>
        <canvas width="1920" height="832" aria-hidden="true"></canvas>
        <h1 lang="en">Multi-Agent Workflow</h1>
        <button class="flow-prompt" type="button" aria-label="Codex 演示按角色并行制作和质检">
          <img loading="lazy" decoding="async" src="flow/icons/codex.svg" width="46" height="46" alt=""><b>Codex</b><span>按角色拆分任务，并行制作与质检</span>
          <i aria-hidden="true"><svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 29V3M4 15L16 3L28 15" stroke="white" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
          </svg></i>
        </button>
      </div>
    </div>`;
  const stage = root.querySelector('.flow-stage');
  const prompt = root.querySelector('.flow-prompt');
  const [sky,field] = stage.querySelectorAll('canvas');
  const motion = matchMedia('(prefers-reduced-motion:reduce)');
  const desktop = [[423,208,103],[298,366,190],[424,521,84]];
  const mobile = [[376,243,174],[210,512,265],[376,787,174]];
  const apps = names.map((name,i)=>{
    const el = document.createElement('button');
    el.className = 'flow-app';
    el.type = 'button';
    el.setAttribute('aria-label',name);
    el.setAttribute('aria-pressed','false');
    el.innerHTML = '<span><img loading="lazy" decoding="async" src="'+icons[i]+'" width="64" height="64" alt=""></span>';
    stage.append(el);
    return {el,k:i%3,side:i>2,o:0,velocity:0};
  });

  // Generate the seeded, grainy blue background once, on first approach.
  let seed = 746;
  const rand = ()=>((seed=seed*16807%2147483647)/2147483647);
  const cl = x=>Math.min(1,Math.max(0,x));
  const smooth = x=>cl(x)**2*(3-2*cl(x));
  const exp = x=>Math.exp(-x*x);
  const sin = Math.sin;
  let streams, g, streamDark, streamLight, compact=false;
  function prepare() {
    const style = getComputedStyle(root);
    streamDark=style.getPropertyValue('--banner-stream-dark').trim();
    streamLight=style.getPropertyValue('--banner-stream-light').trim();
    const b = sky.getContext('2d',{alpha:false});
    const img = b.createImageData(1920,832);
    const white = [251,251,252], light = [175,206,255], blue = [39,57,226];
    const curve = Array.from({length:1920},(_,x)=>.39*exp(1.8*((x-960)/960)));
    const colors = new Float32Array(8193 * 3);
    for (let i=0;i<=8192;i++) {
      const h=i/4096-1;
      const a=1/(1+Math.exp(-13*(h-.635))), q=exp((h-.53)*3.1);
      for (let k=0;k<3;k++) {
        const l=white[k]+(light[k]-white[k])*q;
        colors[i*3+k]=l+(blue[k]-l)*a;
      }
    }
    for (let y=0;y<832;y++) {
      const v=y/832;
      for (let x=0;x<1920;x++) {
        const h=v-curve[x]-.125;
        const idx=Math.round((h+1)*4096)*3, n=(rand()-.5)*(2+5*v);
        const j=(1920*y+x)*4;
        img.data[j]=colors[idx]+n;
        img.data[j+1]=colors[idx+1]+n;
        img.data[j+2]=colors[idx+2]+n;
        img.data[j+3]=255;
      }
    }
    b.putImageData(img,0,0);
    const chars='01:/<>+_{}#=0789[]0123;';
    streams = Array.from({length:179},(_,i)=>{
      const x=(i-89)*9.1, side=Math.abs(x)/820;
      const limit=22+162*Math.sqrt(1-side**2)+190/(1+(side/.205)**3.2)+sin(x*.021)*16+sin(x*.061+1)*12+sin(x*.126)*7+rand()*30;
      return {x,limit,phase:rand()*11,speed:29+rand()*13+sin(x*.037)*6,
        items:Array.from({length:44},()=>[rand(),rand(),rand(),chars[Math.floor(rand()*chars.length)]])};
    });
    g = field.getContext('2d');
    g.textAlign='center';
  }

  let px=960, py=416, over=-1, lock=-1, selected=[1,4,0], burst=-100;
  let prevTime=0, start=0, frame=0, timer=0, session;
  function layout() {
    const width=root.getBoundingClientRect().width;
    if (!width) return;
    stage.style.transform='scale('+width/1920+')';
    if (compact!==(width<=760)) {
      compact=width<=760;
      redraw();
    }
    for (const {el,k,side} of apps) {
      const [x,y,w] = (compact ? mobile : desktop)[k];
      el.style.width=el.style.height=w+'px';
      el.style.left=((side?1920-x:x)-w/2)+'px';
      el.style.top=(y-w/2)+'px';
    }
  }
  function drawStreams(tt,focus,flux,reduce) {
    g.clearRect(0,0,1920,832);
    // A taller mobile surface would turn the small glyphs into vertical
    // streaks. Use fewer, larger characters without changing the flow.
    const pitch=compact ? 2 : 1;
    const stretch=compact ? 1536/832 : 1;
    if (compact) g.setTransform(1,0,0,1/stretch,0,0);
    const bold=compact ? 'bold 22px Menlo' : 'bold 9px Menlo';
    const regular=compact ? '20px Menlo' : '8.5px Menlo';
    for (let j=0;j<streams.length;j+=pitch) {
      const {x,limit,phase,speed,items}=streams[j];
      const reach=limit+16*sin(tt*.9+x*.033)+11*sin(tt*.58+x*.087);
      const core=exp(x/235);
      for (let i=0;i<items.length;i+=pitch) {
        const [q,r,u,ch]=items[i];
        let y=(i*10.5+phase+tt*speed)%462-9;
        if (y>reach||y>411) continue;
        const z=y-tt*33;
        const cluster=.46+.22*sin(.036*x+.028*z)+.16*sin(.084*x-.062*z)+.15*sin(.017*x+.088*z+sin(.043*x))+.1*sin(.131*x+.104*z);
        const gather=smooth((y+20)/300);
        const density=cluster+.14-.29*cl(y/345)+gather*(.21*core-.045);
        const alpha=smooth((density-q+.12)/.22)*smooth((reach-y)/46)*(.17+.55*r*r)*(1-smooth((y-85)/350))*(1-.32*smooth((y-165)/118));
        if (alpha<.008) continue;
        let xx=960+x*(1-.26*gather)+(u-.5)*2+sin(y*.008)*focus*11;
        if (!reduce) {
          const d=Math.hypot(px-xx,py-y);
          if (d<130) {
            const k=(1-d/130)**2;
            xx+=(xx-px)*k;
            y+=(y-py)*k;
          }
        }
        g.globalAlpha=alpha*(.91+flux*.09);
        g.fillStyle=r>.8?streamDark:streamLight;
        g.font=r>.72?bold:regular;
        g.fillText(ch,xx,y*stretch);
      }
    }
    if (compact) g.resetTransform();
    g.globalAlpha=1;
  }
  function drawTools(dt,tt,active,run,reduce) {
    apps.forEach((m,i)=>{
      const {k,el,side}=m, target=+(i===active||run&&selected.includes(i));
      if (reduce) { m.o=target; m.velocity=0; }
      else {
        const spring=(target-m.o)*145-m.velocity*21;
        m.velocity+=spring*dt;
        m.o+=m.velocity*dt;
      }
      let dx=0,dy=0;
      for (const a of apps) if (a!==m && a.side===side) {
        const s=Math.sign(k-a.k)*a.o*32/Math.max(1,Math.abs(k-a.k));
        dy+=s;
        dx+=s*(k-1)*.44*(side?-1:1);
      }
      const shift=reduce ? 0 : sin(tt*.77+k*1.9)*4;
      dx+=shift*.58+(side?-1:1)*m.o*14;
      dy+=shift;
      el.style.transform='translate('+dx+'px,'+dy+'px) scale('+(1+m.o*.105)+')';
      el.style.zIndex=i===active?10:4-Math.abs(k-1);
      el.firstChild.style.filter='blur('+((k!==1 ? .3 : 0)*(1-m.o))+'px)';
    });
  }
  const highlightDuration=4.6;
  function paint(now) {
    frame=0;
    if (!session) return;
    const t=(now-start)/1000;
    const dt=Math.min(.032,Math.max(.001,t-prevTime));
    prevTime=t;
    const reduce=motion.matches, tt=reduce?0:t;
    const sec=Math.max(0,t-burst), run=sec<highlightDuration;
    drawTools(dt,tt,over>=0?over:lock,run,reduce);
    const focus=apps.reduce((z,a)=>z+(a.side?1:-1)*a.o,0);
    drawStreams(tt,focus,run?sin(sec*Math.PI/highlightDuration):0,reduce);
    if (!reduce) frame=requestAnimationFrame(paint);
    else if (run) timer=setTimeout(redraw,Math.ceil((highlightDuration-sec)*1000)+1);
  }
  function redraw() {
    clearTimeout(timer);
    if (!frame && session) frame=requestAnimationFrame(paint);
  }
  function select(index) {
    over=-1; lock=index; burst=-100;
    apps.forEach(({el},i)=>el.setAttribute('aria-pressed',String(i===lock)));
    redraw();
  }
  function activate() {
    if (session || document.hidden || !root.getClientRects().length) return;
    if (!streams) prepare();
    layout();
    session=new AbortController();
    const on=(el,type,handler)=>el.addEventListener(type,handler,{signal:session.signal});
    const resize=new ResizeObserver(layout);
    resize.observe(root);
    session.signal.addEventListener('abort',()=>resize.disconnect(),{once:true});
    const hover=index=>{over=index;redraw()};
    apps.forEach(({el},i)=>{
      on(el,'pointerenter',e=>{if(e.pointerType!=='touch')hover(i)});
      on(el,'pointerleave',()=>hover(-1));
      on(el,'focus',()=>{if (el.matches(':focus-visible')) hover(i)});
      on(el,'blur',()=>hover(-1));
      on(el,'click',()=>select(lock===i?-1:i));
    });
    on(root,'pointermove',e=>{
      const rect=field.getBoundingClientRect();
      px=(e.clientX-rect.left)*field.width/rect.width;
      py=(e.clientY-rect.top)*field.height/rect.height;
    });
    on(root,'pointerleave',()=>{px=960;py=416;hover(-1)});
    on(root,'click',e=>{
      const button=e.target.closest('button');
      if (!button) select(-1);
      // Safari does not focus a button on pointer click. Keep Esc local here.
      else if (document.activeElement!==button) button.focus({preventScroll:true});
    });
    on(root,'keydown',e=>{if (e.key==='Escape')select(-1)});
    on(prompt,'click',()=>{
      selected=lock>=0?[...new Set([lock,1,4,0])].slice(0,3):[1,4,0];
      select(-1);
      burst=(performance.now()-start)/1000;
    });
    on(motion,'change',redraw);
    start=performance.now();
    prevTime=0;
    paint(start);
  }
  function deactivate() {
    if (!session) return;
    session.abort();
    session=null;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    frame=0;
    px=960; py=416;
    select(-1);
    for (const m of apps) m.o=m.velocity=0;
  }

  // Hash navigation keeps the long page in the DOM. Only its visible opening
  // owns input listeners, a resize observer and an animation loop.
  function sync() {
    const box=root.getBoundingClientRect();
    if (!document.hidden && box.bottom>0 && box.top<innerHeight && box.width) activate();
    else deactivate();
  }
  // A snapped transition can leave the banner exactly touching the viewport.
  // Request another callback after the first visible row crosses that edge.
  const observer=new IntersectionObserver(sync,{threshold:[0,.001]});
  observer.observe(root);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('routechange',({detail})=>{
    if (detail.route==='ai') activate();
    else deactivate();
    // The router sets the final scroll position just after dispatching this event.
    queueMicrotask(sync);
  });
  window.addEventListener('pagehide',deactivate);
  window.addEventListener('pageshow',sync);
})();
