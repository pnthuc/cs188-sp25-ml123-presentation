# Đề Xuất Hướng Làm Slide & Kịch Bản Thuyết Trình Song Ca (30 Slides)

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

### Hướng 2: Đối Thoại Xây Dựng & Phản Biện (Model Builder vs. Real-World Tester)
- Ý tưởng trung tâm: Hai diễn giả chia vai rõ ràng trong suốt buổi trình bày:
  - Tống Phúc Thiện (Xây dựng mô hình & nền tảng toán học): Trình bày cấu trúc mô hình, phương trình cập nhật và cơ chế tối ưu.
  - Phan Ngọc Thức (Kiểm thử thực tế & phản biện): Đưa ra các tình huống biên như từ mới chưa xuất hiện, dữ liệu nhiễu không tách tuyến tính, hay tốc độ học quá lớn để chỉ ra giới hạn của từng mô hình và dẫn sang bước nâng cấp tiếp theo.

### Hướng 3: Lớp Học Là Hệ Thống Học Máy Trực Tiếp (Experiential / Game-Driven)
- Ý tưởng trung tâm: Kết hợp 4 hoạt động ngắn tại lớp (viết luật thủ công, tính nhẩm xác suất Naïve Bayes gặp số 0, căng sợi dây kiểm tra bài toán XOR, và mô phỏng bước nhảy Hạ gradient) cùng 3 chặng `ClassroomQuiz` tích hợp ngay trong slide.

### Hướng 4: Tài Liệu Tương Tác Phong Cách Monograph (Slidev Light Cobalt & Paper)
- Ý tưởng trung tâm: Sử dụng Slidev trên nền giấy sáng `#F5F2E8` với lưới tọa độ `#1F2BE0`, phông chữ học thuật `Newsreader` kết hợp `Plus Jakarta Sans` và `IBM Plex Mono`, trình bày công thức KaTeX rõ ràng và nhúng trực tiếp 5 mô phỏng Vue 3 (`NaiveBayesDemo`, `PerceptronDemo`, `GradientDescentDemo`, `NeuralXorDemo`, `BackpropDemo`) cùng 3 `ClassroomQuiz`.

### Bảng So Sánh 4 Hướng & Kiến Trúc Kết Hợp

| Tiêu chí | Hướng 1: Tiến hóa 3 phần | Hướng 2: Xây dựng & Phản biện | Hướng 3: Hoạt động lớp học | Hướng 4: Slidev Light Monograph |
| :--- | :--- | :--- | :--- | :--- |
| Không khí | Mạch lạc, có tính liên kết nhân quả | Đối thoại tự nhiên, cân bằng 2 người | Sôi nổi, tăng tương tác tại chỗ | Trang nhã, học thuật, dễ đọc |
| Công sức chuẩn bị | Trung bình | Trung bình (cần khớp nhịp chuyển mic) | Thấp (đạo cụ tối giản) | Đã hoàn thiện sẵn trong Slidev & PPTX |
| Độ cuốn hút | Cao, giải thích rõ lý do học từng công thức | Rất cao, giữ nhịp tập trung đều đặn | Cao nhờ lớp tham gia trực tiếp | Rất cao nhờ đồ thị và thực nghiệm sống |
| Thời lượng | 45–73 phút | 45–73 phút | 50–73 phút | 45–73 phút |

> Quyết định thiết kế: Bộ slide chính thức hợp nhất cả 4 hướng trên đúng 30 slide của Slidev Light Cobalt Monograph (`slides.md`) và file PowerPoint đồng bộ (`presentation/CS188-Sp25-ML123-Thien-Thuc.pptx`), giữ nhịp chuyển mic ping-pong giữa Thiện và Thức (tối đa 2 slide solo liên tiếp) và chế độ thời gian kép `45p | 73p` trong Presenter Mode.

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

## Phần C — Kịch Bản Song Ca Ping-Pong 30 Slides (Đồng Bộ 1-1 Với Slidev & PPTX)

### Phân Vai Tổng Thể & Bảng Thời Lượng Dual-Track

- Nhịp chuyển mic: Tối đa 2 slide solo liên tiếp cho mỗi diễn giả; có 4 slide trình bày chung (`1, 11, 19, 30`).
- Công cụ hỗ trợ cho người thuyết trình: Mở `/#/presenter/1` (Presenter Mode) để theo dõi đồng hồ bấm giờ `45p / 73p` và ghi chú thoại riêng tư mà không làm rối màn hình chiếu.

