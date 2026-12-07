---
theme: default
colorSchema: light
routerMode: hash
aspectRatio: 16/9
canvasWidth: 1120
transition: slide-left
drawings:
  enabled: true
fonts:
  sans: Plus Jakarta Sans
  serif: Newsreader
  mono: IBM Plex Mono
  provider: google
title: "CS188 Sp25 (Bài 20–22): Từ Nhà thống kê ngây thơ đến Mạng nơ-ron — Thiện và Thức"
act: "Mở đầu"
presenter: "Thiện và Thức"
timing: "45p 00:00–01:30 | 73p 00:00–02:00"
layout: cover
---

# Từ nhà thống kê ngây thơ đến mạng nơ-ron
## UC Berkeley CS188 Spring 2025 — Bài giảng 20, 21 và 22

Bài trình bày phân tích quá trình chuyển dịch từ mô hình xác suất sinh sang bộ phân loại tuyến tính, tối ưu hóa liên tục và mạng nơ-ron nhiều tầng.

<div class="mono-cols-2" style="margin-top:18px;">
<div class="mono-panel">

### Tống Phúc Thiện

`MSSV 24120141` — Phụ trách luân phiên cả ba phần

</div>
<div class="mono-panel">

### Phan Ngọc Thức

`MSSV 24120228` — Phụ trách luân phiên cả ba phần

</div>
</div>

<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:18px;align-items:center;">
  <a class="mono-btn-link" href="./CS188-Sp25-ML123-Thien-Thuc.pptx" download>Tải bản PowerPoint (.pptx)</a>
  <a class="mono-btn-link" href="https://github.com/pnthuc/cs188-sp25-ml123-presentation/tree/main/docs" target="_blank" rel="noopener">Tài liệu tham khảo (docs/)</a>
  <span class="font-mono" style="font-size:12px;color:#5B627D;">Phím tắt: Mũi tên chuyển trang, P mở ghi chú, O xem toàn bộ, C vẽ trực tiếp</span>
</div>

<!--
45p 00:00–01:30 | 73p 00:00–02:00
Chuyền mic cho Thiện (Trang 2)

Chào mừng thầy, cô và các bạn. Hôm nay Tống Phúc Thiện và Phan Ngọc Thức sẽ luân phiên trình bày ba bài giảng Học máy cốt lõi của CS188 Spring 2025 (Bài 20, 21, 22) qua 30 trang trình chiếu và năm mô phỏng trực tiếp.
-->

---
act: "Mở đầu — Toàn cảnh CS188"
presenter: "Thiện"
timing: "45p 01:30–03:00 | 73p 02:00–05:00"
---

# Bước chuyển CS188 từ Bài 1–19 sang Học máy

<div class="mono-cols-2">
<div class="mono-panel">

### Giai đoạn 1 (Bài 1–19): Sử dụng mô hình có sẵn

| Chủ đề | Mô hình cho trước |
| :--- | :--- |
| Tìm kiếm và CSP | Đồ thị trạng thái, hàm chi phí và ràng buộc đã được cho trước. |
| MDP và Expectimax | Hàm phần thưởng $R$ và xác suất chuyển trạng thái $T$ có sẵn. |
| Mạng Bayes | Bảng xác suất có điều kiện CPT do chuyên gia cung cấp. |

</div>
<div class="mono-panel recessed">

### Giai đoạn 2 (Bài 20–22): Học mô hình từ dữ liệu

| Thành phần | Vai trò trong Học máy |
| :--- | :--- |
| Dữ liệu đầu vào | Tập mẫu gán nhãn $(x, y^*)$ thu thập từ quan sát thực tế. |
| Mục tiêu học máy | Ước lượng tham số mô hình sao cho dự đoán đúng trên dữ liệu mới. |
| Lý do cần thiết | Không thể viết tay hàng triệu quy tắc cho văn bản và hình ảnh. |

</div>
</div>

<!--
45p 01:30–03:00 | 73p 02:00–05:00 (Trò chơi 1: Luật If-Else)
Chuyền mic cho Thức (Trang 3)

Từ bài 1 đến bài 19, ta luôn giả định đã biết trước mô hình môi trường. Từ bài 20, Học máy đặt câu hỏi: làm sao máy tự rút ra các xác suất và trọng số đó từ dữ liệu kinh nghiệm.
-->

---
act: "Mở đầu — Cấu trúc ba phần"
presenter: "Thức"
timing: "45p 03:00–04:30 | 73p 05:00–07:00"
---

# Ba bài toán nối tiếp nhau trong Bài 20–22

| Bài giảng | Mô hình đại diện | Ý tưởng cốt lõi | Giới hạn thúc đẩy bước tiếp theo |
| :--- | :--- | :--- | :--- |
| Bài 20 (ML 1) | Naïve Bayes | Học phân phối sinh $P(Y, F)$ bằng đếm tần suất và làm trơn Laplace. | Giả định độc lập có điều kiện và chi phí học cả phân phối $P(X \mid Y)$. |
| Bài 21 (ML 2) | Perceptron và Logistic | Học trực tiếp ranh giới quyết định tuyến tính $w \cdot f(x) = 0$. | Không hội tụ khi dữ liệu nhiễu và không giải được bài toán XOR. |
| Bài 22 (ML 3) | Hạ gradient và Mạng nơ-ron | Tối ưu liên tục bằng đạo hàm và học đặc trưng phi tuyến nhiều tầng. | Yêu cầu chọn tốc độ học hợp lý và lượng dữ liệu đủ lớn. |

<!--
45p 03:00–04:30 | 73p 05:00–07:00
Chuyền mic cho Thiện (Trang 4)

Ba bài giảng nối tiếp nhau theo chuỗi vấn đề và giải pháp: mỗi mô hình mới ra đời để khắc phục đúng giới hạn của mô hình đứng trước nó.
-->

---
act: "Phần 1 — Naïve Bayes (Bài 20)"
presenter: "Thiện"
timing: "45p 04:30–06:00 | 73p 07:00–09:30"
---

# Bài 20: Phân loại có giám sát và mô hình sinh

<div class="mono-cols-2">
<div class="mono-panel">

