# Đề Xuất Hướng Làm Slide & Kịch Bản Thuyết Trình (30 Slides — Hai Khối Nối Tiếp)

> Chủ đề: Học Máy Cơ Bản — Naïve Bayes, Perceptron & Hồi quy Logistic, Tối ưu hóa & Mạng nơ-ron  
> Nhóm trình bày: Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228)  
> Mục tiêu cốt lõi: Biến ba chủ đề Naïve Bayes, Perceptrons & Logistic Regression, và Optimization & Neural Networks thành một mạch kể chuyện thống nhất, có thực nghiệm tương tác trực quan trên nền Slidev Light Cobalt Monograph và hoạt động lớp học rõ ràng.

---

## Phần A — Đề Xuất 4 Hướng Làm Slide (Slide-Making Directions)

Trước khi chốt bộ slide cuối cùng, nhóm có thể cân nhắc 4 hướng tiếp cận khác nhau dưới đây.

### Hướng 1 (Xương Sống Nội Dung): Ba Lần Vấp Ngã, Ba Lần Tiến Hóa (Hero's Journey 3 Phần)
- Ý tưởng trung tâm: Toàn bộ bài thuyết trình xoay quanh một bài toán xuyên suốt — xây dựng hệ thống phân loại thông minh (như lọc tin nhắn/email rác và nhận diện mẫu cho sinh viên FIT-HCMUS).
- Cấu trúc 3 phần:
  - Phần 1 (Mô hình Naïve Bayes): Học bằng cách đếm xác suất. Nhanh và đơn giản, nhưng vấp phải "Bẫy xác suất 0" khi gặp từ chưa từng thấy và giả định độc lập có điều kiện khá chặt.
  - Phần 2 (Perceptron & Hồi quy Logistic): Chuyển sang mô hình phân biệt (discriminative), vẽ trực tiếp siêu phẳng phân tách và cập nhật trọng số khi đoán sai. Tuy nhiên, đường thẳng đơn lẻ không hội tụ khi có nhiễu và bất khả thi trước bài toán XOR.
  - Phần 3 (Tối ưu hóa & Mạng nơ-ron): Dùng Hạ gradient (Gradient Descent) để tối ưu hóa liên tục, kết hợp nhiều tầng ẩn với hàm kích hoạt phi tuyến để giải XOR và tự học đặc trưng, huấn luyện qua quy tắc dây chuyền (Lan truyền ngược).

### Hướng 2: Phân Công Hai Khối Nối Tiếp (Người Phần Đầu — Người Phần Cuối)
- Ý tưởng trung tâm: Hai diễn giả trình bày liền mạch theo hai nửa độc lập, giữ nhịp mạch lạc mà không bị ngắt quãng:
  - Người Phần Đầu — Tống Phúc Thiện (Slides 1–16): Dẫn nhập bước chuyển sang học từ dữ liệu, trình bày trọn vẹn Mô hình sinh & Naïve Bayes, rồi mở đầu Bộ phân loại tuyến tính & Perceptron cho tới nút thắt bài toán XOR tại Slide 16.
  - Người Phần Cuối — Phan Ngọc Thức (Slides 17–30): Tiếp nhận đúng tại nút thắt của Perceptron, làm trơn ngưỡng cứng thành xác suất khả vi (Sigmoid/Softmax), trình bày Hạ gradient, Mạng nơ-ron giải XOR, Lan truyền ngược và tổng kết.
- Lưu ý linh hoạt: Vì trên mặt slide hoàn toàn không hiển thị tên người nói, hai thành viên có thể đổi nguyên khối (Phần Đầu 1–16 và Phần Cuối 17–30) cho nhau mà không cần sửa slide.

### Hướng 3: Lớp Học Là Hệ Thống Học Máy Trực Tiếp (Experiential / Game-Driven)
- Ý tưởng trung tâm: Kết hợp 4 hoạt động ngắn tại lớp (viết luật thủ công, tính nhẩm xác suất Naïve Bayes gặp số 0, căng sợi dây kiểm tra bài toán XOR, và mô phỏng bước nhảy Hạ gradient) cùng 3 chặng `ClassroomQuiz` tích hợp ngay trong slide.

