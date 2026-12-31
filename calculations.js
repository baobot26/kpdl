// Each exercise has a stable ID. A seed reproduces the data of a saved attempt.
const groups = {
 center:[1,'Xu hướng trung tâm','Mean, median, mode, midrange'],
 box:[1,'Phân vị & boxplot','Range, quartiles, IQR, râu và ngoại lệ'],
 corr:[1,'Tương quan & kiểm định','Pearson, Spearman, χ²'],
 clean:[2,'Làm sạch dữ liệu','Điền giá trị thiếu, làm mịn theo thùng'],
 scale:[2,'Biến đổi dữ liệu','Mã hóa, rời rạc hóa, chuẩn hóa'],
 dist:[4,'Khoảng cách','Giữa hai điểm và giữa hai cụm'],
 sil:[4,'Đánh giá phân cụm','Silhouette của điểm và toàn bộ tập'],
 metrics:[6,'Đánh giá phân lớp','Ma trận nhầm lẫn, P, R, F1, micro và macro'],
 tree:[5,'Cây quyết định','Gini, entropy, information gain'],
 bayes:[6,'Naïve Bayes','Xác suất, dự đoán lớp, làm trơn Laplace'],
 rule:[3,'Luật kết hợp','Support, confidence, lift, Apriori'],
 text:[8,'Biểu diễn văn bản','Bag-of-words, TF, DF, IDF và TF-IDF']
}
const sum=a=>a.reduce((s,x)=>s+x,0), mean=a=>sum(a)/a.length
const num=(x,d=5)=>String(+x.toFixed(d)).replace('.',',')
const list=a=>a.map(x=>typeof x==='number'?num(x):x).join(' ; ')
const matrix=(head,rows,cls='')=>`<div class="scroll-table"><table class="data ${cls}"><thead><tr>${head.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
function boxFigure(vals,low,q1,med,q3,high){
 const x=n=>24+360*(n-vals[0])/(vals.at(-1)-vals[0])
 return `<svg viewBox="0 0 410 98" class="plot" role="img" aria-label="Biểu đồ hộp, hai râu tại ${low} và ${high}"><path stroke="currentColor" stroke-width="2" d="M${x(low)} 23v34m0 -17H${x(high)}m0 -17v34"/>
 <rect x="${x(q1)}" y="15" width="${x(q3)-x(q1)}" height="50" rx="3" fill="#b4eadd" stroke="#08786c"/><path stroke="#075c56" stroke-width="3" d="M${x(med)} 15v50"/>
 ${vals.filter(v=>v<low||v>high).map(v=>`<circle cx="${x(v)}" cy="40" r="5" fill="#cc542b"/>`).join('')}
 ${[low,q1,med,q3,high,vals.at(-1)].map((v,i)=>`<text text-anchor="middle" font-size="12" x="${x(v)}" y="${i%2?94:80}">${num(v)}</text>`).join('')}</svg>`
}
function clusterPlot(clusters){
 const end=Math.max(...clusters.flat())
 return `<svg class="plot" viewBox="0 0 420 94" role="img" aria-label="Các cụm trên trục số"><path d="M12 49H409" stroke="#8aa2a7"/>${clusters.map((points,i)=>{
 const color=['#057666','#ad4a18','#5657ac'][i], x=p=>22+375*p/end
 return `<g fill="${color}" text-anchor="middle"><text font-weight="bold" x="${x(mean(points))}" y="20">C${i+1}</text>${points.map(p=>`<circle cx="${x(p)}" cy="49" r="6"/><text x="${x(p)}" y="78">${p}</text>`).join('')}</g>`
 }).join('')}</svg>`
}
function generate(seed){
 let s=seed>>>0
 function R(a,b){s=(Math.imul(1664525,s)+1013904223)>>>0;return a+Math.floor((b-a+1)*s/4294967296)}
 function mix(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
 const out=[]
 // A case supplies raw data and two progressive hints. The working is shown only after grading.
 function task(group,topic,ref,data,hints){
   return (title,ans,work,figure='',exact=false)=>out.push({
    id:calcStart+out.length,seed,num:true,l:groups[group][0],group,topics:[topic-1],ref,data,title,ans,
    hints:hints.split('|'),steps:work.split('|'),figure,exact
   })
 }
 {
  const a=R(2,18),b=a+R(2,5),c=b+R(2,6),d=c+R(3,8),e=d+R(5,12)
  const v=[a,b,b,c,d,e],sorted=`Sắp tăng dần được ${list(v)}.`
  const ask=task('center',3,'central',`Dãy số gồm ${list(mix(v))}.`,'Sắp từ nhỏ đến lớn và đánh dấu hai đầu dãy.|Phân biệt vị trí giữa, giá trị xuất hiện nhiều nhất và trung bình hai cực trị.')
  ask('Tính trung bình cộng của dãy.',mean(v),`Tổng sáu số bằng ${sum(v)}.|Chia cho 6 được ${num(mean(v))}.`)
  ask('Tìm trung vị của dãy.',(b+c)/2,`${sorted}|Có 6 số nên lấy (${b} + ${c}) / 2 = ${num((b+c)/2)}.`)
  ask('Tìm mode của dãy.',b,`${sorted}|Chỉ ${b} xuất hiện 2 lần. Mỗi giá trị khác xuất hiện 1 lần.`,'',true)
  ask('Tính midrange (trung điểm khoảng).',(a+e)/2,`${sorted}|Lấy hai cực trị, (${a} + ${e}) / 2 = ${num((a+e)/2)}.`)
  ask(`Nếu thay số lớn nhất bằng ${e+9}, trung bình mới bằng bao nhiêu?`,(sum(v)+9)/6,`Tổng cũ là ${sum(v)}, số lớn nhất tăng thêm 9.|Tổng mới chia 6 được ${num((sum(v)+9)/6)}.`)
  task('center',3,'central',matrix(['Điểm',a,b,c],[['Trọng số',1,2,3]]),'Nhân mỗi điểm với trọng số tương ứng.|Chia tổng tích cho tổng trọng số.')('Tính trung bình có trọng số.',(a+2*b+3*c)/6,`Tổng tích = ${a} + 2 × ${b} + 3 × ${c} = ${a+2*b+3*c}.|Tổng trọng số bằng 6. Chia được ${num((a+2*b+3*c)/6)}.`)
 }
 {
  const a=R(1,20),k=R(1,3),v=[0,2,4,5,7,8,10,12,14,R(26,35)].map(n=>a+k*n)
  const [lo,,q1,,,,,q3,,max]=v,med=mean(v.slice(4,6)),iq=q3-q1,L=q1-1.5*iq,U=q3+1.5*iq
  const ask=task('box',4,'quart',`Mẫu số liệu gồm ${list(mix(v))}. Lấy Q1 và Q3 là trung vị của hai nửa, râu hộp theo Tukey.`,'Sắp xếp dãy rồi chia thành hai nửa bằng nhau.|Râu dừng tại quan sát trong hàng rào, cách hộp xa nhất.')
  const w=`Xếp tăng dần được ${list(v)}.`,z=`Q1 = ${q1}, Q3 = ${q3}, IQR = ${iq}.`,fig=boxFigure(v,lo,q1,med,q3,v[8])
  ask('Tính khoảng biến thiên (range).',max-lo,`${w}|Lớn nhất trừ nhỏ nhất = ${max} − ${lo} = ${max-lo}.`,fig)
  ask('Tìm tứ phân vị thứ nhất Q1.',q1,`${w}|Giữa 5 số đầu là số thứ 3, bằng ${q1}.`,fig)
  ask('Tìm Q2 của mẫu.',med,`${w}|Lấy trung bình số thứ 5 và 6, (${v[4]} + ${v[5]}) / 2 = ${num(med)}.`,fig)
  ask('Tìm tứ phân vị thứ ba Q3.',q3,`${w}|Giữa 5 số cuối là số thứ 8, bằng ${q3}.`,fig)
  ask('Tính khoảng tứ phân vị IQR.',iq,`${w}|Q3 − Q1 = ${q3} − ${q1} = ${iq}.`,fig)
  ask('Tìm hàng rào dưới theo quy tắc 1,5 IQR.',L,`${w}|${z}|Q1 − 1,5 IQR = ${num(L)}.`,fig)
  ask('Tìm hàng rào trên theo quy tắc 1,5 IQR.',U,`${w}|${z}|Q3 + 1,5 IQR = ${num(U)}.`,fig)
  ask('Vẽ boxplot trên giấy. Râu trên dừng ở giá trị nào?',v[8],`${w}|${z} Rào trên bằng ${U}.|${max} nằm ngoài rào. Điểm lớn nhất còn lại là ${v[8]}.`,fig)
  const p=R(6,9)
  ask(`Tìm phân vị P${p*10} theo quy tắc hạng gần nhất ⌈n × p⌉, p viết dạng tỉ lệ.`,v[p-1],`${w}|Hạng = ⌈10 × 0,${p}⌉ = ${p}. Đếm từ 1 được ${v[p-1]}.`,fig)
 }
 {
  const tied=R(1,4),values=[1,3,6,9],tiedValue=values[tied-1]
  const x=mix([2,4,6,8,10]),y=mix([...values,tiedValue]), offset=R(1,10)
  y.forEach((v,i)=>y[i]=v+offset)
  const data=matrix(['Mẫu',1,2,3,4,5],[['X',...x],['Y',...y]])
  function moments(x,y){
   const u=x.map(t=>t-mean(x)),v=y.map(t=>t-mean(y)),xx=sum(u.map(t=>t*t)),yy=sum(v.map(t=>t*t)),xy=sum(u.map((t,i)=>t*v[i]))
   return {xx,yy,xy,r:xy/Math.sqrt(xx*yy),w:`Trừ hai trung bình ${num(mean(x))} và ${num(mean(y))} thu được (${list(u)}) và (${list(v)}).|Tổng tích lệch = ${num(xy)}. Hai tổng bình phương lệch bằng ${num(xx)} và ${num(yy)}.`}
  }
  const {xx,yy,xy,r,w}=moments(x,y)
  let ask=task('corr',5,'pearson',data,'Tính trung bình từng hàng, trừ khỏi mỗi giá trị.|Ghép theo cột để nhân hai độ lệch, sau đó cộng các tích.')
  ask('Tính tổng các tích độ lệch Σ(xᵢ − x̄)(yᵢ − ȳ).',xy,w)
  ask('Tính hiệp phương sai mẫu hiệu chỉnh (chia n − 1).',xy/4,`${w}|Chia ${num(xy)} cho 4 được ${num(xy/4)}.`)
  ask('Tính hệ số tương quan Pearson r.',r,`${w}|r = ${num(xy)} / √(${num(xx)} × ${num(yy)}) ≈ ${num(r)}.`)
  const rank=a=>a.map(t=>a.filter(k=>k<t).length+(1+a.filter(k=>k===t).length)/2)
  const rx=rank(x),ry=rank(y),m=moments(rx,ry),rw=`Xếp hạng tăng dần, hòa thì lấy trung bình. Hạng X = (${list(rx)}), hạng Y = (${list(ry)}).`
  ask=task('corr',5,'spearman',data,'Hạng 1 ứng với giá trị nhỏ nhất. Nếu hòa, dùng hạng trung bình.|Tính Pearson trên hai dãy hạng đã ghép theo mẫu.')
  ask(`Giá trị Y = ${offset+tiedValue} có hạng trung bình bao nhiêu khi xếp tăng dần?`,tied+.5,`Hai vị trí đồng hạng là ${tied} và ${tied+1}.|(${tied} + ${tied+1}) / 2 = ${num(tied+.5)}.`)
  ask('Tính hệ số Spearman, dùng hạng trung bình cho các giá trị bằng nhau.',m.r,`${rw}|${m.w}|Chia tổng tích lệch cho √(${num(m.xx)} × ${num(m.yy)}) được ${num(m.r)}.`)
  const cells=Array.from({length:4},()=>R(15,42)),[a,b,c,d]=cells,N=sum(cells)
  const E=[(a+b)*(a+c)/N,(a+b)*(b+d)/N,(c+d)*(a+c)/N,(c+d)*(b+d)/N]
  const terms=E.map((e,i)=>(cells[i]-e)**2/e),chi=sum(terms)
  ask=task('corr',5,'chi',matrix(['Nhóm','Có','Không'],[['A',a,b],['B',c,d]])+'Kiểm định độc lập Pearson χ², không hiệu chỉnh Yates.','Tính tổng hàng, tổng cột và tổng số mẫu.|Tần số kỳ vọng của mỗi ô bằng tích hai tổng biên chia N. Cộng (O − E)²/E của các ô.')
  const ew=`Tổng hàng là ${a+b} và ${c+d}, tổng cột là ${a+c} và ${b+d}. N = ${N}.|Kỳ vọng theo thứ tự từng hàng là ${list(E)}.`
  const cw=`${ew}|Các đóng góp lần lượt bằng ${list(terms)}. Tổng χ² ≈ ${num(chi)}.`
  ask('Tần số kỳ vọng của ô (A, Có) là bao nhiêu?',E[0],`${ew}|E = ${a+b} × ${a+c} / ${N} ≈ ${num(E[0])}.`)
  ask('Tính đóng góp của ô (B, Không) vào χ².',terms[3],`${ew}|(${d} − ${num(E[3])})² / ${num(E[3])} ≈ ${num(terms[3])}.`)
  ask('Tính thống kê kiểm định χ² của cả bảng.',chi,cw)
  ask('Với ngưỡng tới hạn 3,841, nhập 1 nếu bác bỏ H₀, 0 nếu chưa đủ bằng chứng bác bỏ.',+(chi>3.841),`${cw}|So với 3,841, ${chi>3.841?'bác bỏ':'chưa đủ bằng chứng bác bỏ'} giả thuyết độc lập.`,'',true)
  const t=R(3,6),u=R(2,5)
  task('corr',5,'chi',`Bảng chéo có ${t} hàng và ${u} cột dữ liệu, không tính dòng và cột tổng.`,'Xét số hàng, cột độc lập khi cố định tổng biên.|Trừ 1 ở mỗi chiều trước khi nhân.')('Tính số bậc tự do của kiểm định độc lập.',(t-1)*(u-1),`Giữ lại ${t-1} hàng và ${u-1} cột tự do.|df = (${t} − 1)(${u} − 1) = ${(t-1)*(u-1)}.`,'',true)
 }

 {
  const a=R(2,12),b=a+R(1,4),c=b+R(2,6),d=c+R(4,8),v=[a,b,b,c,d]
  let ask=task('clean',1,'missing',matrix(['Nhóm','Quan sát 1','Quan sát 2','Quan sát 3'],[['A',a,'?',c],['B',b,d,b]]),'Xác định phạm vi điền, toàn bộ hay trong nhóm.|Loại ô thiếu khi tính thống kê, không coi là số 0.')
  ask('Điền ô thiếu bằng trung bình toàn bộ các giá trị đã biết.',mean(v),`Có 5 số đã biết, tổng bằng ${sum(v)}.|Chia tổng cho 5 được ${num(mean(v))}.`)
  ask('Điền ô thiếu bằng trung vị toàn bộ dữ liệu đã biết.',b,`Dãy tăng là ${list(v)}.|Vị trí thứ 3 cho trung vị ${b}.`)
  ask('Điền ô thiếu bằng mode của toàn bộ dữ liệu đã biết.',b,`Đếm tần suất trên 5 ô có dữ liệu.|${b} có 2 lần, mỗi giá trị khác có 1 lần.`)
  ask('Điền ô thiếu bằng trung bình của nhóm tương ứng.',(a+c)/2,`Dùng riêng nhóm A, có ${a} và ${c}.|Trung bình = ${num((a+c)/2)}.`)
  const f=R(1,6),g=R(1,3),v2=[0,2,7,9,13,15,19,20,24].map(n=>n*g+f)
  const bins=[0,3,6].map(i=>v2.slice(i,i+3))
  const work=`Sau sắp xếp, ba thùng là ${bins.map(b=>`[${list(b)}]`).join(', ')}.`
  ask=task('clean',1,'smooth',`Sắp xếp ${list(mix(v2))} rồi chia đều thành 3 thùng đồng độ sâu.`,'Mỗi thùng có 3 số liên tiếp trong dãy đã sắp xếp.|Dùng thống kê trong đúng thùng. Hai biên là số nhỏ nhất và lớn nhất của thùng.')
  for(const i of [0,1]){
   const t=bins[i]
   ask(`Làm mịn theo trung bình, mỗi số trong thùng ${i+1} thành bao nhiêu?`,mean(t),`${work}|Tổng thùng = ${sum(t)}. Chia 3 được ${num(mean(t))}.`)
  }
  ask('Làm mịn theo trung vị, thùng cuối nhận giá trị nào?',v2[7],`${work}|Số giữa thùng 3 là ${v2[7]}.`)
  for(const i of [0,1]){
   const [l,m,h]=bins[i],ans=m-l<h-m?l:h
   ask(`Làm mịn theo biên gần nhất, ${m} đổi thành bao nhiêu?`,ans,`${work}|Khoảng cách đến ${l} và ${h} là ${m-l} và ${h-m}. Chọn ${ans}.`)
  }
 }
 {
  const a=R(2,9),k=R(3,9),b=a+5*k,x=a+R(1,4)*k+1,p=(x-a)/(b-a)
  let ask=task('scale',3,'norm',`Tập huấn luyện có min = ${a}, max = ${b}. Xét x = ${x}.`,'Tính tỉ lệ vị trí của x trên khoảng cũ.|Nhân tỉ lệ với độ dài khoảng mới rồi cộng cận dưới.')
  const w=`Tỉ lệ (${x} − ${a}) / (${b} − ${a}) ≈ ${num(p)}.`
  for(const [l,h] of [[0,1],[-1,1]])ask(`Chuẩn hóa min–max về [${l}, ${h}]. Tìm giá trị mới.`,l+p*(h-l),`${w}|${l} + ${h-l} × tỉ lệ ≈ ${num(l+p*(h-l))}.`)
  const z=R(2,7),v=[a,a+k,a+3*k,a+4*k],sd=Math.sqrt(mean(v.map(n=>(n-mean(v))**2)))
  task('scale',3,'norm',`Dữ liệu huấn luyện gồm ${list(v)}. Dùng độ lệch chuẩn tổng thể.`,'Tính μ và trung bình các bình phương độ lệch.|Lấy căn phương sai rồi chia độ lệch của x cho kết quả đó.')(`Tính z-score của x = ${a+z}.`,(a+z-mean(v))/sd,`μ = ${mean(v)}. Phương sai chia 4 bằng ${num(sd**2)}.|σ ≈ ${num(sd)}. z = (${a+z} − ${mean(v)}) / σ ≈ ${num((a+z-mean(v))/sd)}.`)
  const M=R(101,990)*10**R(0,2),j=String(M).length
  ask=task('scale',3,'norm',`Cột dữ liệu gồm −${M}, ${x}, ${b}. Co giãn thập phân sao cho mọi |x′| < 1.`,'Tìm trị tuyệt đối lớn nhất.|Thử chia cho 10ʲ với j nguyên không âm tăng dần.')
  ask('Số mũ j nhỏ nhất là bao nhiêu?',j,`max ∣x∣ = ${M}.|Số này có ${j} chữ số nên cần chia cho 10^${j}.`,'',true)
  ask('Giá trị nhỏ nhất sau biến đổi bằng bao nhiêu?',-M/10**j,`max ∣x∣ = ${M}, cần dịch ${j} chữ số.|Min mới = −${M} / 10^${j} = ${num(-M/10**j)}.`)
  ask=task('scale',2,'bins',`Chia [${a}, ${b}] thành 5 khoảng đồng độ rộng. Đánh số từ 1, đóng trái mở phải, khoảng cuối chứa max.`,'Chia khoảng biến thiên cho 5.|Cộng dần độ rộng vào min để xác định các mốc.')
  const bw=`Độ rộng = (${b} − ${a}) / 5 = ${k}.|Các mốc là ${list(Array.from({length:6},(_,i)=>a+i*k))}.`
  ask('Mỗi khoảng rộng bao nhiêu?',k,bw)
  ask(`Giá trị ${x} thuộc khoảng số mấy?`,Math.floor(5*p)+1,`${bw}|Đếm từ trái qua được khoảng ${Math.floor(5*p)+1}.`,'',true)
  ask('Cận phải của khoảng thứ ba bằng bao nhiêu?',a+3*k,`${bw}|Cận phải là min + 3 × độ rộng = ${a+3*k}.`)
  const n=R(3,8),t=R(2,5)
  ask=task('scale',2,'bins',`Có ${n*t} dòng và một thuộc tính định danh có ${t} giá trị khác nhau.`,'Phân biệt số dòng và số giá trị phân biệt.|One-hot đầy đủ giữ một cột chỉ báo cho mỗi giá trị.')
  ask('One-hot không bỏ mức nào tạo ra bao nhiêu cột chỉ báo?',t,`Tập giá trị có ${t} phần tử.|Mỗi phần tử tạo 1 cột, tổng ${t} cột.`,'',true)
  ask('Ma trận one-hot đầy đủ có tất cả bao nhiêu ô bằng 0 nếu mỗi dòng thuộc đúng một mức?',n*t*(t-1),`Mỗi dòng có 1 số 1 và ${t-1} số 0.|Nhân ${n*t} dòng với ${t-1} được ${n*t*(t-1)}.`,'',true)
  task('scale',2,'bins',`Cột số có ${n*t} giá trị khác nhau, chia đồng độ sâu thành ${t} thùng.`,'Đồng độ sâu giữ số phần tử bằng nhau nếu chia hết.|Chia số dòng cho số thùng.')('Mỗi thùng có bao nhiêu phần tử?',n,`Có ${n*t} phần tử và ${t} thùng.|${n*t} / ${t} = ${n}.`,'',true)
 }
 {
  const x=[R(1,5),R(1,7)],y=[R(6,10),R(8,12)],dx=y[0]-x[0],dy=y[1]-x[1],dot=x[0]*y[0]+x[1]*y[1],cos=dot/(Math.hypot(...x)*Math.hypot(...y))
  let ask=task('dist',1,'point',`Cho X = (${list(x)}) và Y = (${list(y)}).`,'Ghép đúng từng tọa độ của X với Y.|L1 cộng độ lệch tuyệt đối. L2 lấy căn tổng bình phương. Cosine dùng tích vô hướng và độ dài.')
  const w=`Độ lệch tuyệt đối theo hai trục là ${dx}, ${dy}.`
  ask('Tính khoảng cách Euclid.',Math.hypot(dx,dy),`${w}|√(${dx}² + ${dy}²) ≈ ${num(Math.hypot(dx,dy))}.`)
  ask('Tính khoảng cách Manhattan.',dx+dy,`${w}|${dx} + ${dy} = ${dx+dy}.`)
  ask('Tính khoảng cách Minkowski bậc 3.',Math.cbrt(dx**3+dy**3),`${w}|∛(${dx}³ + ${dy}³) ≈ ${num(Math.cbrt(dx**3+dy**3))}.`)
  const cw=`Tích vô hướng bằng ${dot}. Độ dài lần lượt ≈ ${num(Math.hypot(...x))} và ${num(Math.hypot(...y))}.|Cosine = tích vô hướng / tích độ dài ≈ ${num(cos)}.`
  ask('Tính độ tương tự cosine.',cos,cw)
  ask('Tính khoảng cách cosine (1 − độ tương tự).',1-cos,`${cw}|Trừ khỏi 1 được ${num(1-cos)}.`)
  const A=mix([1,2,3,4,5,6,7,8,9]).slice(0,5),B=mix([1,2,3,4,5,6,7,8,9]).slice(0,4)
  const inter=A.filter(v=>B.includes(v)).length,J=inter/(9-inter)
  ask=task('dist',1,'set',`A = {${list(A)}}, B = {${list(B)}}.`,'Đếm số phần tử chung, tránh đếm lặp.|Kích thước hợp bằng tổng hai kích thước trừ kích thước giao.')
  const jw=`Giao có ${inter} phần tử. Hợp có 5 + 4 − ${inter} = ${9-inter} phần tử.|J = ${inter} / ${9-inter} ≈ ${num(J)}.`
  ask('Tính hệ số tương tự Jaccard.',J,jw)
  ask('Tính khoảng cách Jaccard.',1-J,`${jw}|1 − J ≈ ${num(1-J)}.`)
  const str=()=>Array.from({length:8},()=>R(0,1)),u=str(),v=str(),diff=u.flatMap((a,i)=>a!==v[i]?[i+1]:[])
  task('dist',1,'set',`Hai chuỗi nhị phân là ${u.join('')} và ${v.join('')}.`,'So sánh từ trái qua phải.|Đếm mỗi cặp khác nhau một lần.')('Tìm khoảng cách Hamming.',diff.length,`Vị trí khác nhau (từ 1) gồm ${list(diff)||'không có'}.|Đếm được ${diff.length} vị trí.`,'',true)
  const a=R(1,4),b=R(2,4),P=[[a,1],[a+2*b,1]],Q=[[a+b,4],[a+3*b,6]]
  const pairs=P.flatMap(([i,j])=>Q.map(([k,l])=>Math.hypot(i-k,j-l)))
  ask=task('dist',2,'linkage',matrix(['Cụm','Điểm 1','Điểm 2'],[['A',...P.map(p=>'('+list(p)+')')],['B',...Q.map(p=>'('+list(p)+')')]])+'Dùng khoảng cách Euclid.','Viết bảng 2 × 2 cho mọi cặp chéo.|Single lấy min, complete lấy max, average lấy trung bình. Centroid dùng hai tâm.')
  const pw=`Bốn khoảng cách chéo theo từng hàng là ${list(pairs)}.`
  ask('Tính single linkage.',Math.min(...pairs),`${pw}|Khoảng cách nhỏ nhất ≈ ${num(Math.min(...pairs))}.`)
  ask('Tính complete linkage.',Math.max(...pairs),`${pw}|Khoảng cách lớn nhất ≈ ${num(Math.max(...pairs))}.`)
  ask('Tính average linkage.',mean(pairs),`${pw}|Lấy tổng chưa làm tròn chia 4 được ${num(mean(pairs))}.`)
  ask('Tính centroid linkage.',Math.hypot(b,4),`Tâm A = (${a+b} ; 1), tâm B = (${a+2*b} ; 5).|Khoảng cách hai tâm = √(${b}² + 4²) ≈ ${num(Math.hypot(b,4))}.`)
  ask('Đường kính cụm B là bao nhiêu?',Math.hypot(2*b,2),`B chỉ có một cặp điểm với độ lệch ${2*b} và 2.|Khoảng cách lớn nhất trong B ≈ ${num(Math.hypot(2*b,2))}.`)
 }
 {
  const a=R(1,5),t=R(2,4),C=[[a,a+t,a+2*t],[a+2*t+R(3,6),a+2*t+9],[a+2*t+13,a+2*t+17]]
  const dist=(p,c)=>mean(c.filter(x=>x!==p).map(x=>Math.abs(x-p)))
  function scores(p){const ds=C.map(c=>dist(p,c)),i=C.findIndex(c=>c.includes(p)),u=ds[i],v=Math.min(...ds.filter((_,j)=>i!==j));return [p,u,v,(v-u)/Math.max(u,v)]}
  const p=C[0][R(0,2)],all=C.flat().map(scores),[,u,v,h]=scores(p),sv=mean(all.map(row=>row[3]))
  const ask=task('sil',5,'sil',clusterPlot(C)+C.map((c,i)=>`C${i+1} = {${list(c)}}`).join(', ')+`. Dùng Euclid một chiều, xét điểm x = ${p}.`,'Loại chính x khi tính trung bình nội cụm.|Tính riêng trung bình đến từng cụm khác, chọn số nhỏ nhất làm b.')
  const w=`Trong C1, các khoảng cách đến hai điểm còn lại là ${list(C[0].filter(n=>n!==p).map(n=>Math.abs(n-p)))}. Do đó a = ${num(u)}.`
  ask('Tính a(x).',u,`${w}|Mẫu số là 2 vì đã loại x.`)
  const dw=C.slice(1).map((c,i)=>`Khoảng cách đến C${i+2} là ${list(c.map(n=>Math.abs(n-p)))}, trung bình ${num(dist(p,c))}.`)
  for(const i of [1,2])ask(`Trung bình khoảng cách từ x đến C${i+1} là bao nhiêu?`,dist(p,C[i]),`Dùng ∣x − y∣ với từng điểm y.|${dw[i-1]}`)
  const bw=`${dw.join('|')}|Chọn số nhỏ hơn, b = ${num(v)}.`
  ask('Tính b(x) của silhouette.',v,bw)
  ask('Tính silhouette s(x).',h,`${w}|${bw}|s = (b − a) / max(a,b) ≈ ${num(h)}.`)
  const fig=matrix(['Điểm','a','b','s'],all.map(row=>row.map(n=>num(n,3))))
  ask('Tính silhouette trung bình của riêng C1.',mean(all.slice(0,3).map(row=>row[3])),`Tính a, b cho từng điểm, sau đó lấy (b − a) / max(a,b).|Lấy trung bình 3 điểm đầu bảng, chưa làm tròn từng điểm.`,fig)
  ask('Tính silhouette trung bình trên toàn bộ các điểm.',sv,`Dùng (b − a) / max(a,b) cho từng hàng.|Cộng 7 hệ số chưa làm tròn, chia 7 được ${num(sv)}.`,fig)
 }


 {
  const labels=['A','B','C'],M=labels.map((_,i)=>labels.map((_,j)=>i===j?R(12,39):R(1,9)))
  const rows=M.map((row,i)=>[labels[i],...row])
  const data=matrix(['Thật ↓ / Đoán →',...labels],rows)+'Mỗi mẫu có đúng một nhãn thật và một nhãn dự đoán.'
  const met=M.map((row,i)=>{
   const tp=row[i],fn=sum(row)-tp,fp=sum(M.map(r=>r[i]))-tp
   return [tp,fp,fn,tp/(tp+fp),tp/(tp+fn),2*tp/(2*tp+fp+fn)]
  })
  function highlight(i){
   return matrix(['Thật ↓ / Đoán →',...labels],M.map((r,j)=>[labels[j],...r.map((x,k)=>{
    const tag=j===i?k===i?'TP':'FN':k===i?'FP':'TN'
    return `<span class="cell ${tag}">${x} · ${tag}</span>`
   })]))
  }
  const i=R(0,2),label=labels[i],[tp,fp,fn,P,T,F]=met[i],N=sum(M.flat()),fig=highlight(i)
  let ask=task('metrics',1,'pr',data,`Lấy ${label} làm lớp dương, các lớp còn lại là âm.|Đường chéo là TP của lớp. Trong hàng đó, các ô khác là FN. Trong cột đó, các ô khác là FP.`)
  const w=`Lớp ${label} có ô chéo TP = ${tp}.|FP = ${tp+fp} − ${tp} = ${fp}. FN = ${tp+fn} − ${tp} = ${fn}.`
  for(const [k,v] of [['TP',tp],['FP',fp],['FN',fn]])ask(`Có bao nhiêu ${k} cho lớp ${label}?`,v,w,fig,true)
  ask(`Tính precision của lớp ${label}.`,P,`${w}|P = ${tp} / ${tp+fp} ≈ ${num(P)}.`,fig)
  ask(`Tính recall của lớp ${label}.`,T,`${w}|R = ${tp} / ${tp+fn} ≈ ${num(T)}.`,fig)
  ask(`Tính F1 của lớp ${label}.`,F,`${w}|F1 = 2TP / (2TP + FP + FN) = ${2*tp} / ${2*tp+fp+fn} ≈ ${num(F)}.`,fig)
  const tot=k=>sum(met.map(r=>r[k])),hit=tot(0)
  ask('Tính accuracy toàn bộ ma trận.',hit/N,`Cộng đường chéo được ${hit} dự đoán đúng.|Chia cho ${N} mẫu được ${num(hit/N)}.`)
  const table=matrix(['Lớp','TP','FP','FN','P','R','F1'],met.map((r,j)=>[labels[j],...r.map(v=>num(v,3))]))
  ask=task('metrics',1,'macro',data,'Lập bảng TP, FP, FN cho từng lớp bằng cách đọc từng cột và hàng.|Macro lấy trung bình các chỉ số, micro cộng số đếm trước rồi mới chia.')
  ;['precision','recall','F1'].forEach((name,k)=>{
   const v=met.map(r=>r[3+k])
   ask(`Tính macro-${name} (trung bình không trọng số của ${name} từng lớp).`,mean(v),`Đọc TP trên đường chéo, FP ngoài chéo theo cột và FN ngoài chéo theo hàng.|${name} từng lớp ≈ ${list(v)}.|Trung bình 3 giá trị chưa làm tròn ≈ ${num(mean(v))}.`,table)
   const mw=`Cộng từng cột số đếm được TP = ${hit}, FP = ${tot(1)}, FN = ${tot(2)}.|${['TP / (TP + FP)','TP / (TP + FN)','2TP / (2TP + FP + FN)'][k]} ≈ ${num(hit/N)}.|Đa lớp đơn nhãn, xét đủ các lớp nên cả ba chỉ số micro bằng accuracy.`
   ask(`Tính micro-${name} trên cả ba lớp.`,hit/N,mw,table)
  })
 }
 {
  const a=R(5,14),b=R(1,10),c=R(1,10),d=R(3,12),u=a+b,v=c+d,N=u+v
  const gin=(x,y)=>2*x*y/(x+y)**2,H=(x,y)=>-[x,y].reduce((s,n)=>s+(n?n/(x+y)*Math.log2(n/(x+y)):0),0)
  const stats=f=>[f(a+c,b+d),f(a,b),f(c,d)]
  const data=matrix(['Nhánh X','Dương','Âm'],[['Trái',a,b],['Phải',c,d]])+'Đây là toàn bộ mẫu ở nút cha. Dùng log₂ cho lượng tin.'
  const count=`Nút cha có ${a+c} dương, ${b+d} âm, tổng ${N}.|Hai con có ${u} và ${v} mẫu.`
  let ask=task('tree',3,'gini',data,'Cộng theo hàng để tìm kích thước nhánh và theo cột để tìm số mẫu mỗi lớp.|Chuẩn hóa đúng mẫu số, xét riêng từng nút.')
  ask('Tỉ lệ lớp dương tại nút cha bằng bao nhiêu?',(a+c)/N,`${count}|Tỉ lệ dương = ${a+c} / ${N}.`)
  ask('Trọng số của nút trái khi tính độ hỗn tạp sau chia là bao nhiêu?',u/N,`${count}|Trọng số = ${u} / ${N}.`)
  for(const isH of [false,true]){
   const name=isH?'entropy':'Gini',ref=isH?'entropy':'gini',f=isH?H:gin,values=stats(f),[parent,left,right]=values,after=(u*left+v*right)/N
   const formula=isH?'−Σp log₂p':'1 − Σp²',ns=['cha','trái','phải']
   ask=task('tree',isH?4:3,ref,data,`Lấy tỉ lệ từng lớp tại mỗi nút. Dùng ${formula}.|Sau chia, nhân mỗi giá trị với tỉ lệ mẫu của nhánh đó rồi cộng.`)
   values.forEach((val,i)=>{
    const [x,y]=[[a+c,b+d],[a,b],[c,d]][i]
    ask(`Tính ${name} tại nút ${ns[i]}.`,val,`Tỉ lệ tại nút ${ns[i]} là ${x}/${x+y} và ${y}/${x+y}.|Thay vào ${formula} được ${num(val)}.`)
   })
   const w=`${count}|Áp dụng ${formula} cho hai con được ${num(left)} và ${num(right)}.|Trung bình có trọng số = (${u} × ${num(left)} + ${v} × ${num(right)}) / ${N} ≈ ${num(after)}.`
   ask(`Tính ${name} trung bình có trọng số sau khi chia.`,after,w)
   ask(isH?'Tính information gain của phép chia theo X.':'Gini giảm bao nhiêu khi chia theo X?',parent-after,`${w}|${name} cha trừ giá trị sau chia ≈ ${num(parent)} − ${num(after)} ≈ ${num(parent-after)}.`)
  }
  const split=H(u,v),gain=H(a+c,b+d)-(u*H(a,b)+v*H(c,d))/N
  const sw=`${count}|Entropy của hai tỉ lệ nhánh ${u}/${N} và ${v}/${N} là ${num(split)}.`
  ask('Tính SplitInfo của X.',split,sw)
  ask('Tính gain ratio của X.',gain/split,`${sw}|Gain = H(cha) − tổng H(con) có trọng số ≈ ${num(gain)}.|Gain / SplitInfo ≈ ${num(gain/split)}.`)
  const gainY=H(a+c,b+d)-((a+d)*H(a,d)+(c+b)*H(c,b))/N
  task('tree',4,'entropy',data+matrix(['Nhánh Y','Dương','Âm'],[['Trái',a,d],['Phải',c,b]]),'Hai phép chia có chung entropy cha.|Tính entropy có trọng số của từng phương án. Giá trị nhỏ hơn cho gain lớn hơn.')('Chọn thuộc tính có information gain lớn hơn. Nhập 1 cho X, 2 cho Y, 0 nếu bằng nhau.',Math.abs(gain-gainY)<1e-10?0:gain>gainY?1:2,`Cùng H cha ≈ ${num(H(a+c,b+d))}.|Với X, trừ trung bình entropy có trọng số theo ${u} và ${v} mẫu, được gain ≈ ${num(gain)}.|Với Y, trọng số theo ${a+d} và ${c+b} mẫu, gain ≈ ${num(gainY)}. So sánh hai gain.`,'',true)
 }
 {
  const n=R(6,14),m=R(7,15),a=R(1,n-1),b=R(2,n-1),c=R(1,m-1),d=R(1,m-1),N=n+m
  const s=a*b/(N*n),t=c*d/(N*m)
  const data=matrix(['Lớp','Số mẫu','Có X','Có Y'],[['A',n,a,b],['B',m,c,d]])+'X, Y là hai đặc trưng nhị phân. Mẫu mới có cả X và Y. Không làm trơn trừ khi đề yêu cầu.'
  const ask=task('bayes',3,'bayes',data,'Tính P(lớp) trên cả tập và tần suất từng đặc trưng trong lớp.|Nhân tiên nghiệm với các xác suất có điều kiện. Muốn có hậu nghiệm, chia cho tổng hai điểm.')
  const w=`P(A) = ${n}/${N}, P(B) = ${m}/${N}.|Điểm A = (${n}/${N}) × (${a}/${n}) × (${b}/${n}) ≈ ${num(s)}.|Điểm B = (${m}/${N}) × (${c}/${m}) × (${d}/${m}) ≈ ${num(t)}.`
  ask('Tính xác suất tiên nghiệm P(A).',n/N,`Tổng số mẫu là ${N}.|Có ${n} mẫu A nên P(A) = ${n}/${N}.`)
  ask('Tính P(X = 1 | A).',a/n,`Chỉ lấy ${n} mẫu lớp A.|Có ${a} mẫu mang X nên xác suất bằng ${a}/${n}.`)
  ask('Tính điểm chưa chuẩn hóa của A.',s,w)
  ask('Tính điểm chưa chuẩn hóa của B.',t,w)
  ask('Tính xác suất hậu nghiệm của lớp A cho mẫu mới.',s/(s+t),`${w}|Chia điểm A cho tổng hai điểm được ${num(s/(s+t))}.`)
  ask('Dự đoán lớp. Nhập 1 cho A, 2 cho B hoặc 0 nếu hòa.',a*b*m===c*d*n?0:s>t?1:2,`${w}|Chọn lớp có điểm lớn nhất, so sánh trước khi làm tròn.`,'',true)
  ask('Dùng Laplace cộng 1. Tính P(Y = 1 | B).',(d+1)/(m+2),`Y có hai trạng thái nên thêm 2 vào mẫu số.|P = (${d} + 1) / (${m} + 2) = ${num((d+1)/(m+2))}.`)
 }
 {
  const baskets=mix(['ABC','AB','AC','B','BC','A','AB',...Array.from({length:3},()=>['AB','BC','AC','ABC','A','C'][R(0,5)])])
  const items=['A','B','C','AB','AC','BC','ABC'],count=x=>baskets.filter(row=>[...x].every(ch=>row.includes(ch))).length
  const [a,b,c,ab,ac,bc,abc]=items.map(count),N=baskets.length
  const data=matrix(['Mã đơn',1,2,3,4,5],[['Mục',...baskets.slice(0,5)],['Mã đơn',6,7,8,9,10],['Mục',...baskets.slice(5)]])+'AB nghĩa là có cả A và B. Mỗi mã tương ứng một giao dịch.'
  let ask=task('rule',1,'support',data,'Đếm các dòng chứa đủ tập mục, kể cả dòng có thêm mục khác.|Support chia tổng đơn, confidence chia số đơn chứa vế trái.')
  const w=`Trong 10 đơn, A có ${a}, B có ${b}, C có ${c} đơn.|AB xuất hiện ${ab} lần, AC có ${ac}, BC có ${bc}, ABC có ${abc}.`
  for(const x of ['A','AB','ABC'])ask(`Tập {${[...x].join(', ')}} có độ hỗ trợ tuyệt đối bao nhiêu?`,count(x),`Lọc các mã chứa đủ ${x}, được ${baskets.flatMap((r,i)=>[...x].every(k=>r.includes(k))?[i+1]:[]).join(', ')}.|Có ${count(x)} giao dịch.`,'',true)
  ask('Tính support tương đối của luật A → B.',ab/N,`${w}|Support = ${ab} / 10.`)
  ask('Tính confidence của A → B.',ab/a,`${w}|Confidence = ${ab} / ${a}.`)
  ask('Tính confidence của B → A.',ab/b,`${w}|Đổi mẫu số sang số giao dịch có B, được ${ab} / ${b}.`)
  ask('Tính confidence của {A,B} → C.',abc/ab,`${w}|Lấy số đơn ABC chia số đơn AB, được ${abc} / ${ab}.`)
  ask('Tính support của luật A → {B,C}.',abc/N,`${w}|Cần cả ba mục nên lấy ${abc} / 10.`)
  ask=task('rule',4,'lift',data,'Tính support của hai vế và hợp của chúng.|Đối chiếu confidence với tần suất nền của vế phải.')
  const lift=ab*N/(a*b)
  ask('Tính lift của A → B.',lift,`${w}|Lift = (${ab}/${a}) / (${b}/10) ≈ ${num(lift)}.`)
  ask('Tính conviction của A → B.',(1-b/N)/(1-ab/a),`${w}|(1 − s(B)) / (1 − conf) = (1 − ${b}/10) / (1 − ${ab}/${a}).`)
  ask('Tính lift của C → B.',bc*N/(c*b),`${w}|Lift = (${bc}/${c}) / (${b}/10).`)
  const min=R(3,5),freq=items.filter(x=>count(x)>=min),pairs=freq.filter(x=>x.length===2)
  ask=task('rule',2,'apriori',data+` Minsup = ${min*10}%, lấy cả trường hợp bằng ngưỡng.`,'Đổi ngưỡng tương đối thành số giao dịch tối thiểu.|Lọc từng cấp. Chỉ sinh bộ ba nếu cả ba tập con hai mục đều phổ biến.')
  const fw=`${w}|Giữ tần số ≥ ${min}, được ${freq.join(', ')}.`
  ask('Có bao nhiêu tập một mục phổ biến?',freq.filter(x=>x.length===1).length,fw,'',true)
  ask('Có bao nhiêu tập hai mục phổ biến?',pairs.length,fw,'',true)
  ask('Sau tỉa Apriori, có bao nhiêu ứng viên ba mục trước bước đếm?',+(pairs.length===3),`${fw}|Có ${pairs.length}/3 cặp phổ biến nên ${pairs.length===3?'giữ':'loại'} ABC.`,'',true)
  const strong=pairs.flatMap(([x,y])=>[[x,y],[y,x]]).filter(([x,y])=>count(x+y)/count(x)>=.6)
  ask('Từ các cặp phổ biến, có bao nhiêu luật một mục → một mục đạt minconf 60%?',strong.length,`${fw}|Xét cả hai chiều từng cặp. Chia số đơn chứa cặp cho số đơn chứa vế trái.|Các luật đạt ngưỡng gồm ${strong.map(p=>p.join(' → ')).join(', ')||'không có luật nào'}.`,'',true)
 }
 {
  const terms=['học','máy','dữ_liệu','cụm'],docs=[[R(1,4),R(1,3),1,0],[0,1,1,2],[1,R(0,1),2,1],[0,R(1,3),1,2]]
  const words=docs.map(row=>mix(row.flatMap((n,i)=>Array(n).fill(terms[i]))))
  const data=matrix(['Văn bản','Token đã tách'],words.map((w,i)=>['D'+(i+1),w.join(' ')]))+`Từ vựng theo thứ tự [${terms.join(', ')}]. Mỗi từ nối bằng dấu gạch dưới là một token.`
  const row=docs[0],n=sum(row),df=i=>docs.filter(d=>d[i]).length
  let ask=task('text',4,'bow',data,'Tạo một cột cho mỗi mục theo thứ tự từ vựng.|Đếm theo từng tài liệu. DF chỉ cộng 1 cho mỗi tài liệu có chứa từ.')
  const w=`Đếm theo thứ tự đã cho, BoW của D1 là (${list(row)}).|Tổng tần số bằng ${n} token.`
  ask('Vector BoW đếm từ của D1 có bao nhiêu chiều?',4,`Từ vựng có 4 mục riêng biệt.|Mỗi mục chiếm một tọa độ, kể cả khi số đếm bằng 0.`,'',true)
  ask('Lập BoW của D1. Tọa độ đầu tiên bằng bao nhiêu?',row[0],w,'',true)
  ask('BoW của D1 có bao nhiêu phần tử khác 0?',3,`${w}|Chỉ từ “cụm” vắng mặt. Còn 3 phần tử khác 0.`,'',true)
  ask('TF chuẩn hóa của “học” trong D1 bằng bao nhiêu nếu chia cho tổng số token?',row[0]/n,`${w}|TF = ${row[0]} / ${n}.`)
  ask('Tính DF của “máy”.',df(1),`Có mặt trong ${docs.flatMap((d,i)=>d[1]?['D'+(i+1)]:[]).join(', ')}.|Mỗi văn bản chỉ tính một lần. DF = ${df(1)}.`,'',true)
  ask=task('text',4,'idf',data+' Không làm trơn IDF.','Tìm số tài liệu N và số văn bản chứa từ DF.|Dùng đúng cơ số log, sau đó nhân với TF theo đề.')
  ask('Tính IDF của “máy” theo log₂.',Math.log2(4/df(1)),`N = 4, DF = ${df(1)}.|IDF = log₂(4/${df(1)}) ≈ ${num(Math.log2(4/df(1)))}.`)
  ask('Tính IDF của “dữ_liệu” theo log₁₀.',0,'Cả 4 tài liệu đều chứa từ này.|IDF = log₁₀(4/4) = 0.')
  ask('Tính TF-IDF của “học” trong D1 với TF thô và log₂.',row[0],`${w}|DF = 2 nên IDF = log₂(4/2) = 1. Nhân TF thô được ${row[0]}.`)
  ask('Tính TF-IDF của “máy” trong D1, TF chia tổng token và IDF dùng log₁₀.',row[1]/n*Math.log10(4/df(1)),`${w}|TF = ${row[1]}/${n}, IDF = log₁₀(4/${df(1)}). Nhân được ${num(row[1]/n*Math.log10(4/df(1)))}.`)
  ask('Tính TF-IDF của “học” trong D1, TF = 1 + log₂(số lần), IDF dùng log₂.',1+Math.log2(row[0]),`${w}|TF = 1 + log₂(${row[0]}). IDF = log₂(4/2) = 1.|Tích ≈ ${num(1+Math.log2(row[0]))}.`)
 }
 return out
}