### Đặt bài toán phân loại (Classification)

| Thành phần | Mô tả |
| :--- | :--- |
| Đầu vào $x$ | Một bức thư điện tử hoặc lưới điểm ảnh chữ số viết tay. |
| Đầu ra $y$ | Nhãn rời rạc từ tập hữu hạn (spam/ham hoặc chữ số $0$ đến $9$). |
| Hướng tiếp cận sinh | Xây dựng phân phối đồng thời $P(Y, F_1, \dots, F_n)$ rồi suy ra $P(Y \mid F)$. |

<div class="mono-formula">

$$y^* = \arg\max_y P(Y = y \mid F_1 = f_1, \dots, F_n = f_n)$$

</div>
</div>
<div class="mono-panel recessed">

### Minh họa trực giác quy tắc Bayes

Thay vì đoán trực tiếp nhãn $y$ từ hàng nghìn đặc trưng, mô hình sinh đặt câu hỏi: nếu biết trước nhãn là $y$, xác suất sinh ra các đặc trưng $f_1, \dots, f_n$ là bao nhiêu.

<div class="mono-formula">

$$P(Y \mid F_1, \dots, F_n) = \frac{P(Y) \, P(F_1, \dots, F_n \mid Y)}{P(F_1, \dots, F_n)}$$

</div>
</div>
</div>

<!--
45p 04:30–06:00 | 73p 07:00–09:30
Thiện giữ mic sang Trang 5

Mở đầu Bài 20: phân loại có giám sát là bài toán dự đoán nhãn rời rạc. Hướng mô hình sinh sử dụng quy tắc Bayes để suy ngược từ xác suất sinh đặc trưng về xác suất nhãn.
-->

---
act: "Phần 1 — Naïve Bayes (Bài 20)"
presenter: "Thiện"
timing: "45p 06:00–07:30 | 73p 09:30–12:00"
---

# Cấu trúc mạng Bayes và độc lập có điều kiện

<div class="mono-cols-2">
<div class="mono-panel">

### Giả định độc lập có điều kiện

Nếu không có giả định đơn giản hóa, bảng phân phối đồng thời của $n$ đặc trưng nhị phân cần $O(2^n)$ tham số. Naïve Bayes giả định mọi đặc trưng $F_i$ độc lập với nhau khi đã biết nhãn $Y$.

<div class="mono-formula">

$$P(Y, F_1, \dots, F_n) = P(Y) \prod_{i=1}^{n} P(F_i \mid Y)$$

</div>

Số lượng tham số giảm từ hàm mũ $O(2^n)$ xuống tuyến tính $O(n)$.

</div>
<div class="mono-panel recessed">

### Đồ thị mạng Bayes dạng sao

<svg viewBox="0 0 300 175" style="width:260px;height:155px;display:block;margin:10px auto 0;">
  <circle cx="150" cy="34" r="22" fill="#F5F2E8" stroke="#1F2BE0" stroke-width="2" />
  <text x="150" y="39" text-anchor="middle" fill="#1F2BE0" font-family="IBM Plex Mono" font-size="14">Y</text>
  <line x1="136" y1="52" x2="62" y2="112" stroke="#1F2BE0" stroke-width="1.5" />
  <line x1="150" y1="56" x2="150" y2="112" stroke="#1F2BE0" stroke-width="1.5" />
  <line x1="164" y1="52" x2="238" y2="112" stroke="#1F2BE0" stroke-width="1.5" />
  <circle cx="54" cy="134" r="20" fill="#EBE6D6" stroke="#161D3F" stroke-width="1.5" />
  <text x="54" y="139" text-anchor="middle" fill="#161D3F" font-family="IBM Plex Mono" font-size="13">F1</text>
  <circle cx="150" cy="134" r="20" fill="#EBE6D6" stroke="#161D3F" stroke-width="1.5" />
  <text x="150" y="139" text-anchor="middle" fill="#161D3F" font-family="IBM Plex Mono" font-size="13">F2</text>
  <circle cx="246" cy="134" r="20" fill="#EBE6D6" stroke="#161D3F" stroke-width="1.5" />
  <text x="246" y="139" text-anchor="middle" fill="#161D3F" font-family="IBM Plex Mono" font-size="13">Fn</text>
</svg>

</div>
</div>

<!--
45p 06:00–07:30 | 73p 09:30–12:00
Chuyền mic cho Thức (Trang 6)

Chữ "ngây thơ" xuất phát từ giả định rằng các đặc trưng hoàn toàn độc lập với nhau khi biết Y. Dù thực tế các từ hay điểm ảnh có liên kết, giả định này giúp tính toán gọn nhẹ.
-->

---
act: "Phần 1 — Naïve Bayes (Bài 20)"
presenter: "Thức"
timing: "45p 07:30–09:00 | 73p 12:00–14:30"
---

# Quy trình suy luận hậu nghiệm và miền logarit

<div class="mono-cols-3">
<div class="mono-panel">

### Bước 1: Xác suất đồng thời

Tính tích tiên nghiệm và khả năng sinh cho từng nhãn $y$:

<div class="mono-formula">

$$P(y, f_{1..n}) = P(y)\prod_{i=1}^n P(f_i \mid y)$$

</div>
</div>
<div class="mono-panel">

### Bước 2: Xác suất biên

Cộng gộp qua tất cả các nhãn có thể của biến $Y$:

<div class="mono-formula">

$$P(f_{1..n}) = \sum_y P(y, f_{1..n})$$

</div>
</div>
<div class="mono-panel">

### Bước 3: Chuẩn hóa

Chia Bước 1 cho Bước 2 để thu phân phối hậu nghiệm:

<div class="mono-formula">

$$P(y \mid f_{1..n}) = \frac{P(y, f_{1..n})}{P(f_{1..n})}$$

</div>
</div>
</div>

<div class="mono-note">

Khi số lượng đặc trưng $n$ lớn, tích nhiều xác suất nhỏ dễ gây tràn số dưới (underflow). Ta chuyển sang tổng logarit để ổn định số học: $\log P(y) + \sum_{i=1}^n \log P(f_i \mid y)$.

</div>