| Chặng | Slide | Nội dung chính | Bản 45 phút | Bản 73 phút |
| :--- | :--- | :--- | :--- | :--- |
| Mở đầu | 1 – 3 | Trang bìa, bước chuyển sang học từ dữ liệu, tổng quan 3 giai đoạn | `00:00 – 04:30` | `00:00 – 07:00` |
| Phần 1: Naïve Bayes | 4 – 11 | Mô hình sinh, Bag-of-Words, MLE, Laplace, Thực nghiệm & Quiz 1 | `04:30 – 17:00` | `07:00 – 27:00` |
| Phần 2: Perceptron & Logistic | 12 – 19 | Siêu phẳng, Binary/Multiclass, Thực nghiệm, XOR, Sigmoid/Softmax & Quiz 2 | `17:00 – 29:00` | `27:00 – 47:30` |
| Phần 3: Tối ưu hóa & Mạng nơ-ron | 20 – 29 | Hạ gradient, Thực nghiệm, MLP giải XOR, Thực nghiệm XOR/Backprop, Autodiff | `29:00 – 44:15` | `47:30 – 71:45` |
| Tổng kết | 30 | Tổng hợp so sánh 4 mô hình & Câu hỏi thảo luận cuối buổi | `44:15 – 45:00` | `71:45 – 73:00` |

---

### Kịch Bản Chi Tiết Từng Slide (Slide 1 → Slide 30)

- **[Slide 1: Trang bìa]**
  - Presenter: **Cả hai (Thiện & Thức)** | Timing: `45p: 00:00-01:30 | 73p: 00:00-02:00`
  - Visual & Trigger: Trang bìa Light Cobalt Monograph, tên đề tài và hai thẻ thành viên Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228).
  - Spoken Script + Transition:
    - *Thiện:* "Xin chào thầy/cô và các bạn. Hôm nay mình là Thiện, cùng với Thức, sẽ trình bày hành trình phát triển của các mô hình Học máy từ xác suất thống kê đến mạng nơ-ron nhân tạo."
    - *Thức:* "Thay vì liệt kê công thức rời rạc, tụi mình sẽ đi theo câu hỏi: vì sao mỗi mô hình ra đời từ chính giới hạn của mô hình trước đó, kèm 5 thực nghiệm tương tác trực tiếp ngay trên slide. Mời Thiện bắt đầu từ bước chuyển tư duy sang học từ dữ liệu. Chuyền mic cho Thiện."

- **[Slide 2: Từ mô hình cho sẵn sang học trực tiếp từ dữ liệu]**
  - Presenter: **Thiện** | Timing: `45p: 01:30-03:00 | 73p: 02:00-05:00`
  - Visual & Trigger: Bảng đối chiếu `Khi quy luật môi trường đã biết trước` và `Khi tham số được ước lượng từ dữ liệu`. Có thể lồng ghép nhanh Hoạt động 1 (thử viết luật if-else).
  - Spoken Script + Transition:
    - *Thiện:* "Trong các bài toán tìm kiếm hay quy hoạch cổ điển, hệ thống luôn được cung cấp sẵn bản đồ hoặc bảng xác suất. Nhưng khi phân loại tin nhắn rác hay nhận diện chữ viết tay, không ai viết nổi hàng triệu luật if-else cho mọi biến thể. Ta buộc phải cho máy tự ước lượng tham số từ dữ liệu thô. Ba giai đoạn phát triển của các mô hình phân loại diễn ra như thế nào, mời Thức giới thiệu. Chuyền mic cho Thức."

- **[Slide 3: Ba bước phát triển của các mô hình phân loại]**
  - Presenter: **Thức** | Timing: `45p: 03:00-04:30 | 73p: 05:00-07:00`
  - Visual & Trigger: Sơ đồ 3 phần: Phần 1 (Naïve Bayes) → Phần 2 (Perceptron & Hồi quy Logistic) → Phần 3 (Tối ưu hóa & Mạng nơ-ron).
  - Spoken Script + Transition:
    - *Thức:* "Ba phần hôm nay tạo thành một chuỗi nâng cấp liên tục: từ đếm xác suất có điều kiện ở Phần 1, sang vẽ trực tiếp siêu phẳng ở Phần 2, và cuối cùng là tối ưu hóa liên tục cùng mạng nhiều tầng ở Phần 3. Chúng ta bước vào Phần 1 cùng Thiện. Chuyền mic cho Thiện."

