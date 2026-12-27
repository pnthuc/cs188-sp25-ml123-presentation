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
title: "Học máy (Machine Learning)"
class: lecture group-intro
---

# Học máy (Machine Learning)

<div class="intro-course">CS 188 · Introduction to Artificial Intelligence · UC Berkeley · Spring 2025</div>

<div class="intro-grid">
<div>

## Từ Naïve Bayes đến mạng nơ-ron

Naïve Bayes, hồi quy Logistic và mạng nơ-ron học cách phân loại từ dữ liệu như thế nào?

<div class="intro-authors">
<div>Tống Phúc Thiện <small>24120141</small></div>
<div>Phan Ngọc Thức <small>24120228</small></div>
</div>
</div>
<img src="/images/robot-train-teacher.png" alt="Robot học cách phân biệt hình quả táo và ô tô" />
</div>

<!--
Thiện · Mở đầu

Nếu chỉ cho máy xem vài hình đã ghi nhãn, làm sao nó nhận ra một hình mới? Thiện trình bày cách Naïve Bayes và hồi quy Logistic dự đoán xác suất của nhãn. Thức giải thích cách tìm trọng số và cách mạng nơ-ron học đặc trưng. Bắt đầu với Naïve Bayes.
-->

---
act: "Naïve Bayes"
layout: cover
---

<div style="display:grid;grid-template-columns:1.05fr 1fr;gap:28px;align-items:center;">
<div>

# Naïve Bayes

<p style="font-size:17px;color:#161D3F;margin-top:8px;">
Phân loại dựa trên xác suất, ước lượng tham số và làm trơn Laplace.
</p>

<div class="mono-cols-2" style="margin-top:24px;max-width:460px;gap:12px;">
<div class="mono-panel">

### Tống Phúc Thiện

MSSV: `24120141`

</div>
<div class="mono-panel">

### Phan Ngọc Thức

MSSV: `24120228`

</div>
</div>

</div>
<div>
  <img src="/images/robot-cover-testing.png" alt="Các robot làm bài kiểm tra Agent Testing Today" class="pdf-img" style="max-height:360px;" />
</div>
</div>

---
act: "Mở đầu"
---

# Từ mô hình cho sẵn sang Học máy (Machine Learning)

<div class="mono-cols-2">
<div class="mono-panel">

### Trước đây: Dùng mô hình có sẵn

Chúng ta giả sử đã biết sẵn quy luật môi trường để ra quyết định tối ưu:

