// 键名对应真实章节的 id，可按网站现有命名替换。列表顺序与页面阅读顺序一致。
window.projectChapters = {
  brand: [
    { id: 'characters', title: 'IP 组件库', detail: '角色设计 · OTT 大屏 · 营销活动' },
    { id: 'luck', title: '有好运', detail: '角色制作 · 字体与海报延展' },
    { id: 'checkin', title: '长签到', detail: '每日打卡 · 表情反馈' },
    { id: 'miaoya', title: '品牌升级', detail: '妙鸭 · 标志设计与品牌应用' }
  ],
  workflow: [
    { id: 'workflow', title: 'AI 自动化流程', detail: 'Multi-Agent Workflow' },
    { id: 'stages', title: '阶段预览', detail: '从美学定义到角色视频测试' },
    { id: 'agents', title: '多 Agent 协作', detail: '角色生产 · 六个流程节点' },
    { id: 'skills', title: 'AI 创作技能库', detail: '角色生产 · 技能文档' },
    { id: 'wiki', title: '我和 Agent 共同成长', detail: '个人知识库 · 设计经验复用' }
  ],
  anime: [
    { id: 'gods', title: '我敕封神明', detail: '奇幻现实主义 · 都市异能' },
    { id: 'delivery', title: '神明外卖单', detail: '都市异能 · 轻喜剧' },
    { id: 'ocean', title: '沧海行', detail: '古风异能 · 热血竞技' }
  ]
}

