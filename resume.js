(()=>{
// rows 每行依次是图层编号、x、y、宽、高、正文，单位为原始设计稿像素。
const resumeData = {
  config: {
    "names": [
      "个人简介",
      "优酷经历",
      "快手经历",
      "教育与专业能力"
    ],
    "ids": [
      "profile",
      "youku",
      "kuaishou",
      "skills"
    ],
    "details": [
      "我是一名视觉设计师，现就职于优酷。\n曾在快手负责增长活动的视觉创意，\n现在专注于动漫美术与 AI 角色设计。",
      "我在优酷负责动漫美术定调，\n用 AI 辅助三部动漫的角色开发，\n也为妙鸭重建了品牌视觉识别体系。",
      "在快手用户增长部，我负责活动视觉\n和 IP 设计，把签到进度变成角色表情，\n也为亚运会竞猜设计了活动主视觉。",
      "我毕业于天津美术学院工艺美术系。\n专业方向涵盖动漫美术、运营与品牌\n视觉设计，以及 AI 原创视频制作。"
    ],
    "stops": [
      0,
      644,
      1232,
      1833,
      2434,
      2849,
      3072
    ],
    "chapters": [
      0,
      1,
      1,
      2,
      2,
      3,
      3
    ],
    "first": [
      0,
      1,
      3,
      5
    ],
    "heights": [
      633,
      605,
      585,
      613,
      396,
      479,
      644
    ],
    "focus": [
      32.5,
      673.75,
      1261.25,
      1862.5,
      2463.75,
      2878.75,
      3098.75
    ]
  },
  rows: [
    [5681,30,32.5,797.5,42,"个人简介"],
    [5682,30,93.75,797.5,70,"AI Native 设计 · 美术定调与风格把控 · 运营视觉与创意设计 · 品牌视觉设计 · AI 原创视频制作"],
    [5683,30,178.75,797.5,75,""],
    [5684,30,278.75,797.5,75,"现于优酷负责动漫美术定调与风格把控，主导项目美学定义，搭建 AI Native 角色设计体系。"],
    [5685,30,363.75,797.5,75,"搭建项目设计 Wiki，构建可持续演进的设计知识体系，推动美学规范、设计决策与生产方法的系统化沉淀及跨项目复用。"],
    [5686,30,448.75,797.5,75,"曾负责优酷旗下 AI 相机 App「妙鸭」的品牌升级，围绕业务转型重构品牌视觉识别体系与营销应用规范。"],
    [5687,30,533.75,797.5,75,"在快手负责节庆营销、频道运营、互动游戏、赛事竞猜与签到激励的视觉创意，服务拉新、促活、留存与召回。"],
    [5689,30,673.75,797.5,42,"工作经历"],
    [5690,30,735,437.5,42,"阿里巴巴集团 · 优酷"],
    [5691,470,735,357.5,31,"2025.06 至今"],
    [5692,30,786.25,442.5,38,"AI 技术-动漫美术"],
    [5693,477.5,786.25,350,35,"2025 年绩效 3.75"],
    [5702,30,851.25,797.5,35,"妙鸭品牌升级"],
    [5703,30,895,797.5,113,"围绕业务转型重构品牌视觉识别体系（VIS）。建立「核心识别固定、营销表达可变」的设计规则，以新版 Logo 与品牌色统一品牌识别，将星形辅助图形延展至宠粉季、七夕写真等不同主题，形成可跨活动复用的视觉资产。"],
    [5694,30,1037.5,797.5,35,"AI Native 角色设计体系"],
    [5695,30,1081.25,797.5,150,"将项目美学定义拆解为造型、配色与材质规范，开发 Lineup Skill，批量生成群像草图。将阵容评审前置至草图阶段，先从整体风格与个体辨识度两个维度筛选方案，再逐一细化角色并定稿。设计多 Agent 协作方案，通过 Harness 共享美术规范与定稿参考，由总控 Agent 按角色分发制作任务并汇总质检结果。"],
    [5696,30,1261.25,797.5,35,"《敕封神明》　都市异能 · 神话新编"],
    [5697,30,1305,797.5,150,"主导项目美学定义与角色视觉体系构建，基于世界观制定三大阵营的差异化视觉策略。搭建项目级 Wiki 知识库，沉淀美学规范、设计决策与生产经验，支持 Agent 按需检索与调用。结合 Agent Harness 架构设计，保障设计意图贯穿 AI 创意探索、资产生产与质量评审全链路。"],
    [5698,30,1485,797.5,35,"《神明外卖单》　都市奇幻 · 轻喜剧"],
    [5699,30,1528.75,797.5,113,"负责立项短片核心角色开发，按叙事权重制定资产分级标准。将职业着装设为共性约束，年龄、体态与站姿设为个体变量，形成 Lineup Skill 的群像生成规则。项目通过立项评审。"],
    [5700,30,1671.25,797.5,35,"《沧海行》　古风异能 · 热血竞技"],
    [5701,30,1715,797.5,75,"负责主角团角色开发与风格把控，以袖型与动作剪影区分门派。提炼 AI 群像草图评审标准，在角色细化前校验阵容风格一致性与个体辨识度。"],
    [5705,30,1862.5,437.5,42,"北京快手科技有限公司"],
    [5706,470,1862.5,357.5,31,"2023.06 至 2025.06"],
    [5707,30,1913.75,442.5,38,"用户增长部 · 视觉设计师"],
    [5708,477.5,1913.75,350,35,"连续两次获 A 级绩效"],
    [5709,30,1978.75,797.5,35,"增长业务视觉"],
    [5710,30,2022.5,797.5,113,"负责用户增长业务的创意策略与运营视觉设计。基于用户动机与增长机制提炼创意主张，统筹入口触达、活动承接与回访激励各环节的视觉表达，沉淀可跨活动复用的 IP 资产。"],
    [5711,30,2165,797.5,35,"长签到项目（S 级）"],
    [5712,30,2208.75,797.5,225,"独立负责活动主视觉与 IP 设计。以勾选、圈记为图形视觉母题，统一签到场景的多触点识别。针对高频提醒易引发用户抵触的问题，以拟人化 IP 为主视觉核心，将签到状态映射为角色表情与动作，以情感化反馈弱化催签压力、强化打卡后的正向激励。结合连签进度与桌面组件引导回访。\n项目 A/B 实验显示，双端去重 DAU 增加 131 万，极速版 DAU 增加 132 万。\n项目视觉获 2024 年增长部门创新务实奖。"],
    [5713,30,2463.75,797.5,35,"亚运会竞猜项目（S 级）"],
    [5714,30,2507.5,797.5,113,"负责活动主视觉、入口挂件与页面延展设计。围绕拉新与召回，以实物奖品为视觉焦点，在入口前置竞猜利益点，活动页延续奖励预期。项目新增及回流用户目标为 3 万，实际达到 30 万。"],
    [5715,30,2650,797.5,35,"Q 版 IP 组件库及春节运营"],
    [5716,30,2693.75,797.5,113,"将角色动作、弹窗与引导素材组件化，独立完成约 90% 的资产，延展 4 套春节服装。基于存量 IP 素材构建训练集，定向微调生图模型，支持跨场景批量生成同风格角色素材。"],
    [5718,30,2878.75,797.5,42,"教育经历"],
    [5719,30,2940,437.5,42,"天津美术学院"],
    [5720,470,2940,357.5,31,"2018.09 至 2023.06"],
    [5721,30,2991.25,442.5,38,"工艺美术系｜本科"],
    [5723,30,3098.75,797.5,42,"专业能力"],
    [5728,30,3152.75,797.5,35,"运营视觉与创意设计"],
    [5729,30,3192.75,797.5,68,"从用户洞察与增长目标中提炼创意概念，以主视觉和多触点设计强化利益感知。设计运营 IP 形象，搭建跨活动复用的角色组件库。"],
    [5730,30,3276.75,797.5,35,"品牌视觉设计"],
    [5731,30,3316.75,797.5,34,"按品牌定位构建视觉识别体系，规范标志、品牌色与辅助图形的跨场景应用。"],
    [5724,30,3366.75,797.5,35,"AI Native 设计"],
    [5725,30,3406.75,797.5,68,"将创意意图与审美判断转化为 AI 生成约束和评审标准。设计多 Agent 协作方案，在草图阶段验证风格，AI 批量探索方案，设计师主导方向取舍与质量把控。"],
    [5726,30,3490.75,797.5,35,"美术定调与风格把控"],
    [5727,30,3530.75,797.5,34,"从叙事与受众定位出发，定义造型、光色与材质基准，把控跨场景风格一致性。"],
    [5732,30,3580.75,797.5,35,"AI 原创视频制作"],
    [5733,30,3620.75,797.5,68,"从原创概念与视听分镜出发，将运镜、表演和节奏拆解为 AI 镜头生成指令，逐镜校验角色一致性与动作衔接，通过剪辑与调色统一成片节奏和影调。"]
  ]
}

// v5 确认稿。返回卸载函数，供正式站点在退出页面时调用。
window.mountResumeMap = function mountResumeMap({host,template,config,rows,pdfUrl,pdfName}){
if(!host || !template || !config || !rows)throw new Error('请提供简历容器、模板、配置和正文')
const root=host.shadowRoot || host.attachShadow({mode:'open'})
if(root.childElementCount)throw new Error('同一容器请先卸载旧实例')
root.append(template.content.cloneNode(true))
const pdfLink=root.querySelector('a[download]')
if(pdfUrl){
 pdfLink.href=pdfUrl
 pdfLink.download=pdfName || '简历.pdf'
 pdfLink.removeAttribute('title')
}
const controller=new AbortController()
function listen(type,callback,options={}){
 window.addEventListener(type,callback,{...options,signal:controller.signal})
}
const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s))
const {names,details,ids,first,chapters,heights,stops,focus}=config
const frame=$('.frame'),stage=$('#stage'),view=$('.window'),doc=$('article'),track=$('#track'),thumb=$('#thumb'),mark=$('#mark')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const pad=n=>String(n).padStart(2,'0'),clamp=(n,max)=>Math.min(max,Math.max(0,n))
const last=stops.length-1
track.setAttribute('aria-valuemax',stops[last])
let compact=false,step=-1,points=[],drag=null,scale=1,limit=0,lead=0,aim=null,animation=0
const entries=names.map((name,i)=>{
 const el=document.createElement('button')
 el.setAttribute('aria-label',name)
 el.innerHTML='<strong>'+name+'</strong><b>0'+(i+1)+'</b><small>'+details[i]+'</small>'
 el.onclick=e=>{
  if(!compact&&e.detail&&chapters[step]===i&&e.clientY>el.querySelector('strong').getBoundingClientRect().bottom)return
  jump(first[i])
 }
 $('nav').append(el)
 return el
})
const folders=all('aside button'),tabs=all('.tabs button')
for(const btn of [...folders,...tabs])btn.onclick=()=>{
 if(btn===tabs[1]&&chapters[step]===2)return jump(first[2])
 jump(stops.indexOf(Number(btn.dataset.y)))
}
const lines=[],targets=[]
for(const [id,x,top,w,h,text] of rows){
 const rule={5689:639,5705:1828,5718:2844,5723:3064}[id]
 if(rule){const hr=document.createElement('hr');hr.style.top=rule+'px';doc.append(hr)}
 const row=document.createElement('div')
 if(id===5683)row.innerHTML='26 岁（2000.06）　<span class="cv-phone">手机 <a href="tel:15222803590">15222803590</a></span><br>微信 lzty1900　邮箱 <a href="mailto:1195870599@qq.com">1195870599@qq.com</a>'
 else row.textContent=text
 row.className='row'
 row.style.cssText='left:'+x+'px;top:'+top+'px;width:'+w+'px'
 const anchor=focus.indexOf(top)
 if(anchor>=0&&x===30){targets[anchor]=row;row.id=ids[chapters[anchor]]+(first[chapters[anchor]]===anchor?'':'-more')}
 if(h===42){row.classList.add('heading');row.setAttribute('role','heading');row.setAttribute('aria-level',3)}
 if(h===35||id===5682)row.classList.add('topic')
 if(h===31)row.classList.add('date')
 if(id>5723&&h!==35)row.classList.add('skill-copy')
 else if(h===34)row.classList.add('sub')
 if(x>100){row.style.textAlign='right';if(h!==31)row.classList.add('meta')}
 doc.append(row);lines.push(row)
}
const set=(list,n)=>list.forEach((item,i)=>item.setAttribute('aria-pressed',i===n?'true':'false'))
function highlight(k){
 const chapter=chapters[k]
 step=k
 set(entries,chapter);set(folders,chapter);set(tabs,[0,1,1,2][chapter])
 const code=pad(chapter+1)+'   /   '+names[chapter]
 if($('output').textContent!==code)$('output').textContent=code
 $('.position').textContent=pad(k+1)
 $('.prev').disabled=k===0;$('.next').disabled=k===last
 mark.style.top=(compact?targets[k].offsetTop+4:focus[k]+2)+'px'
 mark.style.height=(compact?22:targets[k].classList.contains('heading')?38:31)+'px'
}

// 全页只有浏览器的纵向滚动条。无论指针在哪一栏，都由同一个位置同步正文和高亮。
const travel=$('.travel'),sticky=$('.sticky')
function indexAt(px){
 return Math.max(0,points.findLastIndex((v,i)=>px+(i===last?Math.min(lead,(v-points[i-1])*.42):lead)>=v))
}
let lastOffset=-1
function render(force=false){
 if(!host.offsetWidth||!points.length)return
 const px=clamp(-relativeTop(),limit)
 const k=aim==null?indexAt(px):aim
 if(!force && step===k && lastOffset===px)return
 lastOffset=px
 if(step!==k||force)highlight(k)
 doc.style.transform='translate3d(0,'+(-px/scale)+'px,0)'
 if(!compact){
  const pct=px/Math.max(1,limit)
  thumb.style.transform='translateY('+(504*pct)+'px)'
  track.setAttribute('aria-valuenow',Math.round(pct*stops[last]))
  track.setAttribute('aria-valuetext',names[chapters[k]]+'，'+Math.round(pct*100)+'%')
 }
}
function relativeTop(){return host.getBoundingClientRect().top-document.getElementById('topbar').getBoundingClientRect().bottom}
function pageTop(){return window.scrollY+relativeTop()}
function stopJump(){
 if(aim===null)return
 cancelAnimationFrame(animation)
 aim=null
 render()
}
let gesture=null
function jump(i,fromWheel=false){
 if(i<0||i>last)return
 if(!fromWheel)gesture=null
 cancelAnimationFrame(animation)
 const start=window.scrollY,dest=pageTop()+points[i],began=performance.now()
 aim=i
 highlight(i)
 const duration=reduced.matches||Math.abs(dest-start)<1?0:330
 const move=now=>{
  const t=duration?clamp((now-began)/duration,1):1
  window.scrollTo({top:dest+(start-dest)*(1-t)**3,behavior:'instant'})
  if(t<1)animation=requestAnimationFrame(move)
  else aim=null
  render()
 }
 move(began)
}
$('.prev').onclick=()=>jump(step-1)
$('.next').onclick=()=>jump(step+1)
listen('scroll',()=>render(),{passive:true})
function resetInput(){gesture=null;stopJump()}
for(const type of ['touchstart','pointerdown','keydown'])listen(type,resetInput,{passive:true,capture:true})
listen('blur',resetInput)
const menu=$('nav')
// 仅左侧四章目录按手势计次。右侧、普通网页和移动端仍走原生连续滚动。
// wheel 不提供手指离开时间，用停顿、明确反向或惯性衰减后新一轮加速辨认下一次操作。
function leftWheel(e){
 if(host.closest('[inert]')||compact||drag||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||!e.composedPath().includes(menu)){
  resetInput()
  return
 }
 const scaleBy=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1
 const dx=e.deltaX*scaleBy,dy=e.deltaY*scaleBy,dist=Math.abs(dy)
 if(!dist)return
 const time=e.timeStamp||performance.now()
 const direction=Math.sign(dy)
 const gap=gesture?time-gesture.time:Infinity
 let fresh=gap>=165||gap<0
 if(!fresh&&gesture.used){
  // 防止单次大幅甩动、惯性尾段与很小的反弹重复翻章。
  if(direction!==gesture.direction){
   gesture.back+=dist
   if(gesture.back>=18)fresh=true
  }else{
   gesture.back=0
   if(gesture.peak>=24&&dist<=4)gesture.tail++
   if(gesture.tail>=2&&time-gesture.start>=155){
    if(dist>gesture.last&&dist>=2)gesture.rise++
    else if(dist<gesture.last)gesture.rise=0
    if((gesture.rise>=2&&dist>=12)||(dist>=26&&dist>=gesture.last*4))fresh=true
   }
  }
 }
 if(fresh){
  const y=-relativeTop()
  const i=chapters[step]+direction
  const page=y< -1||y>limit+1||i<0||i>=names.length||Math.abs(dx)>=dist
  gesture={time,start:time,direction,used:false,page,sum:0,last:0,peak:0,back:0,rise:0,tail:0}
 }
 const g=gesture
 g.time=time;g.peak=Math.max(g.peak,dist);g.last=dist
 if(g.page){stopJump();return}
 if(e.cancelable)e.preventDefault()
 if(g.used||Math.abs(dx)>=dist)return
 g.sum+=dy
 if(Math.abs(g.sum)<10)return
 g.direction=Math.sign(g.sum)
 const to=chapters[step]+g.direction
 if(to<0||to>=names.length){g.page=true;return}
 g.used=true
 jump(first[to],true)
}
listen('wheel',leftWheel,{passive:false,capture:true})
function layout(){
 if(!host.offsetWidth)return
 const top=relativeTop()
 const was=clamp(-top,limit)
 const oldPoints=points,oldMax=limit
 const before=Math.max(0,oldPoints.findLastIndex(v=>was>=v))
 const fraction=before===last?0:clamp((was-oldPoints[before])/Math.max(1,oldPoints[before+1]-oldPoints[before]),1)
 stage.classList.add('fit')
 compact=innerWidth<960||innerHeight<518
 host.toggleAttribute('compact',compact)
 doc.style.removeProperty('padding-bottom')
 doc.style.removeProperty('height')
 if(compact){
  scale=1
  stage.style.removeProperty('transform')
  points=targets.map((row,i)=>i===0?0:row.offsetTop-16)
  const extra=points[last]+view.clientHeight-doc.offsetHeight
  if(extra>0)doc.style.paddingBottom=(extra+18)+'px'
 }else{
  scale=frame.getBoundingClientRect().width/1728
  stage.style.transform='scale('+scale+')'
  for(const line of lines)line.style.removeProperty('font-size')
  const sizes=lines.map(row=>parseFloat(getComputedStyle(row).fontSize))
  for(let n=0;n<21;n++){
   const large=lines.map((line,i)=>line.offsetHeight>rows[i][4]+2&&sizes[i]>17)
   if(!large.some(Boolean))break
   large.forEach((b,i)=>{if(b)lines[i].style.fontSize=(sizes[i]-=.25)+'px'})
  }
  // 末屏从专业能力标题开始，底部不再保留旧版的滚动空白。
  doc.style.height=(stops[last]+view.clientHeight)+'px'
  points=stops.map(v=>v*scale)
 }
 limit=Math.ceil(Math.max(points[last],(doc.offsetHeight-view.clientHeight)*scale))
 travel.style.height=limit+'px'
 // 当标题进入阅读窗上方约四分之一处，左侧切到对应章节。
 lead=Math.min(view.clientHeight*scale*.23,Math.min(...points.slice(1,last).map((v,i)=>v-points[i]))*.42)
 if(oldMax>0&&-top>0&&-top<=oldMax+1&&aim===null){
  const target=before===last?points[last]+clamp((was-oldPoints[last])/Math.max(1,oldMax-oldPoints[last]),1)*(limit-points[last]):
    points[before]+fraction*(points[before+1]-points[before])
  if(Math.abs(target-was)>1)window.scrollTo({top:pageTop()+target,behavior:'instant'})
 }
 render(true)
 stage.getBoundingClientRect()
 stage.classList.remove('fit')
}
layout()
let sizeKey=''
function update(){
 const next=[innerWidth,innerHeight,sticky.offsetHeight,host.offsetWidth].join('/')
 if(next===sizeKey)return
 sizeKey=next
 layout()
}
const observer=new ResizeObserver(update)
observer.observe(sticky)
listen('resize',update)
listen('pageshow',()=>render(true))
document.fonts.ready.then(()=>{if(!controller.signal.aborted)layout()})
const sheet=root.querySelector('link[rel="stylesheet"]')
if(sheet)sheet.addEventListener('load',layout,{once:true,signal:controller.signal})
// 右侧蓝色滑块只是同一页面位置的另一种操作入口。
function position(px){
 window.scrollTo({top:pageTop()+clamp(px,limit),behavior:'instant'})
 render()
}
function seek(e){
 if(drag?.id!==e.pointerId)return
 const box=track.getBoundingClientRect()
 position(((e.clientY-box.top)*604/box.height-drag.offset)*limit/504)
}
track.addEventListener('pointerdown',e=>{
 if(e.button!==0||drag)return
 const box=thumb.getBoundingClientRect()
 if(e.target!==thumb){
  const dy=Math.sign(e.clientY-box.top)*view.clientHeight*scale*.9
  position(-relativeTop()+dy)
  return
 }
 drag={id:e.pointerId,offset:(e.clientY-box.top)*604/track.getBoundingClientRect().height}
 track.setPointerCapture(e.pointerId)
 stage.classList.add('drag')
})
track.addEventListener('pointermove',seek)
track.onlostpointercapture=()=>{drag=null;stage.classList.remove('drag')}
track.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 const px=-relativeTop(),dy=.9*view.clientHeight*scale
 const dest={Home:0,End:limit,ArrowUp:px-40,ArrowDown:px+40,PageUp:px-dy,PageDown:px+dy}[e.key]
 if(dest==null||(px<=0&&dest<0)||(px>=limit&&dest>limit))return
 e.preventDefault()
 position(dest)
})
return function destroyResumeMap(){
 if(controller.signal.aborted)return
 controller.abort()
 observer.disconnect()
 cancelAnimationFrame(animation)
 root.replaceChildren()
 host.removeAttribute('compact')
}
}

let destroy
document.addEventListener('routechange',()=>{
 if(document.getElementById('home').hidden){
  destroy?.()
  destroy=null
 }else if(!destroy){
  destroy=window.mountResumeMap({
   host:document.querySelector('resume-map'),template:document.querySelector('#resume-template'),
   ...resumeData,pdfUrl:'Liyuan-Chen.pdf?v=2.0',pdfName:'陈俪媛_视觉设计师_简历.pdf'
  })
 }
})
})()
