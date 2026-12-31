// Use physical PDF pages. Some decks repeat or skip numbers in the slide footer.
const slideCounts=[65,114,100,93,84,49,93,95,66,62]
const slideAnchors={
 central:51,quart:64,variance:79,covariance:86,pearson:85,spearman:94,chi:97,
 missing:12,smooth:25,bins:37,norm:51,support:16,apriori:29,lift:68,
 point:12,set:15,linkage:32,sil:74,gini:33,entropy:39,pr:16,macro:21,
 bayes:55,bow:36,idf:39
}
Object.assign(icons,{
 slides:'M3 4h18v13H3zM12 17v4m-4 0h8M7 13V9m5 4V7m5 6v-2',
 close:'M6 6l12 12M6 18L18 6',zoomIn:'M5 12h14M12 5v14',zoomOut:'M5 12h14',
 search:'M17 17l4 4M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 1 0 0 15',
 expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
 shrink:'M4 10h6V4m4 0v6h6m0 4h-6v6m-4 0v-6H4',
 external:'M14 4h6v6m0-6L10 14M10 5H4v15h15v-6',
 chain:'M9 15l6-6M7 11l-2 2a4.24 4.24 0 0 0 6 6l2-2M11 7l2-2a4.24 4.24 0 0 1 6 6l-2 2'
})
function questionSlides(q){
 const ref=q.ref||lookupFormula(q)
 const p=slideAnchors[ref]||parseInt(lessons[q.l].parts[q.topics[0]][1])
 return `<button class="link slide-question" onclick="openSlides(${q.l},${p})">${ic('slides')} Xem slide bài ${pad(q.l+1)} · Trang ${p} →</button>`
}
let slideIndex
function loadSlideIndex(){
 if(!slideIndex)slideIndex=new Promise((resolve,reject)=>{
  const s=document.createElement('script')
  s.src='slides/search.js'
  s.onload=()=>resolve(slideText.map(deck=>deck.map(text=>{
   const clean=text.replace(/[\x00-\x1f\ue000-\uf8ff]/g,' ').replace(/\s+/g,' ').trim()
   return {text:clean,key:normalizeSearch(clean.normalize('NFKC'))}
  })))
  s.onerror=()=>{slideIndex=null;reject()}
  document.head.appendChild(s)
 })
 return slideIndex
}
function slideLocation(){
 const m=location.hash.match(/^#slides(?:\/(\d{1,2})(?:\/(\d{1,3}))?)?$/)
 if(!m)return null
 const l=(+m[1]||1)-1
 return {lesson:slideCounts[l]?l:0,page:+m[2]||1}
}
function followSlideLink(){
 const link=slideLocation()
 if(!link)return $('#deckReader')?.close()
 openSlides(link.lesson,link.page,true)
}
window.addEventListener('hashchange',followSlideLink)
window.addEventListener('DOMContentLoaded',()=>{if(slideLocation())followSlideLink()})

function openSlides(lesson=state.lastDeck??state.id,page,fromLink=false){
 if(!Number.isInteger(lesson)||!slideCounts[lesson])lesson=0
 const current=$('#deckReader')
 if(current?.open)return current.showPage(lesson,page)
 const reader=document.createElement('dialog')
 reader.id='deckReader'
 reader.setAttribute('aria-label','Slide bài giảng')
 reader.innerHTML=`<div class="reader-shell">
  <div class="reader-head">
   <span class="brand">${ic('slides')}</span>
   <select id="deckChoice" aria-label="Chọn bộ slide">${lessons.map((m,i)=>`<option value="${i}">${pad(i+1)} · ${m.title}</option>`).join('')}</select>
   <a id="deckPDF" target="_blank" rel="noopener" title="Mở PDF gốc ở trang hiện tại">PDF ${ic('external')}</a>
   <button id="deckCopy" aria-label="Sao chép liên kết trang slide" title="Sao chép liên kết">${ic('chain')}</button>
   <button id="deckExpand" title="Xem toàn màn hình" aria-label="Xem toàn màn hình">${ic('expand')}</button>
   <button id="deckClose" autofocus aria-label="Đóng slide" title="Đóng (Esc)">${ic('close')}</button>
  </div>
  <div class="reader-main">
   <div class="reader-view">
    <div class="reader-frame" tabindex="0" aria-label="Trang slide. Dùng phím trái và phải để chuyển trang.">
     <div class="reader-paper"></div>
     <div class="reader-message" role="status"></div>
    </div>
    <div class="reader-foot">
     <input type="range" min="1" step="1" aria-label="Tua đến trang" id="deckRange">
     <div class="reader-pager">
      <button id="deckPrev" aria-label="Trang trước" title="Trang trước (←)">${ic('prev')}</button>
      <label><span>Trang</span><input id="deckNumber" aria-label="Số trang PDF" type="number" min="1" inputmode="numeric"> / <span id="deckTotal"></span></label>
      <button id="deckNext" aria-label="Trang sau" title="Trang sau (→)">${ic('next')}</button>
     </div>
     <div class="reader-zoom">
      <button id="deckMinus" aria-label="Thu nhỏ">${ic('zoomOut')}</button>
      <button id="deckFit" aria-label="Vừa khung" title="Vừa khung (0)">100%</button>
      <button id="deckPlus" aria-label="Phóng to">${ic('zoomIn')}</button>
     </div>
    </div>
   </div>
   <div class="reader-side">
    <div class="reader-search">
     <label>${ic('search')}<input type="search" id="deckSearch" aria-label="Tìm trong nội dung slide" placeholder="Tìm trong slide…" autocomplete="off"></label>
     <label><input type="checkbox" id="allDecks">Tìm trong cả 10 bài</label>
    </div>
    <div id="deckHeading" class="eyebrow" aria-live="polite"></div>
    <div id="deckList"></div>
    <div class="reader-tip">Số trang theo tệp PDF, có thể khác số ghi trên slide.</div>
   </div>
  </div>
  <div id="deckToast" role="status" hidden></div>
 </div>`
 document.body.appendChild(reader)
 const el=selector=>reader.querySelector(selector)
 const shell=el('.reader-shell'),frame=el('.reader-frame'),paper=el('.reader-paper'),message=el('.reader-message')
 const select=el('#deckChoice'),number=el('#deckNumber'),range=el('#deckRange'),search=el('#deckSearch'),all=el('#allDecks'),list=el('#deckList')
 const video=$('#shortVideo')
 if(video&&!video.paused)video.pause()
 let l=-1,p=0,zoom=1,entries=null,indexError=false,toastTimeout,searchTimeout,drag,swipe
 let pushed=false,expanded=false
 const initialURL=location.href.split('#')[0]
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
 function toast(text){
  const box=el('#deckToast')
  box.textContent=text;box.hidden=false
  clearTimeout(toastTimeout)
  toastTimeout=setTimeout(()=>box.hidden=true,2100)
 }
 function updateHistory(){
  const hash=`#slides/${pad(l+1)}/${p}`
  try{
   if(!fromLink&&!pushed){
    history.pushState(null,'',hash)
    pushed=true
   }else history.replaceState(null,'',hash)
  }catch{/* Some local file viewers disable the history API. */}
 }
 function contents(){
  const query=normalizeSearch(search.value)
  list.replaceChildren()
  function item(deck,n,title,description){
   const btn=document.createElement('button'),label=document.createElement('span'),page=document.createElement('b')
   btn.type='button'
   btn.dataset.deck=deck;btn.dataset.page=n
   page.textContent=n
   label.textContent=title
   if(description){
    const snippet=document.createElement('small')
    snippet.textContent=description;label.append(snippet)
   }
   btn.append(page,label)
   btn.onclick=()=>showPage(deck,n)
   list.append(btn)
  }
  if(!query){
   el('#deckHeading').textContent='Mục lục bài '+pad(l+1)
   item(l,1,'Trang đầu')
   for(const [title,pg] of lessons[l].parts)item(l,parseInt(pg),title)
  }else if(!entries){
   el('#deckHeading').textContent=indexError?'Chưa tải được nội dung tìm kiếm':'Đang tải nội dung…'
  }else{
   for(const [i,deck] of entries.entries()){
    if(!all.checked&&i!==l)continue
    deck.forEach(({text,key},n)=>{
     const pos=key.indexOf(query)
     if(pos<0)return
     // Map a match without punctuation back to a readable section of the PDF.
     let left=0,seen=0
     while(left<text.length&&seen<pos){
      seen+=normalizeSearch(text[left++].normalize('NFKC')).length
     }
     const start=Math.max(0,left-24)
     item(i,n+1,`Bài ${pad(i+1)} · Trang ${n+1}`,(start?'…':'')+text.slice(start,start+108)+(text.length>start+108?'…':''))
    })
   }
   el('#deckHeading').textContent=`${list.childElementCount} trang phù hợp`
   if(!list.childElementCount)list.textContent='Thử từ khóa ngắn hơn hoặc tìm trong cả 10 bài.'
  }
  markCurrent()
 }
 function markCurrent(){
  const items=Array.from(list.children)
  const active=items.filter(b=>+b.dataset.deck===l&&(normalizeSearch(search.value)?+b.dataset.page===p:+b.dataset.page<=p)).pop()
  for(const b of items){
   if(b===active)b.setAttribute('aria-current','page')
   else b.removeAttribute('aria-current')
  }
 }
 function sizeImage(reset=false){
  const img=paper.firstElementChild
  if(!img?.naturalWidth||!reader.open)return
  const w=frame.clientWidth,h=frame.clientHeight
  const fit=Math.min(w/img.naturalWidth,h/img.naturalHeight)
  const relX=(frame.scrollLeft+w/2)/frame.scrollWidth,relY=(frame.scrollTop+h/2)/frame.scrollHeight
  img.style.width=Math.floor(fit*zoom*img.naturalWidth)+'px'
  img.style.height=Math.floor(fit*zoom*img.naturalHeight)+'px'
  frame.scrollLeft=reset?0:frame.scrollWidth*relX-w/2
  frame.scrollTop=reset?0:frame.scrollHeight*relY-h/2
 }
 function magnify(value){
  zoom=clamp(value,1,4)
  frame.classList.toggle('zoomed',zoom>1)
  el('#deckFit').textContent=Math.round(zoom*100)+'%'
  el('#deckMinus').disabled=zoom===1
  el('#deckPlus').disabled=zoom===4
  sizeImage()
 }
 function showPage(deck,n){
  const changed=deck!==l
  l=deck
  const count=slideCounts[l],saved=state.deckPages?.[l]
  p=clamp(Number.isInteger(n)?n:Number.isInteger(saved)?saved:1,1,count)
  state.lastDeck=l
  ;(state.deckPages??={})[l]=p
  persist()
  select.value=l
  number.max=range.max=count
  number.value=range.value=p
  range.style.setProperty('--position',100*(p-1)/(count-1)+'%')
  el('#deckTotal').textContent=count
  el('#deckPrev').disabled=p===1
  el('#deckNext').disabled=p===count
  el('#deckPDF').href=`slides/${SHORTS[l].id}.pdf#page=${p}`
  if(changed){
   magnify(1)
   if(!all.checked||!search.value)contents()
  }
  markCurrent()
  updateHistory()
  const img=new Image()
  img.alt=`${lessons[l].title} · Trang ${p} / ${count}`
  img.draggable=false
  img.hidden=true
  paper.replaceChildren(img)
  message.textContent='Đang tải slide…'
  img.onload=()=>{
   if(paper.firstElementChild!==img)return
   message.textContent=''
   reader.style.setProperty('--page-height',100*img.naturalHeight/img.naturalWidth+'vw')
   img.hidden=false
   sizeImage(true)
  }
  img.onerror=()=>{
   if(paper.firstElementChild!==img)return
   message.textContent='Chưa tải được trang này. Mở PDF gốc hoặc '
   const retry=document.createElement('button')
   retry.textContent='Thử lại'
   retry.onclick=()=>showPage(l,p)
   message.append(retry)
  }
  img.src=`slides/${pad(l+1)}/${p}.webp`
 }
 reader.showPage=showPage
 const step=delta=>{if(p+delta>=1&&p+delta<=slideCounts[l])showPage(l,p+delta)}
 select.onchange=()=>{search.value='';showPage(+select.value);frame.focus()}
 search.oninput=()=>{clearTimeout(searchTimeout);searchTimeout=setTimeout(contents,140)}
 all.onchange=contents
 number.onchange=()=>{
  const n=number.valueAsNumber
  if(Number.isInteger(n)&&n>=1&&n<=slideCounts[l]&&p!==n)showPage(l,n)
  else number.value=p
 }
 number.onfocus=()=>number.select()
 number.onkeydown=e=>{if(e.key==='Enter'){number.onchange();frame.focus()}}
 range.oninput=()=>showPage(l,+range.value)
 el('#deckPrev').onclick=()=>step(-1)
 el('#deckNext').onclick=()=>step(1)
 el('#deckPlus').onclick=()=>magnify(zoom+.5)
 el('#deckMinus').onclick=()=>magnify(zoom-.5)
 el('#deckFit').onclick=()=>magnify(1)
 el('#deckClose').onclick=()=>reader.close()
 el('#deckCopy').onclick=async()=>{
  try{
   await navigator.clipboard.writeText(location.href)
   toast('Đã sao chép liên kết trang '+p)
  }catch{window.prompt('Sao chép liên kết này',location.href)}
 }
 function setExpanded(on){
  expanded=on
  reader.classList.toggle('expanded',on)
  const btn=el('#deckExpand')
  btn.title=on?'Thu về cửa sổ':'Xem toàn màn hình'
  btn.setAttribute('aria-label',btn.title)
  btn.innerHTML=ic(on?'shrink':'expand')
 }
 async function fullscreen(){
  if(document.fullscreenElement===shell)return document.exitFullscreen()
  if(expanded)return setExpanded(false)
  setExpanded(true)
  try{await shell.requestFullscreen()}catch{/* Keep the full-window layout on mobile. */}
 }
 shell.onfullscreenchange=()=>setExpanded(document.fullscreenElement===shell)
 el('#deckExpand').onclick=fullscreen
 reader.onkeydown=e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,select'))return
  const action={ArrowLeft:()=>step(-1),ArrowRight:()=>step(1),Home:()=>showPage(l,1),End:()=>showPage(l,slideCounts[l]),'+':()=>magnify(zoom+.5),'-':()=>magnify(zoom-.5),'0':()=>magnify(1),f:fullscreen}
  if(Object.hasOwn(action,e.key)){e.preventDefault();action[e.key]()}
 }
 frame.onpointerdown=e=>{
  if(e.pointerType==='touch'||zoom===1||e.button!==0)return
  drag=[e.clientX+frame.scrollLeft,e.clientY+frame.scrollTop]
  frame.setPointerCapture(e.pointerId)
 }
 frame.onpointermove=e=>{if(drag){frame.scrollLeft=drag[0]-e.clientX;frame.scrollTop=drag[1]-e.clientY}}
 frame.onlostpointercapture=()=>drag=null
 frame.ontouchstart=e=>{swipe=zoom===1&&e.touches.length===1?e.touches[0]:null}
 frame.ontouchend=e=>{
  if(!swipe||e.touches.length)return
  const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY
  if(Math.abs(dx)>Math.max(48,Math.abs(dy)*1.5))step(dx<0?1:-1)
  swipe=null
 }
 const observer=new ResizeObserver(()=>sizeImage())
 reader.onclose=()=>{
  observer.disconnect()
  clearTimeout(toastTimeout);clearTimeout(searchTimeout)
  if(document.fullscreenElement===shell)document.exitFullscreen().catch(()=>{})
  reader.remove()
  if(slideLocation()){
   if(pushed)history.back()
   else history.replaceState(null,'',initialURL)
  }
 }
 reader.showModal()
 showPage(lesson,page)
 observer.observe(frame)
 loadSlideIndex().then(index=>{
  entries=index
  if(reader.open&&search.value)contents()
 }).catch(()=>{indexError=true;if(reader.open&&search.value)contents()})
}