<!--
45p 07:30–09:00 | 73p 12:00–14:30
Thức giữ mic sang Trang 7

Đây là ba bước suy luận chuẩn trong Bài 20. Khi lập trình thực tế, phép nhân hàng nghìn xác suất sẽ tiệm cận 0, nên ta luôn cộng logarit.
-->

---
act: "Phần 1 — Naïve Bayes (Bài 20)"
presenter: "Thức"
timing: "45p 09:00–10:30 | 73p 14:30–17:00"
---

# Mô hình túi từ và đặc trưng điểm ảnh

<div class="mono-cols-2">
<div class="mono-panel">

### Mô hình túi từ (Bag-of-Words) cho văn bản

Mỗi vị trí từ thứ $i$ trong thư được mô hình hóa thành biến ngẫu nhiên $W_i$, dùng chung một bảng phân phối điều kiện $P(W \mid Y)$ trên toàn bộ từ điển $|V|$.

<div class="mono-formula">

$$P(\text{spam} \mid w_1 \dots w_n) \propto P(\text{spam}) \prod_{i=1}^n P(w_i \mid \text{spam})$$

</div>

Thứ tự từ bị bỏ qua, chỉ giữ lại tần suất xuất hiện.

</div>
<div class="mono-panel">

### Tỷ lệ cược đặc trưng (Odds Ratio)

| Từ $w$ | $P(w \mid \text{spam})$ | $P(w \mid \text{ham})$ | Tỷ lệ Spam/Ham |
| :--- | :--- | :--- | :--- |
| `free` | 0.080 | 0.005 | 16.0 |
| `winner` | 0.060 | 0.002 | 30.0 |
| `deadline` | 0.004 | 0.045 | 0.09 |
| `lecture` | 0.002 | 0.050 | 0.04 |

</div>
</div>

<!--
45p 09:00–10:30 | 73p 14:30–17:00
Chuyền mic cho Thiện (Trang 8)

Với ảnh chữ số, mỗi ô điểm ảnh là một biến nhị phân. Với văn bản có độ dài thay đổi, mô hình túi từ dùng chung bảng xác suất P(W|Y) cho mọi vị trí.
-->

---
act: "Phần 1 — Naïve Bayes (Bài 20)"
presenter: "Thiện"
timing: "45p 10:30–12:00 | 73p 17:00–19:30"
---

# Ước lượng MLE và ba tập dữ liệu

<div class="mono-cols-2">
<div class="mono-panel">

### Ba tập dữ liệu tách biệt

| Tập dữ liệu | Mục đích sử dụng |
| :--- | :--- |
| Tập huấn luyện (Training) | Dùng để học tham số $P(Y)$ và $P(F_i \mid Y)$. |
| Tập kiểm định (Held-Out) | Dùng để tinh chỉnh siêu tham số như hệ số làm trơn $k$. |
| Tập kiểm tra (Test) | Chỉ dùng một lần cuối cùng để đo khả năng tổng quát hóa. |

</div>
<div class="mono-panel recessed">

### Ước lượng hợp lý cực đại (MLE)

Tần suất tương đối trên tập huấn luyện chính là nghiệm MLE của phân phối đa thức:

<div class="mono-formula">

$$P_{\text{MLE}}(x) = \frac{c(x)}{N} \qquad P_{\text{MLE}}(w \mid y) = \frac{c(w, y)}{\sum_{w'} c(w', y)}$$

</div>

Nguyên lý Tối thiểu hóa Rủi ro Thực nghiệm (ERM) tìm mô hình đạt lỗi thấp nhất trên tập mẫu.

</div>
</div>

<!--
45p 10:30–12:00 | 73p 17:00–19:30
Thiện giữ mic sang Trang 9

Tuyệt đối không điều chỉnh siêu tham số trên tập Test. Ước lượng MLE bằng cách đếm tần suất rất trực quan nhưng ẩn chứa rủi ro lớn khi gặp sự kiện chưa từng xuất hiện.
-->

---
act: "Phần 1 — Naïve Bayes (Bài 20)"
presenter: "Thiện"
timing: "45p 12:00–13:30 | 73p 19:30–22:00"
---

# Quá khớp và phép làm trơn Laplace

<div class="mono-panel">

### Công thức làm trơn Laplace (Laplace Smoothing)

<div class="mono-formula">

$$P_{\text{LAP}, k}(x) = \frac{c(x) + k}{N + k \cdot |X|} \qquad\qquad P_{\text{LAP}, k}(w \mid y) = \frac{c(w, y) + k}{\sum_{w'} c(w', y) + k \cdot |V|}$$

</div>
</div>

<div class="mono-cols-2" style="margin-top:10px;">
<div class="mono-panel">

### Hệ quả khi $k = 0$ (Quá khớp MLE)

Chỉ cần một từ lạ xuất hiện trong thư mới có $c(w, \text{spam}) = 0$, xác suất điều kiện bằng $0$ sẽ kéo toàn bộ tích xác suất về $0.0000$, bất chấp mọi bằng chứng khác.

</div>
<div class="mono-panel recessed">

### Vai trò của siêu tham số $k > 0$

Giả sử đã quan sát mỗi kết quả thêm $k$ lần. Khi $k$ vừa phải (0.5 đến 1), mô hình tránh được bẫy số 0; khi $k \to \infty$, phân phối bị ép phẳng về đều $1 / |V|$.

</div>
</div>

<!--
45p 12:00–13:30 | 73p 19:30–22:00
Chuyền mic cho Thức (Trang 10 - Mô phỏng 1)

Lưu ý phân biệt |X| (số giá trị của một biến) với |V| (kích thước từ điển). Mời Thức trình bày Mô phỏng 1 để kiểm chứng tác động của k.
-->

---
act: "Phần 1 — Mô phỏng 1"
presenter: "Thức"
timing: "45p 13:30–15:30 | 73p 22:00–25:00"
---

# Mô phỏng 1: Bộ lọc Spam Naïve Bayes và hệ số Laplace

<NaiveBayesDemo />

<!--
45p 13:30–15:30 | 73p 22:00–25:00 (Mô phỏng 1)
Cùng dẫn Câu hỏi Phần 1: Thiện và Thức (Trang 11)

