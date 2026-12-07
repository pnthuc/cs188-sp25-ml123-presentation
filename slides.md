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
title: "Học máy: Naïve Bayes, Perceptron và Mạng nơ-ron"
act: "Mở đầu"
layout: cover
---

# Học máy: Naïve Bayes, Perceptron và Mạng nơ-ron

<div class="mono-cols-2" style="margin-top:28px;max-width:560px;">
<div class="mono-panel">

### Tống Phúc Thiện

MSSV: `24120141`

</div>
<div class="mono-panel">

### Phan Ngọc Thức

MSSV: `24120228`

</div>
</div>

<!--
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 00:00–01:30 | 73p 00:00–02:00

Xin chào thầy, cô và các bạn. Nhóm gồm Tống Phúc Thiện và Phan Ngọc Thức. Hôm nay nhóm trình bày ba mô hình phân loại trong Học máy: Naïve Bayes, Perceptron và Mạng nơ-ron. Thiện phụ trách phần đầu từ Trang 1 đến Trang 16, sau đó Thức trình bày phần cuối từ Trang 17 đến Trang 30.
-->

---
act: "Mở đầu"
---

# Từ mô hình cho sẵn sang học trực tiếp từ dữ liệu

<div class="mono-cols-2">
<div class="mono-panel">

### Khi quy luật môi trường đã biết trước

| Chủ đề | Mô hình cho trước |
| :--- | :--- |
| Tìm kiếm và thỏa mãn ràng buộc | Đồ thị trạng thái, hàm chi phí và ràng buộc đã được cho trước. |
| Quyết định theo chuỗi (MDP) | Hàm phần thưởng $R$ và xác suất chuyển trạng thái $T$ có sẵn. |
| Mạng Bayes cổ điển | Bảng xác suất có điều kiện CPT do chuyên gia cung cấp. |

</div>
<div class="mono-panel recessed">

### Khi tham số được ước lượng từ dữ liệu

| Thành phần | Vai trò trong Học máy |
| :--- | :--- |
| Dữ liệu đầu vào | Tập mẫu gán nhãn $(x, y^*)$ thu thập từ quan sát thực tế. |
| Mục tiêu học máy | Ước lượng tham số mô hình sao cho dự đoán đúng trên dữ liệu mới. |
| Lý do cần thiết | Không thể viết tay hàng triệu quy tắc cho văn bản và hình ảnh. |

</div>
</div>

<!--
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 01:30–03:00 | 73p 02:00–05:00

Trước đây ta luôn giả định đã biết trước mô hình môi trường. Học máy đặt câu hỏi: làm sao máy tự rút ra xác suất và trọng số từ dữ liệu kinh nghiệm. (Nếu chạy gói 73p, tổ chức Hoạt động 1: thử viết luật If-Else phân loại thư rác).
-->

---
act: "Mở đầu"
---

# Ba bước phát triển của các mô hình phân loại

| Giai đoạn | Mô hình đại diện | Ý tưởng cốt lõi | Giới hạn thúc đẩy bước tiếp theo |
| :--- | :--- | :--- | :--- |
| Phần 1 | Naïve Bayes | Học phân phối sinh $P(Y, F)$ bằng đếm tần suất và làm trơn Laplace. | Giả định độc lập có điều kiện và chi phí học cả phân phối $P(X \mid Y)$. |
| Phần 2 | Perceptron và Logistic | Học trực tiếp ranh giới quyết định tuyến tính $w \cdot f(x) = 0$. | Không hội tụ khi dữ liệu nhiễu và không giải được bài toán XOR. |
| Phần 3 | Hạ gradient và Mạng nơ-ron | Tối ưu liên tục bằng đạo hàm và học đặc trưng phi tuyến nhiều tầng. | Yêu cầu chọn tốc độ học hợp lý và lượng dữ liệu đủ lớn. |

<!--
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 03:00–04:30 | 73p 05:00–07:00

Giới thiệu ba bước phát triển nối tiếp nhau: mỗi mô hình mới ra đời để khắc phục đúng giới hạn của mô hình đứng trước nó.
-->

---
act: "Phần 1: Mô hình Naïve Bayes"
---

# Phân loại có giám sát và mô hình sinh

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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 04:30–06:00 | 73p 07:00–09:30

