# CS188 (Spring 2025) — Machine Learning 1–2–3 Presentation Kit

> Thư mục dự án: `C:\Users\THUC\.gemini\antigravity\scratch\cs188-sp25-ml123-presentation\`  
> Trình chiếu trực tuyến (GitHub Pages): `https://pnthuc.github.io/cs188-sp25-ml123-presentation/`  
> Nhóm thực hiện: Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228)  
> Nội dung: UC Berkeley CS188 Spring 2025 — Lecture 20 (Naïve Bayes), Lecture 21 (Perceptrons & Logistic Regression), Lecture 22 (Optimization & Neural Networks).  
> Phong cách: Slidev Light Cobalt & Paper Monograph (`#F5F2E8`, `#1F2BE0`), **30 slide** luân phiên ping-pong giữa Thiện và Thức (tối đa 2 slide solo liên tiếp), hỗ trợ Dual-Track Pacing (`45p` / `73p`), kèm 5 mô phỏng Vue 3 tương tác trực tiếp và 3 chặng `ClassroomQuiz`.

---

## 1. Cấu Trúc Thư Mục & Danh Mục Tài Liệu (Master Index)

### Tài liệu chuyên môn & Kịch bản (`docs/`)
| Tập tin | Nội dung chính |
| :--- | :--- |
| `docs/00-kien-thuc-nen-tang-truoc-ml.md` | Nền tảng trước ML (CS188 Lec 1–19: Bayes' Nets, Xác suất, Đạo hàm, Tối ưu hóa) giúp chuyển mạch mượt mà sang Lec 20. |
| `docs/01-lec20-ml1-naive-bayes-chi-tiet.md` | Chi tiết Lec 20: Classification, Naïve Bayes, Bag-of-Words, MLE, Laplace Smoothing ($P_{\text{LAP},k}$), Overfitting & Tuning. |
| `docs/02-lec21-ml2-perceptrons-chi-tiet.md` | Chi tiết Lec 21: Linear Classifiers, Binary & Multiclass Perceptron, Separability, XOR failure, Logistic Regression (Sigmoid/Softmax). |
| `docs/03-lec22-ml3-neural-networks-chi-tiet.md` | Chi tiết Lec 22: Gradient Ascent/Descent, Learning Rate $\alpha$, SGD/Mini-Batch, MLP giải XOR, Universal Approximation & Backprop Chain Rule. |
| `docs/04-de-xuat-huong-slide-va-kich-ban-thuyet-trinh.md` | Đề xuất 4 hướng làm slide, Sườn xương sống câu chuyện 1 trang, Bảng thời lượng (`45p` vs `73p`) và Kịch bản song ca **30 slides ping-pong** đồng bộ 1-1 với Slidev & PPTX. |
| `docs/05-cam-nang-game-tuong-tac-va-quiz-lop-hoc.md` | Playbook 4 Mini-Game lớp học (đạo cụ tối giản) + 8 câu hỏi Interactive Quiz kèm đáp án & giải thích 1 câu. |

### Bộ Slidev Light Monograph & Mô phỏng Vue 3 (Root & `components/`)
| Tập tin | Mô tả |
| :--- | :--- |
| `slides.md` | Nguồn **30 slide** Slidev (`colorSchema: light`, `canvasWidth: 1120`, KaTeX, bảng ledger, speaker notes `45p | 73p` và câu chuyển mic). |
| `styles/index.css` | Giao diện Light Cobalt & Paper Monograph (`#F5F2E8`, lưới 36px, `0px` radius, `Newsreader`, `Plus Jakarta Sans`, `IBM Plex Mono`). |
| `slide-top.vue` & `global-top.vue` | Khung tiêu đề tối giản, đồng hồ bấm giờ `45p / 73p` và thanh nhảy nhanh `Mô phỏng: 1 2 3 4A 4B` tới các slide `10, 15, 22, 26, 28`. |
| `components/NaiveBayesDemo.vue` | Mô phỏng 1 (Slide 10): Bộ lọc Spam Naïve Bayes & Laplace Smoothing (`k`), thử nghiệm bẫy xác suất `k = 0` với từ `"hcmus"`. |
| `components/PerceptronDemo.vue` | Mô phỏng 2 (Slide 15): Huấn luyện Perceptron 2D từng bước, quan sát siêu phẳng, vector $w$, dữ liệu nhiễu và bài toán XOR. |
| `components/GradientDescentDemo.vue` | Mô phỏng 3 (Slide 22): Hạ gradient trên hàm lồi và không lồi với các tốc độ học $\alpha \in \{0.02, 0.18, 1.05\}$. |
| `components/NeuralXorDemo.vue` | Mô phỏng 4A (Slide 26): Mạng nơ-ron 2 tầng giải XOR với không gian ẩn $(h_1, h_2)$ và chế độ `Tuyến tính` minh họa sự sụp đổ khi thiếu phi tuyến. |
| `components/BackpropDemo.vue` | Mô phỏng 4B (Slide 28): Đồ thị tính toán 5 nút với lượt `Forward` và `Backward (Chain Rule)` cập nhật trọng số. |
| `components/ClassroomQuiz.vue` | Thẻ trắc nghiệm tương tác tại lớp tích hợp ở các slide `11` (`act1`), `19` (`act2`) và `30` (`act3`). |

### Bộ PowerPoint Dự Phòng (`presentation/` & `public/`)
| Tập tin | Mô tả |
| :--- | :--- |
| `presentation/CS188-Sp25-ML123-Thien-Thuc.pptx` | Bản PowerPoint 16:9 Light Paper & Cobalt đồng bộ 30 slide (kèm Speaker Notes mốc giờ `45p | 73p` và câu chuyển mic). |
| `public/CS188-Sp25-ML123-Thien-Thuc.pptx` | Bản sao phát hành trực tiếp trên trang Slidev để tải về. |
| `presentation/generate_pptx.py` | Script Python (`matplotlib` + `numpy` + `python-pptx`) tạo biểu đồ và file `.pptx`. |

---

## 2. Hướng Dẫn Chạy Nhanh (Quick-Launch)

### Cách 1: Trình chiếu Slidev Tương Tác (Khuyên dùng)
- Mở trực tiếp bản triển khai GitHub Pages tại `https://pnthuc.github.io/cs188-sp25-ml123-presentation/`, hoặc chạy cục bộ bằng Windows PowerShell:
  ```powershell
  pnpm.cmd run dev
  ```
- Các đường dẫn và phím tắt hữu ích trong Slidev:
  - `/#/presenter/1`: Chế độ Presenter View (xem Speaker Notes, đồng hồ và slide kế tiếp).
  - `/#/overview`: Xem lưới toàn bộ 30 slide.
  - Phím **`C`**: Bật/tắt bảng vẽ tay (Drawing) trực tiếp lên slide.
  - Thanh góc dưới phải: Bấm **Stopwatch** để chạy/tạm dừng, chuyển chế độ `45p / 73p`, hoặc nhảy nhanh tới 5 mô phỏng (`1 2 3 4A 4B`).
- Build tĩnh kiểm tra trước khi xuất bản:
  ```powershell
  pnpm.cmd exec slidev build --base /cs188-sp25-ml123-presentation/ --out dist
  ```

### Cách 2: Trình chiếu bằng PowerPoint (Dự phòng)
- Mở `presentation/CS188-Sp25-ML123-Thien-Thuc.pptx` bằng Microsoft PowerPoint (khuyên dùng **Presenter View** để đọc Speaker Notes kèm mốc giờ `45p | 73p`).

---

## 3. Lộ Trình Tập Dượt 5 Bước Cho Thiện & Thức Trước Ngày Báo Cáo

1. **Bước 1 — Thống nhất Xương Sống Câu Chuyện (30 phút):**  
   Đọc Phần B trong `docs/04-de-xuat-huong-slide-va-kich-ban-thuyet-trinh.md` để nắm chắc 3 cầu nối nhân quả (*Bài 1–19 → Naïve Bayes → Perceptron & Logistic Regression → Optimization & Neural Networks*).
2. **Bước 2 — Tập Nhịp Song Ca Ping-Pong 30 Slides (45 phút):**  
   Đọc Phần C trong `docs/04` để khớp đúng lượt trình bày luân phiên trên 30 slide (tối đa 2 slide solo liên tiếp) và các câu chuyển mic giữa Thiện và Thức.
3. **Bước 3 — Làm Chủ 5 Mô Phỏng Vue 3 Trên Slidev (30 phút):**  
   Chạy `pnpm.cmd run dev` và thử lần lượt `NaiveBayesDemo` (Slide 10), `PerceptronDemo` (Slide 15), `GradientDescentDemo` (Slide 22), `NeuralXorDemo` (Slide 26) và `BackpropDemo` (Slide 28).
4. **Bước 4 — Tập Dợt Hoạt Động Lớp Học & Bấm Giờ `45p / 73p` (45 phút):**  
   Đọc `docs/05-cam-nang-game-tuong-tac-va-quiz-lop-hoc.md`, chuẩn bị sợi dây 3m cho trò chơi XOR và chạy tổng duyệt một lượt theo đồng hồ trên Slidev ở chế độ `45p` hoặc `73p`.
5. **Bước 5 — Kiểm Tra Kỹ Thuật Tại Giảng Đường (10 phút trước giờ báo cáo):**  
   Kiểm tra kết nối mạng/máy chiếu, mở sẵn Slidev ở chế độ toàn màn hình (`F11`) và giữ `presentation/CS188-Sp25-ML123-Thien-Thuc.pptx` ở nền dự phòng.