- **Tìm kiếm / CSP:** biết đồ thị trạng thái, chi phí, ràng buộc.
- **MDP:** biết trước $T(s,a,s')$ và phần thưởng $R$.
- **Mạng Bayes cổ điển:** chuyên gia cho sẵn bảng xác suất CPT.

</div>
<div class="mono-panel recessed">

### Học máy: Tự rút ra mô hình từ dữ liệu

Thay vì viết tay luật lệ, máy tự học từ **dữ liệu / kinh nghiệm**:

- **Học tham số:** ví dụ ước lượng bảng xác suất.
- **Học cấu trúc:** ví dụ học đồ thị mạng Bayes.
- **Học khái niệm ẩn:** ví dụ phân cụm, mạng nơ-ron.

</div>
</div>

<div class="mono-note" style="margin-top:16px;">

**Hôm nay:** Tập trung vào **phân loại dựa trên mô hình** (model-based classification) với **Naïve Bayes** — nhanh, đơn giản và rất hiệu quả trong thực tế.

</div>

<div class="mono-cols-3" style="margin-top:14px;">
<div class="mono-panel" style="padding:10px 12px;">
  <div class="font-mono" style="font-size:11px;color:#1F2BE0;">PHẦN A</div>
  <div style="font-size:13.5px;margin-top:2px;">Phân loại &amp; Mô hình Naïve Bayes</div>
</div>
<div class="mono-panel" style="padding:10px 12px;">
  <div class="font-mono" style="font-size:11px;color:#1F2BE0;">PHẦN B</div>
  <div style="font-size:13.5px;margin-top:2px;">Huấn luyện, Đánh giá &amp; Quá khớp</div>
</div>
<div class="mono-panel" style="padding:10px 12px;">
  <div class="font-mono" style="font-size:11px;color:#1F2BE0;">PHẦN C</div>
  <div style="font-size:13.5px;margin-top:2px;">MLE, Làm trơn, Tinh chỉnh &amp; Demo</div>
</div>
</div>

---
act: "Phân loại"
---

# Bài toán Phân loại (Classification)

Cho đầu vào $x$, dự đoán **nhãn (lớp) $y$** trong một tập hữu hạn. Đây là một trong những công nghệ thương mại phổ biến nhất của AI.

<div class="mono-cols-2" style="align-items:center;">
<div class="mono-panel">

### Các ứng dụng thực tế

- **Chẩn đoán y tế:** triệu chứng → tên bệnh.
- **Phát hiện gian lận:** giao dịch → gian lận / bình thường.
- **Chấm bài tự động:** văn bản → điểm số.
- **Phân loại thư:** email → spam / ham (hoặc phòng ban CSKH).
- **Phân tích cảm xúc:** đánh giá → khen / chê.
- **Nhận diện ngôn ngữ:** đoạn văn → tiếng Việt / Anh / Nhật…

</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end;">
  <div>
    <img src="/images/robot-spam-inbox.png" alt="Robot lọc thư INBOX và SPAM" class="pdf-img" style="max-height:220px;" />
  </div>
  <div>
    <img src="/images/robot-car-quiz.png" alt="Robot làm trắc nghiệm nhận diện xe hơi" class="pdf-img" style="max-height:220px;" />
  </div>
</div>
</div>

---
act: "Phân loại"
---

# Ví dụ 1: Bộ lọc thư rác (Spam Filter)

<div class="mono-cols-2" style="align-items:start;">
<div class="mono-panel">

### Thiết lập bài toán

- **Đầu vào:** một email.
- **Đầu ra:** `spam` (rác) hoặc `ham` (thư bình thường).
- **Cách chuẩn bị:** gom lượng lớn email mẫu và **gán nhãn thủ công** `spam` / `ham` để máy học quy luật dự đoán email mới.

### Đặc trưng (Features) là gì?

Là những dấu hiệu giúp máy phân biệt `spam` và `ham`:

- **Từ vựng:** `FREE!`, `money`, `ORDER`…
- **Mẫu văn bản:** giá tiền (`$99`), viết `IN HOA`.
- **Phi văn bản:** người gửi có trong danh bạ không? Có gửi hàng loạt cho nhiều người không?

</div>
<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
  <div class="email-box">
    <span class="badge-spam">✗ SPAM</span>
    <div><em>“Dear Sir. First, I must solicit your confidence in this transaction, utterly confidential and top secret…”</em></div>
  </div>
  <div class="email-box">
    <span class="badge-spam">✗ SPAM</span>
    <div><em>“TO BE REMOVED FROM FUTURE MAILINGS… 99 MILLION EMAIL ADDRESSES FOR ONLY &#36;99”</em></div>
  </div>
  <div class="email-box">
    <span class="badge-ham">✓ HAM</span>
    <div><em>“Ok, I know this is OT… Had an old Dell Dimension XPS sitting in the corner, plugged it in, nothing happened.”</em></div>
  </div>
</div>
</div>

---
act: "Phân loại"
---

# Ví dụ 2: Nhận diện chữ số viết tay

<div class="mono-cols-2" style="align-items:center;">
<div class="mono-panel">

### Thiết lập bài toán

- **Đầu vào:** ảnh / lưới điểm ảnh (pixel grid).
- **Đầu ra:** chữ số từ `0` đến `9`.
- **Cách chuẩn bị:** tập lớn ảnh mẫu đã được con người gán nhãn từng chữ số, sau đó học cách đoán ảnh mới.

### Đặc trưng có thể dùng

- **Pixel thô:** ô `(6, 8)` đang bật (đậm) hay tắt (trắng).
- **Đặc trưng hình dáng:** số thành phần liên thông, tỷ lệ dài/rộng, số vòng khép kín (`NumLoops`).
- Ngày nay, đặc trưng thường được **mô hình tự học** thay vì thiết kế thủ công.

</div>
<div class="mono-panel recessed">

### Ví dụ dữ liệu chữ số viết tay

<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;align-items:center;text-align:center;margin:14px 0 10px;">
  <div>
    <img src="/images/digit-0.png" alt="Chữ số 0" class="pdf-img" style="height:64px;" />
  </div>
  <div>
    <img src="/images/digit-1.png" alt="Chữ số 1" class="pdf-img" style="height:64px;" />
  </div>
  <div>
    <img src="/images/digit-2.png" alt="Chữ số 2" class="pdf-img" style="height:64px;" />
  </div>
  <div>
    <img src="/images/digit-3.png" alt="Chữ số 1 nghiêng" class="pdf-img" style="height:64px;" />
  </div>
  <div>
    <img src="/images/digit-4.png" alt="Chữ số chưa biết" class="pdf-img" style="height:64px;" />
    <div class="font-mono" style="margin-top:6px;color:#C23B22;">??</div>
  </div>
</div>

<p style="font-size:12.5px;color:#5B627D;text-align:center;">
Ảnh cuối cùng viết khá ngoằn ngoèo — máy phải tính xác suất xem giống số <code>2</code> hay số <code>3</code> hay <code>0</code> hơn.
</p>

</div>
</div>

---
act: "Mô hình Naïve Bayes"
---

# Phân loại dựa trên mô hình (Model-Based)

<div class="mono-cols-2" style="align-items:center;">
<div>
<div class="mono-panel">

### Ý tưởng 3 bước

1. **Xây mô hình xác suất** (ví dụ Mạng Bayes) coi cả **nhãn $Y$** và **các đặc trưng $F_i$** là biến ngẫu nhiên.
2. **Gán bằng chứng** cho các đặc trưng quan sát được ($F_i = f_i$).
3. **Truy vấn xác suất hậu nghiệm** $P(Y \mid F_1, \dots, F_n)$ để chọn nhãn có xác suất cao nhất.

</div>

<div class="mono-panel recessed" style="margin-top:12px;">

### Hai thách thức lớn cần giải quyết

- **Cấu trúc:** Mạng Bayes nên nối mũi tên như thế nào cho gọn?
- **Tham số:** Làm sao học được các bảng xác suất từ dữ liệu?

</div>
</div>
<div>
  <img src="/images/robot-spam-cans.png" alt="Robot phân loại hộp SPAM" class="pdf-img" style="max-height:330px;" />
</div>
</div>

---
class: digit-features
act: "Mô hình Naïve Bayes"
---

# Naïve Bayes cho nhận diện chữ số

<div class="mono-cols-2" style="align-items:center;">
<div>
<div class="mono-panel">

### Giả định “Ngây thơ” (Naïve)

Giả sử **mọi đặc trưng độc lập có điều kiện** với nhau khi đã biết nhãn $Y$.

### Phiên bản đơn giản cho ảnh chữ số

- Mỗi ô lưới $\langle i, j \rangle$ là một biến nhị phân $F_{i,j}$ (`1` nếu độ đậm $> 0.5$, ngược lại `0`).
- Mỗi ảnh đầu vào trở thành một vector nhị phân:



</div>
</div>
<div class="mono-panel recessed">

### Đồ thị Mạng Bayes hình sao

<svg viewBox="0 0 320 190" style="width:290px;height:175px;display:block;margin:8px auto 4px;">
  <defs>
    <marker id="nb-star-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1F2BE0" />
    </marker>
  </defs>
  <line x1="145" y1="54" x2="66" y2="124" stroke="#1F2BE0" stroke-width="1.6" marker-end="url(#nb-star-1)" />
  <line x1="158" y1="58" x2="128" y2="122" stroke="#1F2BE0" stroke-width="1.6" marker-end="url(#nb-star-1)" />
  <line x1="175" y1="54" x2="254" y2="124" stroke="#1F2BE0" stroke-width="1.6" marker-end="url(#nb-star-1)" />
  <circle cx="160" cy="34" r="24" fill="#F5F2E8" stroke="#1F2BE0" stroke-width="2" />
  <text x="160" y="34" text-anchor="middle" dominant-baseline="central" fill="#1F2BE0" style="font-size:15px;">Y</text>
  <circle cx="54" cy="146" r="22" fill="#F5F2E8" stroke="#161D3F" stroke-width="1.5" />
  <text x="54" y="146" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;">F₁</text>
  <circle cx="122" cy="146" r="22" fill="#F5F2E8" stroke="#161D3F" stroke-width="1.5" />
  <text x="122" y="146" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;">F₂</text>
  <text x="190" y="146" text-anchor="middle" dominant-baseline="central" fill="#5B627D" style="font-size:18px;">…</text>
  <circle cx="262" cy="146" r="22" fill="#F5F2E8" stroke="#161D3F" stroke-width="1.5" />
  <text x="262" y="146" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;">Fₙ</text>
</svg>

<div class="mono-note" style="margin-top:8px;">

**Ghi nhớ:** Nhãn $Y$ là “nguyên nhân” chung; các điểm ảnh $F_1 \dots F_n$ không nối với nhau.

**Ta cần học gì?** Chỉ cần học $P(Y)$ và từng bảng nhỏ $P(F_{i,j} \mid Y)$!

</div>

</div>
</div>

<div class="pixel-vector">
  <img src="/images/digit-1.png" alt="Chữ số 1" class="pdf-img" style="height:40px;margin:0;" />

<div>

$$\rightarrow\; \langle F_{0,0}=0,\ F_{0,1}=0,\ F_{0,2}=1,\ F_{0,3}=1,\ \dots,\ F_{15,15}=0\rangle$$

</div>
</div>

<div class="mono-formula">

$$P(Y \mid F_{0,0} \dots F_{15,15}) \propto P(Y) \prod_{i,j} P(F_{i,j} \mid Y)$$

</div>

---
class: joint-model
act: "Mô hình Naïve Bayes"
---

# Mô hình Naïve Bayes tổng quát

<div class="mono-cols-2" style="align-items:center;">
<div>
<div class="mono-panel">

### Phân rã xác suất đồng thời

<div class="mono-formula" style="font-size:16px;">

$$P(Y, F_1, \dots, F_n) = P(Y) \prod_{i=1}^{n} P(F_i \mid Y)$$

</div>

| Thành phần | Số lượng tham số cần lưu |
| :--- | :--- |
| Bảng đầy đủ (không giả định) | $\lvert Y \rvert \times \lvert F \rvert^n$ *(tăng hàm mũ!)* |
| Tiên nghiệm $P(Y)$ | $\lvert Y \rvert$ tham số |
| Các bảng điều kiện $P(F_i \mid Y)$ | $n \times \lvert F \rvert \times \lvert Y \rvert$ tham số |

</div>


</div>
<div class="mono-panel recessed">

### Cấu trúc tổng quát

<svg viewBox="0 0 320 190" style="width:290px;height:175px;display:block;margin:8px auto;">
  <defs>
    <marker id="nb-star-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1F2BE0" />
    </marker>
  </defs>
  <line x1="145" y1="54" x2="66" y2="124" stroke="#1F2BE0" stroke-width="1.6" marker-end="url(#nb-star-2)" />
  <line x1="158" y1="58" x2="128" y2="122" stroke="#1F2BE0" stroke-width="1.6" marker-end="url(#nb-star-2)" />
  <line x1="175" y1="54" x2="254" y2="124" stroke="#1F2BE0" stroke-width="1.6" marker-end="url(#nb-star-2)" />
  <circle cx="160" cy="34" r="24" fill="#F5F2E8" stroke="#1F2BE0" stroke-width="2" />
  <text x="160" y="34" text-anchor="middle" dominant-baseline="central" fill="#1F2BE0" style="font-size:15px;">Y</text>
  <circle cx="54" cy="146" r="22" fill="#F5F2E8" stroke="#161D3F" stroke-width="1.5" />
  <text x="54" y="146" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;">F₁</text>
  <circle cx="122" cy="146" r="22" fill="#F5F2E8" stroke="#161D3F" stroke-width="1.5" />
  <text x="122" y="146" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;">F₂</text>
  <text x="190" y="146" text-anchor="middle" dominant-baseline="central" fill="#5B627D" style="font-size:18px;">…</text>
  <circle cx="262" cy="146" r="22" fill="#F5F2E8" stroke="#161D3F" stroke-width="1.5" />
  <text x="262" y="146" text-anchor="middle" dominant-baseline="central" fill="#161D3F" style="font-size:13px;">Fₙ</text>
</svg>

Tham số $\theta$ = tập hợp tất cả các xác suất $P(Y)$ và $P(F_i \mid Y)$.

</div>
</div>

<div class="mono-note" style="margin-top:12px;">

- Chỉ cần mô tả **từng đặc trưng phụ thuộc vào nhãn ra sao**.
- Tổng số tham số tăng **tuyến tính theo $n$** thay vì hàm mũ.
- Ví dụ với ảnh $16 \times 16$ ($n = 256$), 10 chữ số: giảm từ $10 \times 2^{256}$ xuống chỉ còn $10 + 256 \times 2 \times 10 = 5{,}130$!
- Mô hình tuy rất đơn giản nhưng **thực tế chạy rất tốt**.

</div>

---
class: bayes-steps
act: "Mô hình Naïve Bayes"
---

# Suy luận hậu nghiệm: 3 bước đơn giản

**Mục tiêu:** Khi đã có bằng chứng $f_1, \dots, f_n$, tính phân phối xác suất hậu nghiệm $P(Y \mid f_1, \dots, f_n)$ cho mọi nhãn $Y$.

<div class="mono-cols-3">
<div class="mono-panel">

### Bước 1: Tính xác suất đồng thời

Với từng nhãn $y_j$, nhân tiên nghiệm với xác suất các đặc trưng:

<div class="mono-formula">

$$P(y_j, f_{1..n}) = P(y_j) \prod_{i} P(f_i \mid y_j)$$

</div>

Thu được một vector gồm $k$ điểm số chưa chuẩn hóa cho $y_1, y_2, \dots, y_k$.

</div>
<div class="mono-panel">

### Bước 2: Cộng tổng làm mẫu số

Cộng tất cả các phần tử vừa tính ở Bước 1:

<div class="mono-formula">

$$P(f_{1..n}) = \sum_{j=1}^{k} P(y_j, f_{1..n})$$

</div>

<p style="font-size:12px;color:#5B627D;margin-top:6px;">
Đây chính là xác suất của bằng chứng quan sát được.
</p>

</div>
<div class="mono-panel">

### Bước 3: Chuẩn hóa (Normalize)

Chia từng phần tử ở Bước 1 cho tổng ở Bước 2:

<div class="mono-formula">

$$P(Y \mid f_{1..n}) = \frac{P(Y, f_{1..n})}{P(f_{1..n})}$$

</div>

Giờ tổng các xác suất bằng $1$. Chọn nhãn có giá trị lớn nhất!

</div>
</div>

<div class="mono-note" style="margin-top:12px;">

**Để dùng được Naïve Bayes, ta chỉ cần 2 thứ:**
(1) **Quy trình suy luận 3 bước** ở trên (hoàn toàn là quy tắc Bayes quen thuộc), và
(2) **Bảng tham số $\theta$** gồm $P(Y)$ và các bảng $P(F_i \mid Y)$ — lấy từ **đếm dữ liệu huấn luyện** (không phải từ “phép màu”!).

</div>

---
act: "Mô hình Naïve Bayes"
---

# Ví dụ bảng xác suất điều kiện (Chữ số)

<div style="text-align:center;margin:4px 0 8px;">
  <img src="/images/graph-digit-cpts.png" alt="Bảng xác suất tiên nghiệm P(Y) và xác suất điều kiện của pixel F(3,1) và F(5,5)" class="pdf-img" style="max-height:330px;" />
</div>

<div class="mono-cols-3" style="gap:12px;">
<div class="mono-panel" style="padding:8px 12px;">
  <div class="font-mono" style="font-size:11.5px;color:#1F2BE0;">P(Y) — Tiên nghiệm</div>
  <div style="font-size:12.5px;margin-top:2px;">Giả sử 10 chữ số xuất hiện đều nhau, mỗi số xác suất <code>0.1</code>.</div>
</div>
<div class="mono-panel" style="padding:8px 12px;">
  <div class="font-mono" style="font-size:11.5px;color:#1F2BE0;">Ô F(3,1) bên trái</div>
  <div style="font-size:12.5px;margin-top:2px;">Thường sáng ở số <code>6</code> (0.90), <code>5</code> (0.80), <code>0</code> (0.80); hiếm ở số <code>1</code> (0.01).</div>
</div>
<div class="mono-panel" style="padding:8px 12px;">
  <div class="font-mono" style="font-size:11.5px;color:#1F2BE0;">Ô F(5,5) góc dưới phải</div>
  <div style="font-size:12.5px;margin-top:2px;">Thường sáng ở số <code>3, 5, 6</code> (0.90); cực hiếm ở số <code>2</code> (0.01).</div>
</div>
</div>

---
act: "Naïve Bayes cho văn bản"
---

# Naïve Bayes cho văn bản: Túi từ (Bag-of-Words)

<div class="mono-cols-2">
<div class="mono-panel">

### Biểu diễn email bằng các vị trí từ

- Đặt $W_i$ là **từ nằm ở vị trí thứ $i$** trong thư *(không phải từ thứ $i$ trong từ điển!)*.
- Vẫn giả định các $W_i$ độc lập có điều kiện khi biết nhãn $Y$ (`spam` / `ham`).
- **Giả định mới (Tied distribution):** mọi vị trí $i$ đều **dùng chung một bảng phân phối** $P(W \mid Y)$.

<div class="mono-formula">

$$P(Y, W_1 \dots W_n) = P(Y) \prod_{i=1}^{n} P(W_i \mid Y)$$

</div>

</div>
<div class="mono-panel recessed">

### Tại sao gọi là “Túi từ” (Bag-of-Words)?

Vì mọi vị trí dùng chung $P(W \mid Y)$, mô hình **không quan tâm thứ tự từ** — giống như bỏ tất cả từ vào một cái túi rồi lắc đều!

- Ví dụ: `“free money now”` và `“now free money”` có xác suất **giống hệt nhau**.
- **Vì sao cần giả định này?**
  - Không phải học bảng riêng cho vị trí 1, vị trí 2, …, vị trí 500.
  - Giảm mạnh số tham số và dùng được cho email có **độ dài bất kỳ**.

</div>
</div>

---
class: word-counts
act: "Naïve Bayes cho văn bản"
---

# Ví dụ tham số lọc thư rác

<div class="mono-formula" style="text-align:center;margin-bottom:14px;">

$$P(Y, W_1 \dots W_n) = P(Y) \prod_{i} P(W_i \mid Y)$$

</div>

<div class="mono-cols-3">
<div class="mono-panel">

### Tiên nghiệm $P(Y)$

| Nhãn | Xác suất |
| :--- | :--- |
| `ham` | `0.66` |
| `spam` | `0.33` |

<p style="font-size:12px;color:#5B627D;margin-top:8px;">
Khoảng 2/3 hộp thư là thư thường, 1/3 là thư rác.
</p>

</div>
<div class="mono-panel">

### $P(W \mid \text{spam})$

<table class="compact-table">
<tr><th>Từ</th><th>P</th></tr>
<tr><td><code>the</code></td><td>0.0156</td></tr>
<tr><td><code>to</code></td><td>0.0153</td></tr>
<tr><td><code>and</code></td><td>0.0115</td></tr>
<tr><td><code>of</code></td><td>0.0095</td></tr>
<tr><td><code>you</code></td><td>0.0093</td></tr>
<tr><td><code>a</code></td><td>0.0086</td></tr>
<tr><td><code>with</code></td><td>0.0080</td></tr>
<tr><td><code>from</code></td><td>0.0075</td></tr>
</table>

</div>
<div class="mono-panel">

### $P(W \mid \text{ham})$

<table class="compact-table">
<tr><th>Từ</th><th>P</th></tr>
<tr><td><code>the</code></td><td>0.0210</td></tr>
<tr><td><code>to</code></td><td>0.0133</td></tr>
<tr><td><code>of</code></td><td>0.0119</td></tr>
<tr><td><code>2002</code></td><td>0.0110</td></tr>
<tr><td><code>with</code></td><td>0.0108</td></tr>
<tr><td><code>from</code></td><td>0.0107</td></tr>
<tr><td><code>and</code></td><td>0.0105</td></tr>
<tr><td><code>a</code></td><td>0.0100</td></tr>
</table>

</div>
</div>

<div class="mono-note" style="margin-top:10px;">
Những từ thông dụng như <code>the, to, of</code> chiếm đầu bảng ở cả hai phía. Nhưng lát nữa ta sẽ xem tỷ lệ <strong>Spam/Ham</strong> mới là thứ quyết định!
</div>

---
class: spam-logs
act: "Naïve Bayes cho văn bản"
---

# Ví dụ tính toán từng bước (dùng Logarit)

Thư kiểm tra: ***“Gary would you like to lose weight while you sleep”***. Nhân nhiều số nhỏ dễ bị tràn số dưới (*underflow*), nên ta **cộng logarit tự nhiên** ($\ln$).

<div class="mono-cols-2" style="grid-template-columns:1.45fr 1fr;align-items:start;gap:16px;">
<div class="mono-panel" style="padding:8px 10px;">
<table class="compact-table font-mono">
<thead>
  <tr><th>Từ</th><th>P(w|spam)</th><th>P(w|ham)</th><th>Tổng ln Spam</th><th>Tổng ln Ham</th></tr>
</thead>
<tbody>
  <tr><td style="color:#1F2BE0;">(prior)</td><td>0.33333</td><td>0.66666</td><td>-1.1</td><td>-0.4</td></tr>
  <tr><td>Gary</td><td>0.00002</td><td>0.00021</td><td>-11.8</td><td>-8.9</td></tr>
  <tr><td>would</td><td>0.00069</td><td>0.00084</td><td>-19.1</td><td>-16.0</td></tr>
  <tr><td>you</td><td>0.00881</td><td>0.00304</td><td>-23.8</td><td>-21.8</td></tr>
  <tr><td>like</td><td>0.00086</td><td>0.00083</td><td>-30.9</td><td>-28.9</td></tr>
  <tr><td>to</td><td>0.01517</td><td>0.01339</td><td>-35.1</td><td>-33.2</td></tr>
  <tr><td>lose</td><td>0.00008</td><td>0.00002</td><td>-44.5</td><td>-44.0</td></tr>
  <tr><td>weight</td><td>0.00016</td><td>0.00002</td><td>-53.3</td><td>-55.0</td></tr>
  <tr><td>while</td><td>0.00027</td><td>0.00027</td><td>-61.5</td><td>-63.2</td></tr>
  <tr><td>you</td><td>0.00881</td><td>0.00304</td><td>-66.2</td><td>-69.0</td></tr>
  <tr><td>sleep</td><td>0.00006</td><td>0.00001</td><td style="color:#C23B22;"><strong>-76.0</strong></td><td><strong>-80.5</strong></td></tr>
</tbody>
</table>
</div>
<div class="mono-panel recessed">

### Diễn biến quyết định

- **Mở đầu (`Gary`):** tên riêng làm thư nghiêng mạnh về `ham` (`-8.9` > `-11.8`).
- **Giữa câu (`lose`, `weight`):** `weight` kéo điểm `spam` vượt lên (`-53.3` > `-55.0`).
- **Cuối câu (`you`, `sleep`):** chênh lệch nới rộng thành `4.5` đơn vị log!

<div class="mono-formula" style="margin-top:10px;text-align:center;">

$$P(\text{spam} \mid w) = \frac{e^{-76.0}}{e^{-76.0} + e^{-80.5}} = \mathbf{98.9\%}$$

</div>

</div>
</div>

---
class: train-split
act: "Huấn luyện & Đánh giá"
---

# Huấn luyện và Kiểm tra (Training & Testing)

<div class="mono-cols-2" style="grid-template-columns:1.15fr 1fr;align-items:center;">
<div class="mono-panel">

### Ba tập dữ liệu tách biệt hoàn toàn

- **Tập huấn luyện (Training set):** dùng để học tham số (bảng xác suất).
- **Tập kiểm định (Held-out set):** dùng để tinh chỉnh siêu tham số (ví dụ $k$).
- **Tập kiểm tra (Test set):** chỉ mở **đúng 1 lần cuối** để đo khả năng tổng quát hóa!

<div class="mono-note" style="margin-top:10px;border-left-color:#C23B22;">
<strong>Quy tắc vàng:</strong> Không bao giờ được “nhìn trộm” (<em>peek</em>) vào tập Test trong lúc học hay chỉnh tham số!
</div>

### Các khái niệm đi kèm

- **Đặc trưng (Features):** cặp thuộc tính–giá trị mô tả từng mẫu $x$.
- **Tổng quát hóa (Generalization):** làm tốt trên dữ liệu *mới chưa từng thấy*.
- **Quá khớp (Overfitting):** học thuộc lòng tập Train nhưng làm kém trên tập Test.

</div>
<div style="display:grid;grid-template-columns:115px 1fr;gap:10px;align-items:center;">
  <div class="data-stack">
    <div class="data-block" style="background:#cbe7e8;height:132px;display:flex;align-items:center;justify-content:center;"><strong>Training<br/>Data</strong></div>
    <div class="data-block" style="background:#f5caca;height:96px;display:flex;align-items:center;justify-content:center;"><strong>Held-Out<br/>Data</strong></div>
    <div class="data-block" style="background:#c4e8bf;height:96px;display:flex;align-items:center;justify-content:center;"><strong>Test<br/>Data</strong></div>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
    <img src="/images/robot-train-teacher.png" alt="Robot học với thầy giáo Apple Car" class="pdf-img" style="height:126px;" />
    <img src="/images/robot-practice-exam.png" alt="Robot làm đề thi thử Practice Exam" class="pdf-img" style="height:98px;" />
    <img src="/images/robot-final-exam.png" alt="Robot làm bài thi cuối kỳ Final Exam" class="pdf-img" style="height:102px;" />
  </div>
</div>
</div>

---
act: "Huấn luyện & Đánh giá"
---

# Tối thiểu hóa Rủi ro Thực nghiệm (ERM)

<div class="mono-cols-2">
<div class="mono-panel">

### Nguyên lý cơ bản của Học máy

- Ta muốn tìm mô hình làm tốt nhất trên **phân phối dữ liệu thật ngoài đời** (*true test distribution*).
- Nhưng ta **không biết** phân phối thật đó → nên đành chọn mô hình làm tốt nhất trên **tập huấn luyện hiện có**.
- Bài toán “tìm mô hình tốt nhất trên tập Train” được viết thành một bài toán **tối ưu hóa**.

</div>
<div class="mono-panel recessed">

### Nỗi lo lớn nhất: Quá khớp (Overfitting)

Mô hình tối ưu trên tập Train có thể chỉ “học vẹt” đặc điểm riêng của mẫu huấn luyện.

### Hai cách giảm quá khớp

1. **Thu thập thêm dữ liệu huấn luyện:** giảm sai lệch lấy mẫu, giúp tập Train gần giống thực tế hơn.
2. **Giới hạn độ phức tạp của giả thuyết:** dùng điều chuẩn (*regularization*) hoặc chọn không gian mô hình đơn giản hơn.

</div>
</div>

<div class="mono-note" style="margin-top:16px;">
Nói ngắn gọn: <strong>Tốt trên đề luyện tập ≠ Chắc chắn tốt trên đề thi thật.</strong> Đó là lý do ta cần chỉ số đánh giá chuẩn và làm trơn xác suất.
</div>

---
act: "Tổng quát hóa & Quá khớp"
---

# Tổng quát hóa và Quá khớp (Overfitting)

<div class="mono-cols-2" style="grid-template-columns:1.15fr 1fr;align-items:center;">
<div>
  <img src="/images/graph-overfit-poly15.png" alt="Đồ thị đa thức bậc 15 quá khớp các điểm dữ liệu" class="pdf-img" style="max-height:330px;" />
</div>
<div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-items:end;text-align:center;">
    <div>
      <img src="/images/robot-hat-overfit.png" alt="Robot mũ quá chật - Overfitting" class="pdf-img" style="height:175px;" />
      <div class="font-mono" style="font-size:11px;color:#C23B22;">Overfitting</div>
      <div style="font-size:11px;color:#5B627D;">Quá khít dữ liệu cũ</div>
    </div>
    <div>
      <img src="/images/robot-hat-just-right.png" alt="Robot mũ vừa vặn - Generalizes well" class="pdf-img" style="height:175px;" />
      <div class="font-mono" style="font-size:11px;color:#1F2BE0;">Vừa vặn</div>
      <div style="font-size:11px;color:#5B627D;">Tổng quát hóa tốt</div>
    </div>
    <div>
      <img src="/images/robot-hat-underfit.png" alt="Robot mũ quá rộng - Underfitting" class="pdf-img" style="height:175px;" />
      <div class="font-mono" style="font-size:11px;color:#5B627D;">Underfitting</div>
      <div style="font-size:11px;color:#5B627D;">Quá đơn giản</div>
    </div>
  </div>
</div>
</div>

---
act: "Tổng quát hóa & Quá khớp"
---

# Ví dụ quá khớp: Nhận diện số 2 và số 3

<div class="mono-cols-2" style="grid-template-columns:1.55fr 0.65fr;align-items:center;">
<div>
  <img src="/images/graph-digit-overfit-2v3.png" alt="Quá khớp khi phân loại số 2 và số 3 do xác suất 0.0" class="pdf-img" style="max-height:335px;" />
</div>
<div style="text-align:center;">
  <img src="/images/robot-hat-overfit.png" alt="Robot quá khớp" class="pdf-img" style="max-height:260px;" />
</div>
</div>

---
act: "Ước lượng & Làm trơn"
---

# Ước lượng tham số (Parameter Estimation)

<div class="mono-cols-2" style="grid-template-columns:1.1fr 1fr;align-items:center;">
<div class="mono-panel">

### Làm sao tìm phân phối của biến ngẫu nhiên?

- **Hỏi chuyên gia (Elicitation):** khó vì con người ước lượng xác suất rất chủ quan, và có hàng nghìn từ/pixel.
- **Đếm từ dữ liệu (Empirical / Learning):** dùng tần suất thực nghiệm trên tập huấn luyện:

<div class="mono-formula">

$$P_{\text{ML}}(x) = \frac{\text{count}(x)}{\text{tổng số mẫu}}$$

</div>

<div class="ball-row">
  <span class="ball-r">r</span>
  <span class="ball-r">r</span>
  <span class="ball-b">b</span>
  <span class="font-mono" style="margin-left:10px;">→ P<sub>ML</sub>(r) = 2/3</span>
</div>

Đây là ước lượng tối đa hóa **likelihood của dữ liệu**: $L(x, \theta) = \prod_i P_\theta(x_i)$.

</div>
<div>
  <img src="/images/robot-jellybeans-chart.png" alt="Robot rút kẹo đỏ xanh và vẽ biểu đồ cột" class="pdf-img" style="max-height:300px;" />
</div>
</div>

---
class: parameter-fit
act: "Ước lượng & Làm trơn"
---

# MLE hay MAP? Hai góc nhìn ước lượng

<div class="mono-cols-2">
<div class="mono-panel">

### Maximum Likelihood (MLE)

Chọn tham số $\theta$ làm **dữ liệu quan sát dễ xảy ra nhất**:

<div class="mono-formula">

$$\theta_{\text{ML}} = \arg\max_\theta P(\mathbf{X} \mid \theta) = \arg\max_\theta \prod_i P_\theta(X_i)$$

</div>

→ Với đếm rời rạc, nghiệm đúng chính là tần suất tương đối:

$$P_{\text{ML}}(x) = \frac{\text{count}(x)}{\text{tổng số mẫu}}$$

<p style="font-size:12.5px;color:#5B627D;margin-top:6px;">
Dễ tính, nhưng rất dễ <strong>quá khớp</strong> khi mẫu ít (ra xác suất <code>0</code>!).
</p>

</div>
<div class="mono-panel recessed">

### Maximum A Posteriori (MAP)

Chọn tham số $\theta$ **có khả năng đúng nhất khi đã biết dữ liệu**:

<div class="mono-formula">

$$\theta_{\text{MAP}} = \arg\max_\theta P(\theta \mid \mathbf{X}) = \arg\max_\theta \frac{P(\mathbf{X} \mid \theta) P(\theta)}{P(\mathbf{X})}$$

</div>

Vì mẫu số $P(\mathbf{X})$ không phụ thuộc $\theta$:

$$\theta_{\text{MAP}} = \arg\max_\theta P(\mathbf{X} \mid \theta)\, P(\theta)$$

Ý tưởng thêm **tiên nghiệm $P(\theta)$** chính là cầu nối dẫn tới **làm trơn (smoothing)**!

</div>
</div>

---
act: "Ước lượng & Làm trơn"
---

# Sự kiện chưa từng thấy & Làm trơn (Smoothing)

<div class="mono-cols-2" style="align-items:center;">
<div style="text-align:center;">
  <div style="display:flex;gap:10px;justify-content:center;align-items:end;">
    <img src="/images/robot-sun-expected.png" alt="Robot vẽ mặt trời mọc bình thường" class="pdf-img" style="height:175px;" />
    <img src="/images/robot-sun-surprise.png" alt="Robot hoảng hốt khi thấy mặt trời lạ" class="pdf-img" style="height:175px;" />
  </div>
</div>
<div style="text-align:center;">
  <img src="/images/robot-smoothing-monsters.png" alt="Robot đeo kính râm tự tin giữa ma xanh và quái vật đỏ" class="pdf-img" style="height:225px;" />
</div>
</div>

<div class="mono-note" style="margin-top:16px;">
<strong>Nguyên tắc đơn giản:</strong> Đừng bao giờ kết luận một việc <em>“không bao giờ xảy ra”</em> chỉ vì ta chưa gặp nó trong tập huấn luyện. Hãy chừa lại một phần xác suất nhỏ cho các trường hợp chưa thấy!
</div>

---
act: "Ước lượng & Làm trơn"
---

# Làm trơn Laplace (Laplace Smoothing)

<div class="mono-cols-2">
<div class="mono-panel">

### Ý tưởng: “Giả vờ thấy thêm $k$ lần”

**Phiên bản cơ bản ($k = 1$):** cộng thêm `1` vào bộ đếm của mỗi kết quả có thể có:

<div class="mono-formula">

$$P_{\text{LAP}}(x) = \frac{c(x) + 1}{N + \lvert X \rvert}$$

</div>

**Phiên bản mở rộng (tham số $k$):** cộng thêm $k$ lần giả tưởng ($k$ là **độ mạnh của tiên nghiệm**):

<div class="mono-formula">

$$P_{\text{LAP}, k}(x) = \frac{c(x) + k}{N + k \lvert X \rvert}$$

</div>

<p style="font-size:12px;color:#5B627D;margin-top:6px;">
Gợi ý: có thể suy ra công thức này từ tiên nghiệm <em>Dirichlet</em>.
</p>

</div>
<div class="mono-panel recessed">

### Ví dụ nhanh: `r, r, b` ($N = 3, \lvert X \rvert = 2$)

<div class="ball-row">
  <span class="ball-r">r</span>
  <span class="ball-r">r</span>
  <span class="ball-b">b</span>
</div>

| Giá trị $k$ | $P(r)$ | $P(b)$ | Ý nghĩa |
| :--- | :--- | :--- | :--- |
| $k = 0$ | $\frac{2}{3} = 0.667$ | $\frac{1}{3} = 0.333$ | Trùng với **MLE** (không làm trơn) |
| $k = 1$ | $\frac{3}{5} = 0.600$ | $\frac{2}{5} = 0.400$ | Kéo nhẹ về gần đều |
| $k = 100$ | $\frac{102}{203} \approx 0.502$ | $\frac{101}{203} \approx 0.498$ | Quá mạnh → ép phẳng về $0.5$ |

<div class="mono-note" style="margin-top:10px;">

Với phân phối điều kiện từ vựng: $P_{\text{LAP}, k}(w \mid y) = \dfrac{c(w, y) + k}{N_y + k\lvert V \rvert}$.

</div>

</div>
</div>

---
act: "Ước lượng & Làm trơn"
---

# Hiệu quả thực tế của Làm trơn

<div class="mono-cols-2" style="grid-template-columns:1.4fr 0.7fr;align-items:center;">
<div>
<div class="mono-cols-2" style="gap:12px;">
<div class="mono-panel">

### $\dfrac{P(W \mid \text{ham})}{P(W \mid \text{spam})}$ *(sau smoothing)*

<table class="compact-table font-mono">
<tr><td>helvetica</td><td style="color:#1F2BE0;">11.4</td></tr>
<tr><td>seems</td><td style="color:#1F2BE0;">10.8</td></tr>
<tr><td>group</td><td style="color:#1F2BE0;">10.2</td></tr>
<tr><td>ago</td><td style="color:#1F2BE0;">8.4</td></tr>
<tr><td>areas</td><td style="color:#1F2BE0;">8.3</td></tr>
</table>

</div>
<div class="mono-panel">

### $\dfrac{P(W \mid \text{spam})}{P(W \mid \text{ham})}$ *(sau smoothing)*

<table class="compact-table font-mono">
<tr><td>verdana</td><td style="color:#C23B22;">28.8</td></tr>
<tr><td>Credit</td><td style="color:#C23B22;">28.4</td></tr>
<tr><td>ORDER</td><td style="color:#C23B22;">27.2</td></tr>
<tr><td>&lt;FONT&gt;</td><td style="color:#C23B22;">26.9</td></tr>
<tr><td>money</td><td style="color:#C23B22;">26.5</td></tr>
</table>

</div>
</div>

<div class="mono-note" style="margin-top:12px;">

**Hợp lý hơn hẳn!** Thay vì toàn `inf` ở những từ hiếm ngẫu nhiên như `minute`, nay top từ spam hiện rõ: `Credit`, `ORDER`, `money`, thẻ HTML `<FONT>`…

</div>
</div>
<div style="text-align:center;">
  <img src="/images/robot-hat-just-right.png" alt="Robot đội mũ vừa vặn" class="pdf-img" style="max-height:245px;" />
</div>
</div>

---
class: tuning-plot
act: "Tinh chỉnh & Đặc trưng"
---

# Tinh chỉnh siêu tham số $k$ trên tập Held-Out

<div class="mono-cols-2" style="grid-template-columns:1.05fr 1fr;align-items:center;">
<div>
<div class="mono-panel">

### Hai loại “ẩn số” khác nhau

- **Tham số (Parameters):** xác suất $P(X \mid Y)$, $P(Y)$ → học trên **tập Train**.
- **Siêu tham số (Hyperparameters):** hệ số làm trơn $k, \alpha$ → chọn trên **tập Held-Out**.

### Quy trình tinh chỉnh đúng

1. Thử nhiều giá trị $k$ khác nhau.
2. Với mỗi $k$, huấn luyện trên **Train** rồi chấm điểm trên **Held-Out**.
3. Chọn $k$ tốt nhất → chạy đánh giá cuối **1 lần** trên **Test**.

</div>
<div style="text-align:center;margin-top:8px;">
  <img src="/images/robot-tweak-o-matic.png" alt="Cánh tay robot Tweak-O-Matic 9000 tinh chỉnh robot lọc thư" class="pdf-img" style="max-height:145px;" />
</div>
</div>
<div style="text-align:center;">
  <img src="/images/graph-tuning-k.png" alt="Đồ thị accuracy theo k cho training, held-out, test" class="pdf-img" style="max-height:235px;" />
  <div style="display:flex;justify-content:center;gap:14px;align-items:end;margin-top:4px;">
    <div style="text-align:center;">
      <img src="/images/robot-hat-overfit.png" alt="k nhỏ quá khớp" class="pdf-img" style="height:82px;" />
      <div class="font-mono" style="font-size:10px;color:#C23B22;">k nhỏ</div>
    </div>
    <div style="text-align:center;">
      <img src="/images/robot-hat-just-right.png" alt="k vừa vặn" class="pdf-img" style="height:82px;" />
      <div class="font-mono" style="font-size:10px;color:#1F2BE0;">k tối ưu</div>
    </div>
    <div style="text-align:center;">
      <img src="/images/robot-hat-underfit.png" alt="k lớn quá mượt" class="pdf-img" style="height:82px;" />
      <div class="font-mono" style="font-size:10px;color:#5B627D;">k quá lớn</div>
    </div>
  </div>
</div>
</div>

---
act: "Tinh chỉnh & Đặc trưng"
---

# Phân tích lỗi và thiết kế thêm đặc trưng

<div class="mono-cols-2" style="grid-template-columns:1.1fr 1fr;align-items:start;">
<div>
<div class="mono-panel">

### Chỉ nhìn từ vựng thôi là chưa đủ!

Nhiều email quảng cáo hợp lệ (hoặc lừa đảo tinh vi) viết rất lịch sự. Ta có thể thêm các biến đặc trưng mới vào Naïve Bayes:

- Bạn đã từng gửi mail cho người này chưa?
- Có 1,000 người khác vừa nhận cùng một bức thư?
- Thông tin máy chủ gửi có nhất quán không?
- Nội dung có viết `TOÀN CHỮ HOA` không?
- Đường link bên trong có trỏ đúng nơi ghi không?
- Thư có gọi đúng tên bạn không?

</div>
<div style="margin-top:8px;">
  <div class="email-box" style="margin-bottom:6px;font-size:11.5px;">
    <span class="badge-spam">LỖI</span>
    <div><em>“Dear GlobalSCAPE Customer… OmniPage Pro, for just &#36;99.99* — regular list price is &#36;499!”</em></div>
  </div>
  <div class="email-box" style="font-size:11.5px;">
    <span class="badge-spam">LỖI</span>
    <div><em>“To receive your &#36;30 Amazon.com promotional certificate, click through to amazon.com/apparel…”</em></div>
  </div>
</div>
</div>
<div style="text-align:center;">
  <img src="/images/robot-features-car.png" alt="Hộp xe hơi đồ chơi với danh sách FEATURES" class="pdf-img" style="max-height:275px;margin-top:20px;" />
</div>
</div>

---
class: lecture
---

# Một từ có thể đổi dự đoán của Naïve Bayes?

## Hai lớp có xác suất ban đầu 50% mỗi lớp. Từ điển chỉ gồm bốn từ.

<NaiveBayesDemo />

<!--
Thiện · Phỏng theo ý tưởng lọc thư và làm trơn trong CS 188 Spring 2025, Lecture 20, tr. 17 và 33–35. Số liệu minh họa do nhóm tự đặt.

Bấm Đặt lại. Trong tập huấn luyện có số thư mỗi lớp bằng nhau, nên mỗi lớp có xác suất ban đầu 0,5. Mỗi cột đếm 10 lượt từ. Với k = 0, thư “nhận quà” có điểm thư rác 0,5 × 4/10 × 5/10 = 0,1, điểm thư thường 0,005. Chia điểm thư rác cho tổng hai điểm được 95,2%.

Hỏi lớp liệu thêm “ngay” có làm thư trông giống quảng cáo hơn. Bấm Thêm “ngay”. Từ này có trong từ điển nhưng chưa từng gặp ở lớp thư rác. Một thừa số bằng 0 khiến điểm thư rác bằng 0, trong khi điểm thư thường vẫn dương.

Bấm 1. Mỗi từ được cộng một lượt giả, nên mẫu số là 10 + 4 = 14. Hai tích có chung hệ số 0,5/14³. Tử số lần lượt là 5 × 6 × 1 = 30 và 2 × 2 × 3 = 12. Xác suất spam là 30/42 ≈ 71,4%. Dùng số chưa làm tròn để chuẩn hóa.

Bấm 100. Hai phân phối từ gần đều nên dự đoán gần 50%. Làm trơn không bảo đảm dự đoán đúng. Chọn k bằng tập kiểm định. Hỏi lớp vì sao từ có số đếm 0 không nhất thiết là sự kiện bất khả thi, rồi chuyển sang quiz.
-->

---
act: "Tổng kết"
---

# Tóm tắt & Câu hỏi thảo luận

<div class="mono-cols-2" style="align-items:start;">
<div>
<div class="mono-panel">

### 4 điểm cốt lõi cần nhớ

1. **Quy tắc Bayes** giúp ta truy vấn ngược nhãn $Y$ từ các xác suất nhân quả $P(F_i \mid Y)$.
2. **Giả định Naïve Bayes** coi mọi đặc trưng độc lập có điều kiện khi đã biết nhãn → giảm tham số từ hàm mũ xuống tuyến tính.
3. **Huấn luyện từ dữ liệu:** đếm tần suất (MLE) trên tập Train, chọn siêu tham số $k$ trên tập Held-Out, chấm điểm cuối 1 lần trên Test.
4. **Làm trơn (Laplace Smoothing)** là bắt buộc trong hệ thống thực tế để tránh bẫy xác suất `0`.

</div>
<div class="mono-note" style="margin-top:12px;">
<strong>Tiếp theo:</strong> <em>Discriminative Learning</em> — học trực tiếp ranh giới quyết định (Perceptron, Logistic Regression) và Mạng nơ-ron.
</div>
</div>
<ClassroomQuiz quizId="act1" />
</div>

<!--
Thiện · Từ Naïve Bayes sang hồi quy Logistic

Naïve Bayes học xác suất quan sát các đặc trưng khi biết nhãn, rồi dùng Bayes để suy ra xác suất của nhãn. Ta có thể học trực tiếp xác suất spam từ các đặc trưng của email không?
-->

---
class: lecture
---

# Nhắc lại bộ phân loại tuyến tính

## Perceptron dùng dấu của điểm số để quyết định nhãn.

$$z=w^\top x+b=w_1x_1+\cdots+w_dx_d+b$$

- $x$ là vector gồm $d$ đặc trưng của email. Mỗi $x_j$ là giá trị của đặc trưng thứ $j$.
- $w$ là vector trọng số. Tích vô hướng $w^\top x$ cộng các tích $w_jx_j$.
- $b$ là hệ số tự do. Cộng $b$ vào tổng trên cho ta điểm số $z$.

$$z\ge 0 \Rightarrow \text{thư rác} \qquad z<0 \Rightarrow \text{thư thường}$$

### Nhân cả $w$ và $b$ với 10 thì điểm số tăng gấp 10 lần về độ lớn nhưng nhãn vẫn giữ nguyên. Vậy điểm số cho biết gì về xác suất?

<!--
Thiện · Từ nhãn sang xác suất

Trong cách viết gộp, b là trọng số của một đặc trưng luôn bằng 1. Ví dụ tiếp theo chỉ dùng một đặc trưng, nên tích vô hướng trở thành phép nhân hai số. Với cùng một mô hình, điểm cho phép xếp hạng các thư, nhưng chưa thể đọc trực tiếp thành xác suất.
-->

---
class: lecture
---

# Hai email cùng bị đánh dấu là thư rác

## Chỉ dùng một đặc trưng nên điểm số rút gọn thành $z=wx+b$.

Đặt $x=1$ nếu người gửi có trong danh bạ, $x=0$ nếu chưa có.

Dùng trọng số minh họa $w=-2{,}9$ và hệ số tự do $b=3$.

$$z=wx+b \qquad \text{Dự đoán spam nếu } z\ge 0$$

| Email | Người gửi | Điểm $z$ | Dự đoán |
|---|---|---|---|
| A | Chưa lưu | $-2{,}9\times 0+3=3$ | Spam |
| B | Đã lưu | $-2{,}9\times 1+3=0{,}1$ | Spam |

### Điểm 3 và 0,1 cho biết gì về xác suất thư rác?

<!--
Thiện · CS188 L21

Mời lớp tính điểm B trước. Ở cùng một mô hình, điểm vẫn thể hiện thứ tự nhưng không có đơn vị xác suất. Nhân cả w và b với 10 vẫn giữ mọi quyết định, dù số điểm đổi hẳn. Hai trọng số được đặt để minh họa, chưa phải kết quả huấn luyện.
-->

---
class: lecture
---

# Từ điểm số đến xác suất

## Hồi quy Logistic dùng hàm sigmoid để dự đoán xác suất spam.

<div class="lesson-split">

<LectureFigure kind="sigmoid" />

<div>

$$p=\sigma(z)=\frac{1}{1+e^{-z}}$$

$p=P(y=1\mid x)$ với nhãn thật $y=1$ cho spam và $y=0$ cho thư thường. $e$ là cơ số logarit tự nhiên.

### Thử lại hai email

A có $z=3$ nên $p\approx95{,}3\%$.

B có $z=0{,}1$ nên $p\approx52{,}5\%$.

</div>
</div>

### Đây là dự đoán của mô hình. Ta chọn trọng số theo tiêu chí nào?

<!--
Thiện · CS188 L21

Đổi mã nhãn âm từ −1 sang 0. Chỉ vào hai điểm cam. Hàm tăng, σ(0)=0,5 và hai đầu tiến về 0, 1. Áp sigmoid lên điểm Perceptron tùy ý chưa đảm bảo xác suất đáng tin. Ta cần học theo nhãn thật.
-->

---
class: lecture
---

# Đoán đúng nhãn đã đủ chưa?

## Giả sử cả A và B đều là spam. So sánh hai mô hình dự đoán độc lập từng thư.

| Mô hình | $P(\text{spam}\mid A)$ | $P(\text{spam}\mid B)$ | Số nhãn đúng |
|---|---|---|---|
| Mô hình ban đầu | 0,953 | 0,525 | 2/2 |
| Mô hình thứ hai | 0,80 | 0,80 | 2/2 |

<v-click>

### Dùng ngưỡng 0,5 thì hai mô hình hòa nhau.

Nếu các nhãn độc lập khi đã biết đầu vào và tham số, xác suất mô hình gán cho **cả hai nhãn đúng** là tích hai xác suất.

$$0{,}953\times0{,}525\approx0{,}500 \quad < \quad 0{,}80\times0{,}80=0{,}640$$

### Nếu B là thư thường thì thừa số thứ hai phải đổi thế nào?

</v-click>

<!--
Thiện · CS188 L21

Chỉ so sánh trên hai mẫu giả định, chưa kết luận về dữ liệu mới. Với B là ham, dùng 1−p. Khi ấy hai tích lần lượt xấp xỉ 0,453 và 0,16. Mục tiêu khen xác suất của nhãn thật, không khen dự đoán spam cao bằng mọi giá.
-->

---
class: lecture
---

# Học từ xác suất của nhãn thật

## Mỗi email đóng góp một thừa số vào hàm hợp lý.

Với mẫu thứ $i$, đặt $p_i=\sigma(wx_i+b)$. Xác suất của **nhãn thật** $y_i$ là

$$q_i=\begin{cases}p_i & \text{khi } y_i=1 \text{ (spam)},\\ 1-p_i & \text{khi } y_i=0 \text{ (thư thường).}\end{cases}$$

### Ước lượng hợp lý cực đại (MLE)

Chọn $\theta=(w,b)$ để tăng tích $L$ trên $N$ mẫu huấn luyện. Đặt $\ell$ là log-likelihood.

$$L(\theta)=\prod_{i=1}^{N}q_i
\quad\Longrightarrow\quad
\ell(\theta)=\ln L(\theta)=\sum_{i=1}^{N}\ln q_i$$

Log tự nhiên tăng nghiêm ngặt nên tối đa hóa $L$ tương đương tối đa hóa $\ell$.

<!--
Thiện · CS188 L21

L là likelihood khi xem dữ liệu cố định và thay đổi tham số. Đọc ℓ là log-likelihood. Tối đa hóa tổng log tương đương giảm tổng cross-entropy −ℓ. Với dữ liệu tách hoàn toàn và không điều chuẩn, có thể không tồn tại nghiệm hữu hạn. Ở ví dụ sắp tới, mỗi nhóm chứa cả hai nhãn.
-->

---
class: lecture
---

# Nếu có nhiều hơn hai nhãn thì sao?

## Một email chỉ được xếp vào một trong ba thư mục.

Với $K$ lớp, lớp thứ $k$ có điểm $z_k=w_k^\top f(x)+b_k$. Ở đây $f(x)$ là vector đặc trưng, $w_k^\top f(x)$ là tích vô hướng và $b_k$ là độ lệch riêng.

$$P(y=k\mid x)=\frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}}\qquad (j\text{ chạy qua các lớp})$$

