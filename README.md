# CS188 (Spring 2025) — Machine Learning 1–2–3 Presentation Kit

> **Xem trực tiếp Slidev Web Deck (GitHub Pages):** https://pnthuc.github.io/cs188-sp25-ml123-presentation/  
> **Presenter View (Ghi chú & Đồng hồ):** https://pnthuc.github.io/cs188-sp25-ml123-presentation/#/presenter/1  
> **Slide Overview Grid:** https://pnthuc.github.io/cs188-sp25-ml123-presentation/#/overview  
> **Legacy Zero-Install HTML5 Deck:** https://pnthuc.github.io/cs188-sp25-ml123-presentation/presentation/  
> **Nhóm thực hiện:** **Tống Phúc Thiện (24120141)** & **Phan Ngọc Thức (24120228)**  
> **Nội dung:** UC Berkeley CS188 Spring 2025 — **Lecture 20** (Naïve Bayes), **Lecture 21** (Perceptrons & Logistic Regression), **Lecture 22** (Optimization & Neural Networks).  
> **Phong cách:** Kể chuyện xuyên suốt **28 slide** chia làm 3 hồi (*"Hành Trình Dạy Máy Biết Học: Từ Nhà Thống Kê Ngây Thơ Đến Bộ Não Nơ-ron"*), song ca **ping-pong đều 2 người** (**12 slide Thiện + 12 slide Thức + 4 slide Cả hai**, tối đa 2 slide solo liên tiếp), hỗ trợ **Dual-Track Pacing (`45p` chuẩn / `73p` đầy đủ)**, kèm **4 Demo tương tác sống** và **4 Mini-Game + 8 Quiz lớp học**.

---

## 1. Cấu Trúc Thư Mục & Danh Mục Tài Liệu (Master Index)