### Hướng 4: Tài Liệu Tương Tác Phong Cách Monograph (Slidev Light Cobalt & Paper)
- Ý tưởng trung tâm: Sử dụng Slidev trên nền giấy sáng `#F5F2E8` với lưới tọa độ `#1F2BE0`, phông chữ học thuật `Newsreader` kết hợp `Plus Jakarta Sans` và `IBM Plex Mono`, trình bày công thức KaTeX rõ ràng và nhúng trực tiếp 5 mô phỏng Vue 3 (`NaiveBayesDemo`, `PerceptronDemo`, `GradientDescentDemo`, `NeuralXorDemo`, `BackpropDemo`) cùng 3 `ClassroomQuiz`.

### Bảng So Sánh 4 Hướng & Kiến Trúc Kết Hợp

| Tiêu chí | Hướng 1: Tiến hóa 3 phần | Hướng 2: Hai khối nối tiếp | Hướng 3: Hoạt động lớp học | Hướng 4: Slidev Light Monograph |
| :--- | :--- | :--- | :--- | :--- |
| Không khí | Mạch lạc, có tính liên kết nhân quả | Tập trung, liền mạch, không gián đoạn | Sôi nổi, tăng tương tác tại chỗ | Trang nhã, học thuật, dễ đọc |
| Công sức chuẩn bị | Trung bình | Thấp (chỉ cần đúng 1 điểm chuyển giao) | Thấp (đạo cụ tối giản) | Đã hoàn thiện sẵn trong Slidev |
| Độ cuốn hút | Cao, giải thích rõ lý do học từng công thức | Cao, mỗi người làm chủ trọn vẹn nửa bài | Cao nhờ lớp tham gia trực tiếp | Rất cao nhờ đồ thị và thực nghiệm sống |
| Thời lượng | 45–73 phút | 45–73 phút | 50–73 phút | 45–73 phút |

> Quyết định thiết kế: Bộ slide chính thức hợp nhất cả 4 hướng trên đúng 30 slide của Slidev Light Cobalt Monograph (`slides.md`), chia thành 2 khối nối tiếp (Slides 1–16 và Slides 17–30) với chế độ thời gian kép `45p | 73p` trong Presenter Mode.

---

## Phần B — Sườn Xương Sống Câu Chuyện 1 Trang (The Golden Spine)

```text
[Thế Giới Có Sẵn Mô Hình]
  Tìm kiếm, CSP, MDP, Mạng Bayes → Đã có sẵn hàm chuyển trạng thái hoặc bảng xác suất.
       │
       ▼  Cầu nối 1: Không thể viết luật thủ công cho hàng triệu biến thể dữ liệu thực tế.
       │
[Phần 1 — Naïve Bayes (Mô hình sinh)]
  • Học bằng ước lượng MLE (đếm tần suất): P(Y | X_1...X_n) ∝ P(Y) ∏ P(X_i | Y).
  • Ứng dụng phân loại văn bản (Bag-of-Words) và chữ số.
       │
       ▼  Cầu nối 2: Gặp từ mới gây ra tích xác suất bằng 0 (khắc phục bằng Laplace +k).
       │             Tuy nhiên, giả định độc lập quá chặt và mô hình sinh tốn công ước lượng P(X|Y).
       │
[Phần 2 — Perceptron & Hồi quy Logistic (Mô hình phân biệt)]
  • Học trực tiếp ranh giới tuyến tính w·f(x) + b = 0 bằng quy tắc sửa sai.
  • Nâng cấp sang xác suất mượt mà với Sigmoid / Softmax và mục tiêu MLE.
       │
       ▼  Cầu nối 3: Dữ liệu nhiễu khiến Perceptron không hội tụ; XOR bất khả thi với 1 đường thẳng;
       │             và Hồi quy Logistic cần thuật toán tối ưu liên tục để tìm w.
       │
[Phần 3 — Tối ưu hóa & Mạng nơ-ron]
  • Hạ gradient (Gradient Descent) & Mini-Batch SGD tìm trọng số tối ưu theo tốc độ học alpha.
  • Mạng nơ-ron nhiều tầng + hàm kích hoạt phi tuyến giải bài toán XOR và tự học đặc trưng.
  • Lan truyền ngược (Backpropagation) áp dụng quy tắc dây chuyền để tính đạo hàm hiệu quả.
```

---

## Phần C — Kịch Bản Hai Khối Nối Tiếp 30 Slides (Đồng Bộ 1-1 Với Slidev)

