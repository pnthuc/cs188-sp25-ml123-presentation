---
theme: default
colorSchema: dark
routerMode: hash
aspectRatio: 16/9
canvasWidth: 980
transition: slide-left
drawings:
  enabled: true
fonts:
  sans: Be Vietnam Pro
  mono: JetBrains Mono
  provider: google
title: "CS188 Sp25 (Lec 20-22): Hành Trình Dạy Máy Biết Học — Thiện & Thức"
act: "Mở Đầu • Hành Trình Bắt Đầu"
presenter: "🎤 Thiện & Thức"
timing: "⏱ 45p: 00:00–01:30 | 73p: 00:00–02:00"
layout: cover
---

# Hành Trình Dạy Máy Biết Học
## Từ Nhà Thống Kê Ngây Thơ Đến Bộ Não Nơ-ron

UC Berkeley **CS188 Spring 2025** • Lectures 20, 21, 22 (ML 1, 2, 3)

<div class="ucb-grid-2" style="margin-top:0.8rem;">
  <div class="ucb-card gold">
    <div style="font-weight:800;color:#fdb515;font-size:1rem;">🎤 Tống Phúc Thiện</div>
    <div style="color:#38bdf8;font-size:0.85rem;font-weight:600;">MSSV: 24120141 • Thay phiên cả 3 Hồi</div>
  </div>
  <div class="ucb-card cyan">
    <div style="font-weight:800;color:#fdb515;font-size:1rem;">🎤 Phan Ngọc Thức</div>
    <div style="color:#34d399;font-size:0.85rem;font-weight:600;">MSSV: 24120228 • Thay phiên cả 3 Hồi</div>
  </div>
</div>

<div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:0.9rem;align-items:center;">
  <a class="ucb-link-btn gold" href="./CS188-Sp25-ML123-Thien-Thuc.pptx" download>📥 Tải PowerPoint (.pptx)</a>
  <a class="ucb-link-btn" href="https://github.com/pnthuc/cs188-sp25-ml123-presentation/tree/main/docs" target="_blank" rel="noopener">📚 Tài liệu ôn tập (docs/)</a>
  <span style="font-size:0.78rem;color:#94a3b8;">Phím tắt: <code>←/→</code> chuyển slide • <code>P</code> Presenter • <code>O</code> Overview • <code>C</code> Vẽ trực tiếp</span>
</div>

<!--
⏱ 45p: 00:00–01:30 | 73p: 00:00–02:00
👉 Chuyền mic cho Thiện (Slide 2)

Chào mừng thầy/cô và các bạn! Hôm nay Tống Phúc Thiện và Phan Ngọc Thức sẽ thay phiên nhau dẫn dắt cả lớp qua 3 bài giảng Machine Learning cốt lõi của UC Berkeley CS188 Spring 2025 (Lectures 20, 21, 22) như một câu chuyện 3 hồi liền mạch.
-->

---
act: "Mở Đầu • Bức Tranh CS188"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 01:30–03:00 | 73p: 02:00–05:00"
---

# Bước Ngoặt Lịch Sử Trong CS188 (Lec 1–19 → Lec 20–22)

```mermaid
flowchart LR
  A["Lec 1–12: Search & CSP<br/>(Bản đồ & ràng buộc sẵn)"] --> B["Lec 13–19: MDP & Bayes Nets<br/>(Hàm thưởng R & bảng CPT sẵn)"]
  B --> C["Lec 20–22: Machine Learning<br/>(Tự học mô hình từ dữ liệu!)"]
  style C fill:#78350f,stroke:#fdb515,color:#fff
```

<div class="ucb-grid-2">
  <div class="ucb-card">
    <h3>Trước Đây: Dùng Mô Hình Có Sẵn</h3>
    <v-clicks>
      <ul>
        <li>Con người viết tay luật <code>if-else</code>, bảng xác suất CPT, hàm chi phí.</li>
        <li><strong>Bế tắc:</strong> Không thể viết tay hàng triệu luật cho ảnh, spam, giọng nói!</li>
      </ul>
    </v-clicks>
  </div>
  <div class="ucb-card gold">
    <h3>Từ Lecture 20: Học Từ Kinh Nghiệm</h3>
    <v-clicks>
      <ul>
        <li>Đầu vào: Dữ liệu gán nhãn $(x, y^*)$ thu thập từ thực tế.</li>
        <li>Mục tiêu: Tự tìm tham số $\theta / w$ tổng quát hóa tốt nhất.</li>
      </ul>
    </v-clicks>
  </div>
</div>

<!--
⏱ 45p: 01:30–03:00 | 73p: 02:00–05:00 (Game 1: If-Else)
👉 Chuyền mic cho Thức (Slide 3)

Từ bài 1 đến 19 ta luôn có sẵn mô hình. Sang Lecture 20, Machine Learning trả lời câu hỏi: những bảng xác suất và trọng số đó lấy từ đâu ra? (Nếu chạy bản 73p, tổ chức Game 1: Thử viết luật If-Else bắt Spam trong 60 giây).
-->

---
act: "Mở Đầu • Cốt Truyện 3 Hồi"
presenter: "🎤 Thức"
timing: "⏱ 45p: 03:00–04:30 | 73p: 05:00–07:00"
---

# Lộ Trình 3 Hồi Kịch Tính
Mỗi hồi giải quyết đúng điểm yếu chí mạng của hồi trước