- **[Slide 4: Phân loại có giám sát và mô hình sinh]**
  - Presenter: **Thiện** | Timing: `45p: 04:30-06:00 | 73p: 07:00-09:30`
  - Visual & Trigger: Định nghĩa Classification ($x \to y$) và mô hình sinh (Generative Model).
  - Spoken Script + Transition:
    - *Thiện:* "Bài toán phân loại ánh xạ đầu vào $x$ sang nhãn rời rạc $y$. Với cách tiếp cận mô hình sinh (Model-Based), ta coi nhãn $Y$ là nguyên nhân sinh ra các đặc trưng $X_i$."

- **[Slide 5: Cấu trúc mạng Bayes và giả định độc lập có điều kiện]**
  - Presenter: **Thiện** | Timing: `45p: 06:00-07:30 | 73p: 09:30-12:00`
  - Visual & Trigger: Đồ thị mạng Bayes hình sao và công thức phân rã xác suất.
  - Spoken Script + Transition:
    - *Thiện:* "Nếu không có giả định đơn giản hóa, bảng xác suất đồng thời sẽ tăng theo hàm mũ $O(2^n)$. Naïve Bayes giả định các đặc trưng $X_i$ độc lập có điều kiện khi biết $Y$, giúp giảm số tham số xuống tuyến tính $O(n)$. Mời Thức trình bày cách suy luận hậu nghiệm. Chuyền mic cho Thức."

- **[Slide 6: Quy trình suy luận hậu nghiệm và miền logarit]**
  - Presenter: **Thức** | Timing: `45p: 07:30-09:00 | 73p: 12:00-14:30`
  - Visual & Trigger: Quy tắc Bayes, chuẩn hóa hậu nghiệm và mẹo lấy logarit tránh tràn số dưới (underflow).
  - Spoken Script + Transition:
    - *Thức:* "Để phân loại, ta tính tích $P(Y)\prod P(X_i \mid Y)$ rồi chuẩn hóa. Trong lập trình thực tế, nhân nhiều số nhỏ dễ gây tràn số dưới, nên ta chuyển sang cộng các logarit."

- **[Slide 7: Mô hình túi từ và đặc trưng điểm ảnh]**
  - Presenter: **Thức** | Timing: `45p: 09:00-10:30 | 73p: 14:30-17:00`
  - Visual & Trigger: Bag-of-Words cho lọc Spam và lưới điểm ảnh cho nhận diện chữ số.
  - Spoken Script + Transition:
    - *Thức:* "Mô hình này áp dụng đồng nhất cho cả văn bản (Bag-of-Words, mỗi vị trí từ là một biến $W_i$) lẫn ảnh chữ số (mỗi pixel là một đặc trưng). Vậy máy học các xác suất đó từ dữ liệu như thế nào, mời Thiện tiếp tục. Chuyền mic cho Thiện."

- **[Slide 8: Ước lượng hợp lý cực đại và ba tập dữ liệu]**
  - Presenter: **Thiện** | Timing: `45p: 10:30-12:00 | 73p: 17:00-19:30`
  - Visual & Trigger: Công thức tần suất tương đối (MLE) và nguyên tắc chia Train / Validation (Held-out) / Test.
  - Spoken Script + Transition:
    - *Thiện:* "Ước lượng hợp lý cực đại (MLE) đơn giản là đếm tần suất xuất hiện trên tập Train. Tuy nhiên, ta luôn phải tách riêng tập Validation để chỉnh siêu tham số và giữ tập Test hoàn toàn độc lập."

- **[Slide 9: Quá khớp và phép làm trơn Laplace]**
  - Presenter: **Thiện** | Timing: `45p: 12:00-13:30 | 73p: 19:30-22:00`
  - Visual & Trigger: Vấn đề xác suất 0 khi gặp từ mới và công thức $P_{\text{LAP},k}(x \mid y) = \frac{c(x,y)+k}{N_y + k|X|}$. (Có thể kết hợp dẫn nhập Hoạt động 2 Bẫy Số 0).
  - Spoken Script + Transition:
    - *Thiện:* "Nếu một từ chưa từng gặp trong tập Train Spam, MLE gán xác suất bằng 0 và kéo toàn bộ tích về 0. Phép làm trơn Laplace cộng thêm $k$ vào tử và $k|X|$ vào mẫu để tránh bẫy này. Mời Thức thao tác trực tiếp trên thực nghiệm phân loại văn bản. Chuyền mic cho Thức."

