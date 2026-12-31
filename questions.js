// lesson, topic, statement, truth value (or alternatives marked *), explanation
const newQuestions=`
1|1|Lọc danh sách đơn có giá trị trên một triệu đồng theo điều kiện cho sẵn là khám phá một quy luật mới.|0|Đó là truy vấn một điều kiện đã biết.
1|2|Sau khi đánh giá, CRISP-DM cho phép quay lại khâu chuẩn bị dữ liệu.|1|Kết quả đánh giá có thể cho thấy cần thay đổi đặc trưng.
1|2|Theo nghĩa hẹp, bước khai phá bao gồm toàn bộ quá trình KDD.|0|Khai phá là một bước tìm mẫu trong KDD.
1|3|Một bài toán dự đoán số ngày giao hàng có thể được mô hình hóa bằng hồi quy.|1|Biến đích biểu thị một lượng thời gian.
1|3|Đổi thứ tự các mặt hàng trong cùng một tập mục luôn tạo ra tập mới.|0|Tập mục không xét thứ tự và phần tử lặp.
1|4|Một mẫu có tần suất cao vẫn có thể không hữu ích về nghiệp vụ.|1|Mức độ mới và khả năng sử dụng cũng quan trọng.
1|3|Đâu là các nhiệm vụ mô tả dữ liệu?|*Phân nhóm khách theo hành vi|*Tìm bộ sản phẩm hay mua chung|Dự đoán doanh thu tháng tới|Dự báo nhãn vỡ nợ|Hai nhiệm vụ đầu khai thác cấu trúc hiện có.
1|4|Khi dự báo rời mạng vào đầu tháng, đặc trưng nào hợp lệ?|*Số cuộc gọi tháng trước|Lý do hủy dịch vụ cuối tháng|*Thời gian dùng dịch vụ tính đến hôm qua|Khoản hoàn tiền sau khi hủy|Chỉ dùng thông tin có sẵn ở thời điểm dự đoán.
1|1|Dấu hiệu nào giúp đánh giá một mẫu khai phá?|*Có thể kiểm chứng|*Hỗ trợ quyết định|Bắt buộc chứa mọi biến|Luôn có quan hệ nhân quả|Một mẫu đáng tin và có ích có giá trị thực tế.
2|1|Nếu mã khách hàng là số nguyên thì hiệu hai mã biểu thị khoảng cách giữa hai khách.|0|Mã định danh chỉ dùng để phân biệt.
2|2|Dữ liệu theo thời gian có thể vi phạm tính độc lập giữa các quan sát.|1|Các mốc lân cận có thể tự tương quan.
2|3|Một dãy số có thể có hai mode.|1|Hai giá trị khác nhau có thể cùng đạt tần suất lớn nhất.
2|3|Thay số lớn nhất bằng một số lớn hơn nữa luôn làm trung vị tăng.|0|Với 1, 2, 3, thay 3 bằng 100 vẫn cho trung vị 2.
2|4|Theo quy tắc 1,5 × IQR của Tukey, một quan sát bằng đúng Q3 + 1,5 × IQR được xếp là ngoại lệ.|0|Ngoại lệ phía trên phải lớn hơn hẳn Q3 + 1,5 × IQR. Điểm bằng ngưỡng vẫn nằm trong hàng rào.
2|5|Spearman có thể đạt 1 khi Y là hàm tăng nghiêm ngặt phi tuyến của X với X có biến thiên.|1|Hai thứ tự trùng nhau nên tương quan hạng bằng 1.
2|5|Nếu p-value của kiểm định độc lập χ² lớn hơn mức ý nghĩa α thì có thể khẳng định chắc chắn hai biến độc lập.|0|Chưa đủ bằng chứng bác bỏ H₀ khác với chứng minh H₀.
2|1|Đâu là biến thứ bậc?|*Xếp loại yếu, khá, tốt|*Mức hài lòng từ rất thấp tới rất cao|Tên thành phố|Số tiền trong ví|Các mức có trật tự nhưng khoảng cách không nhất thiết bằng nhau.
2|3|Dãy có 9 số và giá trị lớn nhất chỉ xuất hiện một lần. Nếu chỉ tăng giá trị đó, đại lượng nào chắc chắn tăng?|*Mean|*Midrange|Median|Mode|Tổng tăng và cực đại tăng, vị trí giữa giữ nguyên.
2|4|Boxplot Tukey thể hiện trực tiếp những gì?|*Trung vị|*Khoảng từ Q1 đến Q3|Mọi giá trị riêng biệt trong hộp|Hệ số Pearson|Hộp và vạch giữa thể hiện các tứ phân vị.
2|5|Trong kiểm định độc lập χ², cần những đại lượng nào để tính tần số kỳ vọng E của một ô trong bảng chéo?|*Tổng hàng|*Tổng cột|*Tổng số quan sát|Độ lệch chuẩn của mã lớp|E bằng tích hai tổng biên chia N.
3|1|Xóa mọi dòng có giá trị thiếu có thể làm lệch phân bố mẫu.|1|Nhóm thường xuyên bị thiếu có thể bị loại nhiều hơn.
3|1|Làm mịn theo biên thùng thay mọi giá trị bằng trung bình thùng.|0|Mỗi giá trị được đưa về biên gần nhất.
3|2|Hai thùng đồng độ sâu có thể có độ rộng khác nhau.|1|Mục tiêu là cân bằng số phần tử.
3|3|Dùng min và max của tập huấn luyện để chuẩn hóa về đoạn [0 ; 1] luôn đưa cả các giá trị kiểm tra vào đoạn này, dù không cắt ngưỡng.|0|Giá trị ngoài miền huấn luyện có thể vượt khoảng chuẩn hóa.
3|3|Z-score dương khi x lớn hơn trung bình và độ lệch chuẩn dương.|1|Tử và mẫu đều dương.
3|4|PCA luôn chọn một tập con các cột ban đầu.|0|PCA tạo các hướng mới là tổ hợp tuyến tính.
3|5|Chọn ngẫu nhiên một số lớp học và khảo sát tất cả sinh viên trong lớp đã chọn là lấy mẫu cụm.|1|Đơn vị được chọn ban đầu là cả lớp.
3|1|Với thu nhập bị lệch phải, trước khi điền khuyết nên cân nhắc gì?|*Nguyên nhân thiếu|*Trung vị theo nhóm phù hợp|Mặc định thay mọi ô bằng 0|Tính tham số từ cả tập kiểm tra|Trung vị bền vững hơn mean trước số cực lớn.
3|2|Việc nào thuộc tích hợp dữ liệu?|*Đổi về cùng đơn vị|*Ghép mã cùng thực thể|*Phát hiện bản ghi trùng giữa hai nguồn|Cập nhật trọng số mạng nơ-ron|Cần giải quyết khác biệt giữa các nguồn.
3|3|Một cột gồm nhiều giá trị bằng nhau. Nếu áp dụng trực tiếp công thức, phép biến đổi nào dẫn tới chia cho 0?|*Z-score|*Min–max|Chia cho 10³|Nhân với 2|Cột hằng có σ và khoảng biến thiên bằng 0.
3|5|Cách nào có chọn mẫu ngẫu nhiên theo thiết kế?|*Rút thăm đều từ danh sách|*Rút ngẫu nhiên trong từng tầng|Hỏi người đầu tiên gặp|Nhờ người quen giới thiệu|Hai cách đầu quy định cơ chế ngẫu nhiên.
4|1|Confidence của A → B luôn bằng confidence của B → A.|0|Hai hướng có thể có mẫu số khác nhau.
4|2|Nếu bộ ba ABC phổ biến thì AC cũng phổ biến với cùng minsup.|1|Mọi giao dịch chứa bộ ba đều chứa AC.
4|2|Chỉ cần cả ba cặp AB, AC, BC phổ biến là ABC chắc chắn phổ biến.|0|Các cặp có thể xuất hiện trong các đơn khác nhau.
4|4|Một luật có lift nhỏ hơn 1 vẫn có thể có confidence trên 80%.|1|Chẳng hạn confidence 85% trong khi vế phải có support 90%.
4|1|Đã biết số đơn chứa A, số đơn chứa B và số đơn chứa cả A lẫn B. Cần biết thêm gì để tính support tương đối của luật A → B?|*Tổng số giao dịch|Số mục khác nhau|Giá bán từng mặt hàng|Thứ tự quét|Support của luật là số giao dịch chứa AB chia N.
4|3|Với FP-tree, thao tác nào phù hợp?|*Bỏ mục không phổ biến|*Thống nhất thứ tự mục|*Chia sẻ đường tiền tố|Dùng mỗi mục một thứ tự tùy giao dịch|Thứ tự chung giúp tăng khả năng nén.
5|1|Nhân một vector khác 0 với số dương giữ nguyên cosine với vector còn lại khác 0.|1|Hệ số tỉ lệ triệt tiêu khi chuẩn hóa độ dài.
5|2|Single linkage có thể tạo cụm kéo dài nhờ chuỗi các điểm gần nhau.|1|Chỉ cặp gần nhất quyết định khoảng cách hai cụm.
5|2|Average linkage luôn là khoảng cách giữa hai tâm.|0|Trung bình khoảng cách cặp chéo khác khoảng cách giữa các trung bình.
5|3|K-means có thể hội tụ tới kết quả khác nhau do khởi tạo.|1|Thuật toán có thể dừng tại các cực tiểu cục bộ khác nhau.
5|4|Điểm biên của DBSCAN tự mở rộng cụm như một điểm lõi.|0|Điểm biên không đạt ngưỡng mật độ để tự mở rộng.
5|5|Silhouette âm khi khoảng cách trung bình nội cụm lớn hơn khoảng cách trung bình đến cụm khác gần nhất.|1|Khi a lớn hơn b thì tử b − a âm.
5|5|Khi tính silhouette cho điểm x trong cụm có n ≥ 2 điểm, ta tính a(x) bằng cách cộng khoảng cách từ x đến cả n điểm, kể cả x, rồi chia cho n.|0|Chỉ lấy khoảng cách đến n − 1 điểm còn lại cùng cụm và chia cho n − 1.
5|1|Độ đo nào bằng 0 với hai vector giống nhau, khác 0?|*Khoảng cách Euclid|*Khoảng cách Manhattan|Độ tương tự cosine|*Khoảng cách cosine|Cosine similarity bằng 1, khoảng cách cosine bằng 0.
5|2|Trong phân cụm gộp dần, thao tác nào đúng?|*Khởi đầu mỗi điểm một cụm|*Cập nhật độ gần sau khi ghép|Luôn chia đôi cụm lớn nhất|Bắt buộc biết nhãn thật|Hai cụm gần nhất được gộp theo tiêu chí đã chọn.
5|3|Yếu tố nào có thể ảnh hưởng mạnh tới K-means?|*Thang đo|*Điểm cực trị|*Tâm ban đầu|Tên cột khi giữ nguyên dữ liệu số|Ba yếu tố đầu tác động khoảng cách hoặc tâm.
5|4|DBSCAN chuẩn cần tham số nào?|*Bán kính ε|*MinPts|Số cụm k bắt buộc|Nhãn lớp cho từng điểm|Hai tham số quyết định mật độ cục bộ.
6|1|Cây có lỗi huấn luyện bằng 0 chắc chắn tổng quát hóa tốt.|0|Cây có thể ghi nhớ cả nhiễu.
6|2|Một phép chia theo ngưỡng số duy nhất không thể tách hai mẫu có cùng giá trị thuộc tính đó.|1|Hai mẫu đi theo cùng nhánh khi so với ngưỡng.
6|3|Gini của nút thuần bằng 1.|0|Một lớp có tỉ lệ 1 nên Gini bằng 1 − 1.
6|4|Entropy nhị phân đạt cực đại 1 bit khi mỗi lớp chiếm một nửa.|1|Cả hai số hạng đều bằng 0,5 bit.
6|3|Khi so sánh các phép chia của cùng một nút cha, những tiêu chí nào chọn được phép chia tốt nhất theo Gini?|*Giảm Gini lớn nhất|*Gini có trọng số sau chia nhỏ nhất|Luôn chọn nhiều nhánh nhất|Luôn chọn nhánh trái nhỏ nhất|Gini cha cố định nên tối đa mức giảm tương đương tối thiểu phần còn lại.
6|4|Phát biểu nào đúng về entropy?|*Dùng log₂ cho đơn vị bit|*Quy ước 0 log 0 bằng 0|Nút thuần có entropy âm|Entropy chỉ phụ thuộc số mẫu|Entropy phụ thuộc tỉ lệ các lớp.
7|1|Với đa lớp đơn nhãn, khi xét đủ các lớp, micro-F1 bằng accuracy.|1|Mỗi dự đoán sai tạo một FP và một FN, mỗi dự đoán đúng tạo một TP.
7|1|Trung bình cộng F1 của từng lớp (macro-F1) luôn bằng trung bình điều hòa của macro-precision và macro-recall.|0|Trung bình các tỉ số khác với tính tỉ số trên trung bình.
7|1|Khi tổng số mẫu thực sự dương (TP + FN) cố định và lớn hơn 0, tăng TP sẽ làm recall tăng.|1|Recall chia TP cho tổng dương thật khác 0.
7|2|Hậu cắt tỉa diễn ra trước khi xây cây.|0|Hậu cắt tỉa thay nhánh sau khi đã dựng cây.
7|3|Các đặc trưng trong Naïve Bayes được giả định độc lập khi biết lớp.|1|Đây là điều kiện để phân tích likelihood thành tích.
7|4|Tăng k của k-NN luôn làm độ chính xác kiểm tra tăng.|0|k quá lớn có thể xóa ranh giới địa phương.
7|5|Nhãn giả sai trong self-training có thể lan truyền qua các lần học.|1|Mô hình tiếp tục học từ nhãn do chính nó sinh.
7|1|Nếu chỉ biết TP và FN của lớp dương, với TP + FN > 0, ta tính được những chỉ số nào?|*Recall|*TPR|Precision|Accuracy|Recall và TPR cùng bằng TP / (TP + FN).
7|3|Để xử lý tích xác suất rất nhỏ khi so sánh lớp, có thể làm gì?|*Cộng log xác suất dương|*Dùng log tiên nghiệm cộng các log likelihood dương|Bỏ mọi tiên nghiệm|Cộng trực tiếp các xác suất thay tích|Log bảo toàn thứ tự và biến tích thành tổng.
7|4|Nhận xét nào đúng về SVM?|*Biên mềm cho phép vi phạm|*Kernel có thể hỗ trợ biên phi tuyến|Luôn phân loại bằng bỏ phiếu k láng giềng|Bắt buộc dữ liệu tách tuyến tính hoàn hảo|SVM tối ưu biên với các biến thể cho dữ liệu phức tạp.
7|5|Kỹ thuật nào có thể dùng dữ liệu chưa nhãn để hỗ trợ phân lớp?|*Co-training|*Self-training|*S3VM|Chỉ tính accuracy của tập kiểm tra|Ba phương pháp đầu khai thác thêm cấu trúc hoặc nhãn giả.
8|1|Một perceptron tuyến tính đơn lẻ giải được XOR chuẩn.|0|Hai lớp XOR không tách được bằng một đường thẳng.
8|2|Ghép nhiều lớp affine mà không có phi tuyến vẫn cho một ánh xạ affine.|1|Phép hợp hai ánh xạ affine vẫn là affine.
8|3|Max pooling lấy trung bình các giá trị trong cửa sổ.|0|Max pooling chọn cực đại.
8|5|Trong self-attention, query, key và value có thể được tạo từ cùng một chuỗi.|1|Ba phép chiếu dùng cùng nguồn đầu vào.
9|4|Theo đúng thứ tự từ vựng [học, máy, cụm], hai văn bản “máy học học” và “học máy học” đều cho BoW đếm từ (1, 2, 0).|0|Đếm theo thứ tự từ vựng cho (2, 1, 0) ở cả hai. BoW unigram bỏ thứ tự của các token trong văn bản.
9|4|Khi không làm trơn, IDF của từ có mặt trong mọi văn bản là 0.|1|N bằng DF nên log(N/DF) bằng 0.
10|2|Một sản phẩm mới chưa có tương tác có thể gây khởi đầu lạnh cho lọc cộng tác.|1|Có ít dữ liệu để suy ra sự tương tự theo hành vi.
10|5|Đảo thứ tự trong cùng danh sách Top-K luôn làm Precision@K thay đổi.|0|Số mục liên quan trong tập K không đổi.
`.trim().split('\n')
for(const line of newQuestions){
 const [lesson,topic,title,...rest]=line.split('|'),why=rest.pop(),tf=rest.length===1
 const opts=tf?['Đúng','Sai']:rest.map(s=>s.replace(/^\*/,''))
 const ans=tf?[rest[0]==='1'?0:1]:rest.flatMap((s,i)=>s.startsWith('*')?[i]:[])
 qs.push({id:qs.length,l:+lesson-1,topics:[+topic-1],num:false,tf,title,opts,ans,why})
}
const legacy=qs.filter(q=>q.num)
const calcStart=qs.length
qs.push(...generate(1))
const bank=qs.filter(q=>!q.num||q.group)
for(const m of lessons)m.qs=bank.filter(q=>q.l===m.id)