<div class="ucb-grid-3" style="margin-top:0.7rem;">
  <div class="ucb-card cyan">
    <h3>Hồi 1: Nhà Thống Kê Ngây Thơ</h3>
    <p><strong>Lecture 20 — Naïve Bayes</strong></p>
    <ul>
      <li>Mô hình sinh $P(Y, F_1 \dots F_n)$.</li>
      <li>Đếm tần suất từ trong Email Spam/Ham.</li>
      <li><strong>Kịch tính:</strong> Bẫy xác suất $0$ &amp; phép cứu nguy Laplace ($k$).</li>
    </ul>
  </div>
  <div class="ucb-card gold">
    <h3>Hồi 2: Đường Thẳng Tàn Nhẫn</h3>
    <p><strong>Lecture 21 — Perceptron &amp; Logistic</strong></p>
    <ul>
      <li>Bỏ đếm xác suất, vẽ thẳng siêu phẳng $w \cdot f(x) = 0$.</li>
      <li>Sai đâu sửa đó: $w \leftarrow w + y^* f(x)$.</li>
      <li><strong>Kịch tính:</strong> Thua nhiễu &amp; XOR $\rightarrow$ Sigmoid / Softmax.</li>
    </ul>
  </div>
  <div class="ucb-card emerald">
    <h3>Hồi 3: Đánh Thức Bộ Não Nơ-ron</h3>
    <p><strong>Lecture 22 — Gradient &amp; Neural Nets</strong></p>
    <ul>
      <li>Leo/xuống đồi bằng Gradient &amp; learning rate $\alpha$.</li>
      <li>Tầng ẩn phi tuyến bẻ cong không gian giải XOR.</li>
      <li><strong>Đỉnh cao:</strong> Chain Rule &amp; Backpropagation.</li>
    </ul>
  </div>
</div>

<!--
⏱ 45p: 03:00–04:30 | 73p: 05:00–07:00
👉 Chuyền mic cho Thiện (Slide 4)

Giới thiệu xương sống 3 hồi của bài giảng CS188 ML 1-2-3: từ Generative (Naïve Bayes) sang Discriminative tuyến tính (Perceptron/Logistic) và bùng nổ với Neural Networks.
-->

---
act: "Hồi 1 • Naïve Bayes (Lec 20)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 04:30–06:00 | 73p: 07:00–09:30"
---

# Bài Toán Phân Loại & Mô Hình Sinh (Generative)

<div class="ucb-grid-2">
  <div class="ucb-card">
    <h3>Classification: Input $x \rightarrow$ Nhãn $y$</h3>
    <v-clicks>
      <ul>
        <li><strong>Spam Filter:</strong> Email $\rightarrow$ <code>spam</code> / <code>ham</code>.</li>
        <li><strong>Digit Recognition:</strong> Lưới pixel $28 \times 28 \rightarrow 0 \dots 9$.</li>
        <li><strong>Tư duy Model-Based:</strong> Xây dựng Bayes Net mô tả cách nhãn $Y$ sinh ra các đặc trưng $F_i$, rồi dùng Bayes để suy ngược lại $P(Y \mid F_1 \dots F_n)$.</li>
      </ul>
    </v-clicks>
    <div class="ucb-formula">
      $$y^* = \arg\max_y P(Y = y \mid F_1 = f_1, \dots, F_n = f_n)$$
    </div>
  </div>
  <div class="ucb-card cyan">
    <h3>Bayes Net Dạng Sao Của Naïve Bayes</h3>

```mermaid
flowchart TD
  Y(("Nhãn Y")) --> F1(("F₁"))
  Y --> F2(("F₂"))
  Y --> Fn(("Fₙ"))
  style Y fill:#fdb515,color:#070d19,stroke:#fff
```

    <p style="font-size:0.8rem;color:#94a3b8;text-align:center;">Y là nguyên nhân chung; mọi đặc trưng chỉ phụ thuộc trực tiếp vào Y.</p>
  </div>
</div>

<!--
⏱ 45p: 04:30–06:00 | 73p: 07:00–09:30
🎤 Thiện giữ mic sang Slide 5

Phân loại xuất hiện ở mọi nơi. Naïve Bayes tiếp cận theo hướng Generative: mô hình hóa P(Y, F1..Fn) bằng một Bayes Net hình sao cực kỳ gọn gàng.
-->

---
act: "Hồi 1 • Naïve Bayes (Lec 20)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 06:00–07:30 | 73p: 09:30–12:00"
---

# Giả Định "Ngây Thơ" & Suy Luận 3 Bước

<div class="ucb-card gold">
  <h3>Giả Định Độc Lập Có Điều Kiện (Giảm tham số từ $O(2^n)$ xuống $O(n)$)</h3>
  <div class="ucb-formula">
    $$P(Y, F_1, F_2, \dots, F_n) = P(Y) \prod_{i=1}^{n} P(F_i \mid Y)$$
  </div>
</div>

<div class="ucb-grid-3">
  <div class="ucb-card cyan">
    <h3>Bước 1: Joint</h3>
    <p>Tính xác suất đồng thời cho từng nhãn $y$:</p>
    <div class="ucb-formula">$$P(y, f_{1..n}) = P(y)\prod_i P(f_i \mid y)$$</div>
  </div>
  <div class="ucb-card cyan">
    <h3>Bước 2: Evidence</h3>
    <p>Cộng gộp qua mọi nhãn có thể của $Y$:</p>
    <div class="ucb-formula">$$P(f_{1..n}) = \sum_y P(y, f_{1..n})$$</div>
  </div>
  <div class="ucb-card emerald">
    <h3>Bước 3: Normalize</h3>
    <p>Chia Bước 1 cho Bước 2 ra hậu nghiệm:</p>
    <div class="ucb-formula">$$P(y \mid f_{1..n}) = \frac{P(y, f_{1..n})}{P(f_{1..n})}$$</div>
  </div>
</div>

<!--
⏱ 45p: 06:00–07:30 | 73p: 09:30–12:00
👉 Chuyền mic cho Thức (Slide 6)

Nhấn mạnh tại sao gọi là Ngây thơ: giả sử các đặc trưng độc lập có điều kiện khi biết Y. Quy trình suy luận gồm đúng 3 bước: Joint -> Evidence -> Normalize.
-->

---
act: "Hồi 1 • Naïve Bayes (Lec 20)"
presenter: "🎤 Thức"
timing: "⏱ 45p: 07:30–09:00 | 73p: 12:00–14:30"
---

# Bag-of-Words: Khi Naïve Bayes Đọc Email