### Phân Công Tổng Thể & Bảng Thời Lượng Dual-Track

- **Người Phần Đầu — Tống Phúc Thiện (24120141): Slides 1–16** (`45p: 00:00–23:30` | `73p: 00:00–37:30`). Phụ trách Mở đầu & Đặt vấn đề (Slides 1–3), toàn bộ Phần 1: Mô hình sinh & Naïve Bayes (Slides 4–11, gồm Demo 1, Quiz 1, Hoạt động 1 & 2), và nửa đầu Phần 2: Siêu phẳng tuyến tính & Perceptron (Slides 12–16, gồm Binary/Multiclass Perceptron, Demo 2, Hoạt động 3 Dây XOR, khép lại tại Slide 16 với định lý hội tụ, ba hạn chế của Perceptron và bài toán XOR). Điểm chuyển giao duy nhất diễn ra ở cuối Slide 16.
- **Người Phần Cuối — Phan Ngọc Thức (24120228): Slides 17–30** (`45p: 23:30–45:00` | `73p: 37:30–73:00`). Mở Slide 17 bằng việc làm trơn ngưỡng cứng thành xác suất khả vi (Hàm Sigmoid & Hồi quy Logistic, Softmax đa lớp & MLE, Quiz 2 ở Slides 17–19), tiếp tục sang Tối ưu hóa Hạ gradient & SGD (Slides 20–22, gồm Hoạt động 4 & Demo 3), Mạng nơ-ron nhiều tầng giải XOR & Định lý Xấp xỉ Vạn năng (Slides 23–26, gồm Demo 4), Đồ thị tính toán, Lan truyền ngược & Học sâu hiện đại (Slides 27–29, gồm Demo 5), và Tổng kết bốn mô hình + Quiz 3 + Q&A (Slide 30).
- **Tính linh hoạt:** Vì trên mặt slide hoàn toàn không hiển thị tên người nói, hai thành viên có thể đổi nguyên khối (Phần Đầu 1–16 và Phần Cuối 17–30) cho nhau mà không cần sửa slide.
- **Công cụ hỗ trợ:** Mở `/#/presenter/1` (Presenter Mode) để theo dõi đồng hồ bấm giờ `45p / 73p` và ghi chú thoại riêng tư mà không làm rối màn hình chiếu.

| Khối | Slide | Nội dung chính | Bản 45 phút | Bản 73 phút |
| :--- | :--- | :--- | :--- | :--- |
| **Phần Đầu (Thiện)** | 1 – 3 | Trang bìa, bước chuyển sang học từ dữ liệu, tổng quan 3 giai đoạn | `00:00 – 04:30` | `00:00 – 07:00` |
| **Phần Đầu (Thiện)** | 4 – 11 | Phần 1: Mô hình sinh, Bag-of-Words, MLE, Laplace, Demo 1 & Quiz 1 | `04:30 – 15:30` | `07:00 – 25:00` |
| **Phần Đầu (Thiện)** | 12 – 16 | Nửa đầu Phần 2: Siêu phẳng, Binary/Multiclass Perceptron, Demo 2, Dây XOR, Hạn chế | `15:30 – 23:30` | `25:00 – 37:30` |
| **Phần Cuối (Thức)** | 17 – 19 | Nửa sau Phần 2: Hàm Sigmoid & Logistic, Softmax & MLE, Quiz 2 | `23:30 – 29:00` | `37:30 – 47:30` |
| **Phần Cuối (Thức)** | 20 – 22 | Phần 3 (Tối ưu hóa): Hạ gradient, tốc độ học alpha, SGD/Mini-Batch & Demo 3 | `29:00 – 34:00` | `47:30 – 56:00` |
| **Phần Cuối (Thức)** | 23 – 26 | Phần 3 (Mạng nơ-ron): Tầng ẩn giải XOR, Hàm kích hoạt, Xấp xỉ Vạn năng & Demo 4 | `34:00 – 40:30` | `56:00 – 66:00` |
| **Phần Cuối (Thức)** | 27 – 30 | Phần 3 (Backprop & Tổng kết): Quy tắc dây chuyền, Demo 5, Autodiff, So sánh & Quiz 3 | `40:30 – 45:00` | `66:00 – 73:00` |

---

### Kịch Bản Chi Tiết Từng Slide (Slide 1 → Slide 30)