| Lớp | Học tập | Cá nhân | Spam |
|---|---|---|---|
| Điểm ví dụ | $\ln 2$ | $0$ | $\ln 7$ |
| Sau khi lấy hàm mũ | 2 | 1 | 7 |
| Xác suất Softmax | 20% | 10% | 70% |

### Nếu nhãn thật là học tập, mẫu này đóng góp $\ln(0{,}2)$ vào $\ell$.

<!--
Thiện · CS188 L21

Softmax chuẩn hóa bằng 2+1+7=10. Điểm lớn nhất vẫn cho lớp có xác suất lớn nhất. Với hai lớp, Softmax cho lớp 1 bằng sigmoid của hiệu hai điểm.

Chuyển lời cho Thức — “Dù có hai hay nhiều lớp, ta đều muốn tăng tổng log xác suất của các nhãn thật. Nhưng biết cách đánh giá một bộ trọng số rồi, làm sao tìm được bộ tốt hơn? Thức sẽ minh họa từng bước với bộ lọc thư rác.”
-->

---
class: lecture speaker-intro
---

# Tối ưu hóa và mạng nơ-ron

<div class="intro-course">Phan Ngọc Thức · CS 188 · Bài 22</div>

### Ta vừa chọn mục tiêu nào?

Mỗi mẫu có một nhãn thật. Gọi $q_i$ là xác suất mô hình gán cho nhãn thật của mẫu thứ $i$. Ta muốn tăng tổng log xác suất $\ell=\sum_i \ln q_i$.