<div class="ucb-grid-2">
  <div class="ucb-card">
    <h3>Mô Hình Túi Từ (Bag-of-Words)</h3>
    <v-clicks>
      <ul>
        <li>Mỗi vị trí từ $i$ trong email là một biến $W_i$.</li>
        <li>Chia sẻ chung bảng tham số $P(W \mid Y)$ cho mọi vị trí.</li>
        <li>Xử lý được văn bản dài ngắn bất kỳ với bộ từ điển $|V|$ cố định!</li>
      </ul>
    </v-clicks>
    <div class="ucb-formula">
      $$P(\text{spam} \mid w_1 \dots w_n) \propto P(\text{spam}) \prod_{i=1}^{n} P(w_i \mid \text{spam})$$
    </div>
  </div>
  <div class="ucb-card gold">
    <h3>Bảng Tỷ Lệ Cược (Odds Ratio)</h3>
    <table class="ucb-table">
      <thead><tr><th>Từ $w$</th><th>$P(w \mid \text{spam})$</th><th>$P(w \mid \text{ham})$</th><th>Spam/Ham</th></tr></thead>
      <tbody>
        <tr><td><code>free / miễn phí</code></td><td>0.080</td><td>0.005</td><td style="color:#fb7185;font-weight:700;">16.0×</td></tr>
        <tr><td><code>winner / trúng</code></td><td>0.060</td><td>0.002</td><td style="color:#fb7185;font-weight:700;">30.0×</td></tr>
        <tr><td><code>deadline / bài tập</code></td><td>0.004</td><td>0.045</td><td style="color:#34d399;font-weight:700;">0.09×</td></tr>
        <tr><td><code>lecture / thầy</code></td><td>0.002</td><td>0.050</td><td style="color:#34d399;font-weight:700;">0.04×</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!--
⏱ 45p: 07:30–09:00 | 73p: 12:00–14:30
🎤 Thức giữ mic sang Slide 7

Bag-of-Words bỏ qua thứ tự từ, chỉ đếm tần suất xuất hiện và dùng chung bảng xác suất P(W|Y) cho mọi vị trí.
-->

---
act: "Hồi 1 • Naïve Bayes (Lec 20)"
presenter: "🎤 Thức"
timing: "⏱ 45p: 09:00–10:30 | 73p: 14:30–17:30"
---

# Thực Nghiệm, Đánh Giá & Bóng Ma Overfitting

<div class="ucb-grid-2">
  <div class="ucb-card cyan">
    <h3>Empirical Risk Minimization (ERM)</h3>
    <ul>
      <li><strong>Training Set:</strong> Học tham số $P(Y), P(W \mid Y)$.</li>
      <li><strong>Held-Out (Validation) Set:</strong> Tinh chỉnh siêu tham số $k$.</li>
      <li><strong>Test Set:</strong> Đo tổng quát hóa trên dữ liệu chưa gặp!</li>
    </ul>
    <div class="ucb-formula">
      $$\text{Accuracy} = \frac{TP + TN}{TP + FP + TN + FN}$$
    </div>
  </div>
  <div class="ucb-card rose">
    <h3>Bi Kịch Overfitting Khi Dùng MLE Thuần Túy</h3>
    <ul>
      <li>Maximum Likelihood Estimate: $P_{\text{MLE}}(x) = \frac{c(x)}{N}$.</li>
      <li>Nếu từ <code>"hcmus"</code> chưa từng có trong tập train Spam: $c(\text{"hcmus"}, \text{spam}) = 0$.</li>
      <li><strong>Hệ quả:</strong> Chỉ 1 từ lạ kéo <strong>cả tích xác suất sập về $0$</strong>!</li>
    </ul>
  </div>
</div>

<!--
⏱ 45p: 09:00–10:30 | 73p: 14:30–17:30 (Game 2: Bẫy Số 0)
👉 Chuyền mic cho Thiện (Slide 8)

(Nếu chạy bản 73p, chơi Game 2: Bẫy Số 0 — cho cả lớp tính tay tích xác suất khi có 1 từ chưa từng gặp). Overfitting xảy ra khi tin tuyệt đối vào tần suất thô trên tập train.
-->

---
act: "Hồi 1 • Naïve Bayes (Lec 20)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 10:30–12:00 | 73p: 17:30–20:00"
---

# Cứu Tinh Laplace Smoothing ($k$)

<div class="ucb-card gold">
  <h3>Công Thức Laplace Smoothing (Chuẩn CS188 Sp25)</h3>
  <div class="ucb-formula">
    $$P_{LAP, k}(x) = \frac{c(x) + k}{N + k \cdot |X|} \qquad\Longleftrightarrow\qquad P_{LAP, k}(w \mid y) = \frac{c(w, y) + k}{\sum_{w'} c(w', y) + k \cdot |V|}$$
  </div>
</div>

<div class="ucb-grid-2">
  <div class="ucb-card rose">
    <h3>Khi $k = 0$ (MLE — Không Làm Mượt)</h3>
    <p>Không cộng thêm gì cả. Mọi từ mới ngoài từ điển train có $P = 0 \Rightarrow$ phá hủy toàn bộ phép nhân xác suất!</p>
  </div>
  <div class="ucb-card emerald">
    <h3>Khi $k > 0$ ($k$ là độ mạnh của Prior)</h3>
    <p>Giả vờ đã thấy mỗi kết quả thêm $k$ lần. $k$ vừa phải (0.5–1) bảo vệ trước từ lạ; $k \to \infty$ ép về phân phối đều $1/|V|$.</p>
  </div>
</div>

<!--
⏱ 45p: 10:30–12:00 | 73p: 17:30–20:00
👉 Chuyền mic cho Thức (Slide 9 - Demo 1)

Lưu ý bẫy thi CS188: phân biệt |X| (số giá trị của 1 biến) với |V| (kích thước từ điển Bag-of-Words). Giờ mời Thức trình diễn trực tiếp trên Demo 1!
-->

---
act: "Hồi 1 • DEMO LIVE #1"
presenter: "🎤 Thức"
timing: "⏱ 45p: 12:00–14:00 | 73p: 20:00–23:00"
---

# Demo 1: Bộ Lọc Spam Naïve Bayes & Laplace Smoothing ($k$)

<NaiveBayesDemo />

<!--
⏱ 45p: 12:00–14:00 | 73p: 20:00–23:00 (Demo 1)
👉 Cùng dẫn Quiz Hồi 1: Thiện & Thức (Slide 10)

