// Each exercise has a stable ID. A seed reproduces the data of a saved attempt.
const groups = {
 center:[1,'Xu hướng trung tâm','Mean, median, mode, midrange'],
 box:[1,'Phân vị & boxplot','Range, quartiles, IQR, râu và ngoại lệ'],
 corr:[1,'Tương quan & kiểm định','Covariance, Pearson, Spearman, χ²'],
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
 function task(group,topic,ref,data,hints,defaultFormat='number'){
   return (math,title,ans,work,figure='',format=defaultFormat)=>out.push({
    id:calcStart+out.length,seed,num:true,l:groups[group][0],group,topics:[topic-1],ref,math,data,title,ans,
    hints:hints.split('|'),steps:work.split('|'),figure,format,exact:format==='integer'||format==='code'
   })
 }
 {
  const a=R(2,18),b=a+R(2,5),c=b+R(2,6),d=c+R(3,8),e=d+R(5,12)
  const v=[a,b,b,c,d,e],sorted=`Sắp tăng dần được ${list(v)}.`
  const ask=task('center',3,'central',`Dãy quan sát gồm 6 số <strong>${list(mix(v))}</strong>.`,'Sắp từ nhỏ đến lớn và đánh dấu hai đầu dãy.|Phân biệt vị trí giữa, giá trị xuất hiện nhiều nhất và trung bình hai cực trị.')
  ask('mean','Tính trung bình cộng của 6 quan sát, kể cả các giá trị lặp lại.',mean(v),`Tổng sáu số bằng ${sum(v)}.|Chia cho 6 được ${num(mean(v))}.`)
  ask('median','Tìm trung vị của 6 số sau khi sắp xếp theo thứ tự tăng dần.',(b+c)/2,`${sorted}|Có 6 số nên lấy \\(\\dfrac{${b}+${c}}{2}\\) = ${num((b+c)/2)}.`)
  ask('mode','Giá trị nào xuất hiện nhiều nhất trong dãy (mode)?',b,`${sorted}|Chỉ ${b} xuất hiện 2 lần. Mỗi giá trị khác xuất hiện 1 lần.`,'','integer')
  ask('midrange','Tính trung điểm của khoảng từ giá trị nhỏ nhất đến giá trị lớn nhất (midrange).',(a+e)/2,`${sorted}|Lấy hai cực trị, \\(\\dfrac{${a}+${e}}{2}\\) = ${num((a+e)/2)}.`)
  ask('mean',`Thay giá trị lớn nhất bằng ${e+9} và giữ nguyên 5 giá trị còn lại. Trung bình cộng mới của 6 số là bao nhiêu?`,(sum(v)+9)/6,`Tổng cũ là ${sum(v)}, số lớn nhất tăng thêm 9.|Tổng mới chia 6 được ${num((sum(v)+9)/6)}.`)
  task('center',3,'central',matrix(['Điểm',a,b,c],[['Trọng số',1,2,3]]),'Nhân mỗi điểm với trọng số tương ứng.|Chia tổng tích cho tổng trọng số.')('weighted','Tính điểm trung bình có trọng số. Mỗi điểm đi với trọng số ngay bên dưới.',(a+2*b+3*c)/6,`Tổng tích = ${a} + 2 × ${b} + 3 × ${c} = ${a+2*b+3*c}.|Tổng trọng số bằng 6. Chia được ${num((a+2*b+3*c)/6)}.`)
 }
 {
  const a=R(1,20),k=R(1,3),v=[0,2,4,5,7,8,10,12,14,R(26,35)].map(n=>a+k*n)
  const [lo,,q1,,,,,q3,,max]=v,med=mean(v.slice(4,6)),iq=q3-q1,L=q1-1.5*iq,U=q3+1.5*iq
  const sample=`Mẫu gồm 10 số <strong>${list(mix(v))}</strong>.`
  const ordered=task('box',4,'quart',sample,'Sắp xếp 10 giá trị theo thứ tự tăng dần.|Tìm hai đầu dãy để tính range, hoặc hai vị trí ở giữa để tính trung vị.')
  const ask=task('box',4,'quart',sample+' Sắp xếp tăng dần. Lấy Q1 là trung vị của 5 số đầu và Q3 là trung vị của 5 số cuối.','Sắp xếp dãy rồi chia thành hai nửa bằng nhau.|Râu dừng tại quan sát trong hàng rào, cách hộp xa nhất.')
  const w=`Xếp tăng dần được ${list(v)}.`,z=`Q1 = ${q1}, Q3 = ${q3}, IQR = ${iq}.`,fig=boxFigure(v,lo,q1,med,q3,v[8])
  ordered('range','Tính khoảng biến thiên (range) của cả mẫu, kể cả giá trị ngoại lệ.',max-lo,`${w}|Lớn nhất trừ nhỏ nhất = ${max} − ${lo} = ${max-lo}.`,fig)
  ask('quartiles median','Tìm tứ phân vị thứ nhất Q1.',q1,`${w}|Giữa 5 số đầu là số thứ 3, bằng ${q1}.`,fig)
  ordered('median','Tìm trung vị (Q2) của cả 10 số.',med,`${w}|Lấy trung bình số thứ 5 và 6, \\(\\dfrac{${v[4]}+${v[5]}}{2}\\) = ${num(med)}.`,fig)
  ask('quartiles median','Tìm tứ phân vị thứ ba Q3.',q3,`${w}|Giữa 5 số cuối là số thứ 8, bằng ${q3}.`,fig)
  ask('iqr quartiles','Tính khoảng tứ phân vị IQR của mẫu.',iq,`${w}|Q3 − Q1 = ${q3} − ${q1} = ${iq}.`,fig)
  ask('lower iqr quartiles','Tính hàng rào dưới để phát hiện ngoại lệ theo quy tắc \\(1{,}5\\times\\mathrm{IQR}\\). Nhập giá trị ngưỡng, kể cả khi nó nằm ngoài mẫu.',L,`${w}|${z}|Q1 − 1,5 IQR = ${num(L)}.`,fig)
  ask('upper iqr quartiles','Tính hàng rào trên để phát hiện ngoại lệ theo quy tắc \\(1{,}5\\times\\mathrm{IQR}\\). Nhập giá trị ngưỡng, kể cả khi nó nằm ngoài mẫu.',U,`${w}|${z}|Q3 + 1,5 IQR = ${num(U)}.`,fig)
  ask('whisker upper iqr quartiles','Theo quy tắc \\(1{,}5\\times\\mathrm{IQR}\\), râu trên của biểu đồ hộp dừng ở giá trị quan sát nào trong mẫu?',v[8],`${w}|${z} Rào trên bằng ${U}.|${max} nằm ngoài rào. Điểm lớn nhất còn lại là ${v[8]}.`,fig)
  const p=R(6,9)
  task('box',4,'quart',sample,'Sắp xếp tăng dần, đánh số các vị trí từ 1.|Nhân cỡ mẫu với tỉ lệ phân vị rồi làm tròn lên để lấy vị trí.')('quantile',
   `Tìm phân vị P${p*10} theo quy tắc hạng gần nhất. Dùng vị trí \\(\\left\\lceil\\dfrac{n\\times ${p*10}}{100}\\right\\rceil\\) trong dãy tăng dần, đếm từ 1. Nhập giá trị tại vị trí đó.`,v[p-1],`${w}|Hạng = ⌈10 × 0,${p}⌉ = ${p}. Đếm từ 1 được ${v[p-1]}.`,fig)
 }
 {
  const tied=R(1,4),values=[1,3,6,9],tiedValue=values[tied-1]
  const x=mix([2,4,6,8,10]),y=mix([...values,tiedValue]), offset=R(1,10)
  y.forEach((v,i)=>y[i]=v+offset)
  const data='Mỗi cột ứng với một cặp (X, Y) của cùng một quan sát.'+matrix(['Mẫu',1,2,3,4,5],[['X',...x],['Y',...y]])
  function moments(x,y){
   const u=x.map(t=>t-mean(x)),v=y.map(t=>t-mean(y)),xx=sum(u.map(t=>t*t)),yy=sum(v.map(t=>t*t)),xy=sum(u.map((t,i)=>t*v[i]))
   return {xx,yy,xy,r:xy/Math.sqrt(xx*yy),w:`Trừ hai trung bình ${num(mean(x))} và ${num(mean(y))} thu được (${list(u)}) và (${list(v)}).|Tổng tích lệch = ${num(xy)}. Hai tổng bình phương lệch bằng ${num(xx)} và ${num(yy)}.`}
  }
  const {xx,yy,xy,r,w}=moments(x,y)
  let ask=task('corr',5,'covariance',data,'Tính trung bình từng hàng, trừ khỏi mỗi giá trị.|Ghép theo cột để nhân hai độ lệch, sau đó cộng các tích.')
  const products=x.map((v,i)=>[i+1,num(v-mean(x)),num(y[i]-mean(y)),num((v-mean(x))*(y[i]-mean(y)))])
  const table=matrix(['Cặp i','xᵢ − x̄','yᵢ − ȳ','Tích'],products)
  const paired=tex`Hai trung bình là \(\bar x=${num(mean(x))}\) và \(\bar y=${num(mean(y))}\).|Nhân hai độ lệch trong từng cột gốc. Cộng cột “Tích” trong bảng dưới được \(S_{xy}=${num(xy)}\).`
  ask('cross means','Tính tổng tích độ lệch \\(S_{xy}=\\sum_{i=1}^{5}(x_i-\\bar x)(y_i-\\bar y)\\) của 5 cặp, trước khi chia để tính hiệp phương sai.',xy,paired,table)
  ask('cov means cross','Tính hiệp phương sai mẫu hiệu chỉnh (sample covariance) giữa X và Y. Dùng mẫu số \\(n-1\\).',xy/4,tex`${paired}|Có 5 cặp nên mẫu số là \(5-1=4\). Ta được \(s_{xy}=\dfrac{${num(xy)}}{5-1}=${num(xy/4)}\).`,table)
  ask=task('corr',5,'pearson',data,'Trừ trung bình của mỗi biến, ghép hai độ lệch cùng cột rồi cộng các tích.|Chia tổng tích độ lệch cho căn bậc hai của tích hai tổng bình phương độ lệch.')
  ask('pearson cross squares means','Tính hệ số tương quan Pearson r giữa X và Y. Giữ nguyên dấu của hệ số.',r,`${w}|\\(r=\\dfrac{${num(xy)}}{\\sqrt{${num(xx)}\\times ${num(yy)}}}\\approx ${num(r)}\\).`,'','coefficient')
  const rank=a=>a.map(t=>a.filter(k=>k<t).length+(1+a.filter(k=>k===t).length)/2)
  const rx=rank(x),ry=rank(y),m=moments(rx,ry),rw=`Xếp hạng tăng dần, hòa thì lấy trung bình. Hạng X = (${list(rx)}), hạng Y = (${list(ry)}).`
  ask=task('corr',5,'spearman',data,'Hạng 1 ứng với giá trị nhỏ nhất. Nếu hòa, dùng hạng trung bình.|Tính Pearson trên hai dãy hạng đã ghép theo mẫu.')
  ask('rank',`Giá trị Y = ${offset+tiedValue} xuất hiện hai lần. Nếu xếp riêng dãy Y tăng dần từ hạng 1, hạng trung bình của hai lần xuất hiện này là bao nhiêu?`,tied+.5,`Hai vị trí đồng hạng là ${tied} và ${tied+1}.|\\(\\dfrac{${tied}+${tied+1}}{2}\\) = ${num(tied+.5)}.`)
  ask('spearman rank pearson cross squares','Tính hệ số tương quan hạng Spearman giữa X và Y. Xếp từng dãy tăng dần, gán hạng trung bình khi hòa và giữ đúng cặp theo cột.',m.r,`${rw}|${m.w}|Tính Pearson trên hạng được \\(\\rho_s=\\dfrac{${num(m.xy)}}{\\sqrt{${num(m.xx)}\\times ${num(m.yy)}}}\\approx ${num(m.r)}\\).`,'','coefficient')
  const cells=Array.from({length:4},()=>R(15,42)),[a,b,c,d]=cells,N=sum(cells)
  const E=[(a+b)*(a+c)/N,(a+b)*(b+d)/N,(c+d)*(a+c)/N,(c+d)*(b+d)/N]
  const terms=E.map((e,i)=>(cells[i]-e)**2/e),chi=sum(terms)
  ask=task('corr',5,'chi','Bảng ghi số người theo nhóm và câu trả lời. H₀ giả định nhóm và câu trả lời độc lập. Dùng kiểm định χ² Pearson, không hiệu chỉnh Yates.'+matrix(['Nhóm','Có','Không'],[['A',a,b],['B',c,d]]),'Tính tổng hàng, tổng cột và tổng số mẫu.|Tần số kỳ vọng của mỗi ô bằng tích hai tổng biên chia N. Cộng (O − E)²/E của các ô.')
  const ew=`Tổng hàng là ${a+b} và ${c+d}, tổng cột là ${a+c} và ${b+d}. N = ${N}.|Kỳ vọng theo thứ tự từng hàng là ${list(E)}.`
  const cw=`${ew}|Các đóng góp lần lượt bằng ${list(terms)}. Tổng χ² ≈ ${num(chi)}.`
  ask('expected','Nếu H₀ đúng, số người kỳ vọng ở ô (A, Có) là bao nhiêu? Giữ cả phần thập phân nếu có.',E[0],`${ew}|\\(E=\\dfrac{${a+b}\\times ${a+c}}{${N}}\\approx ${num(E[0])}\\).`)
  ask('cell expected','Riêng ô (B, Không) đóng góp bao nhiêu vào thống kê χ²? Chỉ tính một ô này.',terms[3],`${ew}|\\(\\dfrac{(${d}-${num(E[3])})^2}{${num(E[3])}}\\approx ${num(terms[3])}\\).`)
  ask('chi expected cell','Tính thống kê χ² bằng cách cộng đóng góp của cả 4 ô. Nhập giá trị χ².',chi,cw)
  ask('chi expected cell','So sánh χ² chưa làm tròn của cả bảng với ngưỡng 3,841. Nhập 1 nếu χ² > 3,841 (bác bỏ H₀), nhập 0 nếu χ² ≤ 3,841 (chưa bác bỏ H₀).',+(chi>3.841),`${cw}|So với 3,841, ${chi>3.841?'bác bỏ':'chưa đủ bằng chứng bác bỏ'} giả thuyết độc lập.`,'','code')
  const t=R(3,6),u=R(2,5)
  task('corr',5,'chi',`Bảng chéo có ${t} hàng và ${u} cột dữ liệu, không tính dòng và cột tổng.`,'Xét số hàng, cột độc lập khi cố định tổng biên.|Trừ 1 ở mỗi chiều trước khi nhân.')('dfChi','Tính số bậc tự do của kiểm định độc lập.',(t-1)*(u-1),`Giữ lại ${t-1} hàng và ${u-1} cột tự do.|df = (${t} − 1)(${u} − 1) = ${(t-1)*(u-1)}.`,'','integer')
 }

 {
  const a=R(2,12),b=a+R(1,4),c=b+R(2,6),d=c+R(4,8),v=[a,b,b,c,d]
  let ask=task('clean',1,'missing','Hai nhóm cùng đo một đại lượng. Ký hiệu “?” chỉ ô bị thiếu của nhóm A.'+matrix(['Nhóm','Lần 1','Lần 2','Lần 3'],[['A',a,'?',c],['B',b,d,b]]),'Xác định phạm vi điền, toàn bộ hay trong nhóm.|Loại ô thiếu khi tính thống kê, không coi là số 0.')
  ask('impute','Nếu dùng trung bình cộng của cả 5 giá trị đã biết ở hai nhóm A và B, cần điền số nào vào ô trống?',mean(v),`Có 5 số đã biết, tổng bằng ${sum(v)}.|Chia tổng cho 5 được ${num(mean(v))}.`)
  ask('median','Dùng trung vị của cả 5 giá trị đã biết ở hai nhóm A và B để điền vào ô trống. Giá trị cần điền là bao nhiêu?',b,`Dãy tăng là ${list(v)}.|Vị trí thứ 3 cho trung vị ${b}.`)
  ask('mode','Dùng mode của cả 5 giá trị đã biết ở hai nhóm A và B để điền vào ô trống. Giá trị nào xuất hiện nhiều nhất?',b,`Đếm tần suất trên 5 ô có dữ liệu.|${b} có 2 lần, mỗi giá trị khác có 1 lần.`)
  ask('impute','Nếu chỉ dùng trung bình cộng của 2 giá trị đã biết trong nhóm A, cần điền số nào vào ô trống?',(a+c)/2,`Dùng riêng nhóm A, có ${a} và ${c}.|Trung bình = ${num((a+c)/2)}.`)
  const f=R(1,6),g=R(1,3),v2=[0,2,7,9,13,15,19,20,24].map(n=>n*g+f)
  const bins=[0,3,6].map(i=>v2.slice(i,i+3))
  const work=`Sau sắp xếp, ba thùng là ${bins.map(b=>`[${list(b)}]`).join(', ')}.`
  ask=task('clean',1,'smooth',`Cho dãy <strong>${list(mix(v2))}</strong>. Sắp xếp tăng dần rồi chia lần lượt vào 3 thùng đồng độ sâu, mỗi thùng 3 số. Đánh số thùng từ 1 đến 3.`,'Mỗi thùng có 3 số liên tiếp trong dãy đã sắp xếp.|Dùng thống kê trong đúng thùng. Hai biên là số nhỏ nhất và lớn nhất của thùng.')
  for(const i of [0,1]){
   const t=bins[i]
   ask('mean',`Khi làm mịn bằng trung bình từng thùng, cả 3 số trong thùng ${i+1} được thay bằng giá trị nào?`,mean(t),`${work}|Tổng thùng = ${sum(t)}. Chia 3 được ${num(mean(t))}.`)
  }
  ask('median','Khi làm mịn bằng trung vị từng thùng, cả 3 số trong thùng 3 được thay bằng giá trị nào?',v2[7],`${work}|Số giữa thùng 3 là ${v2[7]}.`)
  for(const i of [0,1]){
   const [l,m,h]=bins[i],ans=m-l<h-m?l:h
   ask('boundary',`Trong thùng chứa ${m}, lấy số nhỏ nhất và lớn nhất làm hai biên. Khi làm mịn theo biên gần nhất, ${m} được thay bằng số nào?`,ans,`${work}|Khoảng cách đến ${l} và ${h} là ${m-l} và ${h-m}. Chọn ${ans}.`)
  }
 }
 {
  const a=R(2,9),k=R(3,9),b=a+5*k,x=a+R(1,4)*k+1,p=(x-a)/(b-a)
  let ask=task('scale',3,'norm',`Giá trị nhỏ nhất và lớn nhất của thuộc tính trên tập huấn luyện lần lượt là ${a} và ${b}.`,'Tính tỉ lệ vị trí của x trên khoảng cũ.|Nhân tỉ lệ với độ dài khoảng mới rồi cộng cận dưới.')
  const w=`Tỉ lệ \\(\\dfrac{${x}-${a}}{${b}-${a}}\\approx ${num(p)}\\).`
  for(const [l,h] of [[0,1],[-1,1]])ask('minmax',`Dùng min–max để đưa thuộc tính về khoảng [${l} ; ${h}]. Giá trị x = ${x} trở thành bao nhiêu?`,l+p*(h-l),`${w}|${l} + ${h-l} × tỉ lệ ≈ ${num(l+p*(h-l))}.`)
  const z=R(2,7),v=[a,a+k,a+3*k,a+4*k],sd=Math.sqrt(mean(v.map(n=>(n-mean(v))**2)))
  task('scale',3,'norm',`Bốn quan sát huấn luyện là ${list(v)}. Tính μ và σ từ đúng 4 số này, dùng phương sai tổng thể (chia cho 4).`,'Tính μ và trung bình các bình phương độ lệch.|Lấy căn phương sai rồi chia độ lệch của x cho kết quả đó.')('z popVar mean',`Dùng các tham số của tập huấn luyện để tính z-score cho quan sát mới x = ${a+z}.`,(a+z-mean(v))/sd,`μ = ${mean(v)}. Phương sai chia 4 bằng ${num(sd**2)}.|σ ≈ ${num(sd)}. \\(z=\\dfrac{${a+z}-${mean(v)}}{\\sigma}\\approx ${num((a+z-mean(v))/sd)}\\).`)
  const M=R(101,990)*10**R(0,2),j=String(M).length
  ask=task('scale',3,'norm',`Cột dữ liệu gồm −${M} ; ${x} ; ${b}. Chia cả cột cho 10ʲ, với j là số nguyên không âm nhỏ nhất sao cho mọi giá trị sau chia đều có trị tuyệt đối nhỏ hơn 1.`,'Tìm trị tuyệt đối lớn nhất.|Thử chia cho 10ʲ với j nguyên không âm tăng dần.')
  ask('decimal','Cần dùng số mũ j bằng bao nhiêu? Chỉ nhập số mũ.',j,`max ∣x∣ = ${M}.|Số này có ${j} chữ số nên cần chia cho \\(10^{${j}}\\).`,'','integer')
  ask('decimal','Sau khi co giãn, số nhỏ nhất trong cột là bao nhiêu? Giữ nguyên dấu của số đó.',-M/10**j,`max ∣x∣ = ${M}, cần dịch ${j} chữ số.|Min mới = \\(\\dfrac{-${M}}{10^{${j}}}=${num(-M/10**j)}\\).`)
  ask=task('scale',2,'bins',`Chia đoạn [${a} ; ${b}] thành 5 khoảng rộng bằng nhau, đánh số từ 1 đến 5 theo chiều tăng. Mỗi khoảng chứa cận trái và không chứa cận phải, riêng khoảng cuối chứa cả hai cận.`,'Chia khoảng biến thiên cho 5.|Cộng dần độ rộng vào min để xác định các mốc.')
  const bw=`Độ rộng = \\(\\dfrac{${b}-${a}}5\\) = ${k}.|Các mốc là ${list(Array.from({length:6},(_,i)=>a+i*k))}.`
  ask('width','Mỗi khoảng rộng bao nhiêu?',k,bw)
  ask('bin width',`Giá trị ${x} thuộc khoảng số mấy? Nhập số thứ tự của khoảng.`,Math.floor(5*p)+1,`${bw}|Đếm từ trái qua được khoảng ${Math.floor(5*p)+1}.`,'','integer')
  ask('edge width','Tìm giá trị tại mốc phân cách khoảng 3 và khoảng 4 (cận phải của khoảng 3).',a+3*k,`${bw}|Cận phải là min + 3 × độ rộng = ${a+3*k}.`)
  const n=R(3,8),t=R(2,5)
  ask=task('scale',2,'bins',`Có ${n*t} dòng và một thuộc tính định danh có ${t} giá trị khác nhau.`,'Phân biệt số dòng và số giá trị phân biệt.|One-hot đầy đủ giữ một cột chỉ báo cho mỗi giá trị.')
  ask('onehot','Mã hóa one-hot đầy đủ, giữ tất cả các mức. Riêng thuộc tính này tạo ra bao nhiêu cột chỉ báo?',t,`Tập giá trị có ${t} phần tử.|Mỗi phần tử tạo 1 cột, tổng ${t} cột.`,'','integer')
  ask('onehot','Mã hóa one-hot đầy đủ, mỗi dòng thuộc đúng một mức. Có tổng cộng bao nhiêu ô bằng 0 trong toàn bộ ma trận chỉ báo?',n*t*(t-1),`Mỗi dòng có 1 số 1 và ${t-1} số 0.|Nhân ${n*t} dòng với ${t-1} được ${n*t*(t-1)}.`,'','integer')
  task('scale',2,'bins',`Một cột có ${n*t} quan sát, không có hai giá trị trùng nhau. Chia đồng độ sâu thành ${t} thùng.`,'Đồng độ sâu giữ số phần tử bằng nhau nếu chia hết.|Chia số dòng cho số thùng.')('depth','Mỗi thùng có bao nhiêu phần tử?',n,`Có ${n*t} phần tử và ${t} thùng.|\\(\\dfrac{${n*t}}{${t}}\\) = ${n}.`,'','integer')
 }
 {
  const x=[R(1,5),R(1,7)],y=[R(6,10),R(8,12)],dx=y[0]-x[0],dy=y[1]-x[1],dot=x[0]*y[0]+x[1]*y[1],cos=dot/(Math.hypot(...x)*Math.hypot(...y))
  let ask=task('dist',1,'point',`Cho X = (${list(x)}) và Y = (${list(y)}).`,'Ghép đúng từng tọa độ của X với Y.|L1 cộng độ lệch tuyệt đối. L2 lấy căn tổng bình phương. Cosine dùng tích vô hướng và độ dài.')
  const w=`Độ lệch tuyệt đối theo hai trục là ${dx}, ${dy}.`
  ask('l2','Tính khoảng cách Euclid giữa X và Y.',Math.hypot(dx,dy),`${w}|\\(\\sqrt{${dx}^2+${dy}^2}\\approx ${num(Math.hypot(dx,dy))}\\).`)
  ask('l1','Tính khoảng cách Manhattan giữa X và Y.',dx+dy,`${w}|${dx} + ${dy} = ${dx+dy}.`)
  ask('lp','Tính khoảng cách Minkowski bậc 3 giữa X và Y.',Math.cbrt(dx**3+dy**3),`${w}|\\(\\sqrt[3]{${dx}^3+${dy}^3}\\approx ${num(Math.cbrt(dx**3+dy**3))}\\).`)
  const cw=`Tích vô hướng bằng ${dot}. Độ dài lần lượt ≈ ${num(Math.hypot(...x))} và ${num(Math.hypot(...y))}.|\\(\\cos(X,Y)=\\dfrac{${dot}}{\\sqrt{${sum(x.map(t=>t*t))}}\\sqrt{${sum(y.map(t=>t*t))}}}\\approx ${num(cos)}\\).`
  ask('cos','Tính độ tương tự cosine giữa X và Y.',cos,cw,'','coefficient')
  ask('cosDist cos','Tính khoảng cách cosine (1 − độ tương tự) giữa X và Y.',1-cos,`${cw}|Trừ khỏi 1 được ${num(1-cos)}.`)
  const A=mix([1,2,3,4,5,6,7,8,9]).slice(0,5),B=mix([1,2,3,4,5,6,7,8,9]).slice(0,4)
  const inter=A.filter(v=>B.includes(v)).length,J=inter/(9-inter)
  ask=task('dist',1,'set',`A = {${list(A)}}, B = {${list(B)}}.`,'Đếm số phần tử chung, tránh đếm lặp.|Kích thước hợp bằng tổng hai kích thước trừ kích thước giao.','ratio')
  const jw=`Giao có ${inter} phần tử. Hợp có 5 + 4 − ${inter} = ${9-inter} phần tử.|J = \\(\\dfrac{${inter}}{${9-inter}}\\) ≈ ${num(J)}.`
  ask('jaccard','Tính độ tương tự Jaccard J(A, B) của hai tập hợp.',J,jw)
  ask('jacDist jaccard','Tính khoảng cách Jaccard giữa A và B, quy ước khoảng cách bằng 1 trừ độ tương tự.',1-J,`${jw}|1 − J ≈ ${num(1-J)}.`)
  const str=()=>Array.from({length:8},()=>R(0,1)),u=str(),v=str(),diff=u.flatMap((a,i)=>a!==v[i]?[i+1]:[])
  task('dist',1,'set',`Hai chuỗi nhị phân là ${u.join('')} và ${v.join('')}.`,'So sánh từ trái qua phải.|Đếm mỗi cặp khác nhau một lần.')('hamming','Hai chuỗi khác nhau tại bao nhiêu vị trí? Nhập khoảng cách Hamming theo số vị trí.',diff.length,`Vị trí khác nhau (từ 1) gồm ${list(diff)||'không có'}.|Đếm được ${diff.length} vị trí.`,'','integer')
  const a=R(1,4),b=R(2,4),P=[[a,1],[a+2*b,1]],Q=[[a+b,4],[a+3*b,6]]
  const pairs=P.flatMap(([i,j])=>Q.map(([k,l])=>Math.hypot(i-k,j-l)))
  const clusterData=matrix(['Cụm','Điểm 1','Điểm 2'],[['A',...P.map(p=>'('+list(p)+')')],['B',...Q.map(p=>'('+list(p)+')')]])+'Mỗi hàng là một cụm gồm 2 điểm trên mặt phẳng. Dùng khoảng cách Euclid, không bình phương kết quả.'
  ask=task('dist',2,'linkage',clusterData,'Viết bảng 2 × 2 cho mọi cặp chéo.|Single lấy min, complete lấy max, average lấy trung bình. Centroid dùng hai tâm.')
  const pw=`Bốn khoảng cách chéo theo từng hàng là ${list(pairs)}.`
  ask('single l2','Tính khoảng cách nhỏ nhất trong 4 khoảng cách giữa một điểm của A và một điểm của B (single linkage).',Math.min(...pairs),`${pw}|Khoảng cách nhỏ nhất ≈ ${num(Math.min(...pairs))}.`)
  ask('complete l2','Tính khoảng cách lớn nhất trong 4 khoảng cách giữa một điểm của A và một điểm của B (complete linkage).',Math.max(...pairs),`${pw}|Khoảng cách lớn nhất ≈ ${num(Math.max(...pairs))}.`)
  ask('average l2','Tính khoảng cách trung bình của cả 4 khoảng cách giữa một điểm của A và một điểm của B (average linkage).',mean(pairs),`${pw}|Lấy tổng chưa làm tròn chia 4 được ${num(mean(pairs))}.`)
  ask('centroid center l2','Tính khoảng cách giữa hai tâm cụm A và B, với mỗi tâm là vector trung bình của các điểm trong cụm (centroid linkage).',Math.hypot(b,4),`Tâm A = (${a+b} ; 1), tâm B = (${a+2*b} ; 5).|Khoảng cách hai tâm = \\(\\sqrt{${b}^2+4^2}\\approx ${num(Math.hypot(b,4))}\\).`)
  task('dist',2,'linkage',clusterData,'Xét các điểm trong B.|Tính khoảng cách Euclid giữa hai điểm đó.')('diameter l2','Tính đường kính của riêng cụm B, tức khoảng cách lớn nhất giữa hai điểm cùng thuộc B.',Math.hypot(2*b,2),`B chỉ có một cặp điểm với độ lệch ${2*b} và 2.|Khoảng cách lớn nhất trong B ≈ ${num(Math.hypot(2*b,2))}.`)
 }
 {
  const a=R(1,5),t=R(2,4),C=[[a,a+t,a+2*t],[a+2*t+R(3,6),a+2*t+9],[a+2*t+13,a+2*t+17]]
  const dist=(p,c)=>mean(c.filter(x=>x!==p).map(x=>Math.abs(x-p)))
  function scores(p){const ds=C.map(c=>dist(p,c)),i=C.findIndex(c=>c.includes(p)),u=ds[i],v=Math.min(...ds.filter((_,j)=>i!==j));return [p,u,v,(v-u)/Math.max(u,v)]}
  const p=C[0][R(0,2)],all=C.flat().map(scores),[,u,v,h]=scores(p),sv=mean(all.map(row=>row[3]))
  const data=clusterPlot(C)+C.map((c,i)=>`C${i+1} = {${list(c)}}`).join(', ')+'. Dùng khoảng cách Euclid một chiều (trị tuyệt đối của hiệu hai tọa độ).'
  const ask=task('sil',5,'sil',data,'Loại chính x khi tính trung bình nội cụm.|Tính riêng trung bình đến từng cụm khác, chọn số nhỏ nhất làm b.')
  const w=`Trong C1, các khoảng cách đến hai điểm còn lại là ${list(C[0].filter(n=>n!==p).map(n=>Math.abs(n-p)))}. Do đó a = ${num(u)}.`
  ask('within',`Với x = ${p} thuộc C1, tính a(x), tức khoảng cách trung bình từ x đến 2 điểm còn lại trong C1.`,u,`${w}|Mẫu số là 2 vì đã loại x.`)
  const dw=C.slice(1).map((c,i)=>`Khoảng cách đến C${i+2} là ${list(c.map(n=>Math.abs(n-p)))}, trung bình ${num(dist(p,c))}.`)
  for(const i of [1,2])ask('between',`Tính trung bình các khoảng cách từ x = ${p} đến từng điểm trong C${i+1}.`,dist(p,C[i]),`Dùng ∣x − y∣ với từng điểm y.|${dw[i-1]}`)
  const bw=`${dw.join('|')}|Chọn số nhỏ hơn, b = ${num(v)}.`
  ask('nearest between',`Với x = ${p} thuộc C1, tính b(x). Trong hai khoảng cách trung bình từ x đến C2 và đến C3, giá trị nhỏ hơn là bao nhiêu?`,v,bw)
  ask('sil within nearest between',`Tính hệ số silhouette s(x) của riêng điểm x = ${p} thuộc C1. So sánh C1 với cả hai cụm còn lại.`,h,`${w}|${bw}|\\(s=\\dfrac{${num(v)}-${num(u)}}{${num(Math.max(u,v))}}\\approx ${num(h)}\\).`,'','coefficient')
  const fig=matrix(['Điểm','a','b','s'],all.map(row=>row.map(n=>num(n,3))))
  const average=task('sil',5,'sil',data,'Tính riêng a, b và s cho từng điểm thuộc phạm vi câu hỏi. Với mỗi điểm, tìm b từ hai cụm còn lại.|Mỗi điểm có cùng trọng số. Chỉ làm tròn sau khi đã tính trung bình.','coefficient')
  average('silMean sil within nearest between','Tính trung bình cộng hệ số silhouette của 3 điểm thuộc C1. Khi tìm cụm lân cận cho từng điểm, xét cả C2 và C3.',mean(all.slice(0,3).map(row=>row[3])),`Tính a, b cho từng điểm, sau đó lấy \\(\\dfrac{b-a}{\\max(a,b)}\\).|Lấy trung bình 3 điểm đầu bảng, chưa làm tròn từng điểm.`,fig)
  average('silMean sil within nearest between','Tính hệ số silhouette trung bình của toàn bộ 7 điểm. Mỗi điểm có trọng số bằng nhau.',sv,`Dùng \\(\\dfrac{b-a}{\\max(a,b)}\\) cho từng hàng.|Cộng 7 hệ số chưa làm tròn, chia 7 được ${num(sv)}.`,fig)
 }


 {
  const labels=['A','B','C'],M=labels.map((_,i)=>labels.map((_,j)=>i===j?R(12,39):R(1,9)))
  const rows=M.map((row,i)=>[labels[i],...row])
  const data=matrix(['Thật ↓ / Đoán →',...labels],rows)+'Mỗi ô là số mẫu có lớp thật theo hàng và lớp dự đoán theo cột. Mỗi mẫu chỉ được đếm một lần.'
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
  let ask=task('metrics',1,'pr',data,`Lấy ${label} làm lớp dương, các lớp còn lại là âm.|Ô giao hàng và cột ${label} là TP. Các ô còn lại trên hàng này là FN, các ô còn lại trong cột này là FP.`,'ratio')
  const w=`Lớp ${label} có ô chéo TP = ${tp}.|FP = ${tp+fp} − ${tp} = ${fp}. FN = ${tp+fn} − ${tp} = ${fn}.`
  ask('counts',`Có bao nhiêu mẫu thật sự thuộc lớp ${label} và được dự đoán đúng là ${label} (TP)?`,tp,w,fig,'integer')
  ask('counts',`Có bao nhiêu mẫu thuộc lớp khác nhưng bị dự đoán là ${label} (FP của lớp ${label})?`,fp,w,fig,'integer')
  ask('counts',`Có bao nhiêu mẫu thật sự thuộc lớp ${label} nhưng bị dự đoán sang lớp khác (FN của lớp ${label})?`,fn,w,fig,'integer')
  ask('precision counts',`Trong các mẫu được dự đoán là ${label}, tỉ lệ mẫu thực sự thuộc lớp ${label} là bao nhiêu (precision)?`,P,`${w}|\\(P=\\dfrac{${tp}}{${tp+fp}}\\approx ${num(P)}\\).`,fig)
  ask('recall counts',`Trong các mẫu thực sự thuộc lớp ${label}, tỉ lệ mẫu được dự đoán đúng là bao nhiêu (recall)?`,T,`${w}|\\(R=\\dfrac{${tp}}{${tp+fn}}\\approx ${num(T)}\\).`,fig)
  ask('f1 counts',`Coi ${label} là lớp dương và gộp hai lớp còn lại thành lớp âm. Tính F1 của riêng lớp ${label}.`,F,`${w}|\\(F_1=\\dfrac{${2*tp}}{${2*tp+fp+fn}}\\approx ${num(F)}\\).`,fig)
  const tot=k=>sum(met.map(r=>r[k])),hit=tot(0)
  task('metrics',1,'pr',data,'Mỗi mẫu được dự đoán đúng nằm trên đường chéo chính.|Chia tổng đường chéo cho tổng tất cả các ô.','ratio')('accuracy','Trong toàn bộ mẫu của cả 3 lớp, tỉ lệ dự đoán đúng (accuracy) là bao nhiêu?',hit/N,`Cộng đường chéo được ${hit} dự đoán đúng.|Chia cho ${N} mẫu được ${num(hit/N)}.`)
  const table=matrix(['Lớp','TP','FP','FN','P','R','F1'],met.map((r,j)=>[labels[j],...r.map(v=>num(v,3))]))
  ask=task('metrics',1,'macro',data,'Lập bảng TP, FP, FN cho từng lớp bằng cách đọc từng cột và hàng.|Macro lấy trung bình các chỉ số, micro cộng số đếm trước rồi mới chia.','ratio')
  ;['precision','recall','F1'].forEach((name,k)=>{
   const v=met.map(r=>r[3+k])
   ask(['macro precision','macro recall','macro f1'][k],`Tính macro-${name} bằng cách lấy trung bình cộng của ba giá trị ${name} tính riêng cho A, B và C.`,mean(v),`Đọc TP trên đường chéo, FP ngoài chéo theo cột và FN ngoài chéo theo hàng.|${name} từng lớp ≈ ${list(v)}.|Trung bình 3 giá trị chưa làm tròn ≈ ${num(mean(v))}.`,table)
   const mw=`Cộng từng cột số đếm được TP = ${hit}, FP = ${tot(1)}, FN = ${tot(2)}.|\\(\\dfrac{${k===2?2*hit:hit}}{${k===2?2*hit+tot(1)+tot(2):hit+tot(k+1)}}\\approx ${num(hit/N)}\\).|Đa lớp đơn nhãn, xét đủ các lớp nên cả ba chỉ số micro bằng accuracy.`
   ask(['microP','microR','microF'][k],`Tính micro-${name} cho cả 3 lớp. Gộp số đếm của A, B và C theo từng loại (TP, FP, FN) trước khi tính.`,hit/N,mw,table)
  })
 }
 {
  const a=R(5,14),b=R(1,10),c=R(1,10),d=R(3,12),u=a+b,v=c+d,N=u+v
  const gin=(x,y)=>2*x*y/(x+y)**2,H=(x,y)=>-[x,y].reduce((s,n)=>s+(n?n/(x+y)*Math.log2(n/(x+y)):0),0)
  const stats=f=>[f(a+c,b+d),f(a,b),f(c,d)]
  const data=matrix(['Nhánh X','Dương','Âm'],[['Trái',a,b],['Phải',c,d]])+'Bảng ghi số mẫu của từng lớp sau khi chia nút cha theo X. Mỗi mẫu thuộc đúng một nhánh.'
  const count=`Nút cha có ${a+c} dương, ${b+d} âm, tổng ${N}.|Hai con có ${u} và ${v} mẫu.`
  let ask=task('tree',3,'gini',data,'Cộng theo hàng để tìm kích thước nhánh và theo cột để tìm số mẫu mỗi lớp.|Chia số mẫu cần tìm cho tổng số mẫu tại nút cha.','ratio')
  ask('prob','Trước khi chia theo X, mẫu dương chiếm tỉ lệ bao nhiêu trong toàn bộ nút cha?',(a+c)/N,`${count}|Tỉ lệ dương = \\(\\dfrac{${a+c}}{${N}}\\).`)
  ask('weight','Khi tính độ hỗn tạp sau chia, trọng số của nhánh trái bằng bao nhiêu nếu mỗi mẫu có trọng số như nhau?',u/N,`${count}|Trọng số = \\(\\dfrac{${u}}{${N}}\\).`)
  const entropyData=data+' Dùng log₂ cho mọi phép tính entropy.'
  for(const isH of [false,true]){
   const name=isH?'entropy':'Gini',ref=isH?'entropy':'gini',f=isH?H:gin,values=stats(f),[parent,left,right]=values,after=(u*left+v*right)/N
   const formula=tex`\(${equations[ref].source}\)`,ns=['cha trước khi chia','con bên trái','con bên phải']
   ask=task('tree',isH?4:3,ref,isH?entropyData:data,`Lấy tỉ lệ từng lớp tại mỗi nút. Dùng ${formula}.|Sau chia, nhân mỗi giá trị với tỉ lệ mẫu của nhánh đó rồi cộng.`,isH?'bits':'number')
   values.forEach((val,i)=>{
    const [x,y]=[[a+c,b+d],[a,b],[c,d]][i]
    ask(ref+' prob',`Tính ${name} tại nút ${ns[i]}.`,val,`Tỉ lệ tại nút ${ns[i]} là ${x}/${x+y} và ${y}/${x+y}.|Thay vào ${formula} được ${num(val)}.`)
   })
   const w=`${count}|Áp dụng ${formula} cho hai con được ${num(left)} và ${num(right)}.|Trung bình có trọng số = \\(\\dfrac{${u}\\times ${num(left)}+${v}\\times ${num(right)}}{${N}}\\approx ${num(after)}\\).`
   ask('after '+ref+' prob',`Tính ${name} trung bình của hai nút con sau khi chia theo X. Dùng trọng số theo số mẫu ở mỗi nhánh.`,after,w)
   ask(isH?'gain entropy weight prob':'gainG gini weight prob',isH?'Tính information gain của X, tức mức giảm entropy từ nút cha sau khi chia theo X.':'Tính độ giảm Gini khi chia theo X. Lấy Gini của nút cha trừ Gini trung bình có trọng số của hai nút con.',parent-after,`${w}|${name} cha trừ giá trị sau chia ≈ ${num(parent)} − ${num(after)} ≈ ${num(parent-after)}.`)
  }
  const split=H(u,v),gain=H(a+c,b+d)-(u*H(a,b)+v*H(c,d))/N
  const sw=`${count}|Entropy của hai tỉ lệ nhánh ${u}/${N} và ${v}/${N} là ${num(split)}.`
  ask=task('tree',4,'entropy',entropyData,'Tính tỉ lệ mẫu đi sang trái và sang phải.|SplitInfo là entropy của hai tỉ lệ nhánh. Gain ratio bằng information gain chia cho SplitInfo.')
  ask('split weight','Tính SplitInfo của X dựa trên tỉ lệ mẫu đi vào mỗi nhánh, gộp cả hai lớp trong cùng nhánh.',split,sw,'','bits')
  ask('gainRatio gain split entropy weight','Tính gain ratio của X sau khi chuẩn hóa information gain bằng SplitInfo.',gain/split,`${sw}|Gain = H(cha) − tổng H(con) có trọng số ≈ ${num(gain)}.|\\(GR=\\dfrac{IG}{SI}\\approx ${num(gain/split)}\\).`)
  const gainY=H(a+c,b+d)-((a+d)*H(a,d)+(c+b)*H(c,b))/N
  task('tree',4,'entropy',entropyData+' Bảng Y là một cách chia khác của cùng nút cha.'+matrix(['Nhánh Y','Dương','Âm'],[['Trái',a,d],['Phải',c,b]]),'Hai phép chia có chung entropy cha.|Tính entropy có trọng số của từng phương án. Giá trị nhỏ hơn cho gain lớn hơn.')('gain entropy weight','So sánh information gain của X và Y trước khi làm tròn. Nhập 1 nếu X lớn hơn, 2 nếu Y lớn hơn, 0 nếu bằng nhau.',Math.abs(gain-gainY)<1e-10?0:gain>gainY?1:2,`Cùng H cha ≈ ${num(H(a+c,b+d))}.|Với X, trừ trung bình entropy có trọng số theo ${u} và ${v} mẫu, được gain ≈ ${num(gain)}.|Với Y, trọng số theo ${a+d} và ${c+b} mẫu, gain ≈ ${num(gainY)}. So sánh hai gain.`,'','code')
 }
 {
  const n=R(6,14),m=R(7,15),a=R(1,n-1),b=R(2,n-1),c=R(1,m-1),d=R(1,m-1),N=n+m
  const s=a*b/(N*n),t=c*d/(N*m)
  const data=matrix(['Lớp','Tổng mẫu','X = 1','Y = 1'],[['A',n,a,b],['B',m,c,d]])+'X và Y là hai đặc trưng nhị phân. Hai cột cuối đếm riêng số mẫu thỏa từng điều kiện. Một mẫu có thể thỏa cả hai.'
  const raw=data+' Dùng tần suất, không làm trơn.'
  const prior=task('bayes',3,'bayes',raw,'Xác định nhóm mẫu dùng làm mẫu số.|Xác suất tiên nghiệm xét cả tập. Xác suất có điều kiện chỉ xét các mẫu thỏa điều kiện.','ratio')
  prior('prior','Chọn ngẫu nhiên một mẫu trong toàn bộ tập huấn luyện. Xác suất tiên nghiệm P(A) là bao nhiêu?',n/N,`Tổng số mẫu là ${N}.|Có ${n} mẫu A nên \\(P(A)=\\dfrac{${n}}{${N}}\\).`)
  prior('conditional','Trong số các mẫu thuộc lớp A, tỉ lệ có X = 1 là bao nhiêu? Tính \\(P(X=1\\mid A)\\).',a/n,`Chỉ lấy ${n} mẫu lớp A.|Có ${a} mẫu có X = 1 nên xác suất bằng ${a}/${n}.`)
  const ask=task('bayes',3,'bayes',raw+'<p>Mẫu mới có <strong>X = 1 và Y = 1</strong>. Giả sử X và Y độc lập khi biết lớp.</p>','Tính P(lớp) trên cả tập và tần suất từng đặc trưng trong lớp.|Nhân tiên nghiệm với hai xác suất có điều kiện để có điểm của lớp. Chỉ chia cho tổng hai điểm khi cần xác suất hậu nghiệm.')
  const scoreA=`\\(P(A)=\\dfrac{${n}}{${N}}\\).|\\(S(A)=\\dfrac{${n}}{${N}}\\cdot\\dfrac{${a}}{${n}}\\cdot\\dfrac{${b}}{${n}}\\approx ${num(s)}\\).`
  const scoreB=`\\(P(B)=\\dfrac{${m}}{${N}}\\).|\\(S(B)=\\dfrac{${m}}{${N}}\\cdot\\dfrac{${c}}{${m}}\\cdot\\dfrac{${d}}{${m}}\\approx ${num(t)}\\).`
  const w=scoreA+'|'+scoreB
  ask('score prior conditional','Tính điểm Naïve Bayes của lớp A cho mẫu mới. Tính cả P(A) và dừng trước khi chia cho tổng điểm hai lớp.',s,scoreA)
  ask('score prior conditional','Tính điểm Naïve Bayes của lớp B cho mẫu mới. Tính cả P(B) và dừng trước khi chia cho tổng điểm hai lớp.',t,scoreB)
  ask('posterior score prior conditional','Tính xác suất hậu nghiệm \\(P(A\\mid X=1,Y=1)\\) của mẫu mới sau khi chuẩn hóa trên cả hai lớp.',s/(s+t),`${w}|Chia điểm A cho tổng hai điểm được ${num(s/(s+t))}.`,'','ratio')
  ask('predict score prior conditional','Naïve Bayes dự đoán mẫu mới thuộc lớp nào? So sánh điểm trước khi làm tròn. Nhập 1 nếu A cao hơn, 2 nếu B cao hơn, 0 nếu bằng nhau.',a*b*m===c*d*n?0:s>t?1:2,`${w}|Chọn lớp có điểm lớn nhất, so sánh trước khi làm tròn.`,'','code')
  task('bayes',3,'bayes',data,'Chỉ xét hàng B và hai giá trị có thể của Y.|Cộng 1 vào số đếm của mỗi giá trị trước khi tính tỉ lệ.','ratio')('laplace','Chỉ xét lớp B. Sau khi làm trơn Laplace cộng 1 cho từng giá trị của Y (0 và 1), \\(P(Y=1\\mid B)\\) bằng bao nhiêu?',(d+1)/(m+2),`Y có hai trạng thái nên thêm 2 vào mẫu số.|\\(P=\\dfrac{${d}+1}{${m}+2}\\approx ${num((d+1)/(m+2))}\\).`)
 }
 {
  const baskets=mix(['ABC','AB','AC','B','BC','A','AB',...Array.from({length:3},()=>['AB','BC','AC','ABC','A','C'][R(0,5)])])
  const items=['A','B','C','AB','AC','BC','ABC'],count=x=>baskets.filter(row=>[...x].every(ch=>row.includes(ch))).length
  const [a,b,c,ab,ac,bc,abc]=items.map(count),N=baskets.length
  const data=matrix(['Đơn','Mặt hàng','Đơn','Mặt hàng'],baskets.slice(0,5).map((row,i)=>[i+1,[...row].join(', '),i+6,[...baskets[i+5]].join(', ')]))+'Xét 10 đơn hàng. Đếm mỗi đơn chứa đủ các mục cần xét một lần, kể cả khi đơn có thêm mục khác.'
  let ask=task('rule',1,'support',data,'Đếm các đơn chứa đủ tập mục cần xét.|Support tương đối chia cho tổng số đơn, confidence chia cho số đơn chứa vế trái.','ratio')
  const w=`Trong 10 đơn, A có ${a}, B có ${b}, C có ${c} đơn.|AB xuất hiện ${ab} lần, AC có ${ac}, BC có ${bc}, ABC có ${abc}.`
  for(const x of ['A','AB','ABC'])ask('count',`Có bao nhiêu đơn hàng chứa đủ các mục trong tập {${[...x].join(', ')}}? Nhập số đơn (độ hỗ trợ tuyệt đối).`,count(x),`Lọc các mã chứa đủ ${x}, được ${baskets.flatMap((r,i)=>[...x].every(k=>r.includes(k))?[i+1]:[]).join(', ')}.|Có ${count(x)} giao dịch.`,'','integer')
  ask('support count','Tính support tương đối của luật A → B. Trong cả 10 đơn, tỉ lệ đơn chứa đồng thời A và B là bao nhiêu?',ab/N,`${w}|Support = \\(\\dfrac{${ab}}{10}\\).`)
  ask('confidence count','Tính confidence của luật A → B. Trong các đơn có A, tỉ lệ đơn cũng có B là bao nhiêu?',ab/a,`${w}|Confidence = \\(\\dfrac{${ab}}{${a}}\\).`)
  ask('confidence count','Tính confidence của luật B → A. Trong các đơn có B, tỉ lệ đơn cũng có A là bao nhiêu?',ab/b,`${w}|Đổi mẫu số sang số giao dịch có B, được \\(\\dfrac{${ab}}{${b}}\\).`)
  ask('confidence count','Trong các đơn chứa cả A và B, tỉ lệ đơn cũng có C là bao nhiêu (confidence của {A, B} → C)?',abc/ab,`${w}|Lấy số đơn ABC chia số đơn AB, được \\(\\dfrac{${abc}}{${ab}}\\).`)
  ask('support count','Tính support tương đối của luật A → {B, C}. Trong cả 10 đơn, tỉ lệ đơn chứa đủ cả A, B và C là bao nhiêu?',abc/N,`${w}|Cần cả ba mục nên lấy \\(\\dfrac{${abc}}{10}\\).`)
  ask=task('rule',4,'lift',data,'Tính support của hai vế và hợp của chúng.|Đối chiếu confidence với tần suất nền của vế phải.')
  const lift=ab*N/(a*b)
  ask('lift confidence','Tính lift của luật A → B. Tỉ lệ có B trong nhóm đơn chứa A gấp bao nhiêu lần tỉ lệ có B trong toàn bộ đơn?',lift,`${w}|\\(\\mathrm{lift}=\\dfrac{${ab}/${a}}{${b}/10}\\approx ${num(lift)}\\).`)
  ask('conviction confidence','Tính conviction của luật A → B. Lấy tỉ lệ đơn thiếu B trong cả 10 đơn chia cho tỉ lệ đơn thiếu B trong nhóm có A.',(1-b/N)/(1-ab/a),`${w}|\\(\\mathrm{conv}=\\dfrac{1-${b}/10}{1-${ab}/${a}}\\approx ${num((1-b/N)/(1-ab/a))}\\).`)
  ask('lift confidence','Tính lift của luật C → B. Tỉ lệ có B trong nhóm đơn chứa C gấp bao nhiêu lần tỉ lệ có B trong toàn bộ đơn?',bc*N/(c*b),`${w}|\\(\\mathrm{lift}=\\dfrac{${bc}/${c}}{${b}/10}\\approx ${num(bc*N/(c*b))}\\).`)
  const min=R(3,5),freq=items.filter(x=>count(x)>=min),pairs=freq.filter(x=>x.length===2)
  ask=task('rule',2,'apriori',data+` Một tập mục là phổ biến nếu support tương đối ≥ ${min*10}%.`,'Đổi ngưỡng tương đối thành số giao dịch tối thiểu.|Lọc từng cấp. Chỉ sinh bộ ba nếu cả ba tập con hai mục đều phổ biến.')
  const fw=`${w}|Giữ tần số ≥ ${min}, được ${freq.join(', ')}.`
  ask('freq','Có bao nhiêu tập gồm đúng 1 mặt hàng đạt ngưỡng support?',freq.filter(x=>x.length===1).length,fw,'','integer')
  ask('freq','Có bao nhiêu cặp mặt hàng khác nhau đạt ngưỡng support? Mỗi cặp chỉ tính một lần, bất kể thứ tự.',pairs.length,fw,'','integer')
  ask('prune freq','Sau khi tỉa theo Apriori, còn bao nhiêu ứng viên 3 mục trong C₃? Dừng trước khi đếm support của bộ ba.',+(pairs.length===3),`Số đơn chứa từng cặp là AB = ${ab}, AC = ${ac}, BC = ${bc}. Ngưỡng là ${min} đơn.|Có ${pairs.length}/3 cặp phổ biến nên ${pairs.length===3?'giữ':'loại'} ABC.`,'','integer')
  const strong=pairs.flatMap(([x,y])=>[[x,y],[y,x]]).filter(([x,y])=>count(x+y)/count(x)>=.6)
  ask('threshold confidence freq','Từ các cặp phổ biến, có bao nhiêu luật một mục → một mục có confidence ≥ 60%? Xét hai chiều của mỗi cặp như hai luật riêng.',strong.length,`${fw}|Xét cả hai chiều từng cặp. Chia số đơn chứa cặp cho số đơn chứa vế trái.|Các luật đạt ngưỡng gồm ${strong.map(p=>p.join(' → ')).join(', ')||'không có luật nào'}.`,'','integer')
 }
 {
  const terms=['học','máy','dữ_liệu','cụm'],docs=[[R(1,4),R(1,3),1,0],[0,1,1,2],[1,R(0,1),2,1],[0,R(1,3),1,2]]
  const words=docs.map(row=>mix(row.flatMap((n,i)=>Array(n).fill(terms[i]))))
  const data=matrix(['Văn bản','Token đã tách'],words.map((w,i)=>['D'+(i+1),w.join(' ')]))+`Thứ tự từ vựng là [${terms.join(', ')}]. “dữ_liệu” tính là một token.`
  const row=docs[0],n=sum(row),df=i=>docs.filter(d=>d[i]).length
  let ask=task('text',4,'bow',data,'Tạo một cột cho mỗi mục theo thứ tự từ vựng.|Đếm theo từng tài liệu. DF chỉ cộng 1 cho mỗi tài liệu có chứa từ.')
  const w=`Đếm theo thứ tự đã cho, BoW của D1 là (${list(row)}).|Tổng tần số bằng ${n} token.`
  ask('bow','Dùng toàn bộ từ vựng đã cho, kể cả các từ vắng mặt trong D1. Vector BoW của D1 có bao nhiêu chiều?',4,`Từ vựng có 4 mục riêng biệt.|Mỗi mục chiếm một tọa độ, kể cả khi số đếm bằng 0.`,'','integer')
  ask('bow tf','Lập BoW theo số lần xuất hiện trong D1. Nhập riêng giá trị ở tọa độ thứ nhất, ứng với “học”.',row[0],w,'','integer')
  ask('nonzero bow','Vector BoW của D1 có bao nhiêu tọa độ khác 0? Mỗi token phân biệt trong D1 chỉ tính một lần.',3,`${w}|Chỉ từ “cụm” vắng mặt. Còn 3 phần tử khác 0.`,'','integer')
  ask('tfNorm','Tính TF chuẩn hóa của “học” trong D1. Chia số lần xuất hiện cho tổng số token trong D1, kể cả các lần lặp.',row[0]/n,`${w}|TF = \\(\\dfrac{${row[0]}}{${n}}\\).`,'','ratio')
  ask('df','Có bao nhiêu văn bản khác nhau trong D1–D4 chứa “máy” ít nhất một lần (DF)?',df(1),`Có mặt trong ${docs.flatMap((d,i)=>d[1]?['D'+(i+1)]:[]).join(', ')}.|Mỗi văn bản chỉ tính một lần. DF = ${df(1)}.`,'','integer')
  ask=task('text',4,'idf',data+' Dùng \\(\\mathrm{IDF}=\\log_b\\frac{N}{\\mathrm{DF}}\\) trên cả 4 văn bản, không làm trơn.','Tìm số tài liệu N và số văn bản chứa từ DF.|Dùng đúng cơ số log cho IDF. Chỉ nhân thêm TF khi đề hỏi TF-IDF.')
  ask('idf df','Tính IDF của “máy” theo log₂.',Math.log2(4/df(1)),`N = 4, DF = ${df(1)}.|\\(\\mathrm{IDF}=\\log_2\\dfrac4{${df(1)}}\\approx ${num(Math.log2(4/df(1)))}\\).`)
  ask('idf df','Tính IDF của “dữ_liệu” theo log₁₀.',0,'Cả 4 tài liệu đều chứa từ này.|\\(\\mathrm{IDF}=\\log_{10}\\dfrac44=0\\).')
  ask('tfidf tf idf df','Tính TF-IDF của “học” trong D1. Lấy TF bằng số lần xuất hiện trong D1 và dùng log₂ cho IDF.',row[0],`${w}|DF = 2 nên \\(\\mathrm{IDF}=\\log_2\\dfrac42=1\\). Nhân TF thô được ${row[0]}.`)
  ask('tfidf tfNorm idf df','Tính TF-IDF của “máy” trong D1. Dùng TF chuẩn hóa bằng số lần xuất hiện chia cho tổng số token của D1. Tính IDF bằng log₁₀.',row[1]/n*Math.log10(4/df(1)),`${w}|\\(\\mathrm{TF}=\\dfrac{${row[1]}}{${n}},\\quad\\mathrm{IDF}=\\log_{10}\\dfrac4{${df(1)}}\\). Nhân được ${num(row[1]/n*Math.log10(4/df(1)))}.`)
  ask('tfidf tfLog idf df','Tính TF-IDF của “học” trong D1, dùng \\(\\mathrm{TF}=1+\\log_2 f\\) với f là số lần xuất hiện trong D1. Tính IDF bằng log₂.',1+Math.log2(row[0]),`${w}|\\(\\mathrm{TF}=1+\\log_2 ${row[0]}\\). \\(\\mathrm{IDF}=\\log_2\\dfrac42=1\\).|Tích ≈ ${num(1+Math.log2(row[0]))}.`)
 }
 return out
}
