const kinds=['Bài tính','Chọn đáp án','Đúng / Sai']
const kind=q=>q.num?0:q.tf?2:1
const catalog=k=>bank.filter(q=>kind(q)===k)
let timer
function examSetup(){
 tab=2
 shell(hero('Thi thử · Thang điểm 10','Đề theo trọng tâm','Mặc định 40 câu. Ưu tiên các dạng tính và giảm số câu lý thuyết ở ba bài cuối. Bạn có thể đổi cấu trúc bên dưới.')+`
 <form class="panel box" id="exam" oninput="examConfig()" onsubmit="event.preventDefault();mock()"><h2>Cấu trúc đề</h2>
 <div class="examgrid">${kinds.map((k,i)=>`<label>${k}<input id="n${i}" type="number" min="0" max="${catalog(i).length}" value="${[15,15,10][i]}" required><small>Tối đa ${catalog(i).length} câu</small></label>`).join('')}</div>
 <p class="mut" id="distribution"></p>
 <details><summary>Tùy chỉnh thời gian và điểm ${ic('down')}</summary><div class="body">
 <label>Thời gian (phút, 0 là không giới hạn)<input type="number" min="0" max="360" required id="minutes" value="0"></label>
 <p>Hệ số điểm của mỗi câu. Đặt cùng hệ số để các câu bằng điểm nhau.</p>
 <div class="examgrid">${kinds.map((k,i)=>`<label>${k}<input type="number" min="0.1" max="10" step="0.1" required id="weight${i}" value="1"></label>`).join('')}</div></div></details>
 <p class="mut">Chỉ hiện lời giải sau khi nộp. Hết giờ sẽ tự chấm. Để trang mở trong lúc làm bài, tải lại trang sẽ kết thúc lượt chưa nộp.</p>
 <p class="alert" role="alert"></p><div class="actions"><b id="size"></b><button id="begin" class="primary">Bắt đầu thi thử ${ic('arrow')}</button></div></form>`)
 examConfig()
}
function examConfig(){
 const counts=[0,1,2].map(i=>+$('#n'+i).value),weights=[0,1,2].map(i=>+$('#weight'+i).value)
 const valid=$('#exam').checkValidity()&&sum(counts)>0
 $('#begin').disabled=!valid
 $('.alert').textContent=valid?'':'Nhập số câu hợp lệ cho ít nhất một phần và kiểm tra giới hạn thời gian, hệ số điểm.'
 const secondary=counts.map((n,i)=>{
  if(!i)return 0
  const max=catalog(i).filter(q=>q.l>=7).length
  return Math.max(n-(catalog(i).length-max),Math.min(max,Math.round(n*.16)))
 })
 $('#size').textContent=valid?sum(counts)+' câu · '+(+$('#minutes').value?$('#minutes').value+' phút':'Không giới hạn'):''
 $('#distribution').textContent=valid?`Trong ${counts[1]+counts[2]} câu lý thuyết có ${sum(secondary)} câu Học sâu, NLP và Hệ gợi ý. BoW và TF-IDF vẫn thuộc phần tính toán.`:''
 return valid?{counts,secondary,weights,minutes:+$('#minutes').value}:null
}
// Sample without replacement, cycling through topics before drawing a second item.
function balanced(arr,n){
 const bins={}
 for(const q of shuffle(arr))(bins[q.group||q.l]??=[]).push(q)
 const a=[]
 while(a.length<n){
  const active=shuffle(Object.values(bins).filter(b=>b.length))
  if(!active.length)break
  for(const b of active){a.push(b.pop());if(a.length===n)break}
 }
 return a
}
function mock(){
 const cfg=examConfig()
 if(!cfg)return
 const usedSecondary=new Set()
 const a=cfg.counts.flatMap((n,i)=>{
  if(!i)return balanced(calc,n)
  const pool=catalog(i),k=cfg.secondary[i]
  const minor=pool.filter(q=>q.l>=7)
  const fresh=balanced(minor.filter(q=>!usedSecondary.has(q.l)),Math.min(k,3-usedSecondary.size))
  const others=balanced(minor.filter(q=>!fresh.includes(q)),k-fresh.length)
  for(const q of [...fresh,...others])usedSecondary.add(q.l)
  return shuffle([...balanced(pool.filter(q=>q.l<7),n-k),...fresh,...others])
 })
 start(a,true,cfg)
}
function showTime(){
 if(!run?.deadline||run.finished)return
 const seconds=Math.max(0,Math.ceil((run.deadline-Date.now())/1000))
 document.querySelectorAll('.timer').forEach(el=>el.textContent=Math.floor(seconds/60)+':'+pad(seconds%60))
}
function newSeed(){return Math.floor(Math.random()*4294967296)}
function materialize(ids,store){
 const cache=new Map()
 return ids.filter(id=>Number.isInteger(id)&&qs[id]).map(id=>{
  const seed=state.seeds[store][id]
  if(id<calcStart||!Number.isInteger(seed))return qs[id]
  if(!cache.has(seed))cache.set(seed,generate(seed))
  return cache.get(seed)[id-calcStart]
 })
}
function start(a,exam=false,options={}){
 if(!a.length)return
 if(run&&!run.finished)return confirmAction('Bắt đầu lượt mới sẽ thay thế lượt đang làm. Bạn có muốn tiếp tục?',()=>{run=null;start(a,exam,options)})
 clearInterval(timer)
 if(!options.repeat&&a.some(q=>q.group)){
  const set=generate(newSeed())
  a=a.map(q=>q.group?set[q.id-calcStart]:q)
 }
 run={a,exam,i:0,v:{},checked:{},hints:{},recorded:{},tab:exam?2:options.tab||(a.every(isTheory)?7:1),weights:options.weights||[1,1,1]}
 if(exam&&options.minutes){
  run.deadline=Date.now()+options.minutes*60000
  timer=setInterval(()=>{
   showTime()
   if(run?.deadline&&!run.finished&&Date.now()>=run.deadline){
    document.querySelector('dialog[open]')?.close()
    run.timedOut=true;finish()
   }
  },300)
 }
 go(run.tab)
}
function reroll(){
 const i=run.i,q=run.a[i]
 let other
 for(let t=0;t<12;t++){
  other=generate(newSeed())[q.id-calcStart]
  if(other.data!==q.data||other.title!==q.title)break
 }
 run.a[i]=other
 for(const cache of [run.v,run.checked,run.hints,run.recorded])delete cache[q.id]
 question()
}
function leave(){
 confirmAction('Kết thúc lượt này và quay lại chọn bài?',()=>{clearInterval(timer);run=null;go(tab)})
}
function retryWrong(){start(materialize(state.wrong,'wrong'),false,{repeat:true})}
function saveButton(q){
 const saved=state.saved.includes(q.id)
 const other=saved&&q.group&&state.seeds.saved[q.id]!==q.seed
 return `<button class="save ${saved?'saved':''}" onclick="saveQ(${q.id},this)" aria-pressed="${saved&&!other}">${ic('save')}${other?'Lưu bộ số mới':saved?'Đã lưu':'Lưu câu'}</button>`
}
function saveQ(id,b){
 const q=run?.a.find(q=>q.id===id)||qs[id]
 if(tab!==3&&q.group&&state.saved.includes(id)&&state.seeds.saved[id]!==q.seed){
  state.seeds.saved[id]=q.seed
  persist()
 }else{
  if(state.saved.includes(id))delete state.seeds.saved[id]
  else if(q.group)state.seeds.saved[id]=q.seed
  toggle(state.saved,id)
 }
 if(tab===3)return library()
 $('#count').textContent=state.saved.length
 b.outerHTML=saveButton(q)
}
function library(){
 const a=materialize(state.saved,'saved')
 shell(hero('Dấu trang','Câu hỏi đã lưu','Các bài tính giữ nguyên bộ dữ liệu ở thời điểm lưu.')+`<div class="actions">
 <button class="outline" onclick="retryWrong()" ${state.wrong.length?'':'disabled'}>Luyện lại câu sai (${state.wrong.length})</button>
 ${a.length?`<button class="primary" onclick="start(materialize(state.saved,'saved'),false,{repeat:true})">Luyện ${a.length} câu đã lưu</button>`:''}</div>`+
 (a.length?a.map(q=>`<div class="panel box"><div class="row"><span class="green">${lessons[q.l].title}</span>${saveButton(q)}</div>${questionBody(q)}<div class="actions"><button class="outline" onclick="start(materialize([${q.id}],'saved'),false,{repeat:true})">Làm câu này</button></div></div>`).join(''):`<div class="panel box"><h2>Chưa lưu câu hỏi nào</h2><p>Chọn “Lưu câu” trong lúc làm bài để thêm vào đây.</p><button class="primary" onclick="go(1)">Luyện tập</button></div>`))
}
function filled(q){
 const v=run.v[q.id]
 if(!q.num)return !!v?.length
 return /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test((v||'').trim())&&Number.isFinite(parseNum(v))
}
function parseNum(v){return Number(v.trim().replace(',','.'))}
function correct(q){
 const v=run.v[q.id]
 if(!filled(q))return false
 if(q.num)return Math.abs(parseNum(v)-q.ans)<=(q.group && !q.exact ? 0.00050000001 : 1e-9)
 return v.length===q.ans.length&&q.ans.every(i=>v.includes(i))
}
function record(q){
 if(run.recorded[q.id])return
 run.recorded[q.id]=true
 const ok=correct(q)
 if(ok)delete state.seeds.wrong[q.id]
 else if(q.group)state.seeds.wrong[q.id]=q.seed
 state.stats[q.id]={ok}
 if(state.wrong.includes(q.id)===ok)toggle(state.wrong,q.id)
}
function answer(q,v){
 if(!q.num)return v.map(i=>q.opts[i]).join(' · ')
 const value=typeof v==='number'?num(v,q.group?3:8):v.trim().replace('.',',')
 return value+(q.format==='percent'?'%':q.format==='bits'?' bit':'')
}
// Older saved questions and conceptual items keep their original IDs and topic links.
function lookupFormula(q){
 const topic=q.topics[0]+1,txt=[q.data,q.title,q.why].join(' ')
 const references={
  1:{3:'central',4:/phương sai/i.test(txt)?'variance':'quart',5:/χ²/.test(txt)?'chi':/Spearman/.test(txt)?'spearman':'pearson'},
  2:{1:/thùng/.test(txt)?'smooth':'missing',2:'bins',3:'norm'},
  3:{1:'support',2:'apriori',4:'lift'},
  4:{1:/Jaccard|Hamming/.test(txt)?'set':'point',2:'linkage',5:/silhouette/i.test(txt)?'sil':null},
  5:{3:'gini',4:'entropy'},
  6:{1:/micro|macro/i.test(txt)?'macro':'pr',3:'bayes'},
  8:{4:/IDF/i.test(txt)?'idf':'bow'}
 }
 return references[q.l]?.[topic]
}
function topicLinks(q){
 const id=q.ref||lookupFormula(q)
 const ref=id?`<button class="link" id="review-${q.id}-formula" onclick="reference('${id}',${q.id})">${ic('formula')} Công thức · ${cards[id].title} →</button>`:''
 return '<div class="topic-links">'+ref+q.topics.map(t=>`<button class="link" id="review-${q.id}-${t}" onclick="reviewTopic(${q.id},${t})">${ic('book')} Ôn lại lý thuyết · ${lessons[q.l].parts[t][0]} →</button>`).join('')+'</div>'
}
function quickMath(q){
 if(!q.math)return ''
 const key=q.math.split(' ')[0]
 return `<details class="quick-math"><summary id="review-${q.id}-formula">${ic('formula')}<span>Tra công thức · ${equations[key].label}</span>${ic('down')}</summary>
 ${mathList(q.math)}
 <button class="link" onclick="reference('${q.ref}',${q.id})">Xem ví dụ và lưu ý trong sổ tay →</button></details>`
}
function solutionMath(q){
 if(!q.math)return ''
 const [main,...parts]=q.math.split(' ')
 const more=parts.length?`<details class="quick-math"><summary>Công thức thành phần ${ic('down')}</summary>${mathList(parts.join(' '))}</details>`:''
 return mathBlock(main)+more
}
function explain(q){
 const ok=correct(q)
 return `<div role="status" class="note ${ok?'':'bad'}"><b>${ok?'Chính xác':filled(q)?'Chưa đúng':'Chưa trả lời'}</b><p>Đáp án đúng · <b>${answer(q,q.ans)}</b></p>
 ${solutionMath(q)}
 ${q.steps?`<ol>${q.steps.map(step=>`<li>${inlineMath(step)}</li>`).join('')}</ol>${q.figure}`:inlineMath(q.why)}</div>${topicLinks(q)}${questionSlides(q)}`
}
function navQs(){
 const {a,i,exam,checked}=run
 $('#map').innerHTML=a.map((q,j)=>`<button aria-label="Câu ${j+1}" class="${i===j?'current':checked[q.id]?(correct(q)?'answered':'missed'):exam&&filled(q)?'answered':''}" onclick="jump(${j})">${j+1}</button>`).join('')
 $('#total').textContent=a.filter(q=>exam?filled(q):checked[q.id]).length+'/'+a.length+(exam?' đã trả lời':' đã kiểm tra')
}
function jump(i){run.i=i;question();scrollTo(0,0)}
function hint(){
 const q=run.a[run.i],k=run.hints[q.id]||0
 if(k<q.hints.length){run.hints[q.id]=k+1;question()}
}
const answerFormats={
 number:'Nhập kết quả bằng số.',
 integer:'Nhập một số nguyên.',
 ratio:'Nhập tỉ lệ từ 0 đến 1, không đổi sang phần trăm.',
 percent:'Nhập số phần trăm từ 0 đến 100, bỏ dấu %.',
 coefficient:'Nhập hệ số từ −1 đến 1, giữ nguyên dấu.',
 bits:'Nhập số bit, bỏ đơn vị.',
 code:'Nhập một mã số theo quy ước trong đề.'
}
function questionBody(q,active=false){
 const data=q.data?`<div class="raw"><span class="eyebrow">Dữ kiện</span>${inlineMath(q.data)}</div>`:''
 const title=`<h3${active?' id="prompt"':''}>${inlineMath(q.title)}</h3>`
 if(!q.num){
  const instruction=q.tf?'Chọn Đúng hoặc Sai cho nhận định trên.':'Chọn đủ các đáp án đúng. Có thể chỉ có một đáp án đúng.'
  return title+(active?`<p class="mut">${instruction}</p>`:'')
 }
 const rounding=q.group&&!q.exact?' Làm tròn ở bước cuối đến 3 chữ số thập phân nếu cần (±0,0005).':''
 const guide=active&&!run.exam&&!run.checked[q.id]?quickMath(q):''
 return data+title+guide+`<p class="entry-guide"${active?' id="entry-guide"':''}><strong>${answerFormats[q.format]}</strong>${rounding}</p>`
}
function question(){
 const {a,i,exam,checked,v}=run,q=a[i],locked=checked[q.id],val=v[q.id]||[],level=run.hints[q.id]||0
 const whole=q.format==='integer'||q.format==='code'
 const input=q.num?`<input type="text" inputmode="${whole?'numeric':'decimal'}" aria-labelledby="prompt" aria-describedby="entry-guide" placeholder="${whole?'Nhập số nguyên':'Dùng dấu phẩy hoặc dấu chấm'}" oninput="run.v[${q.id}]=this.value;navQs()" ${locked?'disabled':''}>`:
 q.opts.map((o,j)=>`<label class="choice ${locked?q.ans.includes(j)?'good':val.includes(j)?'bad':'':''}"><input type="${q.tf?'radio':'checkbox'}" name="choice" value="${j}" ${val.includes(j)?'checked':''} ${locked?'disabled':''} onchange="run.v[${q.id}]=Array.from(document.querySelectorAll('.choice input:checked'),e=>+e.value);navQs()">${o}</label>`).join('')
 shell(`<div class="row spread"><h2>${exam?'Thi thử':'Luyện tập'} <span class="timer"></span></h2><button class="outline" onclick="leave()">Thoát lượt</button></div>
 <div class="panel box"><div class="row"><span class="eyebrow">Câu ${i+1} / ${a.length}</span><span class="pill">${q.group?groups[q.group][1]:lessons[q.l].title}</span>${saveButton(q)}</div>
 ${questionBody(q,true)}
 <div class="${q.tf?'binary':''}">${input}</div>
 <div class="alert" role="alert"></div>
 ${q.group&&!exam?`<div class="hintbar">${locked||level>=q.hints.length?'':`<button class="link" onclick="hint()">Gợi ý ${level+1}/${q.hints.length}</button>`}<button class="link" onclick="reroll()">↻ Đổi dữ liệu</button></div>
 ${locked?'':q.hints.slice(0,level).map((h,i)=>`<p class="tip">${i+1}. ${inlineMath(h)}</p>`).join('')}`:''}
 ${locked?explain(q):''}
 <div class="actions"><button class="outline" ${i?'':'disabled'} onclick="jump(${i-1})">← Câu trước</button>
 ${!exam&&!locked?'<button class="primary" onclick="checkQ()">Kiểm tra</button>':i<a.length-1?`<button class="primary" onclick="jump(${i+1})">Câu tiếp ${ic('arrow')}</button>`:exam?'<button class="primary" onclick="submitRun()">Nộp bài</button>':'<button class="primary" onclick="nextPending()">Hoàn thành</button>'}</div></div>
 <div class="panel box"><div class="row spread"><b>Danh sách câu hỏi</b><span id="total" class="mut"></span></div><div id="map" class="numbers"></div>${exam&&i===a.length-1?'':`<button class="outline" onclick="submitRun()">${exam?'Nộp bài':'Xem kết quả'}</button>`}</div>`)
 if(q.num)$('input[type=text]').value=v[q.id]||''
 navQs()
}
function checkQ(){
 const q=run.a[run.i]
 if(!filled(q))return $('.alert').textContent=q.num?'Hãy nhập một số hợp lệ.':'Hãy chọn ít nhất một đáp án.'
 run.checked[q.id]=true;record(q);persist();question()
}
function nextPending(){const i=run.a.findIndex(q=>!run.checked[q.id]);i<0?finish():jump(i)}
function submitRun(){
 const n=run.a.filter(q=>!filled(q)).length
 confirmAction((n?'Còn '+n+' câu trống hoặc chưa hợp lệ, các câu này sẽ tính sai. ':'')+'Bạn muốn chấm điểm lượt này?',finish)
}
function finish(){
 clearInterval(timer);run.finished=true;run.a.forEach(record);persist();tab=run.tab;result()
}
function result(){
 const {a,exam,weights}=run,bad=a.filter(q=>!correct(q)),n=a.length-bad.length
 const score=10*sum(a.map(q=>correct(q)?weights[kind(q)]:0))/sum(a.map(q=>weights[kind(q)]))
 const summary=kinds.map((name,k)=>{
  const list=a.filter(q=>kind(q)===k)
  return list.length?`<span>${name} · ${list.filter(correct).length}/${list.length}</span>`:''
 }).join('')
 shell(hero('Kết quả '+(exam?'thi thử':'luyện tập'),n+' / '+a.length+' câu đúng',(run.timedOut?'Hết giờ · ':'')+'Điểm '+num(score,2)+'/10 · '+bad.length+' câu sai hoặc bỏ trống')+`<div class="summary">${summary}</div>
 <div class="actions"><button class="outline" onclick="run=null;go(${tab})">Chọn lượt mới</button>${bad.length?'<button class="primary" onclick="start(run.a.filter(q=>!correct(q)),false,{repeat:true})">Làm lại câu sai</button>':''}</div>`+
 a.map((q,i)=>`<div class="panel box"><div class="row"><b>Câu ${i+1} · ${lessons[q.l].title}</b>${saveButton(q)}</div>${questionBody(q)}<p>Bạn chọn · ${filled(q)?answer(q,run.v[q.id]):'—'}</p>${explain(q)}</div>`).join(''))
 scrollTo(0,0)
}
$('#printout').innerHTML=printSheets()
const initialFormula=new URLSearchParams(location.search).get('formula')
if(Object.hasOwn(cards,initialFormula))reference(initialFormula)
else go(5)