- **[Slide 10: Thực nghiệm phân loại văn bản với Naïve Bayes]**
  - Presenter: **Thức** | Timing: `45p: 13:30-15:30 | 73p: 22:00-25:00`
  - Visual & Trigger: `<NaiveBayesDemo />` — thử email chứa `"hcmus"`, bấm đặt $k=0$ rồi kéo $k > 0$.
  - Spoken Script + Transition:
    - *Thức:* "Khi đặt $k=0$ trên email có từ lạ `'hcmus'`, xác suất Spam lập tức sụp về `0.0000`. Chỉ cần tăng $k \ge 0.5$, mô hình khôi phục dự đoán chính xác. Bây giờ cả hai sẽ cùng lớp kiểm tra nhanh Phần 1."

- **[Slide 11: Đánh giá Naïve Bayes và Câu hỏi thảo luận Phần 1]**
  - Presenter: **Cả hai (Thiện & Thức)** | Timing: `45p: 15:30-17:00 | 73p: 25:00-27:00`
  - Visual & Trigger: Ma trận nhầm lẫn (Confusion Matrix), giới hạn mô hình sinh và `<ClassroomQuiz quizId="act1" />`.
  - Spoken Script + Transition:
    - *Thức:* "Mời cả lớp chọn đáp án cho câu hỏi ôn tập Phần 1." *(chốt đáp án)*.
    - *Thiện:* "Dù đã có làm trơn Laplace, Naïve Bayes vẫn phải ước lượng phân phối toàn phần $P(X \mid Y)$ với giả định độc lập chặt chẽ. Sang Phần 2, ta chuyển sang học thẳng ranh giới phân tách. Thiện bắt đầu Phần 2."

- **[Slide 12: Bộ phân loại tuyến tính và siêu phẳng quyết định]**
  - Presenter: **Thiện** | Timing: `45p: 17:00-18:30 | 73p: 27:00-29:30`
  - Visual & Trigger: Mô hình phân biệt (Discriminative), phương trình siêu phẳng $w \cdot f(x) + b = 0$ và vector pháp tuyến $w$.
  - Spoken Script + Transition:
    - *Thiện:* "Bộ phân loại tuyến tính tính tổng có trọng số $w \cdot f(x) + b$. Về hình học, đây là một siêu phẳng chia không gian đặc trưng thành hai nửa, với vector $w$ vuông góc hướng về phía lớp dương."

- **[Slide 13: Thuật toán Binary Perceptron]**
  - Presenter: **Thiện** | Timing: `45p: 18:30-20:00 | 73p: 29:30-32:00`
  - Visual & Trigger: Quy tắc cập nhật $w \leftarrow w + y^* f(x)$ khi dự đoán sai.
  - Spoken Script + Transition:
    - *Thiện:* "Perceptron khởi tạo $w = 0$ và duyệt từng mẫu: nếu đoán đúng thì giữ nguyên, nếu đoán sai thì cộng $y^* f(x)$ để xoay siêu phẳng về đúng phía. Với bài toán nhiều lớp, quy tắc mở rộng ra sao, mời Thức trình bày. Chuyền mic cho Thức."

- **[Slide 14: Multiclass Perceptron]**
  - Presenter: **Thức** | Timing: `45p: 20:00-21:30 | 73p: 32:00-34:30`
  - Visual & Trigger: Mỗi lớp một vector $w_y$; khi đoán nhầm $y$ thay vì $y^*$: tăng $w_{y^*}$ và giảm $w_y$.
  - Spoken Script + Transition:
    - *Thức:* "Khi có $K$ lớp, mỗi lớp giữ một vector trọng số $w_y$. Nếu đoán nhầm lớp $y$, ta cộng $f(x)$ vào $w_{y^*}$ của lớp đúng và trừ $f(x)$ khỏi $w_y$ của lớp đoán nhầm. Hãy xem thuật toán chạy từng bước trên thực nghiệm 2D."