Thao tác trực tiếp: chọn preset có từ "hcmus", bấm nút "Đặt k = 0 (Bẫy MLE!)" để cả lớp thấy tích xác suất sập về 0.0000, rồi kéo k lên 1.0 để giải cứu dự đoán!
-->

---
act: "Hồi 1 • Tổng Kết & Quiz"
presenter: "🎤 Thiện & Thức"
timing: "⏱ 45p: 14:00–15:30 | 73p: 23:00–25:00"
---

# Tổng Kết Hồi 1 & Câu Hỏi Lớp Học

<div class="ucb-grid-2" style="align-items:start;">
  <div class="ucb-card">
    <h3>Tóm Tắt &amp; Bước Chuyển Hồi 2</h3>
    <ul>
      <li>Naïve Bayes siêu nhanh, nhưng lãng phí công học cả $P(X \mid Y)$.</li>
      <li>Trong thực tế ta chỉ cần biết <strong>ranh giới phân tách</strong> Spam vs Ham!</li>
    </ul>
    <div class="ucb-callout">
      <strong>Chuyển giao sang Hồi 2:</strong> Không đếm xác suất nữa — hãy vẽ thẳng một đường ranh giới!
    </div>
  </div>
  <ClassroomQuiz quizId="act1" />
</div>

<!--
⏱ 45p: 14:00–15:30 | 73p: 23:00–25:00 (Quiz Hồi 1)
👉 Chuyền mic cho Thiện (Slide 11)

Cả hai cùng tương tác với lớp qua ClassroomQuiz Hồi 1, sau đó Thiện mở màn Hồi 2: Perceptron!
-->

---
act: "Hồi 2 • Perceptron & Logistic (Lec 21)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 15:30–17:00 | 73p: 25:00–27:30"
---

# Bước Ngoặt Discriminative: Vẽ Ranh Giới Quyết Định

<div class="ucb-grid-2">
  <div class="ucb-card gold">
    <h3>Linear Classifier (Bộ Phân Loại Tuyến Tính)</h3>
    <div class="ucb-formula">
      $$y = \begin{cases} +1 & \text{nếu } w \cdot f(x) \ge 0 \\ -1 & \text{nếu } w \cdot f(x) < 0 \end{cases}$$
    </div>
    <ul>
      <li>$f(x)$: vector đặc trưng (gắn thêm bias $1$ vào cuối để gộp $b$ vào $w$).</li>
      <li>$w$: vector pháp tuyến vuông góc với siêu phẳng phân cách.</li>
    </ul>
  </div>
  <div class="ucb-card cyan">
    <h3>Trực Giác Hình Học Tích Vô Hướng</h3>
    <v-clicks>
      <ul>
        <li>Siêu phẳng phân cách: tập các điểm thỏa $w \cdot f(x) = 0$.</li>
        <li>Điểm cùng phía vector $w$ $\rightarrow$ góc nhọn $\rightarrow w \cdot f(x) > 0$ ($+1$).</li>
        <li>Điểm phía đối diện $\rightarrow$ góc tù $\rightarrow w \cdot f(x) < 0$ ($-1$).</li>
      </ul>
    </v-clicks>
  </div>
</div>

<!--
⏱ 45p: 15:30–17:00 | 73p: 25:00–27:30
🎤 Thiện giữ mic sang Slide 12

Chuyển từ Generative (học phân phối sinh) sang Discriminative (học trực tiếp ranh giới w·f(x) = 0).
-->

---
act: "Hồi 2 • Perceptron & Logistic (Lec 21)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 17:00–18:30 | 73p: 27:30–30:00"
---

# Binary Perceptron: Học Từ Sai Lầm

<div class="ucb-grid-2">
  <div class="ucb-card">
    <h3>Vòng Lặp Huấn Luyện (CS188 Lec 21)</h3>
    <ol>
      <li>Khởi tạo $w = \mathbf{0}$.</li>
      <li>Với mỗi mẫu $(x, y^*)$, tính $y = \text{sign}(w \cdot f(x))$.</li>
      <li>Nếu $y = y^*$ (ĐÚNG): <strong>Giữ nguyên $w$!</strong></li>
      <li>Nếu $y \neq y^*$ (SAI): Cập nhật:</li>
    </ol>
    <div class="ucb-formula">
      $$w \leftarrow w + y^* \cdot f(x)$$
    </div>
  </div>
  <div class="ucb-card gold">
    <h3>Tại Sao Cộng/Trừ $f(x)$ Lại Kéo Đúng Hướng?</h3>
    <v-clicks>
      <ul>
        <li>Nếu $y^* = +1$ nhưng $w \cdot f(x) < 0$:</li>
        <li>$w_{\text{new}} \cdot f(x) = (w + f(x)) \cdot f(x) = w \cdot f(x) + \|f(x)\|^2$ $\rightarrow$ <strong>tăng lên!</strong></li>
        <li>Nếu $y^* = -1$: trừ $f(x)$ làm tích vô hướng <strong>giảm xuống</strong>!</li>
      </ul>
    </v-clicks>
  </div>
</div>

<!--
⏱ 45p: 17:00–18:30 | 73p: 27:30–30:00
👉 Chuyền mic cho Thức (Slide 13)

Nhấn mạnh tính chất Mistake-Driven: đoán đúng thì không đụng tới w; đoán sai mới xoay vector pháp tuyến w về phía đúng.
-->

---
act: "Hồi 2 • Perceptron & Logistic (Lec 21)"
presenter: "🎤 Thức"
timing: "⏱ 45p: 18:30–20:00 | 73p: 30:00–32:30"
---

# Multiclass Perceptron: Cuộc Đua Điểm Số

<div class="ucb-card cyan">
  <h3>Quy Tắc Dự Đoán Đa Lớp (Mỗi lớp $y$ giữ 1 vector $w_y$)</h3>
  <div class="ucb-formula">
    $$y = \arg\max_{y'} \left( w_{y'} \cdot f(x) \right)$$
  </div>
  <p style="font-size:0.84rem;">Binary Perceptron thực chất là trường hợp đặc biệt của Multiclass khi lớp âm có trọng số bằng $0$.</p>
</div>

