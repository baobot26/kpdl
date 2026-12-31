Object.assign(icons,{
 home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 calc:'M5 2h14a1 1 0 011 1v18a1 1 0 01-1 1H5a1 1 0 01-1-1V3a1 1 0 011-1zM8 6h8v3H8zM8 13h.2m3.8 0h.2m3.8 0h.2M8 17h.2m3.8 0h.2m3.8 0h.2',
 formula:'M18 4H6l7 8-7 8h12M6 4v3m0 10v3',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1'
})
const tabs=[[5,'Tổng quan','home'],[0,'Lý thuyết','book'],[8,'Slides','slides'],[6,'Công thức','formula'],[1,'Tính toán','calc'],[7,'Trắc nghiệm','pen'],[2,'Thi thử','test'],[4,'Video ngắn','play']]
const isCalc=q=>q.num, isTheory=q=>!q.num
const calc=bank.filter(isCalc),theoryBank=bank.filter(isTheory)
const groupIDs=Object.keys(groups), inGroup=g=>calc.filter(q=>q.group===g)
const savedPath='output/pdf/kpdl-4-mat-a4.pdf?v=5'
const guide=['KDD, CRISP-DM, dạng dữ liệu và nhiệm vụ','Thang đo, thống kê, biểu đồ hộp, tương quan','Làm sạch, biến đổi, giảm chiều và lấy mẫu','Apriori, FP-Growth và độ đo luật','Độ gần, phân cấp, K-means và DBSCAN','Hunt, tiêu chí chia và cắt tỉa','Đánh giá, Bayes, k-NN, SVM và bán giám sát','Hàm kích hoạt, CNN, RNN và Transformer','Tách từ, NER, BoW và TF-IDF','Lọc cộng tác, nội dung và xếp hạng']
const menuTitle=t=>tabs.find(a=>a[0]===t)?.[1]||'Đã lưu'
function shell(content,side=false){
 const active=run&&!run.finished&&(run.tab!==tab||content.includes('id="scope"'))
 $('#app').innerHTML=`<header><div class="bar"><button class="logo" onclick="go(5)"><span class="brand">${ic('brand')}</span><span>Khai phá dữ liệu<small>Ôn thi cuối kỳ</small></span></button>
 <nav aria-label="Điều hướng">${tabs.map(([idx,s,k])=>`<button ${tab===idx?'class="on" aria-current="page"':''} onclick="go(${idx})">${ic(k)}${s}</button>`).join('')}</nav>
 <button class="outline save ${tab===3?'on':''}" onclick="go(3)">${ic('save')} Đã lưu <span id="count">${state.saved.length}</span></button></div></header>
 ${active?`<div class="resume"><button onclick="go(run.tab)">Tiếp tục ${run.exam?'thi thử':'luyện tập'} · Câu ${run.i+1}/${run.a.length} <span class="timer"></span> →</button></div>`:''}
 <main>${side?sidebar():''}<section class="${side?'content':tab===4?'shorts-wrap':[5,6].includes(tab)?'wide':'center'}">${content}</section></main>
 <footer class="site-note">Bản tổng hợp ôn tập cá nhân · Cấu trúc thi thử do trang đề xuất, chưa phải đề thi chính thức.</footer>`
 if(run?.deadline&&!run.finished)showTime()
}
function go(t){
 if(t===8)return openSlides(tab===0?state.id:tab===4?state.sid:undefined)
 tab=t;scrollTo(0,0)
 if(t===0)return theory()
 if(t===4)return shorts()
 if(t===3)return library()
 if(t===5)return home()
 if(t===6)return reference()
 if(run?.tab===t)return run.finished?result():question()
 if(t===2)return examSetup()
 practiceSetup(t)
}
function performanceOf(arr){
 const tried=arr.filter(q=>state.stats[q.id]),right=tried.filter(q=>state.stats[q.id].ok).length
 return {seen:tried.length,right,all:arr.length,pct:tried.length?Math.round(100*right/tried.length):0}
}
const progress=(n,max)=>`<div class="track"><div style="width:${max?100*n/max:0}%"></div></div>`
let dashboardPart=1
function home(){
 const stats=performanceOf(bank),ratio=Math.round(100*stats.seen/stats.all)
 const checks=groupIDs.concat(lessons.map(m=>'l'+m.id))
 const weak=checks.map(id=>[id,performanceOf(checkPool(id))]).filter(([,s])=>s.seen>s.right).sort((a,b)=>a[1].pct-b[1].pct)
 const tracking=(label,n,max)=>`<div class="meter"><div class="row spread"><span>${label}</span><b>${n}/${max}</b></div>${progress(n,max)}</div>`
 shell(`<div class="hero welcome">${art}<div><div class="eyebrow">Ôn tập cuối kỳ</div><h1>Khai phá dữ liệu</h1><p>125 bài tính có thể đổi dữ liệu và 115 câu lý thuyết theo đề cương. Chọn một dạng để bắt đầu.</p>
 <div class="actions"><button class="primary" onclick="go(1)">${ic('calc')} Luyện tính toán</button><button class="outline" onclick="go(2)">${ic('test')} Thi thử</button></div></div></div>
 <div class="overview"><div class="panel syllabus"><div class="row spread"><h2>Đề cương ôn tập</h2><span class="pill">${state.ticks.length}/22 đã ôn</span></div>
 <div class="switcher">${[1,2].map(i=>`<button class="${i===dashboardPart?'sel':''}" aria-pressed="${i===dashboardPart}" onclick="dashboardPart=${i};home()">${i===1?'I · Bài tập tính toán':'II · Trắc nghiệm & Đ/S'}</button>`).join('')}</div>
 <p class="mut small">Đánh dấu mục đã ôn. Tỉ lệ đúng tính theo lần chấm gần nhất của từng câu.</p>
 ${checks.filter(id=>(dashboardPart===1)===!!groups[id]).map(id=>{
  const [,title,desc]=checkDetails(id),pool=checkPool(id),s=performanceOf(pool)
  return `<div class="topicrow"><input type="checkbox" aria-label="Đã ôn ${title}" ${state.ticks.includes(id)?'checked':''} onchange="toggle(state.ticks,'${id}');home()">
  <button class="topicname" onclick="launchCheck('${id}')"><b>${title}</b><small>${desc}</small></button>
  <div class="countbox">${s.seen?`<b class="${s.pct<70?'rust':'green'}">${s.pct}% đúng</b>`:''}<small>${s.seen}/${pool.length} câu</small>${progress(s.seen,pool.length)}</div>
  <button class="step" aria-label="Luyện ${title}" onclick="launchCheck('${id}')">${ic('right')}</button></div>`
 }).join('')}</div>
 <div class="rightcol"><div class="panel overviewbox"><h2>Tiến độ của bạn</h2>
 <div class="ringrow"><div class="ring" style="--pct:${ratio}%"><b>${ratio}%</b></div><div><strong>${stats.seen} / 240 câu</strong><p class="mut">${stats.seen?stats.right+' câu đúng · '+stats.pct+'%':'Chưa làm câu nào'}</p></div></div>
 ${tracking('Bài đã đọc',state.read.length,10)}${tracking('Video đã xem',state.watched.length,10)}
 <p class="small mut">Tiến độ lưu trên trình duyệt này.</p></div>
 <div class="panel overviewbox"><h2>Cần ôn lại</h2>
 ${weak.slice(0,4).map(([id,s])=>`<button class="weak" onclick="launchCheck('${id}')">${checkDetails(id)[1]} <span>${s.pct}%</span></button>`).join('')}
 ${state.wrong.length?`<button class="outline green" onclick="retryWrong()">Luyện lại ${state.wrong.length} câu sai hoặc bỏ trống →</button>`:`<p class="mut">${stats.seen?'Bạn đã làm đúng tất cả các câu đã thử.':'Các dạng có câu sai sẽ hiện ở đây sau khi chấm.'}</p>`}</div>
 <div class="panel overviewbox paperlink"><div class="eyebrow">2 tờ · In hai mặt</div><h2>Sổ công thức A4</h2><p>Tra nhanh theo dạng bài, kèm ví dụ và lỗi dễ nhầm.</p><button class="link" onclick="go(6)">Mở sổ công thức ${ic('arrow')}</button></div></div></div>`)
}
function checkDetails(id){
 if(groups[id])return groups[id]
 const l=+id.slice(1)
 return [l,lessons[l].title,guide[l]+(l>=7?' · Ít câu lý thuyết':'')]
}
function checkPool(id){return groups[id]?inGroup(id):lessons[+id.slice(1)].qs.filter(isTheory)}
function launchCheck(id){
 if(groups[id])return practiceGroup(id)
 practiceSetup(7,id)
}
function lessonFocus(m){
 const nums=m.qs.filter(isCalc)
 return `<div class="focus"><button class="outline green" onclick="openSlides(${m.id})">${ic("slides")} Xem slide bài ${pad(m.id+1)}</button><span class="pill">${m.id>=7?'Ít câu lý thuyết':m.id===3?'Trọng tâm tính toán':'Trọng tâm ôn tập'}</span>
 ${nums.length?`<button class="link" onclick="practiceSetup(1,'l${m.id}')">${ic('calc')}${nums.length} bài tính →</button>`:''}
 <button class="link" onclick="practiceSetup(7,'l${m.id}')">Luyện trắc nghiệm →</button></div>`
}
function related(l,i){
 const ids=new Set(calc.filter(q=>q.l===l&&q.topics.includes(i)).map(q=>q.ref))
 if(l===1&&i===3)ids.add('variance')
 return Array.from(ids,id=>`<button class="link" onclick="reference('${id}')">${ic('formula')}${cards[id].title} →</button>`).join('')
}
const normalizeSearch=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[^a-z0-9χ²]/g,'')
function searchReference(){
 const query=normalizeSearch($('#lookup').value)
 let n=0
 document.querySelectorAll('.chapterref').forEach((sec,i)=>{
  let visible=false
  sec.querySelectorAll('article').forEach(el=>{
   const c=cards[el.id.slice(4)]
   c.search??=normalizeSearch([c.title,c.id,aliases[c.id],groups[c.group]?.[1],referenceSections[i][0],c.body,c.trap,c.example,
    ...c.formula.split(' ').flatMap(k=>[equations[k]?.label,equations[k]?.note])].join(' '))
   el.hidden=!!query&&!c.search.includes(query)
   if(!el.hidden){visible=true;n++}
  })
  sec.hidden=!visible
 })
 $('#matches').textContent=n?n+' mục':'Không tìm thấy công thức. Thử từ khóa ngắn hơn.'
}
function reference(ref='',origin=null){
 tab=6
 shell(`<div class="refhead"><div><div class="eyebrow">Sổ tay ôn tập</div><h1>Công thức & ví dụ</h1><p class="mut">4 mặt A4 · In hai mặt, lật cạnh dài, tỉ lệ 100%.</p></div>
 <div class="row"><a class="outline" href="${savedPath}" download>Tải PDF</a><button class="primary" onclick="window.print()">${ic('print')}In 4 mặt A4</button></div></div>
 <div class="filterbar"><input id="lookup" type="search" placeholder="Tìm theo tên hoặc ký hiệu, ví dụ covariance, sxy, Gini…" aria-label="Tra công thức" oninput="searchReference()"><span class="mut" id="matches" aria-live="polite"></span></div>
 <div class="jumpbar">${sheets.map(([t],i)=>`<button class="outline" onclick="$('#lookup').value='';searchReference();$('#side${i}').scrollIntoView()">${i+1} · ${t}</button>`).join('')}</div>
 ${referenceSections.map(([title,sub,...cols],i)=>`<div class="chapterref" id="side${i}"><div class="section"><div class="eyebrow">${i<sheets.length?'Mặt 0'+(i+1):'Bổ sung trực tuyến'}</div><h2>${title}</h2></div><div class="refs">${cols.flat().map(c=>cardHTML(c,true)).join('')}</div></div>`).join('')}`)
 searchReference()
 if(!ref)return scrollTo(0,0)
 const el=$('#ref-'+ref)
 el.classList.add('target')
 if(origin!==null)el.insertAdjacentHTML('afterbegin',`<button id="backToQuestion" class="outline green" onclick="returnToQuiz(${origin},'formula')">← Quay lại câu ${run.a.findIndex(q=>q.id===origin)+1}</button>`)
 el.scrollIntoView({block:'start'})
}
function practiceGroup(g,ref){
 if(!g||ref==='variance')return start(legacy.filter(q=>q.ref===ref))
 practiceSetup(1,g)
 if(ref&&inGroup(g).some(q=>q.ref===ref)){$('#type').value=ref;pool()}
}
function practiceSetup(t,selected='all'){
 tab=t;scrollTo(0,0)
 const math=t===1
 const options=lessons.map(m=>m.qs.some(q=>q.num===math)?`<option value="l${m.id}">Bài ${pad(m.id+1)} · ${m.title}</option>`:'').join('')
 shell(hero(math?'Phần I · 125 bài':'Phần II · 115 câu',math?'Bài tập tính toán':'Trắc nghiệm & Đúng/Sai',math?'Tự tính trên giấy rồi nhập kết quả. Mỗi lượt mới tạo dữ liệu khác. Có gợi ý và lời giải từng bước.':'65 câu chọn đáp án và 50 nhận định Đúng/Sai. Xem giải thích sau mỗi lần kiểm tra.')+`
 <div class="panel box"><h2>Chọn nội dung luyện</h2>
 <label>Phạm vi<select id="scope" onchange="pool()"><option value="all">Tất cả ${math?'dạng tính':'bài học'}</option>
 ${math?`<optgroup label="Theo dạng tính">${groupIDs.map(g=>`<option value="${g}">${groups[g][1]} · ${inGroup(g).length} bài</option>`).join('')}</optgroup>`:''}
 <optgroup label="Theo bài học">${options}</optgroup>
 <option value="wrong">Câu sai hoặc bỏ trống</option><option value="saved">Câu đã lưu</option>
 ${math?'<option value="legacy">Bổ sung · 38 câu điền số bản cũ</option>':''}</select></label>
 <label>${math?'Dạng bài':'Dạng câu hỏi'}<select id="type" onchange="pool()"></select></label>
 <label>Số câu<select id="length" onchange="pool()"><option value="0">Toàn bộ phạm vi</option>${[5,10,15,20].map(i=>`<option value="${i}">Tối đa ${i} câu</option>`).join('')}</select></label>
 <label class="row"><input type="checkbox" id="random"> Trộn thứ tự câu hỏi</label><p class="mut" id="scopeNote"></p>
 <div class="actions"><b id="size"></b><button class="primary" id="begin" onclick="beginPractice()">Bắt đầu luyện tập ${ic('arrow')}</button></div></div>`)
 $('#scope').value=selected
 if(selected==='all')$('#length').value='10'
 $('#random').checked=selected==='all'
 pool()
}
function practiceSource(){
 const s=$('#scope').value,math=tab===1
 if(s==='legacy')return legacy
 if(s==='saved'||s==='wrong')return materialize(state[s],s).filter(q=>q.num===math)
 return (math?calc:theoryBank).filter(q=>s==='all'||s==='l'+q.l||s===q.group)
}
function pool(){
 const s=$('#scope').value,selector=$('#type'),arr=practiceSource(),math=tab===1
 if(selector.dataset.scope!==s){
  selector.dataset.scope=s
  const refs=[...new Set(arr.map(q=>q.ref).filter(Boolean))]
  selector.innerHTML='<option value="all">Tất cả</option>'+(math?refs.map(ref=>`<option value="${ref}">${cards[ref].title}</option>`).join(''):'<option value="multi">Chọn đáp án đúng</option><option value="tf">Đúng / Sai</option>')
  selector.parentElement.hidden=math&&!refs.length
 }
 const type=selector.value
 const a=arr.filter(q=>type==='all'||(math?q.ref===type:type===(q.tf?'tf':'multi')))
 const n=Math.min(+$('#length').value||a.length,a.length)
 $('#scopeNote').textContent=groups[s]?groups[s][2]:s==='legacy'?'Những câu cố định này không tính trong bộ 240 câu chính.':math?'Dùng dấu phẩy hoặc dấu chấm thập phân. Giữ đủ độ chính xác tới bước cuối.':'Ở câu chọn đáp án, cần chọn đủ và không chọn thừa.'
 $('#size').textContent=n?n+' / '+a.length+' câu':'Chưa có câu phù hợp'
 $('#begin').disabled=!n
 return a
}
function beginPractice(){
 const a=pool(),len=+$('#length').value||a.length,repeat=['wrong','saved'].includes($('#scope').value)
 start(($('#random').checked?shuffle(a):a).slice(0,len),false,{repeat,tab})
}