Mở đầu Phần 1: phân loại có giám sát là bài toán dự đoán nhãn rời rạc. Hướng mô hình sinh sử dụng quy tắc Bayes để suy ngược từ xác suất sinh đặc trưng về xác suất nhãn.
-->

---
act: "Phần 1: Mô hình Naïve Bayes"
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
  <defs>
    <marker id="nb-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1F2BE0" />
    </marker>
  </defs>
  <line x1="135" y1="50" x2="66" y2="114" stroke="#1F2BE0" stroke-width="1.5" marker-end="url(#nb-arrow)" />
  <line x1="150" y1="56" x2="150" y2="111" stroke="#1F2BE0" stroke-width="1.5" marker-end="url(#nb-arrow)" />
  <line x1="165" y1="50" x2="234" y2="114" stroke="#1F2BE0" stroke-width="1.5" marker-end="url(#nb-arrow)" />
  <circle cx="150" cy="34" r="22" fill="#F5F2E8" stroke="#1F2BE0" stroke-width="2" />
  <text x="150" y="34" text-anchor="middle" dominant-baseline="central" fill="#1F2BE0" style="font-size:14px;font-family:'IBM Plex Mono',monospace;">Y</text>
  <circle cx="54" cy="134" r="20" fill="#EBE6D6" stroke="#161D3F" stroke-width="1.5" />
  <text x="54" y="134" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;font-family:'IBM Plex Mono',monospace;">F1</text>
  <circle cx="150" cy="134" r="20" fill="#EBE6D6" stroke="#161D3F" stroke-width="1.5" />
  <text x="150" y="134" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;font-family:'IBM Plex Mono',monospace;">F2</text>
  <circle cx="246" cy="134" r="20" fill="#EBE6D6" stroke="#161D3F" stroke-width="1.5" />
  <text x="246" y="134" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;font-family:'IBM Plex Mono',monospace;">Fn</text>
</svg>

</div>
</div>

<!--
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 06:00–07:30 | 73p 09:30–12:00

Giải thích chữ ngây thơ: giả định mọi đặc trưng hoàn toàn độc lập có điều kiện với nhau khi đã biết nhãn Y, giúp giảm số tham số từ hàm mũ xuống tuyến tính.
-->

---
act: "Phần 1: Mô hình Naïve Bayes"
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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 07:30–09:00 | 73p 12:00–14:30

Trình bày ba bước suy luận hậu nghiệm chuẩn và kỹ thuật chuyển sang tổng logarit để tránh tràn số dưới khi nhân nhiều xác suất nhỏ.
-->

---
act: "Phần 1: Mô hình Naïve Bayes"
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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 09:00–10:30 | 73p 14:30–17:00

Giải thích mô hình túi từ (Bag-of-Words) cho văn bản có độ dài bất kỳ và bảng tỷ lệ cược đặc trưng giúp nhận diện thư rác.
-->

---
act: "Phần 1: Mô hình Naïve Bayes"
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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 10:30–12:00 | 73p 17:00–19:30

Nhấn mạnh nguyên tắc tách bạch ba tập Huấn luyện, Kiểm định và Kiểm tra, cùng ước lượng hợp lý cực đại MLE bằng tần suất tương đối.
-->

---
act: "Phần 1: Mô hình Naïve Bayes"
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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 12:00–13:30 | 73p 19:30–22:00

Phân tích hiện tượng quá khớp MLE khi gặp từ chưa từng thấy (gây tích xác suất bằng 0) và công thức làm trơn Laplace với siêu tham số k. (Nếu chạy gói 73p, tổ chức Hoạt động 2: Bẫy Số 0).
-->

---
act: "Phần 1: Mô hình Naïve Bayes"
---

# Thực nghiệm phân loại văn bản với Naïve Bayes

<NaiveBayesDemo />

<!--
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 13:30–15:30 | 73p 22:00–25:00

Thực nghiệm Demo 1: chọn mẫu thư có từ lạ như hcmus, đặt k = 0 để thấy xác suất sập về 0.0000, rồi tăng k lên 1.0 để khôi phục dự đoán chính xác.
-->

---
act: "Phần 1: Mô hình Naïve Bayes"
---

# Đánh giá Naïve Bayes và câu hỏi kiểm tra

<div class="mono-cols-2" style="align-items:start;">
<div class="mono-panel">