#### KHỐI 1 — NGƯỜI PHẦN ĐẦU: TỐNG PHÚC THIỆN (Slides 1–16)

- **[Slide 1: Trang bìa]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 00:00-01:30 | 73p: 00:00-02:00`
  - Visual & Trigger: Trang bìa Light Cobalt Monograph, tên đề tài và hai thẻ thành viên Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228).
  - Spoken Script:
    - "Xin chào thầy/cô và các bạn. Hôm nay mình là Thiện, cùng với Thức, sẽ trình bày hành trình phát triển của các mô hình Học máy từ xác suất thống kê đến mạng nơ-ron nhân tạo. Mình sẽ phụ trách phần đầu từ bước chuyển tư duy sang học từ dữ liệu, mô hình Naïve Bayes đến Perceptron; sau đó Thức sẽ tiếp nối phần Hồi quy Logistic, Tối ưu hóa và Mạng nơ-ron."

- **[Slide 2: Từ mô hình cho sẵn sang học trực tiếp từ dữ liệu (+ Hoạt động 1)]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 01:30-03:00 | 73p: 02:00-05:00`
  - Visual & Trigger: Bảng đối chiếu `Khi quy luật môi trường đã biết trước` và `Khi tham số được ước lượng từ dữ liệu` + **Hoạt động 1 (Thử thách luật If-Else)**.
  - Spoken Script:
    - "Trong các bài toán tìm kiếm hay quy hoạch cổ điển, hệ thống luôn được cung cấp sẵn bản đồ hoặc bảng xác suất. Nhưng khi phân loại tin nhắn rác hay nhận diện chữ viết tay, liệu ta có tự viết hết luật `if-else` được không? Thử nhanh với lớp: nếu viết `if` bắt từ `'trúng thưởng'`, kẻ gian chỉ cần viết `'tr.úng th.ưởng'` là bộ luật sập ngay. Vì vậy ta buộc phải cho máy tự ước lượng tham số từ dữ liệu thô."

- **[Slide 3: Ba bước phát triển của các mô hình phân loại]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 03:00-04:30 | 73p: 05:00-07:00`
  - Visual & Trigger: Sơ đồ 3 giai đoạn: Phần 1 (Naïve Bayes) → Phần 2 (Perceptron & Hồi quy Logistic) → Phần 3 (Tối ưu hóa & Mạng nơ-ron).
  - Spoken Script:
    - "Ba phần hôm nay tạo thành một chuỗi nâng cấp liên tục: từ đếm xác suất có điều kiện ở Phần 1, sang vẽ trực tiếp siêu phẳng ở Phần 2, và cuối cùng là tối ưu hóa liên tục cùng mạng nhiều tầng ở Phần 3. Chúng ta bắt đầu ngay với Phần 1: Mô hình Naïve Bayes."

- **[Slide 4: Phân loại có giám sát và mô hình sinh]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 04:30-06:00 | 73p: 07:00-09:30`
  - Visual & Trigger: Định nghĩa Classification ($x \to y$) và mô hình sinh (Generative Model).
  - Spoken Script:
    - "Bài toán phân loại ánh xạ đầu vào $x$ sang nhãn rời rạc $y$. Với cách tiếp cận mô hình sinh (Model-Based), ta coi nhãn $Y$ là nguyên nhân sinh ra các đặc trưng $X_i$."

- **[Slide 5: Cấu trúc mạng Bayes và giả định độc lập có điều kiện]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 06:00-07:30 | 73p: 09:30-12:00`
  - Visual & Trigger: Đồ thị mạng Bayes hình sao và công thức phân rã xác suất.
  - Spoken Script:
    - "Nếu không có giả định đơn giản hóa, bảng xác suất đồng thời sẽ tăng theo hàm mũ $O(2^n)$. Naïve Bayes giả định các đặc trưng $X_i$ độc lập có điều kiện khi biết $Y$, giúp giảm số tham số xuống tuyến tính $O(n)$."

- **[Slide 6: Quy trình suy luận hậu nghiệm và miền logarit]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 07:30-09:00 | 73p: 12:00-14:30`
  - Visual & Trigger: Quy tắc Bayes, chuẩn hóa hậu nghiệm và mẹo lấy logarit tránh tràn số dưới (underflow).
  - Spoken Script:
    - "Để phân loại, ta tính tích $P(Y)\prod P(X_i \mid Y)$ rồi chuẩn hóa. Trong lập trình thực tế, nhân nhiều số nhỏ dễ gây tràn số dưới, nên ta chuyển sang cộng các logarit."