Chọn mẫu thư có từ "hcmus", đặt k = 0 để thấy cả P(spam|email) và P(ham|email) sập về 0.0000, sau đó tăng k lên 1.0 để khôi phục dự đoán chính xác.
-->

---
act: "Phần 1 — Đánh giá và Kiểm tra"
presenter: "Thiện và Thức"
timing: "45p 15:30–17:00 | 73p 25:00–27:00"
---

# Đánh giá Naïve Bayes và câu hỏi kiểm tra

<div class="mono-cols-2" style="align-items:start;">
<div class="mono-panel">

### Ưu điểm và giới hạn dẫn sang Bài 21

| Tiêu chí | Nhận xét |
| :--- | :--- |
| Độ chính xác | $\text{Accuracy} = \frac{TP + TN}{TP + FP + TN + FN}$. |
| Ưu điểm | Huấn luyện chỉ cần một lượt đếm qua dữ liệu, ít tham số. |
| Hạn chế | Phải học phân phối sinh $P(X \mid Y)$ thay vì tập trung vào ranh giới phân tách các lớp. |

</div>
<ClassroomQuiz quizId="act1" />
</div>

<!--
45p 15:30–17:00 | 73p 25:00–27:00 (Câu hỏi Phần 1)
Chuyền mic cho Thiện (Trang 12)

Cả hai cùng giải đáp câu hỏi trắc nghiệm Phần 1 với lớp, rồi Thiện chuyển sang Bài 21: Bộ phân loại tuyến tính.
-->

---
act: "Phần 2 — Perceptron và Logistic (Bài 21)"
presenter: "Thiện"
timing: "45p 17:00–18:30 | 73p 27:00–29:30"
---

# Bài 21: Bộ phân loại tuyến tính và siêu phẳng

<div class="mono-cols-2">
<div class="mono-panel">

### Quy tắc quyết định nhị phân

<div class="mono-formula">

$$y = \begin{cases} +1 & \text{nếu } w \cdot f(x) \ge 0 \\ -1 & \text{nếu } w \cdot f(x) < 0 \end{cases}$$

</div>

| Thành phần | Vai trò |
| :--- | :--- |
| Vector đặc trưng $f(x)$ | Chứa các giá trị đầu vào, thường thêm thành phần $1$ cho hệ số tự do $b$. |
| Vector trọng số $w$ | Vector pháp tuyến vuông góc với siêu phẳng $w \cdot f(x) = 0$. |

</div>
<div class="mono-panel recessed">

### Ý nghĩa hình học của tích vô hướng

Siêu phẳng $w \cdot f(x) = 0$ chia không gian đặc trưng thành hai nửa không gian (half-spaces):

- Điểm nằm cùng phía với $w$ tạo góc nhọn, cho $w \cdot f(x) > 0$ và nhận nhãn $+1$.
- Điểm nằm phía đối diện tạo góc tù, cho $w \cdot f(x) < 0$ và nhận nhãn $-1$.

</div>
</div>

<!--
45p 17:00–18:30 | 73p 27:00–29:30
Thiện giữ mic sang Trang 13

Khác với Naïve Bayes, bộ phân loại phân biệt (Discriminative) không ước lượng P(X|Y) mà học thẳng siêu phẳng phân tách hai lớp.
-->

---
act: "Phần 2 — Perceptron và Logistic (Bài 21)"
presenter: "Thiện"
timing: "45p 18:30–20:00 | 73p 29:30–32:00"
---

# Thuật toán Binary Perceptron

<div class="mono-cols-2">
<div class="mono-panel">

### Quy trình học dựa trên sai lầm

1. Khởi tạo vector trọng số $w = \mathbf{0}$.
2. Với mỗi mẫu $(x, y^*)$, dự đoán $y = \text{sign}(w \cdot f(x))$.
3. Nếu $y = y^*$ (dự đoán đúng): giữ nguyên $w$.
4. Nếu $y \neq y^*$ (dự đoán sai): cập nhật trọng số:

<div class="mono-formula">

$$w \leftarrow w + y^* \cdot f(x)$$

</div>
</div>
<div class="mono-panel recessed">

### Chứng minh hướng cập nhật

Giả sử nhãn thật $y^* = +1$ nhưng mô hình đoán sai $w \cdot f(x) < 0$. Sau cập nhật $w_{\text{new}} = w + f(x)$:

<div class="mono-formula">

$$w_{\text{new}} \cdot f(x) = w \cdot f(x) + \|f(x)\|^2 > w \cdot f(x)$$

</div>

Tích vô hướng tăng lên, xoay siêu phẳng về phía phân loại đúng điểm $x$.

</div>
</div>

<!--
45p 18:30–20:00 | 73p 29:30–32:00
Chuyền mic cho Thức (Trang 14)

Perceptron chỉ cập nhật khi gặp lỗi (mistake-driven). Khi đoán đúng, trọng số không thay đổi.
-->

---
act: "Phần 2 — Perceptron và Logistic (Bài 21)"
presenter: "Thức"
timing: "45p 20:00–21:30 | 73p 32:00–34:30"
---

# Multiclass Perceptron

<div class="mono-panel">

### Quy tắc quyết định đa lớp

Mỗi lớp $y$ sở hữu một vector trọng số riêng $w_y$. Điểm số (activation) của lớp $y$ là $w_y \cdot f(x)$, và lớp có điểm cao nhất được chọn:

<div class="mono-formula">

$$y = \arg\max_{y'} \left( w_{y'} \cdot f(x) \right)$$

</div>
</div>

<div class="mono-panel recessed" style="margin-top:10px;">

### Quy tắc cập nhật khi dự đoán sai ($y \neq y^*$)

<div class="mono-formula">

$$w_y \leftarrow w_y - f(x) \qquad\qquad w_{y^*} \leftarrow w_{y^*} + f(x)$$

</div>

Ta hạ điểm của lớp đoán nhầm $y$ bằng cách trừ $f(x)$ và nâng điểm của lớp đúng $y^*$ bằng cách cộng $f(x)$. Trường hợp nhị phân là trường hợp riêng khi lớp âm có trọng số cố định bằng $0$.