<div class="ucb-card gold" style="margin-top:0.6rem;">
  <h3>Cập Nhật Khi Dự Đoán Sai ($y \neq y^*$)</h3>
  <div class="ucb-formula">
    $$w_y \leftarrow w_y - f(x) \quad \text{(Hạ điểm lớp đoán nhầm)} \qquad\qquad w_{y^*} \leftarrow w_{y^*} + f(x) \quad \text{(Tăng điểm lớp đúng)}$$
  </div>
  <p style="font-size:0.84rem;">Nếu đoán đúng ($y = y^*$), toàn bộ các vector $w_y$ được giữ nguyên.</p>
</div>

<!--
⏱ 45p: 18:30–20:00 | 73p: 30:00–32:30
🎤 Thức giữ mic sang Slide 14 (Demo 2)

Mở rộng từ 2 lớp sang K lớp: mỗi lớp có một vector trọng số riêng và thi đấu bằng điểm số w_y · f(x).
-->

---
act: "Hồi 2 • DEMO LIVE #2"
presenter: "🎤 Thức"
timing: "⏱ 45p: 20:00–22:30 | 73p: 32:30–37:30"
---

# Demo 2: Huấn Luyện Perceptron 2D Từng Bước

<PerceptronDemo />

<!--
⏱ 45p: 20:00–22:30 | 73p: 32:30–37:30 (Demo 2 + Game 3: Dây XOR)
👉 Chuyền mic cho Thiện (Slide 15)

Thử 3 preset: AND/OR (hội tụ nhanh), Dữ Liệu Nhiễu (dao động mãi không dừng), và XOR (bất khả thi cho 1 đường thẳng). (Nếu bản 73p, chơi Game 3: Căng dây tách 4 bạn đứng góc XOR).
-->

---
act: "Hồi 2 • Perceptron & Logistic (Lec 21)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 22:30–24:00 | 73p: 37:30–39:30"
---

# Ba Căn Bệnh Chí Mạng Của Perceptron

<div class="ucb-grid-3" style="margin-top:0.6rem;">
  <div class="ucb-card rose">
    <h3>1. Không Hội Tụ Khi Nhiễu</h3>
    <p>Nếu dữ liệu không tách tuyến tính hoàn toàn (Non-separable), vector $w$ sẽ dao động vô tận qua các epoch.</p>
  </div>
  <div class="ucb-card rose">
    <h3>2. Bất Lực Trước XOR</h3>
    <p>Không tồn tại đường thẳng đơn lẻ nào tách được $(0,0),(1,1)$ khỏi $(0,1),(1,0)$ trên mặt phẳng 2D.</p>
  </div>
  <div class="ucb-card gold">
    <h3>3. Quá Tự Tin (Cứng Nhắc)</h3>
    <p>Điểm sát ranh giới hay điểm ở tít xa đều bị gán nhãn $+1$ cứng nhắc, không có độ tin cậy xác suất!</p>
  </div>
</div>

<div class="ucb-callout" style="margin-top:0.8rem;">
  <strong>Giải pháp bước 1</strong> cho (1) &amp; (3): Thay ngưỡng cứng bằng <strong>Sigmoid &amp; Softmax (Logistic Regression)</strong>. Còn bài toán (2) XOR sẽ chờ <strong>Hồi 3 (Neural Nets)</strong> giải quyết!
</div>

<!--
⏱ 45p: 22:30–24:00 | 73p: 37:30–39:30
🎤 Thiện giữ mic sang Slide 16

Tổng hợp 3 hạn chế vừa thấy ở Demo 2: nhiễu không hội tụ, XOR bất khả thi, và thiếu xác suất.
-->

---
act: "Hồi 2 • Logistic Regression (Lec 21–22)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 24:00–25:30 | 73p: 39:30–41:30"
---

# Cứu Tinh Xác Suất: Sigmoid & Logistic Regression

<div class="ucb-grid-2">
  <div class="ucb-card gold">
    <h3>Hàm Sigmoid $\sigma(z)$</h3>
    <div class="ucb-formula">
      $$P(y = +1 \mid x) = \sigma(w \cdot f(x)) = \frac{1}{1 + e^{-w \cdot f(x)}}$$
    </div>
    <ul>
      <li>$z \to +\infty \Rightarrow P(y=+1 \mid x) \to 1$</li>
      <li>$z = 0 \Rightarrow P(y=+1 \mid x) = 0.5$ (ranh giới lưỡng lự)</li>
      <li>$z \to -\infty \Rightarrow P(y=+1 \mid x) \to 0$</li>
    </ul>
  </div>
  <div class="ucb-card cyan" style="display:flex;flex-direction:column;align-items:center;justify-content:center;">
    <h3>Đường Cong Sigmoid Mượt Mà</h3>
    <svg viewBox="0 0 320 170" style="width:100%;max-width:300px;">
      <line x1="20" y1="145" x2="300" y2="145" stroke="#475569" stroke-width="1.5"/>
      <line x1="160" y1="15" x2="160" y2="155" stroke="#475569" stroke-width="1.5"/>
      <line x1="20" y1="25" x2="300" y2="25" stroke="#334155" stroke-dasharray="4"/>
      <line x1="20" y1="85" x2="300" y2="85" stroke="#334155" stroke-dasharray="4"/>
      <path d="M 25 142 C 110 140, 130 85, 160 85 C 190 85, 210 30, 295 28" fill="none" stroke="#fdb515" stroke-width="3.5"/>
      <circle cx="160" cy="85" r="4.5" fill="#38bdf8"/>
      <text x="168" y="80" fill="#38bdf8" font-size="11">0.5</text>
      <text x="168" y="22" fill="#94a3b8" font-size="11">1.0</text>
      <text x="255" y="162" fill="#94a3b8" font-size="11">z = w·f(x)</text>
    </svg>
  </div>
</div>

<!--
⏱ 45p: 24:00–25:30 | 73p: 39:30–41:30
👉 Chuyền mic cho Thức (Slide 17)

Sigmoid nén điểm số tuyến tính từ (-∞, +∞) về xác suất mượt mà (0, 1) và khả vi ở mọi điểm.
-->