- **[Slide 7: Mô hình túi từ và đặc trưng điểm ảnh]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 09:00-10:30 | 73p: 14:30-17:00`
  - Visual & Trigger: Bag-of-Words cho lọc Spam và lưới điểm ảnh cho nhận diện chữ số.
  - Spoken Script:
    - "Mô hình này áp dụng đồng nhất cho cả văn bản (Bag-of-Words, mỗi vị trí từ là một biến $W_i$) lẫn ảnh chữ số (mỗi pixel là một đặc trưng)."

- **[Slide 8: Ước lượng hợp lý cực đại và ba tập dữ liệu]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 10:30-12:00 | 73p: 17:00-19:30`
  - Visual & Trigger: Công thức tần suất tương đối (MLE) và nguyên tắc chia Train / Validation (Held-out) / Test.
  - Spoken Script:
    - "Ước lượng hợp lý cực đại (MLE) đơn giản là đếm tần suất xuất hiện trên tập Train. Tuy nhiên, ta luôn phải tách riêng tập Validation để chỉnh siêu tham số và giữ tập Test hoàn toàn độc lập."

- **[Slide 9: Quá khớp và phép làm trơn Laplace (+ Hoạt động 2)]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 12:00-13:30 | 73p: 19:30-22:00`
  - Visual & Trigger: Vấn đề xác suất 0 khi gặp từ mới và công thức $P_{\text{LAP},k}(x \mid y) = \frac{c(x,y)+k}{N_y + k|X|}$ + **Hoạt động 2 (Cú lừa số 0)**.
  - Spoken Script:
    - "Nếu xét câu `'Free hoc bong HCMUS'` mà từ `'HCMUS'` chưa từng gặp trong tập Train Spam, MLE gán xác suất bằng 0 và kéo toàn bộ tích về 0. Để cứu phép nhân khỏi số 0, ta cộng thêm $k$ vào tử và $k|X|$ vào mẫu — đó là phép làm trơn Laplace."

- **[Slide 10: Thực nghiệm phân loại văn bản với Naïve Bayes (Demo 1)]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 13:30-15:30 | 73p: 22:00-25:00`
  - Visual & Trigger: `<NaiveBayesDemo />` — thử email chứa `"hcmus"`, bấm đặt $k=0$ rồi kéo $k > 0$.
  - Spoken Script:
    - "Khi đặt $k=0$ trên email có từ lạ `'hcmus'`, xác suất Spam lập tức sụp về `0.0000`. Chỉ cần tăng $k \ge 0.5$, mô hình khôi phục dự đoán chính xác."

- **[Slide 11: Đánh giá Naïve Bayes và Câu hỏi thảo luận Phần 1 (Quiz 1)]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 15:30-17:00 | 73p: 25:00-27:00`
  - Visual & Trigger: Ma trận nhầm lẫn (Confusion Matrix), giới hạn mô hình sinh và `<ClassroomQuiz quizId="act1" />`.
  - Spoken Script:
    - "Mời cả lớp chọn đáp án cho câu hỏi ôn tập Phần 1." *(chốt đáp án)*. "Dù đã có làm trơn Laplace, Naïve Bayes vẫn phải ước lượng phân phối toàn phần $P(X \mid Y)$ với giả định độc lập chặt chẽ. Sang Phần 2, ta chuyển sang học thẳng ranh giới phân tách."

- **[Slide 12: Bộ phân loại tuyến tính và siêu phẳng quyết định]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 17:00-18:30 | 73p: 27:00-29:30`
  - Visual & Trigger: Mô hình phân biệt (Discriminative), phương trình siêu phẳng $w \cdot f(x) + b = 0$ và vector pháp tuyến $w$.
  - Spoken Script:
    - "Bộ phân loại tuyến tính tính tổng có trọng số $w \cdot f(x) + b$. Về hình học, đây là một siêu phẳng chia không gian đặc trưng thành hai nửa, với vector $w$ vuông góc hướng về phía lớp dương."