// 在当前详情页挂载一套电梯。切换页面前调用返回的卸载函数。
window.mountProjectElevator = function ({ root, items, header, label = '项目内快速导航', getDark }) {
  const sections = items.map(item=>item.element)
  if (sections.some(section => !section)) {
    throw new Error('找不到章节 ' + items.filter((_, i) => !sections[i]).map(item => item.id).join(', '))
  }
  if (sections.length < 2) return () => {}
  const last = sections.length - 1
  const listeners = new AbortController()
  function on(target, name, handler, options) {
    target.addEventListener(name, handler, { ...options, signal: listeners.signal })
  }
  function create(parent, tag, className, text) {
    const element = document.createElement(tag)
    if (className) element.className = className
    if (text) element.textContent = text
    parent.append(element)
    return element
  }
  const host = create(document.body, 'div', 'project-elevator')
  host.style.setProperty('--rows', items.length)
  const nav = create(host, 'nav', 'pe-rail')
  nav.setAttribute('aria-label', label)
  const hint = create(host, 'div', 'pe-hint')
  hint.setAttribute('aria-hidden', 'true')
  const links = items.map(({ id, title, detail }) => {
    const link = create(nav, 'a')
    link.setAttribute('href', '#' + root.id)
    link.setAttribute('aria-label', title)
    const card = create(hint, 'div')
    create(card, 'strong', '', title)
    create(card, 'span', '', detail)
    return link
  })
  const clamp = i => Math.max(0, Math.min(i, last))
  function adapt() {
    const box = nav.getBoundingClientRect()
    let dark
    if (getDark) dark = getDark(box, nav.classList.contains('dark'))
    else {
      const beneath = document.elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2)
      const surface = beneath.find(el => root.contains(el))
      dark = surface?.closest('[data-elevator-theme]')?.dataset.elevatorTheme === 'dark'
    }
    nav.classList.toggle('dark', Boolean(dark))
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let touchInput = false
  let current = -1
  let preview = null
  let animation = 0
  let touchTimer = 0
  let leaveTimer = 0
  let redraw = 0
  let needsResize = false

  function schedule() {
    if (!redraw) redraw = requestAnimationFrame(render)
  }
  function render(now) {
    redraw = 0
    if (needsResize) {
      needsResize = false
      if (animation) animation.end = stops()[current]
      else conceal()
    }
    if (animation) {
      const {start, end, began} = animation
      const t = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - began) / 360))
      scrollTo({top:start + (end - start) * (1 - (1 - t) ** 3), behavior:'instant'})
      if (t === 1) { animation = null; sync() }
    } else sync()
    adapt()
    if (animation) schedule()
  }

  function paint(){
   links.forEach((link,i)=>link.classList.toggle('pointed',preview===i))
   schedule()
  }
  function reveal(project) {
    clearTimeout(touchTimer)
    clearTimeout(leaveTimer)
    preview = project
    const bounds=nav.getBoundingClientRect()
    const item=links[project].getBoundingClientRect()
    Array.from(hint.children).forEach((item, i) => item.classList.toggle('active', i === project))
    const limit = Math.max(0, (innerHeight - hint.offsetHeight) / 2 - 6)
    const offset = item.top + item.height/2 - bounds.top - bounds.height/2
    hint.style.setProperty('--offset', Math.min(limit, Math.max(-limit, offset)) + 'px')
    hint.classList.add('visible')
    paint()
  }

  function conceal() {
    clearTimeout(touchTimer)
    clearTimeout(leaveTimer)
    preview = null
    hint.classList.remove('visible')
    paint()
  }

  function activate(index) {
    if (current === index) return
    current = index
    links.forEach((link, i) => {
      if (current === i) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
    paint()
  }

  // 每次按实际章节位置计算，兼容置顶导航、图片加载和展开的交互区块。
  function stops() {
    const inset = (header ? Math.max(0, header.getBoundingClientRect().bottom) : 0)
      + Math.min(46, document.documentElement.clientWidth * 46 / 1920)
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight)
    const values = sections.map((section, i) =>
      Math.min(max,Math.max(0,CLY.panelStart(section) ??
        (scrollY + (section.closest('.scene-track') || section).getBoundingClientRect().top -
        (i===0 ? header.getBoundingClientRect().bottom : inset)))))
    // 短页末尾几节可能同时出现在一屏内，为相邻入口保留可区分的落点。
    const step = Math.min(48, max / last)
    for (let i = last - 1; i > 0; i--) values[i] = Math.min(values[i], values[i + 1] - step)
    return values
  }

  function sync() {
    if (animation) return
    const scrollable = document.documentElement.scrollHeight - innerHeight > 1
    host.hidden = !scrollable
    const index = stops().findLastIndex(y => y <= scrollY + 1)
    activate(scrollable ? clamp(index) : 0)
  }

  function stop() {
    animation = null
    schedule()
  }

  function jump(index) {
    const start = scrollY
    const end = stops()[index]
    activate(index)
    animation = {start, end, began:performance.now()}
    schedule()
  }

  links.forEach((link, i) => {
    on(link, 'pointerenter', event => {if(event.pointerType!=='touch')reveal(i)})
    on(link, 'pointermove', event => {
      if (event.pointerType !== 'touch' && preview!==i) reveal(i)
    })
    on(link, 'focus', () => {
      if (link.matches(':focus-visible')) reveal(i)
    })
    on(link, 'blur', () => {
      if (!nav.matches(':hover') && !hint.matches(':hover')) conceal()
    })
    on(link, 'click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      jump(i)
      if (event.pointerType === 'touch' || (touchInput && event.detail > 0)) {
        reveal(i)
        touchTimer = setTimeout(conceal, 950)
      }
    })
  })
  function leave(event) {
    if (event.pointerType === 'touch') return
    const next = event.relatedTarget
    if (next instanceof Node && (hint.contains(next) || nav.contains(next))) return
    clearTimeout(leaveTimer)
    leaveTimer = setTimeout(conceal, 105)
  }
  on(nav, 'pointerleave', leave)
  on(hint, 'pointerenter', () => clearTimeout(leaveTimer))
  on(hint, 'pointerleave', leave)
  on(hint, 'click', () => {
    if (preview !== null) {jump(preview);conceal()}
  })
  on(nav, 'pointercancel', conceal)
  on(document, 'pointerdown', event => {
    touchInput = event.pointerType === 'touch'
    if (!host.contains(event.target)) conceal()
  })
  on(window, 'keydown', event => {
    if (host.hidden) return
    if (event.key === 'Escape') {conceal();return}
    if (nav.contains(event.target) && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault()
      const i=event.key==='Home'?0:event.key==='End'?last:clamp(links.indexOf(event.target)+(event.key==='ArrowDown'?1:-1))
      links[i].focus({preventScroll:true})
      reveal(i);jump(i);return
    }
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) stop()
  })
  on(window, 'scroll', schedule, {passive: true})
  function relayout() { needsResize = true; schedule() }
  on(window, 'resize', relayout)
  const observer = new ResizeObserver(relayout)
  observer.observe(root)
  if (header) observer.observe(header)
  sections.forEach(section => observer.observe(section))
  // 电梯只接管在胶囊或浮卡上开始的滚动。读长页时途经电梯，继续正常滚动。
  let wheel=null
  on(window, 'wheel',event=>{
    if(root.closest('[inert]')||host.hidden||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return
    const unit=event.deltaMode===1?20:event.deltaMode===2?innerHeight:1
    const y=event.deltaY*unit
    const x=event.deltaX*unit
    if(!x&&!y)return
    const stamp=performance.now(),gap=stamp-(wheel?.time??0)
    const inside=nav.contains(event.target)||hint.contains(event.target)
    const restart=wheel?.done&&Math.abs(y)>Math.abs(x)&&
      (y*wheel.sum<0&&Math.abs(y)>=12||gap>105&&Math.abs(y)>=Math.max(28,wheel.last*.85))
    if(!wheel||gap>210||restart)wheel={capture:inside,sum:0,done:false,time:stamp,last:0}
    wheel.time=stamp;wheel.last=Math.abs(y)
    if(wheel.capture && Math.abs(y)>=Math.abs(x)){
      if(event.cancelable)event.preventDefault()
    }else{
      if(animation)stop()
      return
    }
    if(wheel.done)return
    wheel.sum+=y
    if(Math.abs(wheel.sum)<24)return
    wheel.done=true
    const next=clamp(current+Math.sign(wheel.sum))
    conceal()
    if(next!==current)jump(next)
  },{passive:false,capture:true})
  on(window, 'touchstart',()=>{wheel=null;stop()},{passive:true})
  paint()
  sync()

  return function destroy() {
    listeners.abort()
    observer.disconnect()
    cancelAnimationFrame(redraw)
    clearTimeout(leaveTimer)
    clearTimeout(touchTimer)
    host.remove()
  }
}

// Only the current project has a visible chapter rail.
;(()=>{
 const plans={
  brand:['运营视觉与品牌','brand','.br-luck','.br-sign','.br-mi'],
  anime:['动漫美术','anime','.aa-delivery .aa-split','.aa-ocean > :first-child'],
  ai:['AI 工作流','workflow','.aa-stage','.aa-flow h2','.aa-library','.aa-wiki']
 }
 const header=document.querySelector('#topbar'),work=document.querySelector('#work')
 const roots=Object.keys(plans).map(id=>document.getElementById(id))
 work.querySelectorAll('.aa-hero,.aa-ocean > :first-child,.aa-still-stage,.br-ott,.br-mg,.aa-clip').forEach(el=>el.dataset.elevatorTheme='dark')
 let destroy
 document.addEventListener('routechange',()=>{
  destroy?.()
  destroy=null
  const root=roots.find(el=>!el.hidden)
  if(work.hidden||!root)return
  const [name,key,...selectors]=plans[root.id]
  const items=projectChapters[key].map((item,i)=>({...item,element:i?root.querySelector(selectors[i-1]):root}))
  destroy=mountProjectElevator({root,items,header,label:name+'章节'})
 })
})()
