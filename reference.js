// One source of truth for the searchable reference and four printed sides.
const cards = {}
function card(id,title,group,formula,body,example,trap,graphic=''){
 return cards[id]={id,title,group,formula,body,example,trap,graphic}
}
const sheets=[
 ['Thống kê & tương quan','Từ dãy số đến kiểm định độc lập',[
  card('central','Xu hướng trung tâm','center','mean weighted median mode midrange',
  'Sắp tăng. Median lấy số giữa nếu n lẻ, trung bình hai số giữa nếu chẵn. Mode là giá trị có tần suất lớn nhất. Midrange = (min + max) / 2.',
  '1, 2, 2, 7, 8 có mean 4, median 2, mode 2 và midrange 4,5. Với điểm 6 và 9, trọng số 1 và 2 cho trung bình 8.',
  'Mode có thể có nhiều giá trị. Ngoại lệ dễ kéo mean và midrange.'),
  card('variance','Phương sai & độ phân tán','box','range var popVar',
  'Range là hiệu giữa max và min. Độ lệch chuẩn là căn phương sai, cùng đơn vị với dữ liệu.',
  '2, 4, 6 có x̄ = 4. Tổng bình phương lệch = 8, s² = 4, s = 2. Nếu là tổng thể thì σ² = 8/3.',
  'Đọc kỹ yêu cầu chia n hay n − 1.'),
  card('quart','Phân vị, IQR & boxplot','box','quartiles iqr lower upper whisker quantile',
  'Q1, Q2, Q3 ứng với 25%, 50%, 75%. Quy tắc hai nửa lấy trung vị từng nửa, bỏ số giữa nếu đề quy định. Hạng gần nhất cho Pₖ là ⌈nk/100⌉, đếm từ 1.',
  'Dãy 1, 2, 3, 4, 5, 6, 7, 8, 9, 20 cho Q1 = 3, Q2 = 5,5, Q3 = 8. Rào trên 15,5. Râu đến 9, số 20 là ngoại lệ.',
  'Râu dừng ở quan sát trong rào. Nêu rõ quy ước phân vị trước khi tính.',boxFigure([1,2,3,4,5,6,7,8,9,20],1,3,5.5,8,9))
 ],[
  card('covariance','Hiệp phương sai · Covariance','corr','cov means cross popCov',
  'Mỗi cặp (xᵢ, yᵢ) thuộc cùng một quan sát. Cùng tăng hoặc cùng giảm so với trung bình cho tích dương. Lệch về hai phía cho tích âm.',
  'X = (1, 2, 3), Y = (2, 4, 3). Hai trung bình là 2 và 3. Các tích độ lệch là 1, 0, 0. Tổng bằng 1. Với mẫu, \\(s_{xy}=\\frac{1}{3-1}=0{,}5\\). Với tổng thể, \\(\\sigma_{xy}=\\frac{1}{3}\\).',
  'Đếm số cặp, không cộng số phần tử của cả hai dãy. Pearson còn chia cho tích hai độ lệch chuẩn.'),
  card('pearson','Tương quan Pearson','corr','pearson cross squares',
  'Đặt \\(u_i=x_i-\\bar x\\), \\(v_i=y_i-\\bar y\\). Tổng uv là \\(S_{xy}\\), tổng u² và v² là \\(S_{xx}\\) và \\(S_{yy}\\).',
  'X = (1, 2, 3), Y = (2, 4, 3). Hai dãy lệch là (−1, 0, 1) và (−1, 1, 0). \\(r=\\frac{1}{\\sqrt{2\\times2}}=0{,}5\\).',
  'Biến hằng làm r không xác định. r = 0 vẫn có thể có quan hệ phi tuyến.'),
  card('spearman','Tương quan hạng Spearman','corr','spearman rank untied',
  'Xếp riêng từng biến theo cùng chiều rồi ghép hạng theo cặp quan sát gốc.',
  'Hai dãy hạng (1, 2, 3) và (1, 3, 2) cho \\(\\sum_i d_i^2=2\\), nên \\(\\rho_s=1-\\frac{12}{24}=0{,}5\\).',
  'Nếu hòa ở vị trí 2 và 3, gán cả hai hạng 2,5 rồi tính Pearson trên hạng.'),
  card('chi','Kiểm định độc lập χ² · Chi-square','corr','expected cell chi dfChi',
  'H₀ giả định hai biến phân loại độc lập. O là số đếm quan sát. df = (r − 1)(c − 1), không tính hàng và cột tổng. Kiểm tra điều kiện xấp xỉ và tính độc lập của quan sát.',
  'Bảng 2 × 2 trên có mọi E = 20. Có 4 ô lệch 10, nên χ² = 4 × 100/20 = 20. Với df = 1, mức 5%, 20 > 3,841 nên bác bỏ H₀.',
  'p < α thì bác bỏ H₀. Chưa bác bỏ không chứng minh độc lập.',matrix(['Nhóm','Có','Không','Tổng'],[['A',30,10,40],['B',10,30,40],['Tổng',40,40,80]]))
 ]],
 ['Tiền xử lý & phân cụm','Làm sạch, đổi thang đo và đo độ gần',[
  card('missing','Giá trị thiếu & nhiễu','clean','impute median mode',
  'Phân biệt mất dữ liệu và không áp dụng. Cân nhắc loại dòng, điền hằng, thống kê chung, theo lớp hoặc dự đoán. Chọn median khi lệch mạnh, mode với dữ liệu định danh.',
  '2, ?, 4, 15 có mean = 7, median = 4. Cả hai cách đều bỏ ô thiếu khỏi phép tính.',
  'Chỉ học tham số từ tập huấn luyện. Điều tra ngoại lệ trước khi xóa.'),
  card('smooth','Làm mịn · Smoothing','clean','mean median boundary',
  'Thay bằng trung bình thùng, trung vị thùng hoặc biên gần nhất trong thùng. Hai biên là min và max của chính thùng.',
  '[2, 4, 9] thành [5, 5, 5] theo mean, [4, 4, 4] theo median và [2, 2, 9] theo biên.',
  'Nếu cách đều hai biên, theo quy ước của đề.'),
  card('bins','Rời rạc hóa & mã hóa','scale','width edge bin depth onehot',
  'Mốc j = min + jw. Đồng độ sâu có khoảng n/k mẫu mỗi thùng. One-hot đầy đủ với k mức tạo k cột, mỗi dòng có một số 1.',
  '[5, 65] chia 6 khoảng cho w = 10. Nếu đóng trái mở phải, 15 thuộc khoảng 2. Khoảng cuối nhận 65.',
  'Đồng độ sâu có thể cho độ rộng khác nhau.'),
  card('norm','Chuẩn hóa · Normalization','scale','minmax z decimal',
  'Min–max đưa về [a, b]. Co giãn thập phân dùng \\(x\'=x/10^j\\), chọn j nguyên không âm nhỏ nhất để \\(\\max |x\'|<1\\).',
  '20 trong [10, 50] thành 0,25 trên [0, 1]. Với x = 42, μ = 50, σ = 4, z = −2. Max ∣x∣ = 930 thì j = 3.',
  'Cột hằng gây chia 0. Z-score có thể ngoài [0, 1].')
 ],[
  card('point','Khoảng cách giữa hai điểm','dist','l1 l2 lp cos cosDist',
  'Manhattan dùng L₁, Euclid dùng L₂. Minkowski dùng bậc p ≥ 1. Cosine lấy tích vô hướng chia tích độ dài.',
  '(1, 2) và (4, 6) lệch 3 và 4. L₁ = 7, L₂ = 5. Cosine = 16/√260.',
  'Khoảng cách cosine = 1 − cosine. Cần hai vector khác 0.'),
  card('set','Jaccard & Hamming','dist','jaccard jacDist hamming',
  'Khoảng cách Jaccard bằng 1 trừ J. Hamming đếm vị trí khác nhau của hai chuỗi cùng độ dài.',
  '{1,2} và {2,3} cho J = 1/3, d = 2/3. Hai chuỗi 100 và 111 có Hamming 2.',
  'Phần tử chung chỉ đếm một lần trong hợp.'),
  card('linkage','Khoảng cách giữa hai cụm','dist','single complete average center centroid diameter',
  'Single và complete lấy min và max của các khoảng cách chéo. Centroid đo giữa hai tâm. Đường kính là khoảng cách lớn nhất trong cụm.',
  'A = {1, 4}, B = {2, 7}. Cặp chéo cho 1, 6, 2, 3. Single = 1, complete = 6, average = 3, centroid = 2.',
  'Average và centroid có thể khác nhau.'),
  card('sil','Silhouette','sil','sil within between nearest silMean',
  'a là trung bình khoảng cách tới các điểm khác cùng cụm. Tính trung bình tới từng cụm còn lại, lấy nhỏ nhất làm b. Toàn tập lấy trung bình s của các điểm.',
  'Tại x = 3 trong hình, a = 2, b = min(6, 13) = 6 nên s = 2/3.',
  'Không lấy điểm gần nhất thay b. Cụm một điểm thường quy ước s = 0.',clusterPlot([[1,3,5],[8,9,10],[14,18]]))
 ]],
 ['Phân lớp & cây quyết định','Đọc ma trận, đánh giá phép chia và dự đoán',[
  card('pr','Ma trận nhầm lẫn · P, R, F1','metrics','counts precision recall f1 accuracy',
  'Hàng thật, cột dự đoán. Chọn một lớp dương. Ô chéo của lớp là TP. Cùng cột ngoài chéo là FP, cùng hàng ngoài chéo là FN. Các ô còn lại là TN. Accuracy = tổng chéo / N.',
  'Lớp A có TP = 8, FP = 2, FN = 2 nên P = R = 0,8. Accuracy = (8 + 4 + 3) / 20 = 0,75.',
  'Đọc tiêu đề hàng và cột trước khi cộng. P đo độ tin của dự đoán dương, R đo khả năng tìm đủ dương thật.',
  matrix(['Thật ↓ / Đoán →','A','B','C'],[['A',8,1,1],['B',1,4,1],['C',1,0,3]])),
  card('macro','Trung bình micro và macro','metrics','macro microP microR microF',
  'Macro-P, macro-R, macro-F1 lần lượt lấy trung bình P, R, F1 từng lớp. Micro cộng TP, FP, FN qua các lớp rồi mới áp dụng công thức. Đa lớp đơn nhãn xét đủ lớp có micro-P = micro-R = micro-F1 = accuracy.',
  'Trong ví dụ ma trận nhầm lẫn, F1 của A, B, C lần lượt bằng 0,8, 8/11, 6/9. Macro-F1 ≈ 0,7313. Tổng TP = 15, FP = FN = 5 nên micro-F1 = 0,75.',
  'Macro-F1 ở đây là trung bình F1 từng lớp. Không thay bằng F1 của macro-P và macro-R.'),
  card('eval','Đọc kết quả phân lớp','metrics','recall fpr',
  'TPR là recall. ROC biểu diễn TPR theo FPR khi thay ngưỡng. Lớp hiếm dễ bị che khuất bởi accuracy cao.',
  '100 mẫu có 4 dương. Đoán tất cả âm cho accuracy 96% nhưng recall dương = 0.',
  'Nếu mẫu số bằng 0, ghi rõ quy ước trước khi tính.')
 ],[
  card('gini','Gini & lỗi phân lớp','tree','prob gini error weight after gainG',
  'pᵢ là tỉ lệ lớp tại nút. Sau chia, \\(I=\\sum_j\\frac{n_j}{n} I_j\\) với nⱼ là cỡ nhánh. Chọn I nhỏ nhất hoặc độ giảm lớn nhất.',
  'Nút (3+, 1−) có Gini = 0,375 và lỗi 0,25. Hai con có 8 và 2 mẫu, Gini 0,375 và 0, cho tổng có trọng số 0,3.',
  'Tính tỉ lệ lớp trong từng con trước khi nhân trọng số nhánh.'),
  card('entropy','Entropy & information gain','tree','entropy gain weight split gainRatio',
  '\\(SI=-\\sum_j q_j\\log_2 q_j\\), với qⱼ = nⱼ/n. \\(GR=\\frac{IG}{SI}\\) khi SI dương. ID3 ưu tiên gain lớn nhất.',
  'Cha (4+, 4−) có H = 1. Con (3+, 1−) và (1+, 3−) đều có H ≈ 0,8113. IG ≈ 0,1887 bit, SplitInfo = 1.',
  'Quy ước 0 log 0 = 0. IG có thể thiên về mã định danh nhiều giá trị.'),
  card('bayes','Phân lớp Naïve Bayes','bayes','prior conditional score posterior predict laplace',
  'Tính tiên nghiệm theo tỉ lệ lớp. Trong mỗi lớp, đếm tần suất cho từng đặc trưng. Nhân các xác suất với tiên nghiệm. Chọn lớp có điểm cao nhất. Laplace cộng 1 dùng (nᵢ + 1)/(n(C) + k), k là số mức của thuộc tính.',
  'A có điểm 0,4 × 0,5 × 0,2 = 0,04. B có điểm 0,6 × 0,5 × 0,4 = 0,12. Chọn B, hậu nghiệm 0,12/0,16 = 0,75.',
  'Độc lập có điều kiện khi biết lớp. Điểm chưa chuẩn hóa không phải xác suất hậu nghiệm.')
 ]],
 ['Luật kết hợp & văn bản','Từ giỏ hàng đến vector từ và các bẫy lý thuyết',[
  card('support','Support & confidence','rule','count support confidence',
  'Đếm giao dịch chứa đủ các mục, kể cả giỏ còn mục khác. Support của luật là s(X ∪ Y). Hai vế khác rỗng và rời nhau.',
  '100 đơn có A trong 40 đơn, B trong 50 đơn, cả hai trong 30 đơn. Support = 0,30. Conf(A → B) = 30/40 = 0,75. Conf(B → A) = 0,60.',
  'Đảo luật giữ support nhưng có thể đổi confidence.'),
  card('lift','Lift & conviction','rule','lift conviction',
  'Lift = 1 ứng với độc lập theo tần suất quan sát, > 1 liên hệ dương, < 1 liên hệ âm. Dùng conviction khi confidence nhỏ hơn 1.',
  'Khi conf = 0,75 và s(B) = 0,5, lift = 0,75/0,5 = 1,5. Conviction = 0,5/0,25 = 2.',
  'Confidence 0,8 với s(Y) = 0,9 vẫn cho lift ≈ 0,889. Liên hệ không chứng minh nhân quả.'),
  card('apriori','Apriori & sinh luật','rule','freq prune rules threshold',
  'Đếm mục đơn → giữ tập đủ ngưỡng → nối ứng viên → tỉa nếu có tập con không phổ biến → đếm lại. Tách tập phổ biến thành hai vế rồi lọc minconf.',
  'Với 10 đơn và minsup 35%, cần ít nhất 4 đơn. Nếu AC có 3 đơn, loại ABC. Nếu ABC phổ biến, có 6 luật trước khi lọc.',
  'Đủ mọi tập con phổ biến vẫn cần đếm ứng viên. FP-Growth nén tiền tố, ECLAT giao tập TID.')
 ],[
  card('bow','Bag-of-words & TF','text','bow nonzero tf tfNorm tfLog',
  'Chốt cách tách từ và thứ tự từ vựng. Mỗi tài liệu có một vector đếm. TF log = 1 + log f nếu f > 0, còn lại 0.',
  'Với từ vựng [học, máy, cụm], D1 = “học máy học” cho (2, 1, 0), D2 = “máy cụm” cho (0, 1, 1).',
  'BoW unigram bỏ thứ tự. Chiều vector là kích thước từ vựng.'),
  card('idf','DF, IDF & TF-IDF','text','df idf tfidf',
  'N đếm văn bản. DF đếm số văn bản có từ ít nhất một lần. b là cơ số log theo đề. Công thức này không làm trơn.',
  'Trong 2 văn bản, “học” có 2 lần ở D1 và vắng ở D2 nên DF = 1. Dùng log₂, IDF = 1. TF-IDF ở D1 bằng 2 với TF thô hoặc 2/3 với TF tỉ lệ.',
  'Ghi rõ cơ số log, cách tính TF và làm trơn. Từ xuất hiện ở mọi văn bản có IDF bằng 0 theo công thức trên.'),
  card('traps','Nhận định dễ nhầm','','',
  'KDD chứa bước khai phá. CRISP-DM có 6 pha, có thể lặp. Định danh chỉ phân biệt, thứ bậc có trật tự, thang khoảng có gốc quy ước, tỉ lệ có 0 thực. Phân tầng lấy từ từng tầng. Lấy mẫu cụm chọn cả nhóm. PCA tạo trục mới.',
  'K-means cần k và nhạy thang đo. DBSCAN dùng ε và MinPts, điểm biên không tự mở rộng. k-NN bỏ phiếu, SVM tối đa biên. Cây quá sâu có thể học nhiễu.',
  'ReLU = max(0,z). CNN dùng chung trọng số. NER tìm thực thể. Gợi ý nội dung so thuộc tính, cộng tác dựa tương tác. MRR xét hạng đúng đầu tiên.')
 ]]
]
// Extra topics from the fixed exercises are available online, outside the four printed sides.
const supplements=[
 card('features','Số cột đặc trưng','','features','Xác định vai trò của mỗi cột trước khi đếm.','Bảng 8 cột gồm một mã và một nhãn có 6 đặc trưng.','Cột mã có thể chứa chữ số.'),
 card('pca','PCA · Tỉ lệ phương sai giữ lại','','pca','Trị riêng cho biết lượng phương sai theo thành phần tương ứng.','Với các trị riêng 5, 2, 1, thành phần đầu giữ 62,5% phương sai.','Tổng ở mẫu số bao gồm cả các thành phần bị loại.'),
 card('deep','Học sâu · Dense, batch, gradient & CNN','','dense batch gradient conv','Tính riêng từng lớp của mạng.','Một lớp dense 3 đầu vào và 2 neuron có 8 tham số nếu có bias.','Chú ý lô cuối, dấu của gradient và số pixel đệm ở mỗi bên.'),
 card('recommend','Hệ gợi ý · Top-K, MRR & MAE','','pk rk mrr mae','MRR đánh giá vị trí kết quả đúng đầu tiên, còn MAE đánh giá sai số dự đoán.','Nếu 2 trong 5 kết quả đầu có liên quan và có tổng cộng 4 mục liên quan, Precision@5 là 0,4 và Recall@5 là 0,5.','Phân biệt kích thước danh sách với số mục liên quan trong toàn bộ kho.')
]
const referenceSections=[...sheets,['Bài tính bổ sung','',supplements]]
const aliases={
 covariance:'cov cov(x,y) sxy sample covariance population covariance hiệp phương sai mẫu hiệu chỉnh hiệp phương sai tổng thể tổng tích độ lệch',
 central:'mean median mode midrange trung bình có trọng số',variance:'variance standard deviation range độ lệch chuẩn phương sai mẫu',
 quart:'percentile quantile quartile tứ phân vị box plot',spearman:'rank correlation đồng hạng',
 chi:'chi square khi bình phương tần số kỳ vọng',norm:'min-max z-score decimal scaling',
 bins:'one hot encoding discretization',point:'Euclidean Manhattan Minkowski cosine similarity',
 linkage:'single complete average centroid linkage',pr:'precision recall accuracy F1 TP FP FN',
 macro:'micro-F1 macro-F1 macro precision macro recall micro precision micro recall',
 entropy:'gain ratio SplitInfo IG',bayes:'naive bayes Laplace xác suất hậu nghiệm tiên nghiệm',
 bow:'bag of words TF chuẩn hóa',idf:'document frequency inverse document frequency tfidf'
}
// Use a compact selection for paper. The online handbook shows every variant.
const paperMath={
 central:'mean weighted',variance:'var popVar',quart:'iqr lower upper',covariance:'cov popCov',
 pearson:'pearson',spearman:'untied',chi:'expected chi',missing:'impute',smooth:'boundary',bins:'width',
 norm:'minmax z',point:'l1 l2',set:'jaccard',linkage:'average',sil:'sil',
 pr:'precision recall f1',macro:'macro microF',eval:'fpr',gini:'gini error',entropy:'entropy gain',bayes:'score posterior',
 support:'support confidence',lift:'lift conviction',apriori:'freq rules',bow:'tfNorm',idf:'idf tfidf'
}
const paperNotes={
 covariance:['Mẫu hiệu chỉnh chia cho n − 1. Tổng thể chia cho N.','X = (1, 2, 3), Y = (2, 4, 3). Tích độ lệch là 1, 0, 0. Mẫu cho 1/2, tổng thể cho 1/3.','n đếm số cặp. Giữ dấu từng tích.'],
 pearson:['\\(S_{xy}\\) là tổng tích độ lệch. \\(S_{xx}\\), \\(S_{yy}\\) là tổng bình phương độ lệch từng biến.','Cùng dữ liệu trên, \\(r=\\frac{1}{\\sqrt{2\\times2}}=0{,}5\\).','Biến hằng làm r không xác định.'],
 spearman:['dᵢ là hiệu hai hạng. Công thức trên chỉ dùng khi không hòa hạng.','Hạng (1, 2, 3) và (1, 3, 2) có tổng bình phương chênh lệch 2, cho ρ = 0,5.','Nếu hòa, dùng hạng trung bình và tính Pearson trên hai dãy hạng đã ghép cặp.'],
 chi:['Rᵢ, Cⱼ là tổng hàng và cột. H₀ giả định độc lập. Bậc tự do df = (r − 1)(c − 1).','Mỗi ô có E = 20, lệch 10. χ² = 20 > 3,841, bác bỏ H₀ ở mức 5%, df = 1.','Chưa bác bỏ H₀ không chứng minh độc lập.']
}
function cardHTML(c,screen=false){
 const [body,example,trap]=(!screen&&paperNotes[c.id]||[c.body,c.example,c.trap]).map(inlineMath)
 const list=!c.formula?'':screen?mathList(c.formula):`<div class="paper-math">${paperMath[c.id].split(' ').map(k=>mathHTML(equations[k].source)).join('')}</div>`
 const practice=screen&&(c.group||legacy.some(q=>q.ref===c.id))
 return `<article class="formula" ${screen?'id="ref-'+c.id+'"':''}><h3>${c.title}</h3>${list}<p>${body}</p>${c.graphic}<p><b>Ví dụ</b> · ${example}</p><p class="trap"><b>Dễ nhầm</b> · ${trap}</p>${practice?`<button class="link" onclick="practiceGroup('${c.group}','${c.id}')">Luyện dạng này →</button>`:''}</article>`
}
function printSheets(){
 return sheets.map(([title,sub,...cols],i)=>`<section class="sheet"><div class="paperhead"><div><b>KHAI PHÁ DỮ LIỆU　 /　 TỜ ${1+Math.floor(i/2)} · MẶT ${i%2?'SAU':'TRƯỚC'}</b><h1>${title}</h1><p>${sub}</p></div><strong>0${i+1}</strong></div><div class="papergrid">${cols.map(col=>`<div>${col.map(c=>cardHTML(c)).join('')}</div>`).join('')}</div><div class="paperfoot"><span>Ôn tập cá nhân　 /　 baobot26.github.io/kpdl</span><span>KPDL　 ·　 ${i+1} / 4</span></div></section>`).join('')
}