### Ưu điểm và giới hạn dẫn sang mô hình phân biệt

| Tiêu chí | Nhận xét |
| :--- | :--- |
| Độ chính xác | $\text{Accuracy} = \frac{TP + TN}{TP + FP + TN + FN}$. |
| Ưu điểm | Huấn luyện chỉ cần một lượt đếm qua dữ liệu, ít tham số. |
| Hạn chế | Phải học phân phối sinh $P(X \mid Y)$ thay vì tập trung vào ranh giới phân tách các lớp. |

</div>
<ClassroomQuiz quizId="act1" />
</div>

<!--
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 15:30–17:00 | 73p 25:00–27:00

Tổng kết ưu nhược điểm của Naïve Bayes và cùng cả lớp trả lời Câu hỏi 1 trên slide trước khi bước sang bộ phân loại tuyến tính.
-->

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
---

# Bộ phân loại tuyến tính và siêu phẳng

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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 17:00–18:30 | 73p 27:00–29:30

Mở đầu Phần 2: chuyển từ mô hình sinh sang mô hình phân biệt, học trực tiếp siêu phẳng tuyến tính w·f(x) = 0 chia không gian thành hai nửa.
-->

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 18:30–20:00 | 73p 29:30–32:00

Trình bày thuật toán Binary Perceptron: khởi tạo w = 0, đoán đúng giữ nguyên, đoán sai cập nhật w ← w + y*·f(x) và chứng minh hướng xoay của vector pháp tuyến.
-->

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 20:00–21:30 | 73p 32:00–34:30

Mở rộng sang Multiclass Perceptron: mỗi lớp giữ một vector trọng số riêng và cạnh tranh điểm số w_y·f(x); khi sai thì hạ điểm lớp nhầm và tăng điểm lớp đúng.
-->

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
---

# Thực nghiệm cập nhật siêu phẳng Perceptron 2D

<PerceptronDemo />

<!--
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 21:30–23:00 | 73p 34:30–36:30

Thực nghiệm Demo 2: chạy Perceptron 2D lần lượt trên dữ liệu tách tuyến tính (hội tụ 100%), dữ liệu nhiễu (dao động không dừng) và dữ liệu XOR.
-->

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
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
Người trình bày: Phần đầu — Tống Phúc Thiện
Thời lượng: 45p 23:00–23:30 | 73p 36:30–37:30

Khép lại nửa đầu với Định lý hội tụ và ba hạn chế của Perceptron (nhiễu, XOR, thiếu xác suất). (Nếu chạy gói 73p, tổ chức Hoạt động 3: Dây XOR).

Chuyển giao sang Phần cuối — Phan Ngọc Thức (Trang 17)
-->

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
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
  <text x="168" y="79" fill="#C23B22" style="font-size:11px;font-family:'IBM Plex Mono',monospace;">0.5</text>
  <text x="168" y="21" fill="#5B627D" style="font-size:11px;font-family:'IBM Plex Mono',monospace;">1.0</text>
  <text x="248" y="162" fill="#5B627D" style="font-size:11px;font-family:'IBM Plex Mono',monospace;">z = w·f(x)</text>
</svg>

</div>
</div>

<!--
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 23:30–25:00 | 73p 37:30–40:30

Tiếp nối từ giới hạn ngưỡng cứng của Perceptron: làm trơn đầu ra bằng hàm Sigmoid để thu xác suất liên tục khả vi trong khoảng (0, 1).
-->

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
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
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 25:00–26:30 | 73p 40:30–43:30

Mở rộng Sigmoid sang Softmax cho K lớp và đặt bài toán tối ưu cực đại hóa log-likelihood (tương đương tối thiểu hóa hàm mất mát Cross-Entropy).
-->

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
---

# Tổng kết Phần 2 và câu hỏi kiểm tra

<div class="mono-cols-2" style="align-items:start;">
<div class="mono-panel">

### Cầu nối sang tối ưu hóa liên tục

| Mô hình | Đặc điểm và bước tiếp theo |
| :--- | :--- |
| Perceptron | Cập nhật rời rạc theo từng lỗi, không có hàm mất mát trơn. |
| Logistic và Softmax | Có hàm mục tiêu khả vi $\ell(w)$ và $L(w)$ nhưng cần thuật toán giải tổng quát. |
| Câu hỏi mở ra Phần 3 | Làm thế nào tìm $w$ tối ưu trong không gian nhiều chiều và vượt qua rào cản tuyến tính XOR. |

