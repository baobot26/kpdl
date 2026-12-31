# Khai phá dữ liệu · Ôn thi cuối kỳ

[Mở trang ôn tập](https://baobot26.github.io/kpdl/) · [Xem slide bài giảng](https://baobot26.github.io/kpdl/#slides/01/1) · [Tải sổ công thức 4 mặt A4](https://baobot26.github.io/kpdl/output/pdf/kpdl-4-mat-a4.pdf)

Trang ôn tập cá nhân theo đề cương của giảng viên. Số câu, thời lượng và cách tính điểm thi thử là cấu hình luyện tập đề xuất.

## Cách học

- **Tổng quan** có 12 nhóm bài tính và 10 bài lý thuyết. Tự đánh dấu phần đã ôn, xem số câu đã chấm và tỉ lệ đúng theo kết quả gần nhất của từng câu.
- **Lý thuyết** gồm 47 chủ đề trong 10 bài, kèm trang tài liệu tham chiếu và 10 video ngắn có thuyết minh tiếng Việt.
- **Slides** mở 10 bộ bài giảng gồm 821 trang. Chọn bài ở đầu cửa sổ, chuyển trang bằng phím ←/→ hoặc vuốt ngang, phóng to bằng nút + và kéo để đọc. Mỗi bài nhớ trang xem gần nhất. Nút **Xem slide** ở phần lý thuyết và lời giải sẽ mở trang liên quan. Đóng bằng phím Esc hoặc nút × để quay lại.
- **Công thức** cho phép tìm theo tên tiếng Việt có dấu hoặc không dấu, tên tiếng Anh và ký hiệu. Ví dụ, `cov`, `covariance` và `hiep phuong sai` đều dẫn đến [Hiệp phương sai](https://baobot26.github.io/kpdl/?formula=covariance). Bản in tóm tắt các chủ đề chính trên 4 mặt A4.
- **Tra công thức** ngay dưới đề khi luyện tập để xem công thức và ý nghĩa các ký hiệu. Bạn có thể mở ví dụ trong sổ tay rồi quay lại, giữ nguyên số đã nhập. Thi thử hiện công thức trong lời giải sau khi nộp.
- **Tính toán** gồm 125 bài có thể đổi dữ liệu. Mỗi bài có hai gợi ý, cách giải từng bước và liên kết ôn lại. Giữ đủ độ chính xác khi tính trung gian. Với bài yêu cầu làm tròn 3 chữ số thập phân, trang chấp nhận sai số tuyệt đối 0,0005 và nhận cả dấu phẩy lẫn dấu chấm.
- **Trắc nghiệm** gồm 65 câu có một hoặc nhiều đáp án đúng và 50 câu Đúng/Sai. Cần chọn đúng và đủ.
- **Thi thử** mặc định 15 bài tính, 15 câu chọn đáp án và 10 câu Đúng/Sai. Trong 25 câu lý thuyết có 4 câu về Học sâu, NLP và Hệ gợi ý. Có thể chỉnh số câu mỗi phần, thời gian và hệ số điểm. Điểm trên 10 bằng 10 lần tổng trọng số câu đúng chia tổng trọng số của đề.
- **Đã lưu** giữ bộ số của từng bài đã lưu. Khi làm lại câu sai, trang cũng khôi phục bộ số đã chấm. 38 câu điền số cố định của bản đầu nằm trong phạm vi bổ sung, ngoài 240 câu chính.

## Tra cứu và chia sẻ slide

Tìm từ khóa có dấu hoặc không dấu trong bài đang xem hoặc cả 10 bài. Tìm kiếm dựa trên văn bản trích xuất từ PDF nên có thể bỏ sót chữ trong ảnh và ký hiệu toán học. Chọn **Mở PDF** để đọc tài liệu gốc. Số trang theo thứ tự trong tệp PDF, có thể khác số in trên slide.

Nút sao chép liên kết giữ cả bài và trang đang mở. Ví dụ, [Spearman](https://baobot26.github.io/kpdl/#slides/02/94) mở trang 94 của bài 02, còn [Silhouette](https://baobot26.github.io/kpdl/#slides/05/74) mở trang 74 của bài 05.

## Sử dụng ngoại tuyến

Tải toàn bộ kho về cùng một thư mục và mở `index.html` bằng trình duyệt. Giữ nguyên các tệp JavaScript, CSS và thư mục `vendor/`, `slides/`, `videos/`, `output/`. Trang chạy trực tiếp từ tệp, không cần máy chủ hay cài đặt thư viện.

Tiến độ được lưu trong `localStorage` của trình duyệt. Bản cục bộ và bản GitHub Pages lưu riêng. Tải lại trang sẽ mất lượt làm bài đang mở. Khi chọn thời gian thi, giữ trang mở để đồng hồ tự nộp bài.

## Cấu trúc mã nguồn

- `index.html` chứa nội dung gốc, giao diện lý thuyết và video.
- `slides.js` và `slides.css` điều khiển trình xem. Thư mục `slides/` chứa 10 PDF công khai, ảnh WebP của từng trang và chỉ mục tìm kiếm chỉ nạp khi mở trình xem.
- `calculations.js` tạo dữ liệu, đề, hình minh họa và lời giải. `questions.js` bổ sung câu lý thuyết và ghép ngân hàng chính.
- `math.js` chứa các biểu thức LaTeX dùng chung. `vendor/katex/` gồm KaTeX 0.19.6, CSS dùng phông WOFF2 và giấy phép MIT.
- `reference.js` cung cấp nội dung tra cứu và bản in. Khi sửa, xuất lại `output/pdf/kpdl-4-mat-a4.pdf` từ chế độ in A4 của trang.
- `review.js` và `quiz.js` điều khiển điều hướng, luyện tập, thi thử và lưu tiến độ. `review.css` bổ sung bố cục đáp ứng và kiểu in.

GitHub Pages xuất bản từ thư mục gốc nhánh `main`. Trang công khai và có khai báo `noindex,nofollow` để hạn chế lập chỉ mục.