---
act: "Hồi 2 • Logistic Regression (Lec 21–22)"
presenter: "🎤 Thức"
timing: "⏱ 45p: 25:30–27:00 | 73p: 41:30–43:30"
---

# Mở Rộng Đa Lớp: Softmax & Maximum Likelihood

<div class="ucb-card gold">
  <h3>Hàm Softmax (Biến điểm số $K$ lớp thành phân phối xác suất)</h3>
  <div class="ucb-formula">
    $$P(y \mid x; w) = \frac{\exp(w_y \cdot f(x))}{\sum_{y'} \exp(w_{y'} \cdot f(x))}$$
  </div>
</div>

<div class="ucb-grid-2">
  <div class="ucb-card cyan">
    <h3>Mục Tiêu Maximum Likelihood (MLE)</h3>
    <div class="ucb-formula">
      $$\max_w \ell(w) = \sum_{i} \log P(y^{(i)} \mid x^{(i)}; w)$$
    </div>
    <p>Tương đương tối thiểu hóa <strong>Cross-Entropy Loss</strong>: $L(w) = -\ell(w)$.</p>
  </div>
  <div class="ucb-card emerald">
    <h3>Ưu Điểm Vượt Trội</h3>
    <ul>
      <li>Hàm mục tiêu trơn, khả vi liên tục ở mọi nơi!</li>
      <li>Không bị kẹt hay dao động vô hạn như Perceptron cứng.</li>
    </ul>
  </div>
</div>

<!--
⏱ 45p: 25:30–27:00 | 73p: 41:30–43:30
👉 Cùng dẫn Quiz Hồi 2: Thiện & Thức (Slide 18)

Softmax chuẩn hóa các activation thành xác suất dương cộng lại bằng 1. Ta tìm w bằng cách cực đại hóa Log-Likelihood.
-->

---
act: "Hồi 2 • Tổng Kết & Quiz"
presenter: "🎤 Thiện & Thức"
timing: "⏱ 45p: 27:00–28:30 | 73p: 43:30–45:30"
---

# Tổng Kết Hồi 2 & Câu Hỏi Lớp Học

<div class="ucb-grid-2" style="align-items:start;">
  <div class="ucb-card">
    <h3>Cầu Nối Sang Hồi 3 (Lecture 22)</h3>
    <ul>
      <li>Perceptron cập nhật rời rạc: $w \leftarrow w + y^* f(x)$.</li>
      <li>Logistic Regression &amp; Neural Nets có hàm mục tiêu liên tục $L(w)$ — cần một la bàn chỉ đường xuống thung lũng cực tiểu!</li>
    </ul>
    <div class="ucb-callout">
      <strong>Sẵn sàng vào Hồi 3:</strong> Gradient Descent &amp; Bộ Não Nơ-ron!
    </div>
  </div>
  <ClassroomQuiz quizId="act2" />
</div>

<!--
⏱ 45p: 27:00–28:30 | 73p: 43:30–45:30 (Quiz Hồi 2)
👉 Chuyền mic cho Thiện (Slide 19)

Mời lớp trả lời Quiz Hồi 2, sau đó Thiện mở đầu Hồi 3 về tối ưu hóa Gradient Descent!
-->

---
act: "Hồi 3 • Optimization (Lec 22)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 28:30–30:00 | 73p: 45:30–48:00"
---

# La Bàn Xuống Núi: Gradient Descent

<div class="ucb-grid-2">
  <div class="ucb-card gold">
    <h3>Công Thức Cập Nhật Gradient</h3>
    <div class="ucb-formula">
      $$\text{Gradient Descent (Giảm Loss): } w \leftarrow w - \alpha \nabla_w L(w)$$
    </div>
    <div class="ucb-formula">
      $$\text{Gradient Ascent (Tăng Likelihood): } w \leftarrow w + \alpha \nabla_w \ell(w)$$
    </div>
  </div>
  <div class="ucb-card cyan">
    <h3>Trực Giác Khai Triển Taylor Bậc 1</h3>
    <v-clicks>
      <ul>
        <li>$L(w + \delta) \approx L(w) + \nabla L(w) \cdot \delta$.</li>
        <li>Muốn $L(w + \delta)$ giảm mạnh nhất với bước đi nhỏ cố định $\Rightarrow$ chọn $\delta$ ngược hướng $\nabla L(w)$!</li>
        <li>$\alpha$ (Learning Rate): độ dài mỗi bước đi.</li>
      </ul>
    </v-clicks>
  </div>
</div>

<!--
⏱ 45p: 28:30–30:00 | 73p: 45:30–48:00
👉 Chuyền mic cho Thức (Slide 20)

CS188 Lec 22 trình bày Gradient Ascent trên Log-Likelihood (tương đương Gradient Descent trên Cross-Entropy Loss).
-->

---
act: "Hồi 3 • Optimization (Lec 22)"
presenter: "🎤 Thức"
timing: "⏱ 45p: 30:00–31:30 | 73p: 48:00–51:00"
---

# Nghệ Thuật Chọn Learning Rate ($\alpha$) & Mini-Batch SGD

<div class="ucb-grid-3">
  <div class="ucb-card">
    <h3>Batch Gradient</h3>
    <p>Tính đạo hàm trên toàn bộ $N$ mẫu rồi mới cập nhật 1 bước.</p>
    <p style="font-size:0.8rem;color:#94a3b8;">Chính xác nhưng rất chậm khi $N$ lên hàng triệu.</p>
  </div>
  <div class="ucb-card cyan">
    <h3>Stochastic (SGD)</h3>
    <p>Chọn ngẫu nhiên 1 mẫu $j$ và cập nhật ngay lập tức.</p>
    <p style="font-size:0.8rem;color:#94a3b8;">Siêu nhanh nhưng đường đi rung lắc mạnh.</p>
  </div>
  <div class="ucb-card gold">
    <h3>Mini-Batch (Chuẩn AI)</h3>
    <p>Lấy ngẫu nhiên nhóm nhỏ $J$ mẫu (vd: 32, 64, 256).</p>
    <p style="font-size:0.8rem;color:#34d399;">Tận dụng GPU song song + hội tụ ổn định!</p>
  </div>
</div>