### Điều chỉnh trọng số theo hướng nào?

Ta sẽ thử trên ba email, bắt đầu với một tham số rồi mở rộng sang nhiều tham số bằng Gradient Ascent.

### Nếu chỉnh trọng số vẫn chưa đủ?

Ta sẽ dùng bài toán XOR để xem tầng ẩn giúp mạng học đặc trưng mới như thế nào.

<!--
Thức · CS188 L22 · Nhận phần trình bày từ Thiện

“Thiện vừa cho chúng ta cách đánh giá một bộ trọng số. Giờ mình sẽ thử thay đổi đúng một con số và kiểm tra xem mô hình có tốt lên không. Hãy quay lại bộ lọc thư rác.”

Nhắc lại rằng với thư rác, q là xác suất spam. Với thư thường, q là một trừ xác suất spam. Chuyển sang ba thư có cùng giá trị đầu vào để chỉ còn một tham số cần tìm.
-->

---
class: lecture
---

# Tìm trọng số từ một bài toán một biến

## Trở lại bộ lọc spam. Trước hết chỉ xét ba thư có người gửi chưa lưu.

Vì người gửi chưa có trong danh bạ, đặc trưng $x=0$ nên điểm $z=wx+b=b$. Ta chỉ cần tìm một số $b$. Cả ba thư đều có cùng xác suất spam $p=\sigma(b)$.

