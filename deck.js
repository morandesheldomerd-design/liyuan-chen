(() => {
'use strict'
// Continuous interpolation on the row, independent of moving card boundaries.
const section=document.getElementById('projects')
const $=s=>section.querySelector(s)
const src=key=>'assets/projects16/'+key+'.jpg'
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20 20 4M4 4h16v16"/></svg>'
const projects=[
 ['anime','动漫美术','美术风格设定、角色开发与资产制作'],
 ['agent','AI 工作流','多 Agent 协作与设计流程自动化'],
 ['brand','运营视觉与品牌','品牌升级、营销创意与 IP 体系搭建']
].reverse()
const main=document.getElementById('home')
const slider=$('.project-slider'),stage=$('.stage'),tabs=$('.tabs')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const count=projects.length
const clamp=v=>Math.min(count-1,Math.max(0,v))
const weights=i=>projects.map((_,j)=>Number(i===j))
let selected=1,shown=weights(1),step=1,motion=0,edge=0
let gesture=null,burst=null,settleTimer=0,releaseTimer=0
const cards=[],dots=[]
for(const [j,[key,name,caption]] of projects.entries()){
 const card=document.createElement('a')
 card.className='band '+key;card.href=key==='agent'?'#ai':'#'+key;card.draggable=false
 card.setAttribute('aria-label','进入'+name)
 card.innerHTML='<img alt="" loading="lazy" decoding="async" draggable="false"><div><h3>'+name+arrow+'</h3><p>'+caption+'</p></div>'
 card.querySelector('img').dataset.src=key==='anime'?'assets/anime-M18-hd.webp':'assets/projects16/'+key+'.webp'
 if(key==='agent'){
  const art=new Image();art.alt='';art.className='workflow';art.draggable=false
  art.loading='lazy';art.decoding='async';art.dataset.src='assets/projects16/workflow.webp';card.lastElementChild.before(art)
 }
 cards.push(card);stage.append(card)
 const dot=document.createElement('button');dot.type='button'
 dot.title='预览'+name;dot.setAttribute('aria-label',dot.title)
 dot.innerHTML='<span></span>';dot.onclick=()=>move(j)
 tabs.append(dot);dots.push(dot)
}
function paint(values,offset=0){
 shown=values;edge=offset
 cards.forEach((card,i)=>card.style.setProperty('--p',values[i].toFixed(5)))
 dots.forEach((dot,i)=>dot.style.setProperty('--amount',values[i].toFixed(5)))
 stage.style.translate=offset?offset.toFixed(2)+'px 0':''
}
function measure(){
 if(main.hidden)return
 const style=getComputedStyle(stage)
 const extra=parseFloat(style.getPropertyValue('--extra'))
 step=Math.max(1,(stage.clientWidth-2*parseFloat(style.columnGap))*extra/(3+extra))
}
function mark(){
 cards.forEach((card,j)=>card.setAttribute('aria-current',String(j===selected)))
 dots.forEach((dot,j)=>dot.setAttribute('aria-current',String(j===selected)))
 $('.project-status').textContent=projects[selected][1]
}
function stopMotion(){
 cancelAnimationFrame(motion);motion=0
}

function resetWheel(){
 clearTimeout(settleTimer);clearTimeout(releaseTimer);burst=null
 if(!gesture?.drag)stage.classList.remove('tracking')
}
function move(value,{instant=false,settle=false,keepWheel=false}={}){
 releaseMouse()
 if(!keepWheel)resetWheel()
 stopMotion()
 selected=clamp(value)
 mark()
 // 宽度直接从屏幕当前状态过渡到目标，跨两项时中间卡不参与放大。
 const from=shown,to=weights(selected),startEdge=edge
 const distance=Math.max(...to.map((v,i)=>Math.abs(v-from[i])))
 if(instant||reduce.matches||distance<.001&&!startEdge){paint(to);return}
 const start=performance.now(),duration=settle?140+65*distance:270
 function frame(t){
  const progress=Math.max(0,Math.min(1,(t-start)/duration))
  const remaining=Math.pow(1-progress,3)
  paint(to.map((v,i)=>v+(from[i]-v)*remaining),startEdge*remaining||0)
  motion=progress<1?requestAnimationFrame(frame):0
 }
 motion=requestAnimationFrame(frame)
}
stage.addEventListener('pointerleave',settleMouse)
reduce.addEventListener('change',()=>move(selected,{instant:true}))
// 以整行的固定坐标计算宽度。分界线随卡片移动，不能用不断变化的子卡命中区计算进度。
let lastScroll=-Infinity,lastX,lastY,mouseAim=null,mouseFrame=0,mouseTime=0
function releaseMouse(){
 cancelAnimationFrame(mouseFrame);mouseFrame=0;mouseAim=null
 stage.classList.remove('following')
}
function settleMouse(){
 if(mouseAim)move(selected,{settle:true})
}
function pageScroll(){
 lastScroll=performance.now()
 settleMouse()
}
window.addEventListener('scroll',pageScroll,{passive:true})
function atPosition(u){
 // 左中右各保留可读区域，其余位置平滑分配相邻两张卡可用的额外宽度。
 const p=Math.min(1,Math.max(0,(Math.abs(u-.5)-.055)/.245))
 const side=p*p*(3-2*p)
 return u<.5?[side,1-side,0]:[0,1-side,side]
}
function glide(now){
 if(!mouseAim)return
 const dt=Math.min(45,Math.max(4,now-mouseTime))
 mouseTime=now
 const amount=1-Math.exp(-dt/42)
 const near=shown.every((v,i)=>Math.abs(mouseAim[i]-v)<.0015)
 const values=near?mouseAim:shown.map((v,i)=>v+(mouseAim[i]-v)*amount)
 paint(values,near?0:edge*(1-amount))
 const closest=values.indexOf(Math.max(...values))
 if(closest!==selected&&values[closest]-values[selected]>.025){selected=closest;mark()}
 mouseFrame=near?0:requestAnimationFrame(glide)
}
stage.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||e.buttons||gesture||main.hidden||main.inert)return
 if(e.clientX===lastX&&e.clientY===lastY)return
 const travel=lastX==null?0:Math.abs(lastX-e.clientX)
 lastX=e.clientX;lastY=e.clientY
 if(burst?.axis==='x'&&!burst.done)return
 if(performance.now()-lastScroll<100&&travel<12)return
 const r=stage.getBoundingClientRect()
 const next=atPosition((e.clientX-r.left+edge)/r.width)
 if(reduce.matches){
  const i=next.indexOf(Math.max(...next))
  if(i!==selected)move(i,{instant:true})
  return
 }
 if(!mouseAim){
  if(next[selected]===1&&shown[selected]===1&&!edge)return
  stopMotion();resetWheel();stage.classList.add('following')
 }
 mouseAim=next
 if(!mouseFrame){mouseTime=performance.now()-8;mouseFrame=requestAnimationFrame(glide)}
})
// 直接拖动、双指横滑和边缘回弹共用预览。新手势可从未完成的动画接手。
function begin(g){
 releaseMouse();stopMotion()
 g.base=selected;g.origin=shown;g.offset=edge
 stage.classList.add('tracking')
}
function follow(g,d){
 if(reduce.matches)return
 const next=clamp(g.base+Math.sign(d)),amt=Math.min(1,Math.abs(d)/step)
 const shift=next===g.base&&d?-Math.sign(d)*9*(1-Math.exp(-Math.abs(d)/55)):0
 paint(g.origin.map((v,i)=>v+(Number(i===next)-v)*amt),shift+g.offset*(1-amt))
}
function track(g,delta,time){
 const dt=Math.max(8,Math.min(70,time-g.lastAt))
 if(g.distance*delta<0&&Math.abs(delta)>1)g.reversing=true
 if(g.distance*delta>=0&&Math.abs(delta)>1)g.reversing=false
 g.speed=delta/dt*.7+(g.speed||0)*.3
 g.distance+=delta;g.lastAt=time
 follow(g,g.distance)
}
function finish(g,keepWheel=false,cancel=false){
 const d=g.distance
 const flick=!g.reversing&&Math.abs(d)>=24&&g.speed*Math.sign(d)>.36
 const commit=!cancel&&(Math.abs(d)>=Math.min(64,step*.18)||flick)
 stage.classList.remove('tracking','dragging')
 move(g.base+(commit?Math.sign(d):0),{settle:true,keepWheel})
}
// 方向由手势开始时的位置和主轴决定。纵向与斜向滚动从不在卡片上截停。
function commitWheel(g){
 if(g!==burst||g.done||g.axis!=='x')return
 g.done=true
 finish(g,true)
}
function freshInput(g,now,dx,dy){
 const gap=now-g.time
 if(gap>=175)return true
 const ax=Math.abs(dx),ay=Math.abs(dy)
 if(g.axis==='page')return ax>=8&&ax>ay*2&&(gap>70||!g.outside&&Math.abs(g.dy)<=3)
 if(g.axis!=='x')return false
 if(ay>=8&&ay>ax*1.6&&(gap>45||!g.done&&Math.abs(g.distance)<=8))return true
 if(!g.done)return false
 // 明显反向，或静止后重新加速，可提前结束惯性保护。
 return (dx*g.distance<0&&ax>=5)||(gap>105&&ax>=4||gap>75&&ax>=5&&ax>g.last*.9)
   ||(gap>55&&ax>g.last*2.2&&ax>=5)||(g.last<6&&ax>g.last*2.5&&ax>=9)
}
window.addEventListener('wheel',e=>{
 if(main.hidden||main.inert||document.querySelector('dialog[open]')||gesture||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
 lastScroll=performance.now()
 const unit=e.deltaMode===1?20:e.deltaMode===2?window.innerHeight:1
 const dx=e.deltaX*unit,dy=e.deltaY*unit
 if(!dx&&!dy)return
 const now=performance.now()
 if(burst&&freshInput(burst,now,dx,dy)){commitWheel(burst);resetWheel()}
 if(!burst)burst={time:now,outside:!stage.contains(e.target),axis:stage.contains(e.target)?null:'page',dx:0,dy:0,
  done:false,last:0,distance:0,lastAt:now-16}
 const g=burst
 g.time=now
 clearTimeout(releaseTimer)
 releaseTimer=setTimeout(()=>{if(burst===g){commitWheel(g);resetWheel()}},175)
 if(g.axis==='page'){g.dy+=dy;settleMouse();return}
 if(!g.axis){
  g.dx+=dx;g.dy+=dy
  const ax=Math.abs(g.dx),ay=Math.abs(g.dy)
  if(ay>=3&&ax<=ay*1.55){g.axis='page';settleMouse();return}
  if(ax<4||ax<=ay*1.55){
   if(ax>ay*1.55&&e.cancelable)e.preventDefault()
   return
  }
  g.axis='x';begin(g)
 }
 if(e.cancelable)e.preventDefault()
 g.last=Math.abs(dx)
 if(g.done||!dx)return
 track(g,g.started?dx:g.dx,now);g.started=true
 clearTimeout(settleTimer)
 if(Math.abs(g.distance)>=step)commitWheel(g)
 else settleTimer=setTimeout(()=>commitWheel(g),68)
},{passive:false,capture:true})
// 松手仅消除本次滑动产生的合成点击，下一次按下立即恢复。
let draggedId=null
stage.addEventListener('click',e=>{
 if(draggedId!==null&&e.detail>0&&(e.pointerId==null||e.pointerId===draggedId)){
  e.preventDefault();draggedId=null
 }
},true)
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary)return
 releaseMouse();stopMotion();draggedId=null
 if(burst?.axis==='x'&&!burst.done)commitWheel(burst)
 resetWheel()
 gesture={id:e.pointerId,mouse:e.pointerType==='mouse',u:e.clientX,v:e.clientY,drag:false,distance:0,lastAt:e.timeStamp}
})
window.addEventListener('pointermove',e=>{
 const g=gesture
 if(!g||g.id!==e.pointerId)return
 const dx=e.clientX-g.u,dy=e.clientY-g.v
 if(!g.drag){
  if(Math.max(Math.abs(dx),Math.abs(dy))<6)return
  if(g.mouse||Math.abs(dx)<Math.abs(dy)*1.3){draggedId=g.id;gesture=null;move(selected,{settle:true});return}
  stage.setPointerCapture(e.pointerId);g.drag=true
  begin(g);stage.classList.add('dragging')
 }
 track(g,-dx-g.distance,e.timeStamp)
})
function endGesture(e){
 if(e.type==='lostpointercapture'&&e.target!==stage)return
 const g=gesture
 if(!g||e.pointerId!==g.id)return
 gesture=null
 if(!g.drag){move(selected,{settle:true});return}
 draggedId=g.id
 if(e.timeStamp-g.lastAt>85)g.speed=0
 finish(g,false,e.type!=='pointerup')
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(event,endGesture)
window.addEventListener('blur',()=>{
 releaseMouse()
 if(gesture||burst){gesture=null;stage.classList.remove('dragging');move(selected,{instant:true})}
})
slider.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return
 if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
 e.preventDefault()
 const i=cards.indexOf(e.target),base=i<0?selected:i
 move(e.key==='Home'?0:e.key==='End'?count-1:base+(e.key==='ArrowRight'?1:-1))
 if(tabs.contains(e.target))dots[selected].focus({preventScroll:true})
 else if(i>=0)cards[selected].focus({preventScroll:true})
})
new ResizeObserver(measure).observe(stage)
measure();paint(shown);mark()

const play='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 1 19 10 2 19Z" fill="currentColor"/></svg>'
const grid=$('.short-grid')
for(const [i,[slug,name]] of [['dream','梦境跳跃'],['gods','我敕封神明'],['yao','借过，有妖']].entries()){
 const a=document.createElement('a')
 a.className='film';a.href='#film/'+(i+1)
 a.innerHTML='<div class="poster"><img alt="" loading="lazy" decoding="async" data-src="'+src(slug)+'"></div><h3>'+play+name+'</h3>'
 grid.append(a)
}
// The document router owns history. Each visit saves the actual chosen card and focus.
section.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
 const i=cards.indexOf(a)
 if(i>=0)move(i,{instant:true})
 a.focus({preventScroll:true})
})
document.addEventListener('routechange',({detail:{saved}})=>{
 releaseMouse();stopMotion();gesture=null;draggedId=null;resetWheel()
 stage.classList.remove('dragging','tracking')
 lastX=lastY=undefined
 if(!main.hidden){measure();move(saved?.slide??selected,{instant:true})}
})
CLY.deck={
 start:()=>scrollY+section.getBoundingClientRect().top-document.getElementById('topbar').getBoundingClientRect().bottom,
 get selected(){return selected}
}
})()