- **[Slide 15: Thực nghiệm cập nhật siêu phẳng Perceptron 2D]**
  - Presenter: **Thức** | Timing: `45p: 21:30-23:30 | 73p: 34:30-39:00`
  - Visual & Trigger: `<PerceptronDemo />` — chạy preset hội tụ, preset nhiễu và preset XOR (có thể kết hợp Hoạt động 3 Sợi dây XOR).
  - Spoken Script + Transition:
    - *Thức:* "Với dữ liệu tách tuyến tính, Perceptron hội tụ rất nhanh. Nhưng khi bật dữ liệu nhiễu hoặc bài toán XOR, đường thẳng dao động liên tục hoặc không tìm được nghiệm. Mời Thiện phân tích sâu hơn về tính chất hội tụ và các hạn chế này. Chuyền mic cho Thiện."

- **[Slide 16: Định lý hội tụ, ba hạn chế và bài toán XOR]**
  - Presenter: **Thiện** | Timing: `45p: 23:30-25:00 | 73p: 39:00-41:30`
  - Visual & Trigger: Định lý hội tụ khi dữ liệu tách tuyến tính và 3 hạn chế: nhiễu, không có xác suất tin cậy, bất khả thi trước XOR.
  - Spoken Script + Transition:
    - *Thiện:* "Perceptron chỉ đảm bảo hội tụ khi dữ liệu tách tuyến tính hoàn toàn. Ngoài ra, đầu ra nhị phân cứng không cho biết độ tin cậy xác suất. Để khắc phục hai vấn đề đầu, ta chuyển sang Hồi quy Logistic."

- **[Slide 17: Hàm Sigmoid và Hồi quy Logistic nhị phân]**
  - Presenter: **Thiện** | Timing: `45p: 25:00-26:30 | 73p: 41:30-43:30`
  - Visual & Trigger: Đường cong $\sigma(z) = \frac{1}{1+e^{-z}} \in (0,1)$ và ý nghĩa xác suất $P(y=+1 \mid x; w)$.
  - Spoken Script + Transition:
    - *Thiện:* "Hàm Sigmoid nén điểm số $z = w \cdot f(x)$ về khoảng $(0, 1)$ một cách khả vi liên tục, biến bộ phân loại tuyến tính thành mô hình xác suất. Mời Thức mở rộng sang trường hợp đa lớp và hàm mục tiêu. Chuyền mic cho Thức."

- **[Slide 18: Hàm Softmax đa lớp và mục tiêu MLE]**
  - Presenter: **Thức** | Timing: `45p: 26:30-28:00 | 73p: 43:30-45:30`
  - Visual & Trigger: Công thức Softmax và tối đa hóa Log-Likelihood $\sum \log P(y^{(i)} \mid x^{(i)}; w)$.
  - Spoken Script + Transition:
    - *Thức:* "Với $K$ lớp, Sigmoid tổng quát thành Softmax để tổng xác suất các lớp bằng 1, và ta tìm $w$ bằng cách cực đại hóa hàm Log-Likelihood. Trước khi sang Phần 3, cả hai cùng lớp làm nhanh câu hỏi thảo luận Phần 2."

- **[Slide 19: Tổng kết Phần 2 và Câu hỏi thảo luận]**
  - Presenter: **Cả hai (Thiện & Thức)** | Timing: `45p: 28:00-29:00 | 73p: 45:30-47:30`
  - Visual & Trigger: `<ClassroomQuiz quizId="act2" />` và câu hỏi mở sang Phần 3 (tìm $w$ tối ưu bằng đạo hàm & giải XOR).
  - Spoken Script + Transition:
    - *Thức:* "Mời lớp chọn đáp án cho câu hỏi Phần 2." *(chốt đáp án)*.
    - *Thiện:* "Có hàm mục tiêu khả vi rồi, bước tiếp theo là thuật toán tối ưu hóa để tìm $w$ và kiến trúc mạng nhiều tầng để giải quyết bài toán phi tuyến như XOR. Thiện bắt đầu Phần 3."

- **[Slide 20: Tối ưu hóa bằng Hạ gradient]**
  - Presenter: **Thiện** | Timing: `45p: 29:00-30:30 | 73p: 47:30-50:00`
  - Visual & Trigger: Khai triển Taylor bậc nhất, vector Gradient và công thức cập nhật $w \leftarrow w - \alpha \nabla L(w)$ (hoặc $+\alpha \nabla \ell(w)$ cho Gradient Ascent).
  - Spoken Script + Transition:
    - *Thiện:* "Từ khai triển Taylor bậc nhất, hướng dốc nhất của hàm số là vector Gradient. Ta đi ngược hướng Gradient để giảm hàm lỗi Loss với kích thước bước được điều khiển bởi tốc độ học $\alpha$. Mời Thức phân tích cách chọn $\alpha$ và các biến thể SGD. Chuyền mic cho Thức."