- **[Slide 13: Thuật toán Binary Perceptron]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 18:30-20:00 | 73p: 29:30-32:00`
  - Visual & Trigger: Quy tắc cập nhật $w \leftarrow w + y^* f(x)$ khi dự đoán sai.
  - Spoken Script:
    - "Perceptron khởi tạo $w = 0$ và duyệt từng mẫu: nếu đoán đúng thì giữ nguyên, nếu đoán sai thì cộng $y^* f(x)$ để xoay siêu phẳng về đúng phía."

- **[Slide 14: Multiclass Perceptron]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 20:00-21:30 | 73p: 32:00-34:30`
  - Visual & Trigger: Mỗi lớp một vector $w_y$; khi đoán nhầm $y$ thay vì $y^*$: tăng $w_{y^*}$ và giảm $w_y$.
  - Spoken Script:
    - "Khi có $K$ lớp, mỗi lớp giữ một vector trọng số $w_y$. Nếu đoán nhầm lớp $y$, ta cộng $f(x)$ vào $w_{y^*}$ của lớp đúng và trừ $f(x)$ khỏi $w_y$ của lớp đoán nhầm."

- **[Slide 15: Thực nghiệm cập nhật siêu phẳng Perceptron 2D (Demo 2 + Hoạt động 3)]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 21:30-23:30 | 73p: 34:30-39:00`
  - Visual & Trigger: `<PerceptronDemo />` — chạy preset hội tụ, preset nhiễu và preset XOR + **Hoạt động 3 (Sợi dây Perceptron & bài toán XOR)** (Thức hỗ trợ giữ đầu dây nếu cần).
  - Spoken Script:
    - "Với dữ liệu tách tuyến tính, Perceptron hội tụ rất nhanh. Nhưng khi bật dữ liệu nhiễu hoặc bài toán XOR — như 4 bạn đứng 4 góc với 1 sợi dây thẳng — đường thẳng dao động liên tục hoặc không tìm được nghiệm."

- **[Slide 16: Định lý hội tụ, ba hạn chế và bài toán XOR]**
  - Người trình bày: **Phần đầu — Tống Phúc Thiện** | Timing: `45p: 22:30-23:30 | 73p: 36:00-37:30` *(khớp tổng khối 1 kết thúc tại 23:30 / 37:30)*
  - Visual & Trigger: Định lý hội tụ khi dữ liệu tách tuyến tính và 3 hạn chế: nhiễu, không có xác suất tin cậy, bất khả thi trước XOR.
  - Spoken Script + Handoff:
    - "Tóm lại, Perceptron chỉ đảm bảo hội tụ khi dữ liệu tách tuyến tính hoàn toàn, đầu ra nhị phân cứng không cho biết độ tin cậy xác suất, và hoàn toàn bất khả thi trước bài toán XOR. Đây cũng là điểm kết thúc phần trình bày của mình. Từ Slide 17 trở đi, mời Thức tiếp tục trình bày cách làm trơn ngưỡng cứng thành xác suất, tối ưu hóa Hạ gradient và Mạng nơ-ron để giải quyết triệt để các giới hạn này. **Chuyển giao sang Phần cuối — Phan Ngọc Thức (Trang 17).**"

---

#### KHỐI 2 — NGƯỜI PHẦN CUỐI: PHAN NGỌC THỨC (Slides 17–30)

- **[Slide 17: Hàm Sigmoid và Hồi quy Logistic nhị phân]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 23:30-25:00 | 73p: 37:30-41:30`
  - Visual & Trigger: Đường cong $\sigma(z) = \frac{1}{1+e^{-z}} \in (0,1)$ và ý nghĩa xác suất $P(y=+1 \mid x; w)$.
  - Spoken Script:
    - "Cảm ơn Thiện. Tiếp nối đúng nút thắt của Perceptron, bước đầu tiên để khắc phục ngưỡng cứng và sự nhạy cảm với nhiễu là thay hàm bước nhảy bằng hàm Sigmoid, nén điểm số $z = w \cdot f(x)$ về khoảng xác suất mượt mà $(0, 1)$."

