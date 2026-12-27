# CS188 · Lecture 22 · Báo cáo v5

Bản đối chiếu là fe80351 và CS188-Hoc-may-Thien-Thuc-v4.pdf. Phạm vi sửa gồm trang 34–57. Giữ 57 trang, thông tin sinh viên, màu sắc và tỉ lệ 16:9. [PDF v5](docs/CS188-Hoc-may-Thien-Thuc-v5.pdf)

## Thay đổi theo trang

| Trang | Bản v4 | Bản v5 và lý do |
|---|---|---|
| 34 | Nhắc lại mục tiêu | Nối MLE với hai câu hỏi tìm tham số và mở rộng khả năng biểu diễn. |
| 35–37 | Tính bước đầu tiên cho ba thư | Gọi đúng tên độ lệch, giữ số liệu, giải thích cả hai dấu đạo hàm và điểm dừng. Phân biệt siêu tham số α với tham số b. |
| 38 | Thử ba tốc độ học | Giữ demo, thêm giới hạn của hướng tăng cục bộ. Notes phân biệt tính lõm, nghiệm hữu hạn, tính duy nhất và hội tụ. |
| 39–41 | Thêm nhóm người gửi đã lưu | Chỉ ra nhóm nào chịu tác động của từng biến. Hình đồng mức minh họa nguyên lý theo chuẩn Euclid, không phải đường mức thực nghiệm. Tại gốc gradient tổng là (−0,5 và 0), cập nhật đồng thời cho p₁ ≈ 0,378 và p₀ = 0,5. |
| 42–43 | Đổi từ tổng sang trung bình và gọi chung là SGD | Nêu hệ số 1/N trên cùng tập và 1/｜J｜ trên một nhóm. Phân biệt ascent với descent trên loss âm trong notes. Tách khó khăn khi tối ưu khỏi giới hạn mô hình. |
| 44–45 | Biên tuyến tính, hai đường chéo | Nêu tính đơn điệu của sigmoid, điều kiện trọng số khác vector 0, điểm giao hai đoạn cùng lớp và lý do đổi đặc trưng. |
| 46–47 | Sơ đồ mạng, phép thế | Thêm nhãn trọng số và độ lệch, giải thích affine trước khi gộp hai tầng, chỉ ra trọng số và độ lệch tương đương. |
| 48–49 | Bảng hàm và hình sau ánh xạ | Vẽ ba hàm từ công thức. Đặt hai không gian cạnh nhau, giữ bảng bốn mẫu, thêm z và p. Phân biệt nghiệm dựng tay với nghiệm từ dữ liệu. |
| 50–51 | Đưa nhanh công thức đạo hàm | Đếm 9 tham số. Theo dõi a qua t, h, z, p đến s. Giải thích q theo y và chứng minh y−p theo hai trường hợp trong notes. Dấu dương áp dụng cho một mẫu khi các tham số khác cố định. |
| 52 | Danh sách ba bước | Sơ đồ vòng lặp có mũi tên trở lại. Tách tính gradient bằng lan truyền ngược khỏi bước thay đổi tham số. |
| 53–54 | Bảng cấu hình, chạy demo | Đặt hai hàm ẩn cạnh nhau. Đổi tên Tuyến tính thành Identity, dùng đơn vị bước, giữ khởi tạo. Ghi rõ khả năng biểu diễn khác kết quả tối ưu. |
| 55 | Gộp khả năng học và tổng quát hóa | Tách ba câu hỏi. Định lý xấp xỉ có điều kiện về miền, độ rộng, hàm ẩn và đầu ra. Bốn mẫu vét hết miền XOR nhị phân. |
| 56 | Bảng số liệu | Vẽ hai đường loss từ số liệu minh họa cũ. Validation tốt nhất ở epoch 3, hai lượt không cải thiện, dừng ở 5 và khôi phục bản lưu 3. Test chỉ dùng cuối cùng. |
| 57 | Quay lại xác suất email | Tổng kết bằng ba quyết định về tối ưu, biểu diễn và huấn luyện để dự đoán trên dữ liệu mới. |

## Tài liệu và mã nguồn

Đối chiếu bản PDF cs188-sp25-lec22.pdf trong Downloads, ngoài Git. Các trang 9–19 bao quát tối ưu và lấy mẫu, 20–27 học đặc trưng và huấn luyện, 28–31 khả năng xấp xỉ và demo, 32–35 quy tắc dây chuyền, vi phân tự động và tổng kết. Giữ ví dụ của nhóm. Không mở rộng sang thị giác máy tính từ trang 36. Không đối chiếu video.