- **[Slide 21: Tốc độ học alpha và các biến thể SGD]**
  - Presenter: **Thức** | Timing: `45p: 30:30-32:00 | 73p: 50:00-53:00`
  - Visual & Trigger: So sánh Batch, Stochastic (SGD) và Mini-Batch Gradient Descent; ảnh hưởng của $\alpha$ (có thể lồng ghép nhanh Hoạt động 4 bịt mắt dò $\alpha$).
  - Spoken Script + Transition:
    - *Thức:* "Tính Gradient trên toàn bộ tập dữ liệu (Batch) rất chậm; tính trên 1 mẫu (SGD) thì nhiễu; nên Mini-Batch là lựa chọn cân bằng. Đồng thời chọn $\alpha$ quá nhỏ sẽ hội tụ chậm, còn quá lớn sẽ gây phân kỳ. Hãy kiểm chứng trên thực nghiệm tiếp theo."

- **[Slide 22: Thực nghiệm Hạ gradient và tốc độ học]**
  - Presenter: **Thức** | Timing: `45p: 32:00-34:00 | 73p: 53:00-56:00`
  - Visual & Trigger: `<GradientDescentDemo />` — thử $\alpha = 0.02$, $\alpha = 0.18$, và $\alpha = 1.05$ trên cả hàm lồi và không lồi.
  - Spoken Script + Transition:
    - *Thức:* "Trên đồ thị, $\alpha=0.18$ đưa điểm hội tụ êm về cực tiểu, trong khi $\alpha=1.05$ làm giá trị bật văng ra khỏi thung lũng. Bây giờ, làm sao nâng cấp từ một lớp tuyến tính sang tự học đặc trưng và giải XOR? Mời Thiện tiếp tục. Chuyền mic cho Thiện."

- **[Slide 23: Từ đặc trưng thủ công đến mạng nhiều tầng]**
  - Presenter: **Thiện** | Timing: `45p: 34:00-35:30 | 73p: 56:00-58:30`
  - Visual & Trigger: So sánh thiết kế đặc trưng thủ công (như HoG) với mạng nơ-ron nhiều tầng tự học biểu diễn trung gian.
  - Spoken Script + Transition:
    - *Thiện:* "Mạng nơ-ron sâu thêm các tầng ẩn (Hidden Layers) giữa đầu vào và đầu ra. Thay vì con người phải tự thiết kế đặc trưng thủ công, các tầng ẩn tự động học biểu diễn hữu ích từ dữ liệu."

- **[Slide 24: Giải XOR bằng mạng hai tầng và tính phi tuyến]**
  - Presenter: **Thiện** | Timing: `45p: 35:30-37:00 | 73p: 58:30-61:00`
  - Visual & Trigger: Cấu trúc mạng 2 tầng giải XOR và chứng minh sự sụp đổ về 1 lớp tuyến tính nếu thiếu hàm kích hoạt phi tuyến.
  - Spoken Script + Transition:
    - *Thiện:* "Nhờ tầng ẩn, mạng biến đổi không gian tọa độ đầu vào sao cho các điểm XOR trở nên tách được tuyến tính ở tầng cuối. Điều kiện bắt buộc là phải có hàm kích hoạt phi tuyến, nếu không tích các ma trận vẫn rút gọn về một đường thẳng. Mời Thức giới thiệu các hàm kích hoạt và định lý nền tảng. Chuyền mic cho Thức."

- **[Slide 25: Hàm kích hoạt và Định lý Xấp xỉ Vạn năng]**
  - Presenter: **Thức** | Timing: `45p: 37:00-38:30 | 73p: 61:00-63:00`
  - Visual & Trigger: Các hàm `Sigmoid`, `Tanh`, `ReLU` và Định lý Xấp xỉ Vạn năng (Cybenko 1989, Hornik 1991).
  - Spoken Script + Transition:
    - *Thức:* "Các hàm kích hoạt phổ biến gồm Sigmoid, Tanh và ReLU. Định lý Xấp xỉ Vạn năng khẳng định chỉ cần một mạng hai tầng đủ rộng với hàm kích hoạt phi tuyến, nó có thể xấp xỉ bất kỳ hàm liên tục nào. Hãy xem điều này trực tiếp qua thực nghiệm XOR."