</div>

<!--
45p 20:00–21:30 | 73p 32:00–34:30
Thức giữ mic sang Trang 15 (Mô phỏng 2)

Mở rộng lên nhiều lớp rất tự nhiên: thay vì một vector w duy nhất, mỗi lớp có một vector w_y cạnh tranh điểm số.
-->

---
act: "Phần 2 — Mô phỏng 2"
presenter: "Thức"
timing: "45p 21:30–23:30 | 73p 34:30–39:00"
---

# Mô phỏng 2: Huấn luyện Perceptron 2D từng bước

<PerceptronDemo />

<!--
45p 21:30–23:30 | 73p 34:30–39:00 (Mô phỏng 2 + Trò chơi 3: Dây XOR)
Chuyền mic cho Thiện (Trang 16)

Chạy lần lượt ba bộ dữ liệu: Tách tuyến tính (hội tụ 100%), Dữ liệu nhiễu (trọng số dao động mãi) và XOR (không đường thẳng nào tách được).
-->

---
act: "Phần 2 — Perceptron và Logistic (Bài 21)"
presenter: "Thiện"
timing: "45p 23:30–25:00 | 73p 39:00–41:30"
---

# Định lý hội tụ, ba hạn chế và bài toán XOR

<div class="mono-cols-2">
<div class="mono-panel">

### Định lý hội tụ Perceptron

Nếu dữ liệu huấn luyện tách tuyến tính được với lề dương $\gamma > 0$, thuật toán Perceptron được bảo đảm hội tụ sau hữu hạn bước cập nhật.

<div class="mono-note">

Ngược lại, khi dữ liệu không tách tuyến tính được (như XOR hoặc có nhiễu), các trọng số sẽ dao động không dừng.

</div>
</div>
<div class="mono-panel">

### Ba hạn chế thực tế của Perceptron

| Hạn chế | Hệ quả |
| :--- | :--- |
| 1. Không hội tụ khi nhiễu | Một điểm ngoại lai đủ làm siêu phẳng quay vòng vô tận. |
| 2. Không giải được XOR | Không tồn tại đường thẳng đơn tách $(0,0),(1,1)$ khỏi $(0,1),(1,0)$. |
| 3. Thiếu xác suất tin cậy | Chỉ xuất nhãn cứng $+1$ hoặc $-1$, không phân biệt điểm gần và xa lề. |

</div>
</div>

<!--
45p 23:30–25:00 | 73p 39:00–41:30
Thiện giữ mic sang Trang 17

Ba hạn chế này giải thích vì sao ta cần chuyển sang mô hình xác suất mượt mà (Hồi quy Logistic) và sau đó là mạng phi tuyến (Hồi 3).
-->

---
act: "Phần 2 — Hồi quy Logistic (Bài 21–22)"
presenter: "Thiện"
timing: "45p 25:00–26:30 | 73p 41:30–43:30"
---

# Hàm Sigmoid và Hồi quy Logistic nhị phân

<div class="mono-cols-2">
<div class="mono-panel">

### Biến điểm số thành xác suất mượt

Thay vì dùng hàm bước nhảy $\text{sign}(z)$, ta đưa giá trị kích hoạt $z = w \cdot f(x)$ qua hàm Sigmoid:

<div class="mono-formula">

$$P(y = +1 \mid x) = \sigma(z) = \frac{1}{1 + e^{-w \cdot f(x)}}$$

</div>

| Giá trị $z$ | Xác suất $\sigma(z)$ |
| :--- | :--- |
| $z \to +\infty$ | Tiến về $1$. |
| $z = 0$ | Bằng $0.5$ tại siêu phẳng ranh giới. |
| $z \to -\infty$ | Tiến về $0$. |

</div>
<div class="mono-panel recessed">

### Đồ thị hàm Sigmoid

<svg viewBox="0 0 320 170" style="width:280px;height:155px;display:block;margin:10px auto 0;">
  <line x1="20" y1="145" x2="300" y2="145" stroke="#5B627D" stroke-width="1" />
  <line x1="160" y1="15" x2="160" y2="155" stroke="#5B627D" stroke-width="1" />
  <line x1="20" y1="25" x2="300" y2="25" stroke="#1F2BE0" stroke-opacity="0.25" stroke-dasharray="4" />
  <line x1="20" y1="85" x2="300" y2="85" stroke="#1F2BE0" stroke-opacity="0.25" stroke-dasharray="4" />
  <path d="M 25 142 C 110 140, 130 85, 160 85 C 190 85, 210 30, 295 28" fill="none" stroke="#1F2BE0" stroke-width="2.5" />
  <circle cx="160" cy="85" r="4" fill="#C23B22" />
  <text x="168" y="79" fill="#C23B22" font-family="IBM Plex Mono" font-size="11">0.5</text>
  <text x="168" y="21" fill="#5B627D" font-family="IBM Plex Mono" font-size="11">1.0</text>
  <text x="248" y="162" fill="#5B627D" font-family="IBM Plex Mono" font-size="11">z = w·f(x)</text>
</svg>

</div>
</div>

<!--
45p 25:00–26:30 | 73p 41:30–43:30
Chuyền mic cho Thức (Trang 18)

Hàm Sigmoid vừa cung cấp xác suất tin cậy nằm trong (0, 1), vừa khả vi tại mọi điểm để chuẩn bị cho tối ưu hóa bằng đạo hàm.
-->

---
act: "Phần 2 — Hồi quy Logistic (Bài 21–22)"
presenter: "Thức"
timing: "45p 26:30–28:00 | 73p 43:30–45:30"
---

# Hàm Softmax đa lớp và mục tiêu MLE

<div class="mono-panel">

### Hàm Softmax cho $K$ lớp

Tổng quát hóa Sigmoid sang nhiều lớp bằng cách lũy thừa hóa các điểm số tuyến tính và chuẩn hóa theo tổng:

<div class="mono-formula">

$$P(y \mid x; w) = \frac{\exp(w_y \cdot f(x))}{\sum_{y'} \exp(w_{y'} \cdot f(x))}$$