### Tài liệu chuyên môn & Kịch bản (`docs/`)
| Tập tin | Nội dung chính |
| :--- | :--- |
| `docs/00-kien-thuc-nen-tang-truoc-ml.md` | Nền tảng trước ML (CS188 Lec 1–19: Bayes' Nets, Xác suất, Đạo hàm, Tối ưu hóa) giúp chuyển mạch mượt mà sang Lec 20. |
| `docs/01-lec20-ml1-naive-bayes-chi-tiet.md` | Chi tiết Lec 20: Classification, Naïve Bayes, Bag-of-Words, MLE, Laplace Smoothing ($P_{\text{LAP},k}$), Overfitting & Tuning. |
| `docs/02-lec21-ml2-perceptrons-chi-tiet.md` | Chi tiết Lec 21: Linear Classifiers, Binary & Multiclass Perceptron, Separability, XOR failure, Logistic Regression (Sigmoid/Softmax). |
| `docs/03-lec22-ml3-neural-networks-chi-tiet.md` | Chi tiết Lec 22: Gradient Ascent/Descent, Learning Rate $\alpha$, SGD/Mini-Batch, MLP giải XOR, Universal Approximation & Backprop Chain Rule. |
| `docs/04-de-xuat-huong-slide-va-kich-ban-thuyet-trinh.md` | Đề xuất 4 hướng làm slide, Sườn xương sống câu chuyện 1 trang, Bảng thời lượng (`45p` vs `73p`) và Kịch bản song ca **28 slides ping-pong** đồng bộ 1-1 với Web/PPTX. |
| `docs/05-cam-nang-game-tuong-tac-va-quiz-lop-hoc.md` | Playbook 4 Mini-Game lớp học (đạo cụ tối giản) + 8 câu hỏi Interactive Quiz / Kahoot kèm đáp án & giải thích 1 câu. |

### Bộ Slide Chính Thức (Slidev + Vue 3 SFCs)
| Tập tin | Mô tả |
| :--- | :--- |
| `slides.md` | **Slidev Deck 28 slide** với KaTeX, Mermaid, `v-clicks`, Presenter Notes (`<!-- ... -->`) và lịch ping-pong 12–12–4 (`45p \| 73p`). |
| `components/` | 6 Vue 3 SFCs (`NaiveBayesDemo.vue`, `PerceptronDemo.vue`, `GradientDescentDemo.vue`, `NeuralXorDemo.vue`, `BackpropDemo.vue`, `ClassroomQuiz.vue`). |
| `global-top.vue`, `slide-top.vue` | Thanh **Live Stopwatch (`45p/73p`) + Demo Jump (`NB/Perc/GD/XOR/BP`)** và badge `act / presenter / timing`. |
| `styles/index.css` | Giao diện UC Berkeley Dark Editorial (`#070d19`, `#fdb515`, `#38bdf8`, `Be Vietnam Pro` + `JetBrains Mono`). |
| `public/CS188-Sp25-ML123-Thien-Thuc.pptx` | Bản PowerPoint 16:9 tải trực tiếp ngay từ trang bìa Slidev. |

### Bộ Slide & Demo Dự Phòng (`presentation/`)
| Tập tin | Mô tả |
| :--- | :--- |
| `presentation/index.html` | **Web Slide Deck tương tác HTML5** (mở trực tiếp bằng Chrome/Edge, không cần cài đặt hay build), tích hợp **Live Stopwatch & nút chuyển chế độ `45p / 73p`**. |
| `presentation/styles.css` | Giao diện Dark Navy & Gold chuẩn UC Berkeley, responsive, drawer Speaker Notes (`S`), modal Slide Grid (`G`), và đồng hồ bấm giờ trực tiếp. |
| `presentation/app.js` | Logic điều hướng 28 slide ping-pong, Quiz popup, đồng hồ `45p / 73p`, và **4 Live ML Demos** (Laplace `k`, 2D Perceptron, Gradient Descent `α`, MLP XOR + Backprop). |
| `presentation/CS188-Sp25-ML123-Thien-Thuc.pptx` | **PowerPoint 16:9 chỉnh sửa được** (28 slide đồng bộ 1-1, biểu đồ độ phân giải cao, nhãn `[Thiện]`/`[Thức]`, mốc giờ `45p | 73p` và câu chuyển mic trong Speaker Notes). |
| `presentation/generate_pptx.py` | Script Python (`matplotlib` + `numpy` + `python-pptx`) để tái tạo biểu đồ và file `.pptx` nếu cần chỉnh sửa hàng loạt. |
| `presentation/assets/` | Các hình vẽ, biểu đồ minh họa độ phân giải cao dùng cho `.pptx`. |

### Tài liệu gốc (`raw_materials/`)
- Chứa các file PDF bài giảng gốc CS188 Spring 2025 (`cs188-sp25-lec20.pdf`, `lec21.pdf`, `lec22.pdf`, các bài giảng nền tảng và ghi chú liên quan) dùng để đối chiếu 100% công thức và ví dụ.

---

## 2. Hướng Dẫn Chạy Nhanh (Quick-Launch)

### Cách 1: Trình chiếu Slidev Web Deck (Khuyên dùng)
1. Mở trực tiếp [Slidev GitHub Pages](https://pnthuc.github.io/cs188-sp25-ml123-presentation/) hoặc chạy local bằng Windows PowerShell:
   ```powershell
   pnpm.cmd install
   pnpm.cmd run dev
   ```
2. Build bản tĩnh SPA:
   ```powershell
   pnpm.cmd exec slidev build --base /cs188-sp25-ml123-presentation/ --out dist
   ```
3. Phím tắt & URL hữu ích khi trình chiếu Slidev:
   - **`→`** / **`Space`** / **`←`**: Chuyển slide / kích hoạt `v-clicks`.
   - **`P`** hoặc **`/#/presenter/1`**: Mở **Presenter View** (xem ghi chú, mốc giờ `⏱ 45p | 73p`, câu chuyển mic `👉 Chuyền mic`).
   - **`O`** hoặc **`/#/overview`**: Mở **Slide Overview Grid** để nhảy nhanh tới bất kỳ slide nào trong 28 slide.
   - **`C`**: Bật/tắt chế độ **Drawing (Vẽ trực tiếp lên slide)**.
   - **Thanh góc trên phải (`global-top.vue`)**: Nhảy nhanh tới 5 demo (`NB`, `Perc`, `GD`, `XOR`, `BP`) và bấm **Live Stopwatch (`45p / 73p`)**.

### Cách 2: Trình chiếu Web HTML5 Zero-Install (`presentation/index.html`)
1. Mở [Legacy HTML5 Deck](https://pnthuc.github.io/cs188-sp25-ml123-presentation/presentation/) hoặc mở file `presentation/index.html` trực tiếp bằng **Chrome / Edge**.
2. Phím tắt: **`S`** (Speaker Notes Drawer), **`G`** (Slide Grid), **`R`** (Reset đồng hồ).

### Cách 2: Trình chiếu / Chỉnh sửa bằng PowerPoint
- Mở `presentation/CS188-Sp25-ML123-Thien-Thuc.pptx` bằng Microsoft PowerPoint (khuyên dùng chế độ **Presenter View** để đọc Speaker Notes kèm mốc giờ `45p | 73p` ở dưới mỗi slide).
- Nên giữ sẵn file `.pptx` mở ở cửa sổ phụ làm phương án dự phòng tức thì.

---

## 3. Lộ Trình Tập Dượt 5 Bước Cho Thiện & Thức Trước Ngày Báo Cáo

1. **Bước 1 — Thống nhất Xương Sống Câu Chuyện (30 phút):**  
   Cả hai đọc nhanh Phần B trong `docs/04-de-xuat-huong-slide-va-kich-ban-thuyet-trinh.md` để thuộc lòng **3 Cầu Nối Cliffhanger** (*Lec 1–19 → Naive Bayes → Perceptron → Neural Networks*). Đảm bảo mọi công thức đều gắn liền với mạch chuyện *FIT-Shield AI*.
2. **Bước 2 — Tập Nhịp Song Ca Ping-Pong 28 Slides (45 phút):**  
   Đọc lướt Phần C trong `docs/04` để nắm chắc sơ đồ phân vai **12 Thiện + 12 Thức + 4 Cả hai** (không ai nói quá 2 slide solo liên tiếp). Tập dứt khoát các câu chuyển mic (`👉 Chuyền mic cho Thức / Thiện`).
3. **Bước 3 — Làm Chủ 4 Live Demos Trên Trình Duyệt (30 phút):**  
   Chạy thử `presentation/index.html`, bấm thành thạo cả 4 kịch bản demo:
   - *Demo 1 (Slide 9):* Bấm `k = 0` → thấy xác suất `"hcmus"` về `0.0000` → kéo `k = 1` giải cứu.
   - *Demo 2 (Slide 14):* Chạy Perceptron hội tụ → bấm `Dữ Liệu Nhiễu` để đường thẳng quay cuồng.
   - *Demo 3 (Slide 21):* Thử `α = 0.02` (bò), `0.18` (đẹp), `1.05` (nổ phân kỳ).
   - *Demo 4A & 4B (Slides 25–26):* Train XOR với `ReLU` → bấm `Tuyến tính` cho ranh giới sụp đổ; bấm `Forward ->` rồi `<- Backward` trên đồ thị Chain Rule.
4. **Bước 4 — Tập Dợt 4 Mini-Game & Bấm Giờ `45p / 73p` (45 phút):**  
   Đọc `docs/05-cam-nang-game-tuong-tac-va-quiz-lop-hoc.md`, chuẩn bị sẵn 1 sợi dây dài ~3m (hoặc thước dài) cho **Game 3 (XOR)** ở Slide 14 và 1 tờ giấy `ĐÁY LOSS` cho **Game 4** ở Slide 20. Bật **Live Stopwatch** trên `index.html` ở chế độ `45p` hoặc `73p` để tổng duyệt đúng tiến độ.
5. **Bước 5 — Kiểm Tra Kỹ Thuật Tại Giảng Đường (10 phút trước giờ G):**  
   Cắm máy chiếu kiểm tra độ phân giải, mở sẵn `presentation/index.html` (zoom 100%, `F11`) và mở sẵn `presentation/CS188-Sp25-ML123-Thien-Thuc.pptx` ở nền dự phòng. Chúc Thiện & Thức có một buổi thuyết trình bùng nổ!