- **[Slide 26: Thực nghiệm mạng hai tầng giải bài toán XOR]**
  - Presenter: **Thức** | Timing: `45p: 38:30-40:30 | 73p: 63:00-66:00`
  - Visual & Trigger: `<NeuralXorDemo />` — huấn luyện XOR với `Tanh`/`ReLU`, quan sát không gian ẩn $(h_1, h_2)$, rồi chuyển sang `Tuyến tính` để thấy ranh giới sụp đổ.
  - Spoken Script + Transition:
    - *Thức:* "Quan sát ở khung bên phải: tầng ẩn đã gập không gian $(h_1, h_2)$ để tách gọn bốn điểm XOR. Khi chuyển sang chế độ Tuyến tính, ranh giới lập tức sụp về một đường thẳng không thể giải được XOR. Vậy làm sao tính đạo hàm cho hàng loạt trọng số ở các tầng này? Mời Thiện giải thích Lan truyền ngược. Chuyền mic cho Thiện."

- **[Slide 27: Đồ thị tính toán, quy tắc dây chuyền và Lan truyền ngược]**
  - Presenter: **Thiện** | Timing: `45p: 40:30-42:00 | 73p: 66:00-68:30`
  - Visual & Trigger: Đồ thị tính toán, lượt Forward tính đầu ra & Loss, lượt Backward áp dụng Chain Rule tính gradient từng nút.
  - Spoken Script + Transition:
    - *Thiện:* "Lan truyền ngược (Backpropagation) tổ chức phép tính thành đồ thị: lượt xuôi (Forward) tính giá trị trung gian và hàm lỗi; lượt ngược (Backward) nhân dồn các đạo hàm cục bộ theo quy tắc dây chuyền (Chain Rule) để cập nhật mọi trọng số mà không phải tính lại từ đầu."

- **[Slide 28: Thực nghiệm đồ thị tính toán và Lan truyền ngược]**
  - Presenter: **Thiện** | Timing: `45p: 42:00-43:30 | 73p: 68:30-70:30`
  - Visual & Trigger: `<BackpropDemo />` — chạy `Forward`, `Backward (Chain Rule)` và cập nhật trọng số $w$.
  - Spoken Script + Transition:
    - *Thiện:* "Trên thực nghiệm này, khi bấm Forward, giá trị truyền từ trái sang phải; khi bấm Backward, gradient truyền ngược từ hàm lỗi về từng tham số $w, b$. Mời Thức chốt lại ý nghĩa thực tiễn của cơ chế này. Chuyền mic cho Thức."

- **[Slide 29: Đạo hàm tự động, dừng sớm và học sâu hiện đại]**
  - Presenter: **Thức** | Timing: `45p: 43:30-44:15 | 73p: 70:30-71:45`
  - Visual & Trigger: Automatic Differentiation (PyTorch/TensorFlow), kỹ thuật dừng sớm (Early Stopping) chống quá khớp và bước nhảy ImageNet.
  - Spoken Script + Transition:
    - *Thức:* "Các thư viện như PyTorch và TensorFlow tự động hóa hoàn toàn quá trình dựng đồ thị và chạy Lan truyền ngược, kết hợp với Early Stopping trên tập Validation để tránh quá khớp. Giờ hai tụi mình cùng lớp tổng hợp lại cả bốn mô hình."

- **[Slide 30: Tổng hợp so sánh bốn mô hình và Câu hỏi thảo luận]**
  - Presenter: **Cả hai (Thiện & Thức)** | Timing: `45p: 44:15-45:00 | 73p: 71:45-73:00`
  - Visual & Trigger: Bảng so sánh 4 mô hình (`Naïve Bayes`, `Perceptron`, `Hồi quy Logistic`, `Mạng nơ-ron`) + `<ClassroomQuiz quizId="act3" />` + Q&A.
  - Spoken Script + Transition:
    - *Thiện:* "Nhìn lại toàn bộ hành trình: xác suất cho ta Naïve Bayes, hình học tuyến tính cho ta Perceptron và Hồi quy Logistic, còn giải tích tối ưu cùng kiến trúc nhiều tầng tạo nên mạng nơ-ron."
    - *Thức:* "Mời cả lớp hoàn thành câu hỏi cuối cùng. Cảm ơn thầy/cô và các bạn đã lắng nghe; tụi mình sẵn sàng nhận câu hỏi thảo luận."