<div class="ucb-callout" style="margin-top:0.75rem;">
  <strong>Quy tắc CS188 Lec 22:</strong> Thử nhiều giá trị $\alpha$ (Learning Rate Finder); một bước cập nhật tốt thường làm thay đổi trọng số khoảng <code>0.1% – 1%</code>.
</div>

<!--
⏱ 45p: 30:00–31:30 | 73p: 48:00–51:00 (Game 4: Bịt mắt dò α)
🎤 Thức giữ mic sang Slide 21 (Demo 3)

(Nếu bản 73p, chơi Game 4: Bịt mắt dò đáy thung lũng theo bước nhỏ/lớn). Giờ xem trực tiếp trên Demo 3!
-->

---
act: "Hồi 3 • DEMO LIVE #3"
presenter: "🎤 Thức"
timing: "⏱ 45p: 31:30–33:30 | 73p: 51:00–54:00"
---

# Demo 3: Mô Phỏng Gradient Descent & Learning Rate ($\alpha$)

<GradientDescentDemo />

<!--
⏱ 45p: 31:30–33:30 | 73p: 51:00–54:00 (Demo 3)
👉 Chuyền mic cho Thiện (Slide 22)

Thử lần lượt 3 preset: α=0.02 (rùa bò), α=0.18 (chuẩn đẹp), α=1.05 (nổ phân kỳ!), và chuyển địa hình Non-Convex Hills để thấy cực tiểu địa phương.
-->

---
act: "Hồi 3 • Neural Networks (Lec 22)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 33:30–35:00 | 73p: 54:00–56:30"
---

# Từ Logistic Regression Đến Mạng Nơ-ron Sâu

<div class="ucb-grid-2">
  <div class="ucb-card">
    <h3>Logistic Regression (Mạng 1 Tầng)</h3>
    <p>Đặc trưng $f(x)$ phải do con người thiết kế thủ công (hand-crafted features), mô hình chỉ học trọng số kết hợp tuyến tính.</p>
    <div class="ucb-formula">$$\hat{y} = \text{Softmax}(W \cdot f(x))$$</div>
  </div>
  <div class="ucb-card gold">
    <h3>Deep Neural Network (Tự Học Đặc Trưng)</h3>
    <p>Các tầng ẩn tự động trích xuất đặc trưng trừu tượng từ dữ liệu thô (pixel $\rightarrow$ cạnh $\rightarrow$ bộ phận $\rightarrow$ vật thể)!</p>
    <div class="ucb-formula">
      $$h = g(W^{(1)}x + b^{(1)}) \qquad \hat{y} = \text{Softmax}(W^{(2)}h + b^{(2)})$$
    </div>
  </div>
</div>

<!--
⏱ 45p: 33:30–35:00 | 73p: 54:00–56:30
🎤 Thiện giữ mic sang Slide 23

Đây là bước chuyển vĩ đại nhất của Lec 22: Neural Network không chỉ học bộ phân loại cuối mà tự học luôn bộ trích xuất đặc trưng h!
-->

---
act: "Hồi 3 • Neural Networks (Lec 22)"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 35:00–36:30 | 73p: 56:30–59:00"
---

# Sức Mạnh Phi Tuyến: Tại Sao Phải Có Activation?

<div class="ucb-grid-3">
  <div class="ucb-card gold">
    <h3>ReLU (Phổ Biến Nhất)</h3>
    <div class="ucb-formula">$$g(z) = \max(0, z)$$</div>
    <p>Tính cực nhanh, giảm suy biến đạo hàm ở miền dương.</p>
  </div>
  <div class="ucb-card cyan">
    <h3>Sigmoid</h3>
    <div class="ucb-formula">$$g(z) = \frac{1}{1 + e^{-z}}$$</div>
    <p>Nén đầu ra về $(0, 1)$, phù hợp xác suất nhị phân.</p>
  </div>
  <div class="ucb-card emerald">
    <h3>Tanh</h3>
    <div class="ucb-formula">$$g(z) = \tanh(z)$$</div>
    <p>Đối xứng quanh $0$ trong khoảng $(-1, 1)$.</p>
  </div>
</div>

<div class="ucb-callout" style="margin-top:0.75rem;border-color:rgba(251,113,133,0.5);background:rgba(251,113,133,0.12);color:#fecdd3;">
  <strong>Chứng minh nhanh:</strong> Nếu thiếu Activation phi tuyến $\Rightarrow W_2(W_1 x) = (W_2 W_1) x = W_{\text{mới}} \cdot x \Rightarrow$ Mạng sâu 100 tầng sụp đổ về 1 đường thẳng!
</div>

<!--
⏱ 45p: 35:00–36:30 | 73p: 56:30–59:00
👉 Chuyền mic cho Thức (Slide 24)

Nhấn mạnh phép chứng minh đại số: tích các ma trận tuyến tính vẫn là 1 ma trận tuyến tính, nên phi tuyến là điều kiện sống còn.
-->

---
act: "Hồi 3 • Neural Networks (Lec 22)"
presenter: "🎤 Thức"
timing: "⏱ 45p: 36:30–38:00 | 73p: 59:00–61:00"
---

# Định Lý Xấp Xỉ Vạn Năng (Universal Approximation)

<div class="ucb-card gold">
  <h3>Universal Function Approximation Theorem (Cybenko 1989, Hornik 1991)</h3>
  <p><em>"Mạng nơ-ron 2 tầng (1 tầng ẩn đủ rộng với hàm kích hoạt phi tuyến) có thể xấp xỉ bất kỳ hàm liên tục $f(x)$ nào trên miền đóng bị chặn với sai số nhỏ tùy ý $\varepsilon > 0$."</em></p>
</div>

<div class="ucb-grid-2" style="margin-top:0.65rem;">
  <div class="ucb-card cyan">
    <h3>Ý Nghĩa Hình Học</h3>
    <p>Tầng ẩn bẻ cong không gian đầu vào $(x_1, x_2)$ sang không gian ẩn $(h_1, h_2)$ nơi dữ liệu XOR trở nên tách tuyến tính được!</p>
  </div>
  <div class="ucb-card">
    <h3>Mạng Sâu Trong Thực Tế</h3>
    <p>Dù 2 tầng đủ về lý thuyết, mạng sâu nhiều tầng học biểu diễn phân cấp gọn hơn rất nhiều với ít tham số hơn.</p>
  </div>