- **[Slide 18: Hàm Softmax đa lớp và mục tiêu MLE]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 25:00-27:30 | 73p: 41:30-45:30`
  - Visual & Trigger: Công thức Softmax và tối đa hóa Log-Likelihood $\sum \log P(y^{(i)} \mid x^{(i)}; w)$.
  - Spoken Script:
    - "Với $K$ lớp, Sigmoid tổng quát thành Softmax để tổng xác suất các lớp bằng 1, và ta tìm $w$ bằng cách cực đại hóa hàm Log-Likelihood."

- **[Slide 19: Tổng kết Phần 2 và Câu hỏi thảo luận (Quiz 2)]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 27:30-29:00 | 73p: 45:30-47:30`
  - Visual & Trigger: `<ClassroomQuiz quizId="act2" />` và câu hỏi mở sang Phần 3 (tìm $w$ tối ưu bằng đạo hàm & giải XOR).
  - Spoken Script:
    - "Mời lớp chọn đáp án cho câu hỏi ôn tập Phần 2." *(chốt đáp án)*. "Có hàm mục tiêu khả vi rồi, bước tiếp theo là thuật toán tối ưu hóa để tìm $w$ và kiến trúc mạng nhiều tầng để giải quyết bài toán phi tuyến như XOR."

- **[Slide 20: Tối ưu hóa bằng Hạ gradient]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 29:00-30:30 | 73p: 47:30-50:00`
  - Visual & Trigger: Khai triển Taylor bậc nhất, vector Gradient và công thức cập nhật $w \leftarrow w - \alpha \nabla L(w)$.
  - Spoken Script:
    - "Từ khai triển Taylor bậc nhất, hướng dốc nhất của hàm số là vector Gradient. Ta đi ngược hướng Gradient để giảm hàm lỗi Loss với kích thước bước được điều khiển bởi tốc độ học $\alpha$."

- **[Slide 21: Tốc độ học alpha và các biến thể SGD (+ Hoạt động 4)]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 30:30-32:00 | 73p: 50:00-53:00`
  - Visual & Trigger: So sánh Batch, Stochastic (SGD) và Mini-Batch Gradient Descent + **Hoạt động 4 (Bịt mắt xuống đồi)**.
  - Spoken Script:
    - "Tính Gradient trên toàn bộ tập dữ liệu (Batch) rất chậm; tính trên 1 mẫu (SGD) thì nhiễu; nên Mini-Batch là lựa chọn cân bằng. Đồng thời, giống như hoạt động bịt mắt bước về tờ giấy ĐÁY LOSS, chọn $\alpha$ quá nhỏ sẽ đi rất chậm, còn quá lớn sẽ bước vọt qua đáy và gây phân kỳ."

- **[Slide 22: Thực nghiệm Hạ gradient và tốc độ học (Demo 3)]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 32:00-34:00 | 73p: 53:00-56:00`
  - Visual & Trigger: `<GradientDescentDemo />` — thử $\alpha = 0.02$, $\alpha = 0.18$, và $\alpha = 1.05$ trên cả hàm lồi và không lồi.
  - Spoken Script:
    - "Trên đồ thị, $\alpha=0.18$ đưa điểm hội tụ êm về cực tiểu, trong khi $\alpha=1.05$ làm giá trị bật văng ra khỏi thung lũng."

- **[Slide 23: Từ đặc trưng thủ công đến mạng nhiều tầng]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 34:00-35:30 | 73p: 56:00-58:30`
  - Visual & Trigger: So sánh thiết kế đặc trưng thủ công (như HoG) với mạng nơ-ron nhiều tầng tự học biểu diễn trung gian.
  - Spoken Script:
    - "Mạng nơ-ron sâu thêm các tầng ẩn (Hidden Layers) giữa đầu vào và đầu ra. Thay vì con người phải tự thiết kế đặc trưng thủ công, các tầng ẩn tự động học biểu diễn hữu ích từ dữ liệu."

- **[Slide 24: Giải XOR bằng mạng hai tầng và tính phi tuyến]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 35:30-37:00 | 73p: 58:30-61:00`
  - Visual & Trigger: Cấu trúc mạng 2 tầng giải XOR và chứng minh sự sụp đổ về 1 lớp tuyến tính nếu thiếu hàm kích hoạt phi tuyến.
  - Spoken Script:
    - "Nhờ tầng ẩn, mạng biến đổi không gian tọa độ đầu vào sao cho các điểm XOR trở nên tách được tuyến tính ở tầng cuối. Điều kiện bắt buộc là phải có hàm kích hoạt phi tuyến, nếu không tích các ma trận vẫn rút gọn về một đường thẳng."

- **[Slide 25: Hàm kích hoạt và Định lý Xấp xỉ Vạn năng]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 37:00-38:30 | 73p: 61:00-63:00`
  - Visual & Trigger: Các hàm `Sigmoid`, `Tanh`, `ReLU` và Định lý Xấp xỉ Vạn năng (Cybenko 1989, Hornik 1991).
  - Spoken Script:
    - "Các hàm kích hoạt phổ biến gồm Sigmoid, Tanh và ReLU. Định lý Xấp xỉ Vạn năng khẳng định chỉ cần một mạng hai tầng đủ rộng với hàm kích hoạt phi tuyến, nó có thể xấp xỉ bất kỳ hàm liên tục nào."