</div>
</div>

<div class="mono-cols-2" style="margin-top:10px;">
<div class="mono-panel">

### Ước lượng hợp lý cực đại (MLE)

<div class="mono-formula">

$$\max_w \ell(w) = \sum_{i} \log P(y^{(i)} \mid x^{(i)}; w)$$

</div>

Tối đa hóa hàm log-likelihood tương đương với tối thiểu hóa hàm mất mát Cross-Entropy $L(w) = -\ell(w)$.

</div>
<div class="mono-panel recessed">

### Tính chất tối ưu

Hàm mục tiêu trơn, liên tục và lồi đối với Hồi quy Logistic tuyến tính, đảm bảo tồn tại nghiệm toàn cục mà không bị dao động như Perceptron.

</div>
</div>

<!--
45p 26:30–28:00 | 73p 43:30–45:30
Cùng dẫn Câu hỏi Phần 2: Thiện và Thức (Trang 19)

Softmax biến mọi vector điểm số thành một phân phối xác suất hợp lệ. Việc tìm w trở thành bài toán tối ưu hàm khả vi.
-->

---
act: "Phần 2 — Tổng kết và Kiểm tra"
presenter: "Thiện và Thức"
timing: "45p 28:00–29:00 | 73p 45:30–47:30"
---

# Tổng kết Phần 2 và câu hỏi kiểm tra

<div class="mono-cols-2" style="align-items:start;">
<div class="mono-panel">

### Cầu nối sang Bài 22

| Mô hình | Đặc điểm và bước tiếp theo |
| :--- | :--- |
| Perceptron | Cập nhật rời rạc theo từng lỗi, không có hàm mất mát trơn. |
| Logistic và Softmax | Có hàm mục tiêu khả vi $\ell(w)$ và $L(w)$ nhưng chưa có thuật toán giải. |
| Câu hỏi mở ra Phần 3 | Làm thế nào tìm $w$ tối ưu trong không gian nhiều chiều và vượt qua rào cản tuyến tính XOR. |

</div>
<ClassroomQuiz quizId="act2" />
</div>

<!--
45p 28:00–29:00 | 73p 45:30–47:30 (Câu hỏi Phần 2)
Chuyền mic cho Thiện (Trang 20)

Mời cả lớp trả lời câu hỏi trắc nghiệm Phần 2, sau đó Thiện bắt đầu Phần 3 với thuật toán Hạ gradient.
-->

---
act: "Phần 3 — Tối ưu hóa và Mạng nơ-ron (Bài 22)"
presenter: "Thiện"
timing: "45p 29:00–30:30 | 73p 47:30–50:00"
---

# Bài 22: Tối ưu hóa bằng Hạ gradient

<div class="mono-cols-2">
<div class="mono-panel">

### Công thức cập nhật

<div class="mono-formula">

$$\text{Hạ gradient (giảm mất mát): } w \leftarrow w - \alpha \nabla_w L(w)$$

</div>

<div class="mono-formula">

$$\text{Leo gradient (tăng likelihood): } w \leftarrow w + \alpha \nabla_w \ell(w)$$

</div>

Trong đó $\alpha > 0$ là tốc độ học (learning rate), kiểm soát độ dài mỗi bước di chuyển.

</div>
<div class="mono-panel recessed">

### Cơ sở khai triển Taylor bậc nhất

Với bước dịch chuyển nhỏ $\delta$, giá trị hàm thay đổi xấp xỉ tuyến tính:

<div class="mono-formula">

$$L(w + \delta) \approx L(w) + \nabla L(w) \cdot \delta$$

</div>

Để $L(w + \delta)$ giảm nhanh nhất với độ dài $\|\delta\|$ cố định, hướng tối ưu là ngược chiều vector gradient $-\nabla L(w)$.

</div>
</div>

<!--
45p 29:00–30:30 | 73p 47:30–50:00
Chuyền mic cho Thức (Trang 21)

CS188 Bài 22 trình bày Leo gradient cho hàm log-likelihood, tương đương hoàn toàn với Hạ gradient trên hàm mất mát Cross-Entropy.
-->

---
act: "Phần 3 — Tối ưu hóa (Bài 22)"
presenter: "Thức"
timing: "45p 30:30–32:00 | 73p 50:00–53:00"
---

# Tốc độ học alpha và Batch / SGD / Mini-Batch

<div class="mono-panel">

### Ba biến thể tính toán gradient trên tập $N$ mẫu

| Phương pháp | Cách tính gradient mỗi bước | Đặc điểm |
| :--- | :--- | :--- |
| Batch Gradient | Tính tổng đạo hàm trên toàn bộ $N$ mẫu. | Hướng đi chính xác nhưng tốn thời gian khi $N$ lớn. |
| Stochastic (SGD) | Chọn ngẫu nhiên 1 mẫu $j$ và cập nhật ngay. | Cập nhật tức thì nhưng quỹ đạo dao động mạnh. |
| Mini-Batch | Chọn tập con ngẫu nhiên $J$ mẫu (32, 64, 256). | Cân bằng ổn định và tận dụng tính toán song song GPU. |

</div>

<div class="mono-note">

Kinh nghiệm thực hành trong Bài 22: thử nhiều giá trị $\alpha$ khác nhau (Learning Rate Finder); một bước cập nhật hợp lý thường làm thay đổi trọng số khoảng 0.1% đến 1%.

</div>

<!--
45p 30:30–32:00 | 73p 50:00–53:00 (Trò chơi 4: Bịt mắt dò alpha)
Thức giữ mic sang Trang 22 (Mô phỏng 3)

Nếu chạy kịch bản 73 phút, tổ chức Trò chơi 4 tại đây để lớp cảm nhận trực tiếp tác động của bước nhảy quá nhỏ và quá lớn.
-->

---
act: "Phần 3 — Mô phỏng 3"
presenter: "Thức"
timing: "45p 32:00–34:00 | 73p 53:00–56:00"
---

# Mô phỏng 3: Hạ gradient và ảnh hưởng của tốc độ học

<GradientDescentDemo />