- slides.md chứa nội dung và 24 bộ ghi chú trong phần presenter. Các phần giải thích mở rộng và câu hỏi phản biện không in lên slide.
- components/LectureFigure.vue bổ sung nhãn mạng. components/LearningPlots.vue vẽ đồ thị kích hoạt và loss. styles/berkeley.css giới hạn kiểu mới trong Lecture 22.
- components/XorLab.vue lấy kết quả từ xor.mjs. Phần toán được tách để xor.test.mjs kiểm tra trực tiếp, không thêm thư viện. Dùng sigmoid ổn định và log xác suất tính trực tiếp từ điểm số để tránh tràn hàm mũ. Cập nhật vector một lần sau khi lấy trung bình gradient.
- AscentLab.vue được giữ nguyên. Slide 40–41 là hình và phép tính tĩnh. Các component demo cũ không được gọi trong phần này.

## Kiểm thử

Chạy node xor.test.mjs với Node 24.20.0. Sai phân trung tâm bước 10⁻⁵ kiểm tra 9 tham số tại các bước 0, 1, 10, 50 cho hai hàm ẩn. Sai lệch tuyệt đối lớn nhất dưới 9 × 10⁻¹². Kiểm tra dấu và độ lớn bước với α = 1, tính hữu hạn trong 1.000 bước và log xác suất ở điểm ±1.000.

| Hàm ẩn sau 50 bước | p(00) | p(11) | p(01) | p(10) | Đúng | Log-likelihood trung bình |
|---|---|---|---|---|---|---|
| Identity | 0,496845 | 0,502638 | 0,499742 | 0,499742 | 1/4 | −0,693156 |
| Tanh | 0,093176 | 0,076289 | 0,858233 | 0,858233 | 4/4 | −0,120730 |

Cả hai dùng cùng chín tham số ban đầu và bốn mẫu. Với Identity, hai dự đoán sát ngưỡng từ phía dưới nên giao diện ghi nhỏ hơn 0,500. Đây là kết quả của lần chạy xác định này, không phải giới hạn accuracy của mọi khởi tạo.

Trên Edge qua Playwright, đổi hàm và đặt lại, chạy một bước, so sánh 5 lần 10 bước với 50 bước, lặp lại mỗi cấu hình. Kết quả trùng nhau. Với demo một biến, thử α bằng 0,1, 1 và 4, kiểm tra b và log-likelihood từ bước 0 đến 4 bằng công thức độc lập 2b − 3 ln(1 + exp(b)), rồi đặt lại. Đều đạt.

## Build, PDF và giới hạn

- Slidev 51.8.2 build với base /cs188-sp25-ml123-presentation/ thành công. git diff --check đạt. Nguồn trước trang 34 khớp từng byte với HEAD.
- Kiểm tra trang 34–57 ở 1120 × 630 và mô phỏng 844 × 390 ngang. Không phát hiện nội dung vượt khung hoặc lỗi KaTeX khi render. Đã xem ảnh tổng hợp của 24 trang PDF. Chưa thử máy chiếu hay điện thoại vật lý.
- Xuất bằng Edge từ Slidev cục bộ theo quy trình export57.py trong thư mục cha, đổi tên đích và tăng thời gian chờ. CS188-Hoc-may-Thien-Thuc-v5.pdf có 57 trang, 57 mục đánh dấu. Văn bản trích xuất trang 1–33 trùng v4. Giữ nguyên v4. PDF hiện sẵn nội dung bấm mở, trang 38 ở bước 3 và trang 54 là Tanh bước 50. Muốn thao tác cần chạy bản Slidev.
- Build báo thiếu thông số kích thước một số chữ tiếng Việt trong KaTeX. Console báo Failed to patch FloatingVue liên quan Popper, tái hiện cả trên trang GitHub Pages v4. Chưa thay thư viện dùng chung. Không thấy ảnh hưởng tới thao tác demo đã kiểm tra.
- Ngoài phạm vi chỉnh sửa, trang 32 có ghi chú nói mỗi nhóm đều có hai nhãn. Điều này đúng với ví dụ sáu thư của Lecture 22, nên khi nói cần chỉ rõ đây là dữ liệu sắp dùng.