| Dữ liệu huấn luyện | Thư 1 | Thư 2 | Thư 3 |
|---|---|---|---|
| Nhãn đã biết | Spam | Spam | Thường |
| Xác suất của nhãn thật | $p$ | $p$ | $1-p$ |

$$\ell(b)=\ln p+\ln p+\ln(1-p)=2\ln p+\ln(1-p)$$

### Nếu bắt đầu ở $b=0$, ta nên tăng hay giảm $b$?

<!--
Thức · CS188 L22

Ba mẫu mới là dữ liệu giả lập dùng xuyên suốt phần tối ưu, không phải đo lường từ hai email trước. Bài toán một chiều vì chỉ có b ảnh hưởng đến điểm. Ở b=0 mô hình đoán 50% trong khi hai trên ba thư là spam. Hỏi lớp dự đoán hướng.
-->

---
class: lecture
---

# Đạo hàm cho biết hướng đi

## Ta muốn tăng $\ell(b)=2\ln p+\ln(1-p)$ với $p=\sigma(b)$.

### Khi $b$ thay đổi, xác suất $p$ cũng thay đổi.

Đạo hàm của sigmoid là $\dfrac{dp}{db}=p(1-p)$. Dùng quy tắc dây chuyền,

$$\ell'(b)=\left(\frac{2}{p}-\frac{1}{1-p}\right)p(1-p)=2-3p.$$