<!--
45p 32:00–34:00 | 73p 53:00–56:00 (Mô phỏng 3)
Chuyền mic cho Thiện (Trang 23)

Trình diễn ba mức alpha: 0.02 (tiến rất chậm), 0.18 (hội tụ êm xuống đáy), và 1.05 (vượt quá đáy và phân kỳ), sau đó thử địa hình không lồi.
-->

---
act: "Phần 3 — Mạng nơ-ron (Bài 22)"
presenter: "Thiện"
timing: "45p 34:00–35:30 | 73p 56:00–58:30"
---

# Từ đặc trưng thủ công đến mạng nhiều tầng

<div class="mono-cols-2">
<div class="mono-panel">

### Hồi quy Logistic (Một tầng)

Kỹ sư phải thiết kế thủ công vector đặc trưng $f(x)$ (ví dụ đếm từ hoặc bộ lọc cạnh). Mô hình chỉ học trọng số kết hợp tuyến tính ở tầng đầu ra.

<div class="mono-formula">

$$\hat{y} = \text{Softmax}(W \cdot f(x))$$

</div>
</div>
<div class="mono-panel recessed">

### Mạng nơ-ron sâu (Tự học đặc trưng)

Thêm các tầng ẩn trung gian để mô hình tự động biến đổi đầu vào thô thành biểu diễn đặc trưng hữu ích cho phân loại:

<div class="mono-formula">

$$h = g(W^{(1)}x + b^{(1)}) \qquad \hat{y} = \text{Softmax}(W^{(2)}h + b^{(2)})$$

</div>
</div>
</div>

<!--
45p 34:00–35:30 | 73p 56:00–58:30
Thiện giữ mic sang Trang 24

Điểm đột phá của Mạng nơ-ron là biến tầng ẩn thành bộ trích xuất đặc trưng có thể học được qua dữ liệu.
-->

---
act: "Phần 3 — Mạng nơ-ron (Bài 22)"
presenter: "Thiện"
timing: "45p 35:30–37:00 | 73p 58:30–61:00"
---

# Giải XOR bằng mạng hai tầng và tính phi tuyến

<div class="mono-cols-2">
<div class="mono-panel">

### Cách hai nơ-ron ẩn tách dữ liệu XOR

Tầng ẩn ánh xạ điểm $(x_1, x_2)$ sang không gian mới $(h_1, h_2)$ sao cho lớp $+1$ và $-1$ trở nên tách tuyến tính được:

| Đầu vào | Ảnh xạ trong không gian ẩn |
| :--- | :--- |
| $(0,0)$ và $(1,1)$ | Được ánh xạ về cùng một phía của mặt phẳng $(h_1, h_2)$. |
| $(0,1)$ và $(1,0)$ | Được ánh xạ sang phía còn lại của mặt phẳng $(h_1, h_2)$. |
| Tầng đầu ra | Chỉ cần một đường thẳng tuyến tính trên $(h_1, h_2)$. |

</div>
<div class="mono-panel recessed">

### Hệ quả khi thiếu hàm phi tuyến

Nếu hàm kích hoạt $g(z) = z$ là tuyến tính, phép hợp hai tầng ma trận thu gọn thành một phép biến đổi tuyến tính duy nhất:

<div class="mono-formula">

$$W^{(2)}(W^{(1)}x) = (W^{(2)}W^{(1)})x = W_{\text{tổng}} \cdot x$$

</div>

Mạng nhiều tầng không có kích hoạt phi tuyến hoàn toàn tương đương một bộ phân loại tuyến tính một tầng và vẫn thất bại trên XOR.

</div>
</div>

<!--
45p 35:30–37:00 | 73p 58:30–61:00
Chuyền mic cho Thức (Trang 25)

Phép chứng minh đại số đơn giản này giải thích vì sao tính phi tuyến là điều kiện bắt buộc của mọi mạng nơ-ron sâu.
-->

---
act: "Phần 3 — Mạng nơ-ron (Bài 22)"
presenter: "Thức"
timing: "45p 37:00–38:30 | 73p 61:00–63:00"
---

# Hàm kích hoạt và Định lý Xấp xỉ Vạn năng

<div class="mono-cols-3">
<div class="mono-panel">

### ReLU

<div class="mono-formula">

$$g(z) = \max(0, z)$$

</div>

Tính toán gọn, hạn chế suy biến đạo hàm ở miền dương.

</div>
<div class="mono-panel">

### Sigmoid

<div class="mono-formula">

$$g(z) = \frac{1}{1 + e^{-z}}$$

</div>

Nén đầu ra về khoảng $(0, 1)$, thường dùng ở đầu ra nhị phân.

</div>
<div class="mono-panel">

### Tanh

<div class="mono-formula">

$$g(z) = \tanh(z)$$

</div>

Đầu ra đối xứng quanh gốc $0$ trong khoảng $(-1, 1)$.

</div>
</div>

<div class="mono-note" style="margin-top:12px;">

Định lý Xấp xỉ Vạn năng (Cybenko 1989, Hornik 1991): Một mạng nơ-ron hai tầng (một tầng ẩn đủ rộng với hàm kích hoạt phi tuyến) có thể xấp xỉ bất kỳ hàm liên tục nào trên miền đóng bị chặn với sai số nhỏ tùy ý.

</div>

<!--
45p 37:00–38:30 | 73p 61:00–63:00
Thức giữ mic sang Trang 26 (Mô phỏng 4A)

Chuẩn bị sang Mô phỏng 4A để quan sát trực tiếp tầng ẩn bẻ cong không gian XOR và kiểm chứng điều xảy ra khi tắt hàm phi tuyến.
-->

---
act: "Phần 3 — Mô phỏng 4A"
presenter: "Thức"
timing: "45p 38:30–40:30 | 73p 63:00–66:00"
---

# Mô phỏng 4A: Mạng nơ-ron hai tầng giải bài toán XOR

<NeuralXorDemo />

<!--
45p 38:30–40:30 | 73p 63:00–66:00 (Mô phỏng 4A)
Chuyền mic cho Thiện (Trang 27)

