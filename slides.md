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
title: "Naïve Bayes, Perceptron và Mạng nơ-ron"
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

<div style="display:flex;align-items:center;gap:10px;background:#EBE6D6;padding:8px 10px;margin:8px 0;">
  <img src="/images/digit-1.png" alt="Chữ số 1" class="pdf-img" style="height:40px;margin:0;" />
  <span class="font-mono" style="font-size:12px;">→ ⟨F<sub>0,0</sub>=0, F<sub>0,1</sub>=0, F<sub>0,2</sub>=1, F<sub>0,3</sub>=1, …, F<sub>15,15</sub>=0⟩</span>
</div>

<div class="mono-formula">

$$P(Y \mid F_{0,0} \dots F_{15,15}) \propto P(Y) \prod_{i,j} P(F_{i,j} \mid Y)$$

</div>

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

---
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

<div class="mono-note" style="margin-top:12px;">

- Chỉ cần mô tả **từng đặc trưng phụ thuộc vào nhãn ra sao**.
- Tổng số tham số tăng **tuyến tính theo $n$** thay vì hàm mũ.
- Ví dụ với ảnh $16 \times 16$ ($n = 256$), 10 chữ số: giảm từ $10 \times 2^{256}$ xuống chỉ còn $10 + 256 \times 2 \times 10 = 5{,}130$!
- Mô hình tuy rất đơn giản nhưng **thực tế chạy rất tốt**.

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

---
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
act: "Thực nghiệm"
---

# Thực nghiệm tương tác: Naïve Bayes & Laplace

<NaiveBayesDemo />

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

---
act: "Tổng quan tiếp theo"
---

# Ba bước phát triển của các mô hình phân loại

| Giai đoạn | Mô hình đại diện | Ý tưởng cốt lõi | Giới hạn thúc đẩy bước tiếp theo |
| :--- | :--- | :--- | :--- |
| Phần 1 (Trang 1–29) | Naïve Bayes | Học phân phối sinh $P(Y, F)$ bằng đếm tần suất và làm trơn Laplace. | Giả định độc lập có điều kiện và chi phí học cả phân phối $P(X \mid Y)$. |
| Phần 2 (Trang 31–38) | Perceptron và Logistic | Học trực tiếp ranh giới quyết định tuyến tính $w \cdot f(x) = 0$. | Không hội tụ khi dữ liệu nhiễu và không giải được bài toán XOR. |
| Phần 3 (Trang 39–49) | Hạ gradient và Mạng nơ-ron | Tối ưu liên tục bằng đạo hàm và học đặc trưng phi tuyến nhiều tầng. | Yêu cầu chọn tốc độ học hợp lý và lượng dữ liệu đủ lớn. |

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

---
act: "Phần 2: Perceptron và Hồi quy Logistic"
---

# Thực nghiệm cập nhật siêu phẳng Perceptron 2D

<PerceptronDemo />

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

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
---

# Thực nghiệm Hạ gradient và tốc độ học

<GradientDescentDemo />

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

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
---

# Thực nghiệm mạng hai tầng giải bài toán XOR

<NeuralXorDemo />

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

---
act: "Phần 3: Tối ưu hóa và Mạng nơ-ron"
---

# Thực nghiệm đồ thị tính toán và Lan truyền ngược

<BackpropDemo />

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