<v-click>

### Tại điểm xuất phát $b=0$

Ta có $p=0{,}5$ nên $\ell'(0)=2-3\times0{,}5=0{,}5>0$.

**Độ dốc dương** nghĩa là tăng $b$ một chút sẽ làm $\ell$ tăng. Đạo hàm cho hướng đi, còn bước dài bao nhiêu?

</v-click>

<!--
Thức · CS188 L22

Đọc dℓ/db là tốc độ thay đổi cục bộ. Đạo hàm ln(1−p) có dấu trừ do đạo hàm bên trong. Có thể đi từ σ(b)=1/(1+exp(−b)) tới σ′=exp(−b)/(1+exp(−b))². Khi p lớn hơn 2/3, hướng sẽ đảo lại.
-->

---
class: lecture
---

# Một bước Gradient Ascent

## Đi cùng chiều đạo hàm để tăng log-likelihood.

$$b_{\text{mới}}=b+\alpha\,\ell'(b)$$

$\alpha>0$ là tốc độ học. Với ba thư vừa xét, $\ell'(b)=2-3\sigma(b)$. Chọn $\alpha=1$ và bắt đầu ở $b=0$.

$$b_{\text{mới}}=0+1\times0{,}5=0{,}5$$

| | $b$ | Xác suất spam $p$ | Log-likelihood $\ell$ |
|---|---|---|---|
| Trước bước đi | 0 | 0,500 | −2,079 |
| Sau bước đi | 0,5 | 0,622 | −1,922 |

### Giá trị ít âm hơn là lớn hơn. Tăng $\alpha$ có luôn tốt hơn?

<!--
Thức · CS188 L22

Thay số vào 2 ln p + ln(1−p). Mỗi bước cần tính lại đạo hàm ở điểm mới. Với α=4 bước đầu đến b=2, vượt qua nghiệm ln 2. Bảo lớp chọn dự đoán trước khi chạy.
-->

---
class: lecture
---

# Thử ba tốc độ học trên cùng ba email

## Hai spam, một thư thường. Chấm cam bắt đầu tại $b=0$. Hãy thử $\alpha=1$ rồi $\alpha=4$.

<AscentLab />

### Mỗi bước dùng $b_{\text{mới}}=b+\alpha(2-3p)$ với $p=\sigma(b)$.

<!--
Thức · CS188 L22

Chọn 1, bấm một bước và đối chiếu −1,922. Bấm thêm vài lần. Chọn 4 để tự đặt lại rồi đi bốn bước, quan sát hai phía đỉnh. Chọn 0,1 để thấy đi chậm. Đỉnh thỏa p=2/3 nên b=ln 2. Đây là log-likelihood thật của ba thư. Khi có cả người gửi quen, ta cần học thêm w.
-->

---
class: lecture
---

# Từ một biến sang hai biến

## Thêm ba thư từ người đã lưu. Bây giờ cả $w$ và $b$ đều ảnh hưởng đến dự đoán.

| Nhóm thư | Số spam | Số thư thường | Xác suất spam |
|---|---|---|---|
| Chưa lưu, $x=0$ | 2 | 1 | $p_0=\sigma(b)$ |
| Đã lưu, $x=1$ | 1 | 2 | $p_1=\sigma(w+b)$ |

### Cộng log xác suất của sáu nhãn thật

$$\ell(w,b)=\underbrace{2\ln p_0+\ln(1-p_0)}_{x=0}
+\underbrace{\ln p_1+2\ln(1-p_1)}_{x=1}$$

### Chỉnh $w$ chỉ tác động nhóm đã lưu. Chỉnh $b$ tác động cả hai nhóm.

<!--
Thức · CS188 L22

Chỉ số dưới 0 và 1 ở đây chỉ nhóm x, không phải thứ tự mẫu. Đặt mục tiêu p₀=2/3, p₁=1/3. Có thể giải tay b=ln 2, w=−2 ln 2. Thực tế nhiều chiều thường không có công thức đóng tiện như vậy.
-->

---
class: lecture
---

# Gradient chỉ hướng tăng nhanh nhất

## Mỗi điểm trên hình là một cặp tham số $(w,b)$.

<div class="lesson-split">

<LectureFigure kind="gradient" />

<div>

### Mỗi đường nối các điểm có cùng $\ell$.

Đạo hàm riêng đo độ dốc theo một biến khi giữ các biến khác cố định. Gom các độ dốc thành một vector,

$$\nabla\ell=\begin{pmatrix}\partial\ell/\partial w\\[3pt]\partial\ell/\partial b\end{pmatrix}.$$

Khi gradient khác 0, nó chỉ hướng tăng nhanh nhất tại chỗ nếu cùng xét các bước rất nhỏ có độ dài bằng nhau.

</div>
</div>

Hình minh họa đường đồng mức. Các trục là tham số, không phải đặc trưng của email.

<!--
Thức · CS188 L22

Hình elip mô tả nguyên lý, không phải đồ thị số của sáu mẫu. Với bước δ nhỏ, thay đổi xấp xỉ ∇ℓᵀδ. Theo Cauchy–Schwarz, tích lớn nhất khi δ cùng chiều gradient với độ dài Euclid cố định. Không suy ra một bước dài luôn tăng.
-->

---
class: lecture
---

# Cập nhật đồng thời hai tham số

## Độ dốc theo điểm của mỗi nhóm bằng số spam thật trừ số spam kỳ vọng.

Với $p_0=\sigma(b)$ và $p_1=\sigma(w+b)$, chỉ nhóm 1 phụ thuộc vào $w$. Cả hai nhóm đều phụ thuộc vào $b$.

$$\frac{\partial\ell}{\partial w}=1-3p_1
\qquad
\frac{\partial\ell}{\partial b}=(2-3p_0)+(1-3p_1)$$

<v-click>

### Tính cả hai đạo hàm tại cùng điểm $(w,b)=(0,0)$

Khi đó $p_0=p_1=0{,}5$. Với $\alpha=1$, một bước cho

$$\begin{pmatrix}w\\b\end{pmatrix}_{\text{mới}}
=\begin{pmatrix}0\\0\end{pmatrix}+1\begin{pmatrix}-0{,}5\\0\end{pmatrix}
=\begin{pmatrix}-0{,}5\\0\end{pmatrix}.$$

**Nhóm đã lưu** $(x=1)$ có xác suất spam giảm từ $0{,}5$ xuống $\sigma(-0{,}5)\approx 0{,}378$.

**Nhóm chưa lưu** $(x=0)$ vẫn có xác suất spam $0{,}5$ vì $wx=0$ và $b$ vẫn bằng $0$, nên $\sigma(wx+b)=\sigma(0)=0{,}5$.

</v-click>

<!--
Thức · CS188 L22