Huấn luyện 50 chu kỳ với Tanh hoặc ReLU để đạt 100% độ chính xác trên XOR, sau đó chọn chế độ Tuyến tính để thấy ranh giới cong sụp đổ thành một đường thẳng.
-->

---
act: "Phần 3 — Lan truyền ngược (Bài 22)"
presenter: "Thiện"
timing: "45p 40:30–42:00 | 73p 66:00–68:30"
---

# Đồ thị tính toán, quy tắc dây chuyền và Lan truyền ngược

<div class="mono-cols-2">
<div class="mono-panel">

### Hai pha trên đồ thị tính toán

| Pha | Hướng tính toán |
| :--- | :--- |
| Lan truyền xuôi (Forward) | Tính giá trị từng nút từ đầu vào $x, w, b$ sang hàm mất mát $L$. |
| Lan truyền ngược (Backward) | Truyền đạo hàm riêng $\frac{\partial L}{\partial \cdot}$ từ $L$ ngược về các trọng số. |

<div class="mono-formula">

$$\frac{\partial L}{\partial w} = \frac{\partial L}{\partial \hat{y}} \cdot \frac{\partial \hat{y}}{\partial z} \cdot \frac{\partial z}{\partial u} \cdot \frac{\partial u}{\partial w}$$

</div>
</div>
<div class="mono-panel recessed">

### Quy tắc dây chuyền (Chain Rule)

Mỗi nút chỉ cần biết hai đại lượng: đạo hàm truyền từ nút phía sau về (upstream gradient) và đạo hàm cục bộ của chính phép toán tại nút đó (local gradient).

Nhờ lưu lại các giá trị trung gian ở pha xuôi, thuật toán Lan truyền ngược tính toàn bộ $\nabla_w L$ chỉ trong một lượt duyệt ngược.

</div>
</div>

<!--
45p 40:30–42:00 | 73p 66:00–68:30
Thiện giữ mic sang Trang 28 (Mô phỏng 4B)

Đây là cơ chế toán học đứng sau việc huấn luyện mọi mạng nơ-ron hiện đại. Giờ ta sẽ chạy từng bước trên Mô phỏng 4B.
-->

---
act: "Phần 3 — Mô phỏng 4B"
presenter: "Thiện"
timing: "45p 42:00–43:30 | 73p 68:30–70:30"
---

# Mô phỏng 4B: Đồ thị tính toán và Lan truyền ngược

<BackpropDemo />

<!--
45p 42:00–43:30 | 73p 68:30–70:30 (Mô phỏng 4B)
Chuyền mic cho Thức (Trang 29)

Bấm Lan truyền xuôi để tính giá trị màu xanh từ trái sang phải, sau đó bấm Lan truyền ngược để tính gradient màu đỏ từ phải sang trái, rồi cập nhật trọng số w.
-->

---
act: "Phần 3 — Thực tiễn học sâu (Bài 22)"
presenter: "Thức"
timing: "45p 43:30–44:15 | 73p 70:30–71:45"
---

# Đạo hàm tự động, dừng sớm và học sâu hiện đại

<div class="mono-cols-2">
<div class="mono-panel">

### Đạo hàm tự động và kiểm soát quá khớp

| Kỹ thuật | Vai trò thực tế |
| :--- | :--- |
| Automatic Differentiation | Các thư viện như PyTorch hay TensorFlow tự dựng đồ thị từ hàm xuôi và chạy Chain Rule tự động. |
| Dừng sớm (Early Stopping) | Theo dõi lỗi trên tập kiểm định và dừng huấn luyện khi lỗi kiểm định bắt đầu tăng. |

</div>
<div class="mono-panel recessed">

### Bước chuyển trong Thị giác máy tính

Trước năm 2012, các hệ thống dựa vào đặc trưng thiết kế thủ công như HoG hoặc SIFT kết hợp với bộ phân loại tuyến tính.

Từ cột mốc AlexNet (2012), mạng nơ-ron sâu tự học đặc trưng phân cấp trực tiếp từ điểm ảnh đã tạo ra bước nhảy vọt về độ chính xác trên ImageNet.

</div>
</div>

<!--
45p 43:30–44:15 | 73p 70:30–71:45
Cùng tổng kết và hỏi đáp: Thiện và Thức (Trang 30)

Kết nối nội dung CS188 với công cụ thực tế như PyTorch và cột mốc lịch sử AlexNet.
-->

---
act: "Tổng kết"
presenter: "Thiện và Thức"
timing: "45p 44:15–45:00 | 73p 71:45–73:00"
---

# Tổng hợp so sánh bốn mô hình và câu hỏi cuối buổi

<div class="mono-cols-2" style="align-items:start;">
<div>

| Mô hình | Loại | Cơ chế học | Giới hạn chính |
| :--- | :--- | :--- | :--- |
| Naïve Bayes | Sinh | Đếm tần suất và Laplace $k$ | Giả định độc lập có điều kiện |
| Perceptron | Phân biệt | $w \leftarrow w + y^* f(x)$ | Không hội tụ khi nhiễu, thua XOR |
| Logistic / Softmax | Phân biệt | Hạ gradient trên Cross-Entropy | Ranh giới quyết định vẫn tuyến tính |
| Mạng nơ-ron | Học sâu | Hạ gradient và Lan truyền ngược | Cần nhiều dữ liệu và chọn $\alpha$ tốt |

<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
  <a class="mono-btn-link" href="./CS188-Sp25-ML123-Thien-Thuc.pptx" download>Tải bản PowerPoint (.pptx)</a>
  <a class="mono-btn-link" href="https://github.com/pnthuc/cs188-sp25-ml123-presentation/tree/main/docs" target="_blank" rel="noopener">Tài liệu ôn tập (docs/)</a>
</div>

</div>
<ClassroomQuiz quizId="act3" />
</div>

<!--
45p 44:15–45:00 | 73p 71:45–73:00 (Câu hỏi Phần 3 và Q&A)
Kết thúc bài trình bày

Cảm ơn thầy, cô và các bạn đã theo dõi phần trình bày của Tống Phúc Thiện (24120141) và Phan Ngọc Thức (24120228). Mời cả lớp hoàn thành câu hỏi cuối và đặt câu hỏi thảo luận.
-->
