// One source of truth for the searchable reference and four printed sides.
const cards = {}
function card(id,title,group,formula,body,example,trap,graphic=''){
 return cards[id]={id,title,group,formula,body,example,trap,graphic}
}
const sheets=[
 ['Thống kê & tương quan','Từ dãy số đến kiểm định độc lập',[
  card('central','Xu hướng trung tâm','center','x̄ = Σxᵢ / n   ·   x̄ có trọng số = Σwᵢxᵢ / Σwᵢ',
  'Sắp tăng. Median lấy số giữa nếu n lẻ, trung bình hai số giữa nếu chẵn. Mode là giá trị có tần suất lớn nhất. Midrange = (min + max) / 2.',
  '1, 2, 2, 7, 8 có mean 4, median 2, mode 2 và midrange 4,5. Với điểm 6 và 9, trọng số 1 và 2 cho trung bình 8.',
  'Mode có thể có nhiều giá trị. Ngoại lệ dễ kéo mean và midrange.'),
  card('variance','Độ phân tán','box','Range = max − min   ·   σ² = Σ(xᵢ − μ)² / N',
  'Mẫu hiệu chỉnh dùng s² = Σ(xᵢ − x̄)² / (n − 1). Độ lệch chuẩn là căn phương sai, cùng đơn vị với dữ liệu.',
  '2, 4, 6 có x̄ = 4. Tổng bình phương lệch = 8, s² = 4, s = 2. Nếu là tổng thể thì σ² = 8/3.',
  'Đọc kỹ yêu cầu chia n hay n − 1.'),
  card('quart','Phân vị, IQR & boxplot','box','IQR = Q3 − Q1   ·   Hàng rào = Q1 − 1,5 IQR và Q3 + 1,5 IQR',
  'Q1, Q2, Q3 ứng với 25%, 50%, 75%. Quy tắc hai nửa lấy trung vị từng nửa, bỏ số giữa nếu đề quy định. Hạng gần nhất cho Pₖ là ⌈nk/100⌉, đếm từ 1.',
  'Dãy 1, 2, 3, 4, 5, 6, 7, 8, 9, 20 cho Q1 = 3, Q2 = 5,5, Q3 = 8. Rào trên 15,5. Râu đến 9, số 20 là ngoại lệ.',
  'Râu dừng ở quan sát trong rào. Nêu rõ quy ước phân vị trước khi tính.',boxFigure([1,2,3,4,5,6,7,8,9,20],1,3,5.5,8,9))
 ],[
  card('pearson','Tương quan Pearson','corr','r = Σuᵢvᵢ / √(Σuᵢ² × Σvᵢ²)',
  'Đặt uᵢ = xᵢ − x̄, vᵢ = yᵢ − ȳ. Lập cột u, v, uv, u², v² rồi cộng. Hiệp phương sai mẫu hiệu chỉnh = Σuv / (n − 1).',
  'X = (1, 2, 3), Y = (2, 4, 3). Hai dãy lệch là (−1, 0, 1) và (−1, 1, 0). r = 1/√(2 × 2) = 0,5.',
  'Biến hằng làm r không xác định. r = 0 vẫn có thể có quan hệ phi tuyến.'),
  card('spearman','Tương quan hạng Spearman','corr','ρ = r(hạng X, hạng Y)',
  'Xếp riêng từng biến theo cùng chiều, giữ cặp quan sát. Khi không hòa hạng, đặt dᵢ là hiệu hai hạng rồi dùng ρ = 1 − 6Σdᵢ² / [n(n² − 1)].',
  'Hai dãy hạng (1, 2, 3) và (1, 3, 2) cho Σd² = 2, nên ρ = 1 − 12/24 = 0,5.',
  'Nếu hòa ở vị trí 2 và 3, gán cả hai hạng 2,5 rồi tính Pearson trên hạng.'),
  card('chi','Kiểm định độc lập χ² · Chi-square','corr','Eᵢⱼ = tổng hàng × tổng cột / N   ·   χ² = Σ(O − E)² / E',
  'H₀ giả định hai biến phân loại độc lập. O là số đếm quan sát. df = (r − 1)(c − 1), không tính hàng và cột tổng. Kiểm tra điều kiện xấp xỉ và tính độc lập của quan sát.',
  'Bảng 2 × 2 trên có mọi E = 20. Có 4 ô lệch 10, nên χ² = 4 × 100/20 = 20. Với df = 1, mức 5%, 20 > 3,841 nên bác bỏ H₀.',
  'p < α thì bác bỏ H₀. Chưa bác bỏ không chứng minh độc lập.',matrix(['Nhóm','Có','Không','Tổng'],[['A',30,10,40],['B',10,30,40],['Tổng',40,40,80]]))
 ]],
 ['Tiền xử lý & phân cụm','Làm sạch, đổi thang đo và đo độ gần',[
  card('missing','Giá trị thiếu & nhiễu','clean','Điền mean = tổng giá trị đã biết / số ô đã biết',
  'Phân biệt mất dữ liệu và không áp dụng. Cân nhắc loại dòng, điền hằng, thống kê chung, theo lớp hoặc dự đoán. Chọn median khi lệch mạnh, mode với dữ liệu định danh.',
  '2, ?, 4, 15 có mean = 7, median = 4. Cả hai cách đều bỏ ô thiếu khỏi phép tính.',
  'Chỉ học tham số từ tập huấn luyện. Điều tra ngoại lệ trước khi xóa.'),
  card('smooth','Làm mịn · Smoothing','clean','Sắp tăng → chia thùng → thay giá trị trong từng thùng',
  'Thay bằng trung bình thùng, trung vị thùng hoặc biên gần nhất trong thùng. Hai biên là min và max của chính thùng.',
  '[2, 4, 9] thành [5, 5, 5] theo mean, [4, 4, 4] theo median và [2, 2, 9] theo biên.',
  'Nếu cách đều hai biên, theo quy ước của đề.'),
  card('bins','Rời rạc hóa & mã hóa','scale','Đồng độ rộng w = (max − min) / k',
  'Mốc j = min + jw. Đồng độ sâu có khoảng n/k mẫu mỗi thùng. One-hot đầy đủ với k mức tạo k cột, mỗi dòng có một số 1.',
  '[5, 65] chia 6 khoảng cho w = 10. Nếu đóng trái mở phải, 15 thuộc khoảng 2. Khoảng cuối nhận 65.',
  'Đồng độ sâu có thể cho độ rộng khác nhau.'),
  card('norm','Chuẩn hóa · Normalization','scale','x′ = a + (x − min)(b − a)/(max − min)',
  'Min–max về [a,b]. Z-score z = (x − μ)/σ. Co giãn thập phân x′ = x/10ʲ, chọn j nguyên không âm nhỏ nhất để max ∣x′∣ < 1.',
  '20 trong [10, 50] thành 0,25 trên [0, 1]. Với x = 42, μ = 50, σ = 4, z = −2. Max ∣x∣ = 930 thì j = 3.',
  'Cột hằng gây chia 0. Z-score không bị giới hạn trong [0, 1].')
 ],[
  card('point','Khoảng cách giữa hai điểm','dist','L₁ = Σ∣xᵢ − yᵢ∣   ·   L₂ = √Σ(xᵢ − yᵢ)²',
  'Manhattan dùng L₁, Euclid dùng L₂. Minkowski bậc p ≥ 1 lấy căn bậc p của tổng ∣xᵢ − yᵢ∣ᵖ. Cosine = (x·y)/(‖x‖ ‖y‖).',
  '(1, 2) và (4, 6) lệch 3 và 4. L₁ = 7, L₂ = 5. Cosine = 16/√260.',
  'Khoảng cách cosine = 1 − cosine. Cần hai vector khác 0.'),
  card('set','Tập hợp & chuỗi','dist','Jaccard J = ∣A ∩ B∣ / ∣A ∪ B∣   ·   d = 1 − J',
  'Hamming đếm số vị trí khác nhau của hai chuỗi cùng độ dài.',
  '{1,2} và {2,3} cho J = 1/3, d = 2/3. Hai chuỗi 100 và 111 có Hamming 2.',
  'Phần tử chung chỉ đếm một lần trong hợp.'),
  card('linkage','Khoảng cách giữa hai cụm','dist','Single = min dᵢⱼ   ·   Complete = max dᵢⱼ',
  'Average lấy tổng mọi khoảng cách chéo chia ∣A∣∣B∣. Centroid lấy khoảng cách giữa hai tâm. Đường kính là khoảng cách lớn nhất trong cụm.',
  'A = {1, 4}, B = {2, 7}. Cặp chéo cho 1, 6, 2, 3. Single = 1, complete = 6, average = 3, centroid = 2.',
  'Average và centroid có thể khác nhau.'),
  card('sil','Silhouette','sil','s(i) = (b − a) / max(a,b)   ·   −1 ≤ s ≤ 1',
  'a là trung bình khoảng cách tới các điểm khác cùng cụm. Tính trung bình tới từng cụm còn lại, lấy nhỏ nhất làm b. Toàn tập lấy trung bình s của các điểm.',
  'Tại x = 3 trong hình, a = 2, b = min(6, 13) = 6 nên s = 2/3.',
  'Không lấy điểm gần nhất thay b. Cụm một điểm thường quy ước s = 0.',clusterPlot([[1,3,5],[8,9,10],[14,18]]))
 ]],
 ['Phân lớp & cây quyết định','Đọc ma trận, đánh giá phép chia và dự đoán',[
  card('pr','Ma trận nhầm lẫn · P, R, F1','metrics','P = TP/(TP + FP)   ·   R = TP/(TP + FN)',
  'Hàng thật, cột dự đoán. Chọn một lớp dương. Ô chéo của lớp là TP. Cùng cột ngoài chéo là FP, cùng hàng ngoài chéo là FN. Các ô còn lại là TN. Accuracy = tổng chéo / N.',
  'Lớp A có TP = 8, FP = 2, FN = 2 nên P = R = 0,8. Accuracy = (8 + 4 + 3) / 20 = 0,75.',
  'Đọc tiêu đề hàng và cột trước khi cộng. P đo độ tin của dự đoán dương, R đo khả năng tìm đủ dương thật.',
  matrix(['Thật ↓ / Đoán →','A','B','C'],[['A',8,1,1],['B',1,4,1],['C',1,0,3]])),
  card('macro','Trung bình micro và macro','metrics','F1 = 2PR/(P + R) = 2TP/(2TP + FP + FN)',
  'Macro-P, macro-R, macro-F1 lần lượt lấy trung bình P, R, F1 từng lớp. Micro cộng TP, FP, FN qua các lớp rồi mới áp dụng công thức. Đa lớp đơn nhãn xét đủ lớp có micro-P = micro-R = micro-F1 = accuracy.',
  'Trong ví dụ ma trận nhầm lẫn, F1 của A, B, C lần lượt bằng 0,8, 8/11, 6/9. Macro-F1 ≈ 0,7313. Tổng TP = 15, FP = FN = 5 nên micro-F1 = 0,75.',
  'Macro-F1 ở đây là trung bình F1 từng lớp. Không thay bằng F1 của macro-P và macro-R.'),
  card('eval','Đọc kết quả phân lớp','metrics','TPR = recall   ·   FPR = FP / (FP + TN)',
  'ROC biểu diễn TPR theo FPR khi thay ngưỡng. Lớp hiếm dễ bị che khuất bởi accuracy cao.',
  '100 mẫu có 4 dương. Đoán tất cả âm cho accuracy 96% nhưng recall dương = 0.',
  'Nếu mẫu số bằng 0, ghi rõ quy ước trước khi tính.')
 ],[
  card('gini','Gini & lỗi phân lớp','tree','Gini = 1 − Σpᵢ²   ·   Lỗi đa số = 1 − max pᵢ',
  'pᵢ là tỉ lệ lớp tại nút. Sau chia, I = Σ(nⱼ/n) Iⱼ với nⱼ là cỡ nhánh. Chọn I nhỏ nhất hoặc độ giảm lớn nhất.',
  'Nút (3+, 1−) có Gini = 0,375 và lỗi 0,25. Hai con có 8 và 2 mẫu, Gini 0,375 và 0, cho tổng có trọng số 0,3.',
  'Tính tỉ lệ lớp trong từng con trước khi nhân trọng số nhánh.'),
  card('entropy','Entropy & information gain','tree','H = −Σpᵢ log₂ pᵢ   ·   IG = H(cha) − Σ(nⱼ/n)Hⱼ',
  'SplitInfo = −Σqⱼ log₂ qⱼ, với qⱼ = nⱼ/n. Gain ratio = IG / SplitInfo khi mẫu dương. ID3 ưu tiên gain lớn nhất.',
  'Cha (4+, 4−) có H = 1. Con (3+, 1−) và (1+, 3−) đều có H ≈ 0,8113. IG ≈ 0,1887 bit, SplitInfo = 1.',
  'Quy ước 0 log 0 = 0. IG có thể thiên về mã định danh nhiều giá trị.'),
  card('bayes','Phân lớp Naïve Bayes','bayes','S(C) = P(C) × ∏ P(xᵢ ∣ C)   ·   P(C ∣ x) = S(C) / Σ S(j)',
  'Tính tiên nghiệm theo tỉ lệ lớp. Trong mỗi lớp, đếm tần suất cho từng đặc trưng. Nhân các xác suất với tiên nghiệm. Chọn lớp có điểm cao nhất. Laplace cộng 1 dùng (nᵢ + 1)/(n(C) + k), k là số mức của thuộc tính.',
  'A có điểm 0,4 × 0,5 × 0,2 = 0,04. B có điểm 0,6 × 0,5 × 0,4 = 0,12. Chọn B, hậu nghiệm 0,12/0,16 = 0,75.',
  'Độc lập có điều kiện khi biết lớp. Điểm chưa chuẩn hóa không phải xác suất hậu nghiệm.')
 ]],
 ['Luật kết hợp & văn bản','Từ giỏ hàng đến vector từ và các bẫy lý thuyết',[
  card('support','Support & confidence','rule','s(X) = n(X)/N   ·   conf(X → Y) = s(X ∪ Y)/s(X)',
  'Đếm giao dịch chứa đủ các mục, kể cả giỏ còn mục khác. Support của luật là s(X ∪ Y). Hai vế khác rỗng và rời nhau.',
  '100 đơn có A trong 40 đơn, B trong 50 đơn, cả hai trong 30 đơn. Support = 0,30. Conf(A → B) = 30/40 = 0,75. Conf(B → A) = 0,60.',
  'Đảo luật giữ support nhưng có thể đổi confidence.'),
  card('lift','Lift & conviction','rule','Lift = conf(X → Y) / s(Y)',
  'Lift = 1 ứng với độc lập theo tần suất quan sát, > 1 liên hệ dương, < 1 liên hệ âm. Conviction = (1 − s(Y))/(1 − conf) khi mẫu khác 0.',
  'Khi conf = 0,75 và s(B) = 0,5, lift = 0,75/0,5 = 1,5. Conviction = 0,5/0,25 = 2.',
  'Confidence 0,8 với s(Y) = 0,9 vẫn cho lift ≈ 0,889. Liên hệ không chứng minh nhân quả.'),
  card('apriori','Apriori & sinh luật','rule','Số đếm tối thiểu = ⌈minsup × N⌉   ·   Số luật từ k mục = 2ᵏ − 2',
  'Đếm mục đơn → giữ tập đủ ngưỡng → nối ứng viên → tỉa nếu có tập con không phổ biến → đếm lại. Tách tập phổ biến thành hai vế rồi lọc minconf.',
  'Với 10 đơn và minsup 35%, cần ít nhất 4 đơn. Nếu AC có 3 đơn, loại ABC. Nếu ABC phổ biến, có 6 luật trước khi lọc.',
  'Đủ mọi tập con phổ biến vẫn cần đếm ứng viên. FP-Growth nén tiền tố, ECLAT giao tập TID.')
 ],[
  card('bow','Bag-of-words & TF','text','TF thô = fₜ,ᵈ   ·   TF tỉ lệ = fₜ,ᵈ / số token',
  'Chốt cách tách từ và thứ tự từ vựng. Mỗi tài liệu có một vector đếm. TF log = 1 + log f nếu f > 0, còn lại 0.',
  'Với từ vựng [học, máy, cụm], D1 = “học máy học” cho (2, 1, 0), D2 = “máy cụm” cho (0, 1, 1).',
  'BoW unigram bỏ thứ tự. Chiều vector là kích thước từ vựng.'),
  card('idf','DF, IDF & TF-IDF','text','IDF = log(N/DF)   ·   TF-IDF = TF × IDF',
  'N đếm văn bản. DF đếm số văn bản có từ ít nhất một lần. Công thức này không làm trơn.',
  'Trong 2 văn bản, “học” có 2 lần ở D1 và vắng ở D2 nên DF = 1. Dùng log₂, IDF = 1. TF-IDF ở D1 bằng 2 với TF thô hoặc 2/3 với TF tỉ lệ.',
  'Ghi rõ cơ số log, cách tính TF và làm trơn. Từ xuất hiện ở mọi văn bản có IDF bằng 0 theo công thức trên.'),
  card('traps','Nhận định dễ nhầm','', 'KDD chứa bước khai phá   ·   CRISP-DM có 6 pha, có thể lặp',
  'Định danh chỉ phân biệt, thứ bậc có trật tự, thang khoảng có gốc quy ước, tỉ lệ có 0 thực. Phân tầng lấy từ từng tầng. Lấy mẫu cụm chọn cả nhóm. PCA tạo trục mới.',
  'K-means cần k và nhạy thang đo. DBSCAN dùng ε và MinPts, điểm biên không tự mở rộng. k-NN bỏ phiếu, SVM tối đa biên. Cây quá sâu có thể học nhiễu.',
  'ReLU = max(0,z). CNN dùng chung trọng số. NER tìm thực thể. Gợi ý nội dung so thuộc tính, cộng tác dựa tương tác. MRR xét hạng đúng đầu tiên.')
 ]]
]
function cardHTML(c,screen=false){
 return `<article class="formula" ${screen?'id="ref-'+c.id+'"':''}><h3>${c.title}</h3><div class="equation">${c.formula}</div><p>${c.body}</p>${c.graphic}<p><b>Ví dụ</b> · ${c.example}</p><p class="trap"><b>Dễ nhầm</b> · ${c.trap}</p>${screen&&c.group?`<button class="link" onclick="practiceGroup('${c.group}','${c.id}')">Luyện dạng này →</button>`:''}</article>`
}
function printSheets(){
 return sheets.map(([title,sub,...cols],i)=>`<section class="sheet"><div class="paperhead"><div><b>KHAI PHÁ DỮ LIỆU　 /　 TỜ ${1+Math.floor(i/2)} · MẶT ${i%2?'SAU':'TRƯỚC'}</b><h1>${title}</h1><p>${sub}</p></div><strong>0${i+1}</strong></div><div class="papergrid">${cols.map(col=>`<div>${col.map(c=>cardHTML(c)).join('')}</div>`).join('')}</div><div class="paperfoot"><span>Ôn tập cá nhân　 /　 baobot26.github.io/kpdl</span><span>KPDL　 ·　 ${i+1} / 4</span></div></section>`).join('')
}