Đạo hàm theo b ban đầu bằng 0 vì toàn bộ có đúng ba spam và kỳ vọng ba. Sau khi w đổi, đạo hàm b sẽ khác 0. Nhấn mạnh không dùng w mới để tính đạo hàm b trong cùng bước.
-->

---
class: lecture
---

# Khi có hàng triệu email

## Phải đọc hết tập huấn luyện trước mỗi lần cập nhật không?

Với $N$ mẫu và tham số $\theta$, gọi $J$ là nhóm mẫu đang xét, $|J|$ là số mẫu trong nhóm. Mỗi $q_i$ là xác suất của nhãn thật.

$$\theta_{\text{mới}}=\theta+\alpha\frac{1}{|J|}\sum_{i\in J}\nabla_\theta\ln q_i$$

| Cách chọn $J$ | Một bước dùng | Đánh đổi |
|---|---|---|
| Batch | Cả $N$ mẫu | Đúng gradient trung bình, tốn công mỗi bước |
| SGD | Một mẫu ngẫu nhiên | Bước rẻ, hướng có thể dao động mạnh |
| Mini-batch | Một nhóm, ví dụ 32 mẫu | Tận dụng tính song song, thường ít nhiễu hơn SGD |

### Ở đây ta lấy trung bình để so sánh các cỡ nhóm.

<!--
Thức · CS188 L22

Trước đó dùng tổng. Với cùng sáu mẫu, gradient trung bình bằng gradient tổng chia 6, có thể bù bằng đổi α. Nếu lấy mẫu đều, gradient nhóm là ước lượng không chệch của gradient trung bình. Một epoch là một lượt qua tập train khi duyệt từng nhóm.
-->

---
class: lecture
---

# Chọn tốc độ học và kiểm tra kết quả

## Mục tiêu cuối cùng là dự đoán đúng trên thư mới.

### 1. Thử vài tốc độ học từ cùng điểm xuất phát

Theo dõi $-\ell$ trung bình trên tập huấn luyện. Tìm khoảng $\alpha$ mà đại lượng này giảm ổn định trước khi dao động mạnh. Đây là ý tưởng của Learning Rate Finder.

### 2. So sánh các lựa chọn trên tập kiểm định

Dùng thư đã gắn nhãn nhưng không tham gia cập nhật trọng số. Chỉ dùng tập kiểm tra cuối sau khi chốt mô hình.

### 3. Nếu tối ưu tốt mà vẫn phân loại sai?

Hãy xem lại ranh giới mà mô hình có thể tạo ra.

<!--
Thức · CS188 L22

Đi lên ℓ tương đương đi xuống −ℓ, đổi dấu cả mục tiêu lẫn hướng. Không chọn tốc độ chỉ vì một bước đẹp. Nhắc lại train, validation và test ngay tại đây. Trong sáu thư, cùng x có hai nhãn nên thiếu thông tin. Ví dụ tiếp theo sẽ giữ đủ thông tin nhưng vẫn gặp giới hạn hình học.
-->

---
class: lecture
---

# Giới hạn của một đường thẳng

## Với hai đặc trưng $x_1,x_2$, Logistic vẫn quyết định theo dấu của điểm $z$.

<LectureFigure kind="linear" />

$$z=w_1x_1+w_2x_2+b \qquad p=\sigma(z)\ge 0{,}5 \iff z\ge 0$$

Với ít nhất một trọng số khác 0, tập điểm có $z=0$ là một đường thẳng. Gradient Ascent có thể đổi vị trí và hướng của đường này.

### Có bộ dữ liệu nào mà mọi đường thẳng đều phân loại sai?

<!--
Thức · CS188 L22

Sigmoid phi tuyến nhưng nó tăng nghiêm ngặt. Ngưỡng cố định trên xác suất vẫn cho ngưỡng trên điểm. Kết luận đang nói về không gian đặc trưng đã chọn. Tách riêng vấn đề thiếu thông tin trong ví dụ email với vấn đề hình dạng đường biên sau đây.
-->

---
class: lecture
---

# Vì sao hồi quy Logistic không tách được XOR?

Dựa vào hai công tắc $x_1$ và $x_2$, hãy dự đoán đèn sáng hay tắt. Quy ước 0 là tắt, 1 là bật.

### Hai công tắc khác trạng thái thì đèn sáng. Cùng trạng thái thì đèn tắt.

<div class="lesson-split" style="grid-template-columns:40% 1fr;gap:20px">

<LectureFigure kind="xor" />

<div>

| Công tắc $x_1$ | Công tắc $x_2$ | Đèn $y$ |
|---|---|---|
| Tắt (0) | Tắt (0) | <i class="off">■ Tắt (0)</i> |
| Tắt (0) | Bật (1) | <i class="on">● Sáng (1)</i> |
| Bật (1) | Tắt (0) | <i class="on">● Sáng (1)</i> |
| Bật (1) | Bật (1) | <i class="off">■ Tắt (0)</i> |

Có thể dùng **một đường thẳng** để tách hai chấm tròn khỏi hai hình vuông không?

</div>
</div>

<v-click>

**Không.** Hai đoạn nối các điểm cùng lớp cắt nhau ở tâm. Nếu một đường thẳng tách được hai lớp, mỗi đoạn sẽ nằm trọn ở một phía và chúng không thể cắt nhau.

</v-click>

<!--
Thức · CS188 L22

Trang trước cho thấy với hai đặc trưng ban đầu và ngưỡng 0,5, biên quyết định của hồi quy Logistic là một đường thẳng. Ta thử xem đường thẳng có đủ cho luật XOR, tức “hoặc loại trừ”, hay không.

Chỉ vào dòng thứ hai. Công tắc thứ nhất tắt, công tắc thứ hai bật nên đèn sáng. Trục ngang biểu diễn x₁, trục dọc biểu diễn x₂. Dòng này tương ứng với chấm tròn góc trên bên trái. Nếu bật thêm công tắc thứ nhất thì cả hai cùng bật, đèn tắt. Chỉ vào hình vuông góc trên bên phải.

Mời lớp thử kẻ đường phân cách. Hai đường nét đứt nối các điểm cùng nhãn, không phải đường phân cách. Bấm → để giải thích vì sao không thể tách. Tâm (0,5 ; 0,5) là giao điểm hình học, không phải trạng thái công tắc thứ năm.

Kết luận chỉ áp dụng khi dùng trực tiếp x₁ và x₂. Nếu thay hai đầu vào bằng các đặc trưng mới, ta có thể giữ tầng Logistic ở cuối không?
-->

---
class: lecture
---

# Cho mạng học cách biểu diễn đầu vào

## Giữ đầu ra Logistic, thêm hai đại lượng trung gian $h_1,h_2$.

<LectureFigure kind="network" />

$$h_j=g(a_{j1}x_1+a_{j2}x_2+c_j)
\qquad z=v_1h_1+v_2h_2+b \qquad p=\sigma(z)$$

Ở nơ-ron ẩn $j$, $a_{j1},a_{j2}$ là trọng số đầu vào, $c_j$ là độ lệch và $g$ là hàm kích hoạt. Tầng ra dùng trọng số $v_1,v_2$ và độ lệch $b$.

### Vì sao tầng ẩn cần hàm kích hoạt phi tuyến?

<!--
Thức · CS188 L22

Chỉ vào hai nút mới. Chỉ số j là 1 hoặc 2. Một tầng ẩn và một tầng đầu ra có tham số, đầu vào không tính vào hai tầng đó. Có thể xếp thêm tầng ẩn. Cả a, c, v, b đều được học. Đặc trưng cũ là hai công tắc, đặc trưng mới do từng nơ-ron tạo ra.
-->

---
class: lecture
---

# Thêm tầng có đủ để giải XOR?

## Thử bỏ bước phi tuyến bằng cách đặt $g(t)=t$.

Gom các trọng số tầng ẩn vào ma trận $A$, các độ lệch vào vector $c$. Đặt $x=(x_1,x_2)^\top$, $h=(h_1,h_2)^\top$ và $v=(v_1,v_2)^\top$.

$$h=Ax+c \qquad z=v^\top h+b$$

<v-click>

### Thế $h$ vào công thức tính điểm

$$z=v^\top(Ax+c)+b=\underbrace{(v^\top A)}_{\text{trọng số mới}}x+\underbrace{(v^\top c+b)}_{\text{độ lệch mới}}$$

Khi $g(t)=t$, ta gộp được hai tầng thành một. Điểm số vẫn có dạng $z=w_1x_1+w_2x_2+b$ như trong hồi quy Logistic. Vì vậy, ranh giới $z=0$ vẫn là đường thẳng, không thể tách nhóm đèn sáng khỏi nhóm đèn tắt.

</v-click>

<!--
Thức · CS188 L22

Ký hiệu ⊤ là chuyển vị. A có hai hàng và hai cột, mỗi hàng tương ứng một nơ-ron ẩn. Nêu trường hợp trọng số mới bằng 0 thì quyết định là hằng. Không cần chứng minh bằng quy nạp cho nhiều tầng.
-->

---
class: lecture
---

# Hàm kích hoạt thay đổi điều gì?

## Gọi $t$ là tổng có trọng số cộng độ lệch ở một nơ-ron.

| Hàm $g$ | Đầu ra | Tác dụng |
|---|---|---|
| ReLU | $\max(0,t)$ | Bỏ phần âm, giữ phần dương |
| Tanh | $\dfrac{e^t-e^{-t}}{e^t+e^{-t}}$ | Nén về khoảng $(-1,1)$, giữ dấu |
| Sigmoid | $\dfrac{1}{1+e^{-t}}$ | Nén về $(0,1)$, dùng ở đầu ra nhị phân |

### Đèn chỉ sáng khi đúng một công tắc bật. Làm sao nhận ra từng trường hợp?

- Chỉ công tắc 1 bật $(1,0)$. Đây là lúc duy nhất $x_1>x_2$, tức là $x_1-x_2>0$.
- Chỉ công tắc 2 bật $(0,1)$. Đây là lúc duy nhất $x_2>x_1$, tức là $x_2-x_1>0$.

Nếu cộng hai hiệu trên, chúng luôn triệt tiêu nhau. Làm thế nào để chỉ giữ lại giá trị dương?<br>
Ta áp dụng **ReLU** cho từng hiệu trước khi cộng, với $g(t)=\max(0,t)$.

<!--
Thức · CS188 L22

Nhắc lại 1 là bật, 0 là tắt. Nếu cả hai cùng bật hoặc cùng tắt thì hai hiệu đều bằng 0. Với (1,0), hai hiệu là 1 và −1. Ta muốn nơ-ron thứ nhất trả về 1 và nơ-ron thứ hai trả về 0 để hai hiệu không triệt tiêu nhau khi cộng. Đáp án là ReLU. Đồ thị ReLU gấp khúc tại 0 nên không thể biểu diễn bằng một đường thẳng duy nhất. Ở 0 nó không khả vi, thư viện có thể quy ước đạo hàm bằng 0. Giữ Tanh để chuẩn bị cho demo huấn luyện, phân biệt sigmoid ở đầu ra với phi tuyến ở tầng ẩn.
-->

---
class: lecture
---

# Một mạng giải được XOR

## Dựng tay hai đặc trưng $h_1=\max(0,x_1-x_2)$ và $h_2=\max(0,x_2-x_1)$.