- **[Slide 26: Thực nghiệm mạng hai tầng giải bài toán XOR (Demo 4)]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 38:30-40:30 | 73p: 63:00-66:00`
  - Visual & Trigger: `<NeuralXorDemo />` — huấn luyện XOR với `Tanh`/`ReLU`, quan sát không gian ẩn $(h_1, h_2)$, rồi chuyển sang `Tuyến tính` để thấy ranh giới sụp đổ.
  - Spoken Script:
    - "Quan sát ở khung bên phải: tầng ẩn đã gập không gian $(h_1, h_2)$ để tách gọn bốn điểm XOR. Khi chuyển sang chế độ Tuyến tính, ranh giới lập tức sụp về một đường thẳng không thể giải được XOR."

- **[Slide 27: Đồ thị tính toán, quy tắc dây chuyền và Lan truyền ngược]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 40:30-42:00 | 73p: 66:00-68:30`
  - Visual & Trigger: Đồ thị tính toán, lượt Forward tính đầu ra & Loss, lượt Backward áp dụng Chain Rule tính gradient từng nút.
  - Spoken Script:
    - "Lan truyền ngược (Backpropagation) tổ chức phép tính thành đồ thị: lượt xuôi (Forward) tính giá trị trung gian và hàm lỗi; lượt ngược (Backward) nhân dồn các đạo hàm cục bộ theo quy tắc dây chuyền (Chain Rule) để cập nhật mọi trọng số mà không phải tính lại từ đầu."

- **[Slide 28: Thực nghiệm đồ thị tính toán và Lan truyền ngược (Demo 5)]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 42:00-43:30 | 73p: 68:30-70:30`
  - Visual & Trigger: `<BackpropDemo />` — chạy `Forward`, `Backward (Chain Rule)` và cập nhật trọng số $w$.
  - Spoken Script:
    - "Trên thực nghiệm này, khi bấm Forward, giá trị truyền từ trái sang phải; khi bấm Backward, gradient truyền ngược từ hàm lỗi về từng tham số $w, b$."

- **[Slide 29: Đạo hàm tự động, dừng sớm và học sâu hiện đại]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** | Timing: `45p: 43:30-44:15 | 73p: 70:30-71:45`
  - Visual & Trigger: Automatic Differentiation (PyTorch/TensorFlow), kỹ thuật dừng sớm (Early Stopping) chống quá khớp và bước nhảy ImageNet.
  - Spoken Script:
    - "Các thư viện như PyTorch và TensorFlow tự động hóa hoàn toàn quá trình dựng đồ thị và chạy Lan truyền ngược, kết hợp với Early Stopping trên tập Validation để tránh quá khớp."

- **[Slide 30: Tổng hợp so sánh bốn mô hình và Câu hỏi thảo luận (Quiz 3 & Q&A)]**
  - Người trình bày: **Phần cuối — Phan Ngọc Thức** (chốt tổng kết, mời Q&A chung cùng Thiện) | Timing: `45p: 44:15-45:00 | 73p: 71:45-73:00`
  - Visual & Trigger: Bảng so sánh 4 mô hình (`Naïve Bayes`, `Perceptron`, `Hồi quy Logistic`, `Mạng nơ-ron`) + `<ClassroomQuiz quizId="act3" />` + Q&A.
  - Spoken Script:
    - "Nhìn lại toàn bộ hành trình: xác suất cho ta Naïve Bayes, hình học tuyến tính cho ta Perceptron và Hồi quy Logistic, còn giải tích tối ưu cùng kiến trúc nhiều tầng tạo nên mạng nơ-ron. Mời cả lớp hoàn thành câu hỏi cuối cùng. Cảm ơn thầy/cô và các bạn đã lắng nghe; mình và Thiện sẵn sàng nhận câu hỏi thảo luận."