</div>

<!--
⏱ 45p: 36:30–38:00 | 73p: 59:00–61:00
🎤 Thức giữ mic sang Slide 25 (Demo 4A)

Chuẩn bị cho Demo 4A: tận mắt thấy 2 nơ-ron ẩn biến đổi mặt phẳng XOR!
-->

---
act: "Hồi 3 • DEMO LIVE #4A"
presenter: "🎤 Thức"
timing: "⏱ 45p: 38:00–40:00 | 73p: 61:00–64:00"
---

# Demo 4A: Mạng Nơ-ron 2 Tầng Giải XOR & Đổi Activation

<NeuralXorDemo />

<!--
⏱ 45p: 38:00–40:00 | 73p: 61:00–64:00 (Demo 4A)
👉 Chuyền mic cho Thiện (Slide 26 - Demo 4B)

Bấm Train 50 Epochs với Tanh/ReLU để giải XOR 100%, sau đó bấm "Tuyến tính" để chứng minh LIVE đường biên cong sụp đổ thành 1 đường thẳng thất bại!
-->

---
act: "Hồi 3 • DEMO LIVE #4B"
presenter: "🎤 Thiện"
timing: "⏱ 45p: 40:00–42:00 | 73p: 64:00–67:30"
---

# Demo 4B: Đồ Thị Tính Toán & Backpropagation (Chain Rule)

<div style="font-size:0.78rem;color:#94a3b8;margin-bottom:0.25rem;">
  Chain Rule: $\frac{\partial L}{\partial w} = \frac{\partial L}{\partial \hat{y}} \cdot \frac{\partial \hat{y}}{\partial z} \cdot \frac{\partial z}{\partial u} \cdot \frac{\partial u}{\partial w}$
</div>

<BackpropDemo />

<!--
⏱ 45p: 40:00–42:00 | 73p: 64:00–67:30 (Demo 4B)
👉 Chuyền mic cho Thức (Slide 27)

Chỉnh (x, w, b, y*), bấm Forward -> (sáng xanh trái sang phải) rồi <- Backward Chain Rule (sáng đỏ phải sang trái), cuối cùng bấm Cập nhật w để thấy Loss giảm!
-->

---
act: "Hồi 3 • Thực Tế & Tương Lai (Lec 22)"
presenter: "🎤 Thức"
timing: "⏱ 45p: 42:00–43:30 | 73p: 67:30–69:30"
---

# Automatic Differentiation & Cuộc Cách Mạng Deep Learning

<div class="ucb-grid-2">
  <div class="ucb-card cyan">
    <h3>Automatic Differentiation (Autograd)</h3>
    <v-clicks>
      <ul>
        <li>Kỹ sư chỉ cần lập trình hàm tiến <code>forward(x, w)</code>.</li>
        <li>PyTorch / TensorFlow tự động dựng đồ thị tính toán và chạy Chain Rule ngược để tính toàn bộ $\nabla_w L$!</li>
      </ul>
    </v-clicks>
  </div>
  <div class="ucb-card gold">
    <h3>Bước Nhảy Vọt Thị Giác Máy Tính</h3>
    <v-clicks>
      <ul>
        <li><strong>Trước 2012:</strong> Đặc trưng thủ công (HoG, SIFT) + Linear/SVM.</li>
        <li><strong>Từ AlexNet (2012):</strong> Deep Neural Network tự học đặc trưng từ pixel thô, mở ra kỷ nguyên Vision &amp; Transformers!</li>
      </ul>
    </v-clicks>
  </div>
</div>

<!--
⏱ 45p: 42:00–43:30 | 73p: 67:30–69:30
👉 Cùng tổng kết & Q&A: Thiện & Thức (Slide 28)

Kết nối lý thuyết Backprop trong CS188 với PyTorch/TensorFlow và cột mốc AlexNet 2012.
-->

---
act: "Tổng Kết Hành Trình & Q&A"
presenter: "🎤 Thiện & Thức"
timing: "⏱ 45p: 43:30–45:00 | 73p: 69:30–73:00"
---

# Bảng Vàng Tổng Kết 3 Hồi & Hỏi Đáp (Q&A)

<div class="ucb-grid-2" style="align-items:start;">
  <div>
    <table class="ucb-table" style="font-size:0.74rem;">
      <thead>
        <tr><th>Mô Hình</th><th>Loại</th><th>Cách Học</th><th>Giới Hạn</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>Naïve Bayes</strong></td><td>Generative</td><td>Đếm + Laplace ($k$)</td><td>Độc lập có điều kiện</td></tr>
        <tr><td><strong>Perceptron</strong></td><td>Discriminative</td><td>$w \leftarrow w + y^* f(x)$</td><td>Nhiễu &amp; XOR</td></tr>
        <tr><td><strong>Logistic / Softmax</strong></td><td>Discriminative</td><td>Gradient + MLE</td><td>Ranh giới tuyến tính</td></tr>
        <tr><td><strong>Neural Networks</strong></td><td>Deep Learning</td><td>Gradient + Backprop</td><td>Cần dữ liệu &amp; $\alpha$ tốt</td></tr>
      </tbody>
    </table>
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.55rem;">
      <a class="ucb-link-btn gold" href="./CS188-Sp25-ML123-Thien-Thuc.pptx" download>📥 Tải PPTX</a>
      <a class="ucb-link-btn" href="https://github.com/pnthuc/cs188-sp25-ml123-presentation/tree/main/docs" target="_blank" rel="noopener">📚 Ôn tập docs/</a>
    </div>
  </div>
  <ClassroomQuiz quizId="act3" />
</div>

<!--
⏱ 45p: 43:30–45:00 | 73p: 69:30–73:00 (Q&A)
🎬 Kết thúc & Mời Q&A!

Cảm ơn thầy/cô và các bạn đã lắng nghe hành trình 3 hồi của Tống Phúc Thiện (24120141) và Phan Ngọc Thức (24120228). Mời cả lớp làm nhanh Quiz Hồi 3 và đặt câu hỏi!
-->