<div class="lesson-split">

<LectureFigure kind="hidden" />

<div>

| $(x_1,x_2)$ | $(h_1,h_2)$ | $h_1+h_2$ |
|---|---|---|
| (0,0) | (0,0) | 0 |
| (1,1) | (0,0) | 0 |
| (0,1) | (0,1) | 1 |
| (1,0) | (1,0) | 1 |

Chọn $z=h_1+h_2-0{,}5$. Khi $z\ge0$, mô hình dự đoán đèn sáng.

</div>
</div>

### Ta vừa tự chọn trọng số. Mạng có học được chúng từ bốn nhãn không?

<!--
Thức · CS188 L22

Hỏi trường hợp (1,1) đã đi đâu. Hai mẫu tắt trùng nhau ở gốc nên chỉ thấy ba vị trí. Điểm ±0,5 đủ cho phân loại, xác suất chưa bằng 0 hay 1. Huấn luyện không nhất thiết tìm đúng bộ trọng số dựng tay, chỉ cần tìm một bộ cho kết quả phù hợp.
-->

---
class: lecture
---

# Huấn luyện cả hai tầng

## Mỗi mẫu XOR có nhãn thật $y$ và dự đoán $p=\sigma(z)$.

<LectureFigure kind="network" />

Gọi $\theta$ là toàn bộ trọng số và độ lệch của hai tầng. Với mỗi mẫu, $q_i$ là xác suất của nhãn thật. Ta tối đa hóa log-likelihood trung bình.

$$\bar\ell=\frac14\sum_{i=1}^{4}\ln q_i \qquad
\theta_{\text{mới}}=\theta+\alpha\nabla_\theta\bar\ell$$

### Điểm $z$ phụ thuộc vào tầng ẩn. Tính đạo hàm cho trọng số ở đầu mạng thế nào?

<!--
Thức · CS188 L22

Nhắc lại rằng Gradient Ascent đi cùng chiều gradient và α là tốc độ học. Nhắc q bằng p nếu y=1 và 1−p nếu y=0. Mục tiêu vẫn là mục tiêu Logistic, nhưng p phụ thuộc vào nhiều tham số hơn. Tối ưu mạng thường không lồi. Ta sẽ xét một đường truyền trước khi chạy cả mạng.
-->

---
class: lecture
---

# Quy tắc dây chuyền qua một nơ-ron

## Theo dõi một trọng số $a$ từ công tắc $x$ đến điểm đầu ra $z$.

Đặt $t=ax+c$, $h=g(t)$ và $z=vh+b$. Giữ các nhánh khác cố định. Gọi $s=\ln q$ là log xác suất của nhãn thật trên một mẫu.

$$a \ \xrightarrow{\ \times x,\,+c\ }\ t\ \xrightarrow{\ g\ }\ h\ \xrightarrow{\ \times v,\,+b\ }\ z\ \xrightarrow{\ \sigma,\ \ln q\ }\ s$$

<v-click>

### Nhân các độ dốc dọc theo đường truyền

$$\frac{\partial s}{\partial a}
=\underbrace{(y-p)}_{\partial s/\partial z}\cdot
\underbrace{v}_{\partial z/\partial h}\cdot
\underbrace{g'(t)}_{\partial h/\partial t}\cdot
\underbrace{x}_{\partial t/\partial a}$$

**Ví dụ:** Đèn sáng ($y=1$), mạng dự đoán $p=0{,}5$. Giả sử $x=1$, $v=2$ và $t>0$ nên ReLU có $g'(t)=1$.

$$\frac{\partial s}{\partial a}=(1-0{,}5)\times 2\times 1\times 1=1$$

**Ý nghĩa:** Đạo hàm dương cho biết tăng nhẹ $a$ sẽ làm tăng xác suất dự đoán đèn sáng trên mẫu này.

</v-click>

<!--
Thức · CS188 L22

Lấy t=1, ReLU, v=2, b=−2 để mọi số nhất quán. Nếu y=1 thì đạo hàm ln σ(z) là 1−p. Nếu y=0 thì đạo hàm ln(1−σ(z)) là −p. Đây là đạo hàm log xác suất, dấu ngược với đạo hàm loss. Khi một tham số ảnh hưởng theo nhiều đường phải cộng các đóng góp.
-->

---
class: lecture
---

# Lan truyền ngược và đạo hàm tự động

## Làm thế nào tính gradient của cả mạng mà không tính lại từng đường?

### 1. Lan truyền xuôi (forward)

Từ đầu vào, tính các giá trị trung gian, xác suất và mục tiêu $\bar\ell$. Lưu những giá trị cần cho đạo hàm.

### 2. Lan truyền ngược (backpropagation)

Đi ngược từ $\bar\ell$. Nhân với đạo hàm cục bộ và cộng các đóng góp khi nhiều nhánh gặp nhau. Thư viện như PyTorch có thể tự làm bước này bằng đạo hàm tự động.

### 3. Cập nhật bằng Gradient Ascent

Dùng gradient vừa tính để thay đổi tham số. Lặp lại trên dữ liệu huấn luyện.

<!--
Thức · CS188 L22

Hỏi lớp sau khi chỉ gọi backward thì trọng số đã đổi chưa. Chưa, cần bước tối ưu riêng. Autodiff là cơ chế rộng hơn, backprop ứng dụng đạo hàm tự động chế độ ngược cho mạng. Berkeley L22 tr.33–34 chỉ yêu cầu hiểu nguyên lý.
-->

---
class: lecture
---

# Thí nghiệm XOR kiểm tra điều gì?

## Giữ nguyên bốn mẫu và thay đúng một yếu tố ở tầng ẩn.

| Điều kiện | Hai lần chạy |
|---|---|
| Nhãn đúng | 00 và 11 tắt, 01 và 10 sáng |
| Kiến trúc | Hai đầu vào, hai nơ-ron ẩn, một đầu ra sigmoid |
| Khởi tạo | Cùng bộ trọng số và độ lệch cố định |
| Một vòng | Một bước Gradient Ascent trên trung bình bốn mẫu, $\alpha=1$ |
| Yếu tố thay đổi | $g(t)=t$ hoặc $g(t)=\tanh(t)$ |

### Dự đoán trước khi chạy

Sau 50 vòng, mạng nào có thể phân loại đúng cả bốn điểm với ngưỡng $p=0{,}5$?

<!--
Thức · CS188 L22

ReLU vừa dùng để dựng một nghiệm bằng tay. Chuyển qua Tanh để xem mạng tự điều chỉnh từ một trạng thái chưa giải được bài. Hai mạng đều có sigmoid cuối. Không tuyên bố mọi khởi tạo hoặc mọi tốc độ học sẽ thành công.
-->

---
class: lecture
---

# Thử nghiệm trên bốn điểm XOR

## Chọn Tuyến tính, luyện 50 vòng. Sau đó chọn Tanh và lặp lại.

<XorLab />

Mỗi lần chọn hàm sẽ đặt lại trọng số. Ký hiệu là nhãn thật, nền là dự đoán. <i class="off">■ Tắt</i>　<i class="on">● Sáng</i>

<!--
Thức · CS188 L22

Đọc ký hiệu trước khi bấm. So sánh cột xác suất, số nhãn đúng và log xác suất trung bình. Nếu làm tròn thành 0,500, dấu so sánh cho biết phía của ngưỡng. Nhãn 1 ứng với p ≥ 0,5. Số điểm đúng có thể thay đổi mạnh khi xác suất ở sát ngưỡng. Với khởi tạo này Tanh đạt 4/4 sau 50 vòng. Một lần chạy thất bại không chứng minh bất khả thi, hai đường chéo đã chứng minh điều đó.
-->

---
class: lecture
---

# Đúng bốn điểm có nghĩa là học tốt?

## Bốn điểm đã bao phủ toàn bộ đầu vào nhị phân của XOR. Với email, ta còn vô số thư chưa thấy.

### Khả năng biểu diễn

Định lý xấp xỉ vạn năng cho biết mạng một tầng ẩn đủ rộng, chẳng hạn dùng sigmoid và đầu ra tuyến tính, có thể xấp xỉ một hàm liên tục trên miền đóng và bị chặn trong không gian hữu hạn chiều với sai số nhỏ tùy ý.

### Khả năng học từ dữ liệu

Định lý chỉ nói rằng có bộ trọng số phù hợp. Quá trình tối ưu có thể không tìm thấy bộ đó. Mạng cũng có thể ghi nhớ tập huấn luyện và dự đoán kém trên thư mới.

### Ta cần một tín hiệu để biết lúc nào nên dừng.

<!--
Thức · CS188 L22

Không dùng định lý để chứng minh XOR, vì ta đã dựng được nghiệm cụ thể. Tách khả năng biểu diễn, khả năng tối ưu và khả năng tổng quát hóa. Dẫn lại train và validation trước khi đọc bảng.
-->

---
class: lecture
---

# Dừng sớm để hạn chế quá khớp

## Trở lại email. Sau mỗi vòng, đo mất mát trung bình $-\bar\ell$ trên hai tập riêng.

| Vòng huấn luyện | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Huấn luyện | 0,65 | 0,48 | 0,35 | 0,26 | 0,18 |
| Kiểm định | 0,67 | 0,53 | **0,44** | 0,47 | 0,52 |

Số liệu minh họa. Mất mát càng thấp càng tốt. Chỉ tập huấn luyện được dùng để tính bước cập nhật.

### Nếu cho phép hai vòng liên tiếp không cải thiện, chọn trọng số ở vòng nào?

<v-click>

Dừng sau vòng 5 và khôi phục trọng số ở vòng 3. Khi đã chốt mọi lựa chọn, đánh giá trên tập kiểm tra cuối.

</v-click>

<!--
Thức · CS188 L22

Để lớp chọn vòng trước khi bấm hiện đáp án. Dữ liệu minh họa không lấy từ thí nghiệm XOR. Giải thích patience bằng 2 là lựa chọn ví dụ, không phải hằng số. Theo dõi validation chứ không dùng test để dừng.
-->

---
class: lecture
---

# Từ điểm số đến đặc trưng được học

## Nếu hai email cùng được đoán là spam, ta còn muốn biết gì?

### Mô hình gán bao nhiêu xác suất cho từng thư?

Logistic biến điểm thành xác suất. Ta chọn trọng số để tăng tổng log xác suất của các nhãn thật.

### Nếu chỉnh trọng số vẫn không tách được hai lớp?

Với XOR, tầng ẩn phi tuyến tạo đặc trưng mới. Tầng cuối vẫn tính điểm và chuyển thành xác suất như Logistic.

### Mạng học và được kiểm tra như thế nào?

Backpropagation tính gradient. Gradient Ascent cập nhật trọng số. Tập kiểm định giúp chọn lúc dừng. Cuối cùng, đo kết quả trên tập kiểm tra.

<!--
Thức · CS188 L22

Quay lại hai điểm 3 và 0,1 tương ứng 95,3% và 52,5% trong ví dụ mở đầu. Câu hỏi chốt cho lớp — nếu bỏ mọi phi tuyến ở tầng ẩn nhưng giữ sigmoid cuối, giải XOR được không? Không, vì biên p=0,5 vẫn là z=0. Nguồn CS188 Spring 2025 L21 tr.20–30 và L22 tr.9–35. Dữ liệu số và demo do nhóm minh họa.
-->