</div>
<ClassroomQuiz quizId="act2" />
</div>

<!--
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 26:30–28:00 | 73p 43:30–45:30

Tổng kết Phần 2, dẫn dắt Câu hỏi 2 cùng cả lớp và mở ra câu hỏi tối ưu hóa cho Phần 3.
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
---

# Tối ưu hóa bằng Hạ gradient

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
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 28:00–29:30 | 73p 45:30–48:30

Mở đầu Phần 3: giới thiệu thuật toán Hạ gradient (và Leo gradient trên log-likelihood) dựa trên khai triển Taylor bậc nhất.
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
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

Kinh nghiệm thực hành khi chọn tốc độ học: thử nhiều giá trị $\alpha$ khác nhau (Learning Rate Finder); một bước cập nhật hợp lý thường làm thay đổi trọng số khoảng 0.1% đến 1%.

</div>

<!--
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 29:30–31:00 | 73p 48:30–52:00

So sánh Batch, Stochastic (SGD) và Mini-Batch Gradient cùng kinh nghiệm chọn tốc độ học alpha. (Nếu chạy gói 73p, tổ chức Hoạt động 4: Bịt mắt dò alpha).
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
---

# Thực nghiệm Hạ gradient và tốc độ học

<GradientDescentDemo />

<!--
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 31:00–33:00 | 73p 52:00–55:30

Thực nghiệm Demo 3: thử ba mức alpha (0.02 quá chậm, 0.18 hội tụ êm, 1.05 phân kỳ) và chuyển sang địa hình không lồi.
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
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
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 33:00–34:30 | 73p 55:30–58:00

Giải thích bước chuyển từ đặc trưng thiết kế thủ công trong Hồi quy Logistic sang tầng ẩn tự học biểu diễn đặc trưng của Mạng nơ-ron.
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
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
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 34:30–36:00 | 73p 58:00–60:30

Minh họa cách hai nơ-ron ẩn biến đổi không gian XOR sang mặt phẳng tách tuyến tính được, và chứng minh đại số vì sao thiếu phi tuyến sẽ sụp về tuyến tính.
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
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
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 36:00–37:30 | 73p 60:30–63:00

Giới thiệu ba hàm kích hoạt phổ biến (ReLU, Sigmoid, Tanh) và Định lý Xấp xỉ Vạn năng của Cybenko và Hornik.
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
---

# Thực nghiệm mạng hai tầng giải bài toán XOR

<NeuralXorDemo />

<!--
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 37:30–39:30 | 73p 63:00–66:00

Thực nghiệm Demo 4: huấn luyện mạng hai tầng giải XOR với Tanh hoặc ReLU, sau đó chuyển sang chế độ Tuyến tính để thấy ranh giới cong sụp thành đường thẳng.
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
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
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 39:30–41:00 | 73p 66:00–68:30

Trình bày cấu trúc đồ thị tính toán với pha lan truyền xuôi, pha lan truyền ngược và quy tắc dây chuyền (Chain Rule).
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
---

# Thực nghiệm đồ thị tính toán và Lan truyền ngược

<BackpropDemo />

<!--
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 41:00–43:00 | 73p 68:30–70:30

Thực nghiệm Demo 5: chạy Lan truyền xuôi để tính giá trị màu xanh từ trái sang phải, chạy Lan truyền ngược để truyền gradient màu đỏ từ phải sang trái, rồi cập nhật w.
-->

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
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
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 43:00–44:00 | 73p 70:30–71:45

Kết nối lý thuyết với thực tiễn học sâu hiện đại: Đạo hàm tự động trong PyTorch/TensorFlow, kỹ thuật Dừng sớm và cột mốc AlexNet.
-->

---
act: "Tổng kết"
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

</div>
<ClassroomQuiz quizId="act3" />
</div>

<!--
Người trình bày: Phần cuối — Phan Ngọc Thức
Thời lượng: 45p 44:00–45:00 | 73p 71:45–73:00

Tổng kết bảng so sánh bốn mô hình, dẫn dắt Câu hỏi 3 và mời cả lớp cùng đặt câu hỏi thảo luận chung cho Tống Phúc Thiện và Phan Ngọc Thức.
-->
