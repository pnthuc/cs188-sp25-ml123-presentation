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

<!--
Bài toán Phân loại (Classification):
Cho đầu vào x, dự đoán nhãn (lớp) y trong một tập hữu hạn. Đây là một trong những công nghệ thương mại phổ biến nhất của AI.

Các ứng dụng thực tế:
- Chẩn đoán y tế: triệu chứng → tên bệnh.
- Phát hiện gian lận: giao dịch → gian lận / bình thường.
- Chấm bài tự động: văn bản → điểm số.
- Phân loại thư: email → spam / ham (hoặc phòng ban CSKH).
- Phân tích cảm xúc: đánh giá → khen / chê.
- Nhận diện ngôn ngữ: đoạn văn → tiếng Việt / Anh / Nhật…
-->

---
act: "Mở đầu"
---

# Từ mô hình cho sẵn sang Học máy

<div style="display:grid;grid-template-columns:1.38fr 0.72fr;gap:28px;align-items:center;margin-top:34px;">
<div style="display:flex;flex-direction:column;gap:26px;">

<div style="border-left:5px solid #5B627D;padding:16px 20px;background:#f8f9fc;">
  <div style="color:#5B627D;font-size:0.78em;font-weight:700;letter-spacing:0.04em;margin-bottom:10px;">TRƯỚC ĐÂY · DÙNG MÔ HÌNH CÓ SẴN</div>
  <div style="display:flex;align-items:center;gap:14px;">
    <span style="padding:12px 14px;border:1.5px solid #5B627D;background:#fff;flex:1;text-align:center;">Quy luật cho sẵn<br/><small style="color:#5B627D;font-size:0.76em;">Search / CSP · MDP · CPT</small></span>
    <span style="color:#5B627D;font-size:28px;">→</span>
    <span style="padding:12px 16px;border:1.5px solid #5B627D;background:#fff;text-align:center;">Quyết định<br/>tối ưu</span>
  </div>
</div>

<div style="border-left:5px solid #2226a3;padding:16px 20px;background:#f4f6fd;">
  <div style="color:#2226a3;font-size:0.78em;font-weight:700;letter-spacing:0.04em;margin-bottom:10px;">HỌC MÁY · TỰ HỌC TỪ DỮ LIỆU</div>
  <div style="display:flex;align-items:center;gap:12px;">
    <span style="padding:12px 14px;border:1.5px solid #2226a3;background:#fff;text-align:center;">Dữ liệu<br/><small style="color:#5B627D;font-size:0.76em;">mẫu thực tế</small></span>
    <span style="color:#2226a3;font-size:28px;">→</span>
    <span style="padding:12px 14px;border:1.5px solid #2226a3;background:#fff;flex:1;text-align:center;"><strong>Học mô hình</strong><br/><small style="color:#5B627D;font-size:0.76em;">Tham số · Cấu trúc · Ẩn</small></span>
    <span style="color:#2226a3;font-size:28px;">→</span>
    <span style="padding:12px 16px;border:1.5px solid #2226a3;background:#2226a3;color:#fff;text-align:center;">Dự đoán<br/>mới</span>
  </div>
</div>

</div>
<div style="text-align:center;">
  <img src="/images/robot-jellybeans-chart.png" alt="Robot học phân phối từ dữ liệu mẫu" class="pdf-img" style="max-height:300px;" />
</div>
</div>

---
act: "Mở đầu"
---

# Lộ trình Naïve Bayes

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;align-items:stretch;">

<div style="border-top:5px solid #2226a3;background:#f4f6fd;padding:26px 22px;display:flex;flex-direction:column;gap:12px;">
  <div style="color:#2226a3;font-size:0.86em;font-weight:700;letter-spacing:0.05em;">PHẦN A</div>
  <div style="font-size:27px;font-weight:600;color:#111;line-height:1.22;">Phân loại &amp; Mô hình Naïve Bayes</div>
  <div style="color:#404e68;line-height:1.35;">Lọc thư rác, chữ số viết tay, xác suất điều kiện và Bag-of-Words.</div>
</div>

<div style="border-top:5px solid #2226a3;background:#f4f6fd;padding:26px 22px;display:flex;flex-direction:column;gap:12px;">
  <div style="color:#2226a3;font-size:0.86em;font-weight:700;letter-spacing:0.05em;">PHẦN B</div>
  <div style="font-size:27px;font-weight:600;color:#111;line-height:1.22;">Huấn luyện &amp; Quá khớp</div>
  <div style="color:#404e68;line-height:1.35;">Chia 3 tập dữ liệu, ERM và hiện tượng Overfitting.</div>
</div>

<div style="border-top:5px solid #2226a3;background:#f4f6fd;padding:26px 22px;display:flex;flex-direction:column;gap:12px;">
  <div style="color:#2226a3;font-size:0.86em;font-weight:700;letter-spacing:0.05em;">PHẦN C</div>
  <div style="font-size:27px;font-weight:600;color:#111;line-height:1.22;">Ước lượng, Làm trơn &amp; Demo</div>
  <div style="color:#404e68;line-height:1.35;">MLE / MAP, làm trơn Laplace, tinh chỉnh <em>k</em> và thực nghiệm.</div>
</div>

</div>

<p style="text-align:center;color:#2226a3;margin-top:46px;font-size:25px;">
<strong>Trọng tâm:</strong> phân loại dựa trên mô hình xác suất — đơn giản, nhanh và hiệu quả.
</p>

---
act: "Phân loại"
---

# Ví dụ 1: Bộ lọc thư rác (Spam Filter)

<div class="mono-cols-2" style="grid-template-columns:0.85fr 1.15fr;align-items:center;">
<div class="mono-panel">

### Thiết lập bài toán

- **Đầu vào:** một email.
- **Đầu ra:** `spam` (rác) hoặc `ham` (thư bình thường).
- **Cách chuẩn bị:** gom lượng lớn email mẫu và **gán nhãn thủ công** `spam` / `ham` để máy học quy luật dự đoán email mới.

</div>
<div style="display:flex;flex-direction:column;gap:12px;margin-top:8px;">
  <div class="email-box">
    <span class="badge-spam">✗ SPAM</span>
    <div><em>“Hãy gửi mail này cho 5 người trong đêm nay nếu không bạn sẽ gặp xui xẻo trong năm 2026”</em></div>
  </div>
  <div class="email-box">
    <span class="badge-spam">✗ SPAM</span>
    <div><em>“CLICK VÀO ĐƯỜNG LINK DƯỚI ĐÂY ĐỂ CÓ CƠ HỘI NHẬN THƯỞNG 9999 CHỈ VÀNG”</em></div>
  </div>
  <div class="email-box">
    <span class="badge-ham">✓ HAM</span>
    <div><em>“Em tên là N.L.M.Q, em viết mail này để xin thầy cho em 10 điểm kỹ năng mềm ạ.”</em></div>
  </div>
</div>
</div>

<!--
Đặc trưng (Features) là gì?
Là những dấu hiệu giúp máy phân biệt spam và ham:
- Từ vựng: FREE!, money, ORDER, NHẬN THƯỞNG, CLICK…
- Mẫu văn bản: giá tiền ($99), viết IN HOA.
- Phi văn bản: người gửi có trong danh bạ không? Có gửi hàng loạt cho nhiều người không?
-->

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

<!--
Đặc trưng có thể dùng:
- Pixel thô: ô (6, 8) đang bật (đậm) hay tắt (trắng).
- Đặc trưng hình dáng: số thành phần liên thông, tỷ lệ dài/rộng, số vòng khép kín (NumLoops).
- Ngày nay, đặc trưng thường được mô hình tự học thay vì thiết kế thủ công.
-->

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

<!--
Ghi nhớ: Nhãn Y là "nguyên nhân" chung; các điểm ảnh F₁ ... Fₙ không nối với nhau (độc lập có điều kiện khi biết Y).

Ta cần học gì? Chỉ cần học xác suất tiên nghiệm P(Y) và từng bảng xác suất điều kiện nhỏ P(Fᵢ,ⱼ | Y)!
-->

---
act: "Mô hình Naïve Bayes"
---

# Ví dụ bảng xác suất điều kiện (Chữ số)

<div style="text-align:center;margin-top:26px;">
  <img src="/images/graph-digit-cpts.png" alt="Bảng xác suất tiên nghiệm P(Y) và xác suất điều kiện của pixel F(3,1) và F(5,5)" class="pdf-img" style="max-height:430px;" />
</div>

---
act: "Naïve Bayes cho văn bản"
---

# Naïve Bayes cho văn bản

<div class="mono-cols-2">
<div class="mono-panel">

### Biểu diễn email bằng các vị trí từ

- Đặt $W_i$ là **từ nằm ở vị trí thứ $i$** trong thư *(không phải từ thứ $i$ trong từ điển)*.
- Giả định các $W_i$ độc lập có điều kiện khi biết nhãn $Y$ (`spam` / `ham`).
- Mọi vị trí $i$ **dùng chung một bảng phân phối** $P(W \mid Y)$ *(tied distribution)*.

<div class="mono-formula">

$$P(Y, W_1 \dots W_n) = P(Y) \prod_{i=1}^{n} P(W_i \mid Y)$$

</div>

</div>
<div class="mono-panel recessed">

### Định nghĩa: Mô hình Túi từ (Bag-of-Words)

**Túi từ** là cách biểu diễn văn bản chỉ giữ lại **các từ và tần suất xuất hiện**, bỏ qua **thứ tự sắp xếp và ngữ pháp**.

- Ví dụ: *“free money now”* và *“now free money”* có xác suất **giống hệt nhau**.
- **Lợi ích:** không cần học bảng xác suất riêng cho từng vị trí ($1, 2, \dots, 500$), giảm mạnh số tham số và xử lý được email có **độ dài bất kỳ**.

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


</div>
<div class="mono-panel">

### $P(W \mid \text{spam})$

<table class="compact-table">
<tr><th>Từ</th><th>P</th></tr>
<tr><td><code>và</code></td><td>0.0156</td></tr>
<tr><td><code>của</code></td><td>0.0153</td></tr>
<tr><td><code>bạn</code></td><td>0.0115</td></tr>
<tr><td><code>nhận</code></td><td>0.0095</td></tr>
<tr><td><code>ngay</code></td><td>0.0093</td></tr>
<tr><td><code>cho</code></td><td>0.0086</td></tr>
<tr><td><code>với</code></td><td>0.0080</td></tr>
<tr><td><code>từ</code></td><td>0.0075</td></tr>
</table>

</div>
<div class="mono-panel">

### $P(W \mid \text{ham})$

<table class="compact-table">
<tr><th>Từ</th><th>P</th></tr>
<tr><td><code>và</code></td><td>0.0210</td></tr>
<tr><td><code>của</code></td><td>0.0133</td></tr>
<tr><td><code>thầy</code></td><td>0.0119</td></tr>
<tr><td><code>em</code></td><td>0.0110</td></tr>
<tr><td><code>cho</code></td><td>0.0108</td></tr>
<tr><td><code>với</code></td><td>0.0107</td></tr>
<tr><td><code>từ</code></td><td>0.0105</td></tr>
<tr><td><code>lớp</code></td><td>0.0100</td></tr>
</table>

</div>
</div>

---
class: spam-logs
act: "Naïve Bayes cho văn bản"
---

# Ví dụ tính toán từng bước (dùng Logarit)

Thư kiểm tra: ***“Thức, bạn có muốn giảm cân khi đang ngủ không”***. Nhân nhiều số nhỏ dễ bị tràn số dưới, nên ta **cộng logarit tự nhiên** ($\ln$).

<div class="mono-cols-2" style="grid-template-columns:1.45fr 1fr;align-items:start;gap:16px;">
<div class="mono-panel" style="padding:8px 10px;">
<table class="compact-table font-mono">
<thead>
  <tr><th>Từ</th><th>P(w|spam)</th><th>P(w|ham)</th><th>Tổng ln spam</th><th>Tổng ln ham</th></tr>
</thead>
<tbody>
  <tr><td style="color:#1F2BE0;">(tiên nghiệm)</td><td>0.33333</td><td>0.66666</td><td>-1.1</td><td>-0.4</td></tr>
  <tr><td>Thức</td><td>0.00002</td><td>0.00021</td><td>-11.9</td><td>-8.9</td></tr>
  <tr><td>bạn</td><td>0.00881</td><td>0.00304</td><td>-16.7</td><td>-14.7</td></tr>
  <tr><td>có</td><td>0.00069</td><td>0.00084</td><td>-23.9</td><td>-21.8</td></tr>
  <tr><td>muốn</td><td>0.00086</td><td>0.00083</td><td>-31.0</td><td>-28.8</td></tr>
  <tr><td>giảm</td><td>0.00008</td><td>0.00002</td><td>-40.4</td><td>-39.7</td></tr>
  <tr><td>cân</td><td>0.00016</td><td>0.00002</td><td>-49.2</td><td>-50.5</td></tr>
  <tr><td>khi</td><td>0.00027</td><td>0.00027</td><td>-57.4</td><td>-58.7</td></tr>
  <tr><td>đang</td><td>0.00050</td><td>0.00045</td><td>-65.0</td><td>-66.4</td></tr>
  <tr><td>ngủ</td><td>0.00006</td><td>0.00001</td><td>-74.7</td><td>-77.9</td></tr>
  <tr><td>không</td><td>0.00120</td><td>0.00110</td><td style="color:#C23B22;"><strong>-81.4</strong></td><td><strong>-84.7</strong></td></tr>
</tbody>
</table>
</div>
<div class="mono-panel recessed">

### Diễn biến quyết định

- **Mở đầu (`Thức`):** tên riêng làm thư nghiêng mạnh về `ham` (`-8.9` > `-11.9`).
- **Giữa câu (`giảm`, `cân`):** `cân` kéo điểm `spam` vượt lên (`-49.2` > `-50.5`).
- **Cuối câu (`ngủ`, `không`):** chênh lệch nới rộng thành `3.3` đơn vị log!

<div class="mono-formula" style="margin-top:10px;text-align:center;">

$$P(\text{spam} \mid w) = \frac{e^{-81.4}}{e^{-81.4} + e^{-84.7}} = \mathbf{96.4\%}$$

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

<div style="display:flex;justify-content:center;margin:24px 0 20px;">
<svg viewBox="0 0 920 230" style="width:100%;max-height:245px;">
  <!-- True world cloud box -->
  <rect x="20" y="26" width="230" height="125" rx="6" fill="#f8f9fc" stroke="#5B627D" stroke-width="2" stroke-dasharray="8 6" />
  <text x="135" y="68" text-anchor="middle" fill="#404e68" style="font-size:21px;font-weight:700;">Thế giới thực</text>
  <text x="135" y="98" text-anchor="middle" fill="#5B627D" style="font-size:18px;">(phân phối thật)</text>
  <text x="135" y="128" text-anchor="middle" fill="#C23B22" style="font-size:17px;">Không biết trước</text>

  <!-- Arrow 1 -->
  <line x1="255" y1="88" x2="335" y2="88" stroke="#2226a3" stroke-width="3" />
  <polygon points="335,88 321,80 321,96" fill="#2226a3" />
  <text x="295" y="74" text-anchor="middle" fill="#2226a3" style="font-size:16px;">Lấy mẫu</text>

  <!-- Training set box -->
  <rect x="342" y="26" width="235" height="125" rx="6" fill="#f4f6fd" stroke="#2226a3" stroke-width="2.5" />
  <text x="459" y="68" text-anchor="middle" fill="#2226a3" style="font-size:21px;font-weight:700;">Tập Train</text>
  <circle cx="408" cy="108" r="7" fill="#2226a3" />
  <circle cx="436" cy="122" r="7" fill="#2226a3" />
  <circle cx="464" cy="102" r="7" fill="#C23B22" />
  <circle cx="494" cy="118" r="7" fill="#2226a3" />
  <circle cx="516" cy="96" r="7" fill="#C23B22" />

  <!-- Arrow 2 -->
  <line x1="582" y1="88" x2="662" y2="88" stroke="#2226a3" stroke-width="3" />
  <polygon points="662,88 648,80 648,96" fill="#2226a3" />
  <text x="622" y="74" text-anchor="middle" fill="#2226a3" style="font-size:16px;">Tối ưu</text>

  <!-- Best model box -->
  <rect x="668" y="26" width="232" height="125" rx="6" fill="#2226a3" />
  <text x="784" y="74" text-anchor="middle" fill="#fff" style="font-size:21px;font-weight:700;">Mô hình tốt nhất</text>
  <text x="784" y="106" text-anchor="middle" fill="#dbe3ff" style="font-size:18px;">lỗi thấp nhất trên Train</text>

  <!-- Bottom warning -->
  <rect x="190" y="176" width="540" height="42" rx="4" fill="#fff4f2" stroke="#C23B22" stroke-width="1.5" />
  <text x="460" y="203" text-anchor="middle" fill="#C23B22" style="font-size:19px;font-weight:600;">Rủi ro: Tốt trên Train ≠ Chắc chắn tốt ngoài đời (Overfitting)</text>
</svg>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:8px;">
  <div style="border-left:4px solid #2226a3;padding:8px 16px;background:#f4f6fd;">
    <strong>Cách 1 · Thêm dữ liệu Train</strong><br/>
    Giúp mẫu gần giống phân phối thật hơn.
  </div>
  <div style="border-left:4px solid #2226a3;padding:8px 16px;background:#f4f6fd;">
    <strong>Cách 2 · Giới hạn độ phức tạp</strong><br/>
    Tránh mô hình “học vẹt” (regularization / làm trơn).
  </div>
</div>

---
act: "Tổng quát hóa & Quá khớp"
---

# Tổng quát hóa và Quá khớp (Overfitting)

<div class="mono-cols-2" style="grid-template-columns:1.15fr 1fr;align-items:center;">
<div>
  <img src="/images/graph-overfit-poly15.png" alt="Đồ thị đa thức bậc 15 quá khớp các điểm dữ liệu" class="pdf-img" style="max-height:305px;" />
  <div style="border-left:4px solid #C23B22;background:#fff4f2;padding:8px 14px;margin-top:10px;font-size:0.86em;line-height:1.3;">
    <strong>Đọc đồ thị:</strong> Các chấm xanh là dữ liệu Train. Đường cong <strong>đa thức bậc 15</strong> cố uốn đi sát từng chấm nên vọt lên/xuống cực mạnh ở hai biên → đoán sai dữ liệu mới (<em>Overfitting</em>).
  </div>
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

# Ví dụ: Nhận diện số 2 và số 3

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


</div>
<div class="mono-panel recessed">

### Maximum A Posteriori (MAP)

Chọn tham số $\theta$ **có khả năng đúng nhất khi đã biết dữ liệu**:

<div class="mono-formula">

$$\theta_{\text{MAP}} = \arg\max_\theta P(\theta \mid \mathbf{X}) = \arg\max_\theta \frac{P(\mathbf{X} \mid \theta) P(\theta)}{P(\mathbf{X})}$$

</div>

Vì mẫu số $P(\mathbf{X})$ không phụ thuộc $\theta$:

$$\theta_{\text{MAP}} = \arg\max_\theta P(\mathbf{X} \mid \theta)\, P(\theta)$$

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

- **$c(x)$:** số lần giá trị $x$ xuất hiện trong tập dữ liệu.
- **$N$:** tổng số mẫu quan sát ($\sum_x c(x)$).
- **$\lvert X \rvert$:** số lượng giá trị (nhãn) khác nhau có thể có của biến $X$.
- **$k$:** hệ số làm trơn ($k \ge 0$).

</div>
<div class="mono-panel recessed">

### Ví dụ nhanh: `r, r, b` ($N = 3, \lvert X \rvert = 2$)

<div class="ball-row">
  <span class="ball-r">r</span>
  <span class="ball-r">r</span>
  <span class="ball-b">b</span>
</div>

| Giá trị $k$ | $P(r)$ | $P(b)$ |
| :--- | :--- | :--- |
| $k = 0$ | $\frac{2}{3} = 0.667$ | $\frac{1}{3} = 0.333$ |
| $k = 1$ | $\frac{3}{5} = 0.600$ | $\frac{2}{5} = 0.400$ |
| $k = 100$ | $\frac{102}{203} \approx 0.502$ | $\frac{101}{203} \approx 0.498$ |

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

### Hồi quy Logistic và MLE cho ta tiêu chí chọn trọng số

Mỗi mẫu có một nhãn thật. Gọi $q_i$ là xác suất mô hình gán cho nhãn thật của mẫu thứ $i$. Ta muốn tăng tổng log xác suất $\ell=\sum_i \ln q_i$.

### Biết cách chấm điểm rồi, làm sao tìm được bộ trọng số tốt?

Ta sẽ thử trên ba email, bắt đầu với một tham số rồi mở rộng sang nhiều tham số bằng Gradient Ascent.

### Nếu mô hình chưa đủ khả năng biểu diễn quy luật?

Ta sẽ dùng bài toán XOR để xem tầng ẩn giúp mạng học đặc trưng mới như thế nào.

<!--
Thức · CS188 L22

Nối tiêu chí MLE của Thiện với hai việc cần làm. Mô hình Logistic đã cho xác suất, giờ ta phải tìm tham số và kiểm tra xem họ mô hình này có đủ mạnh không.

Nhận phần trình bày từ Thiện.

“Thiện vừa cho chúng ta cách đánh giá một bộ trọng số. Giờ mình sẽ thử thay đổi đúng một con số và kiểm tra xem mô hình có tốt lên không. Hãy quay lại bộ lọc thư rác.”

Bắt đầu bằng trường hợp chỉ cần chỉnh độ lệch.
-->

---
class: lecture v5
---

# Tìm độ lệch cho ba email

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

Thu bài toán về một biến. Độ lệch b chính là hệ số tự do ở phần trước. Vì x bằng 0 nên mọi lựa chọn w đều cho cùng điểm.

Ba mẫu mới là dữ liệu giả lập dùng xuyên suốt phần tối ưu, không phải đo lường từ hai email trước. Bài toán một chiều vì chỉ có b ảnh hưởng đến điểm. Ở b=0 mô hình đoán 50% trong khi hai trên ba thư là spam. Hỏi lớp dự đoán hướng.

Dùng đạo hàm để kiểm tra dự đoán của lớp.
-->

---
class: lecture v5
---

# Đạo hàm cho biết hướng đi

## Ta muốn tăng $\ell(b)=2\ln p+\ln(1-p)$ với $p=\sigma(b)$.

### Khi $b$ thay đổi, xác suất $p$ cũng thay đổi.

Đạo hàm của sigmoid là $\dfrac{dp}{db}=p(1-p)$. Dùng quy tắc dây chuyền,

$$\ell'(b)=\left(\frac{2}{p}-\frac{1}{1-p}\right)p(1-p)=2-3p.$$

<v-click>

### Tại điểm xuất phát $b=0$

Ta có $p=0{,}5$ nên $\ell'(0)=2-3\times0{,}5=0{,}5>0$.

Độ dốc dương thì tăng nhẹ $b$, âm thì giảm nhẹ $b$ để tăng $\ell$. Nếu độ dốc bằng 0, ta có điểm dừng, chưa chắc là cực đại.

</v-click>

<!--
Thức · CS188 L22

Tìm chiều thay đổi của b từ ba thư. Khi đạo hàm bằng 0 thì sao? Hàm b³ tại 0 là phản ví dụ cho kết luận cứ dừng là đạt cực đại. Riêng ở đây độ dốc đổi từ dương sang âm.

Đọc dℓ/db là tốc độ thay đổi cục bộ. Đạo hàm ln(1−p) có dấu trừ do đạo hàm bên trong. Có thể đi từ σ(b)=1/(1+exp(−b)) tới σ′=exp(−b)/(1+exp(−b))². Khi p lớn hơn 2/3, hướng sẽ đảo lại.

Biết chiều rồi, chọn bước dài bao nhiêu?
-->

---
class: lecture v5
---

# Một bước Gradient Ascent

## Đi cùng chiều đạo hàm để tăng log-likelihood.

$$b_{\text{mới}}=b+\alpha\,\ell'(b)$$

$\alpha>0$ là tốc độ học, một siêu tham số do ta chọn. Với ba thư vừa xét, $\ell'(b)=2-3\sigma(b)$. Chọn $\alpha=1$ và bắt đầu ở $b=0$.

$$b_{\text{mới}}=0+1\times0{,}5=0{,}5$$

| | $b$ | Xác suất spam $p$ | Log-likelihood $\ell$ |
|---|---|---|---|
| Trước bước đi | 0 | 0,500 | −2,079 |
| Sau bước đi | 0,5 | 0,622 | −1,922 |

### Giá trị ít âm hơn là lớn hơn. Tăng $\alpha$ có luôn tốt hơn?

<!--
Thức · CS188 L22

Biến dấu dương vừa tìm được thành một bước cụ thể. Chỉ b được học, còn α do người huấn luyện chọn. So sánh hai giá trị âm trên bảng.

Thay số vào 2 ln p + ln(1−p). Mỗi bước cần tính lại đạo hàm ở điểm mới. Với α=4 bước đầu đến b=2, vượt qua nghiệm ln 2. Bảo lớp chọn dự đoán trước khi chạy.

Thử giữ nguyên dữ liệu và chỉ đổi α.
-->

---
class: lecture v5
---

# Thử ba tốc độ học trên cùng ba email

## Hai spam, một thư thường. Chấm cam bắt đầu tại $b=0$. Hãy thử $\alpha=1$ rồi $\alpha=4$.

<AscentLab />

Gradient Ascent dùng hướng tăng tại chỗ. Với hàm mục tiêu tổng quát, cách này không bảo đảm tìm được cực đại toàn cục.

<!--
Thức · CS188 L22

So sánh bước ngắn và bước vượt đỉnh. Log-likelihood Logistic chuẩn là hàm lõm theo tham số nên cực đại địa phương cũng là toàn cục. Điều đó không bảo đảm hội tụ với mọi α. Dữ liệu tách hẳn có thể không có nghiệm hữu hạn, đặc trưng trùng có thể khiến nghiệm không duy nhất. Với mạng nhiều tầng, mục tiêu thường không lõm.

Chọn 1, bấm một bước và đối chiếu −1,922. Bấm thêm vài lần. Chọn 4 để tự đặt lại rồi đi bốn bước, quan sát hai phía đỉnh. Chọn 0,1 để thấy đi chậm. Đỉnh thỏa p=2/3 nên b=ln 2. Đây là log-likelihood thật của ba thư. Khi có cả người gửi quen, ta cần học thêm w.

Thêm ba người gửi đã lưu để w cũng có tác dụng.
-->

---
class: lecture v5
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

### Cả hai nhóm phụ thuộc vào $b$, chỉ nhóm đã lưu phụ thuộc vào $w$. Nên chỉnh cả hai thế nào?

<!--
Thức · CS188 L22

Tách đóng góp của hai nhóm. Mời lớp nhìn lại ba thư ban đầu ở hàng đầu. Nhóm sau có một spam nên chỉ có một ln p₁.

Chỉ số dưới 0 và 1 ở đây chỉ nhóm x, không phải thứ tự mẫu. Đặt mục tiêu p₀=2/3, p₁=1/3. Có thể giải tay b=ln 2, w=−2 ln 2. Thực tế nhiều chiều thường không có công thức đóng tiện như vậy.

Dùng hai đạo hàm riêng để theo dõi cả hai biến.
-->

---
class: lecture v5
---

# Gradient chỉ hướng tăng nhanh nhất

## Mỗi điểm trên hình là một cặp tham số $(w,b)$.

<div class="lesson-split">

<LectureFigure kind="gradient" />

<div>

### Mỗi đường nối các điểm có cùng $\ell$.

Đạo hàm riêng đo độ dốc theo một biến khi giữ các biến khác cố định. Gom các độ dốc thành một vector,

$$\nabla\ell=\begin{pmatrix}\partial\ell/\partial w\\[3pt]\partial\ell/\partial b\end{pmatrix}.$$

Khi gradient khác 0, nó chỉ hướng tăng nhanh nhất tại chỗ với các bước rất nhỏ có cùng độ dài Euclid.

</div>
</div>

Hình minh họa nguyên lý. Ta sẽ tính hướng đi cụ thể cho sáu thư ở bước tiếp theo.

<!--
Thức · CS188 L22

Đọc bản đồ tham số của bài toán hai biến. Chỉ vào mũi tên cam vuông góc với đường đồng mức, hướng về giá trị cao hơn.

Hình elip mô tả nguyên lý, không phải đồ thị số của sáu mẫu. Với bước δ nhỏ, thay đổi xấp xỉ ∇ℓᵀδ. Theo Cauchy–Schwarz, tích lớn nhất khi δ cùng chiều gradient với độ dài Euclid cố định. Không suy ra một bước dài luôn tăng.

Thay hình minh họa bằng phép tính tại gốc tọa độ.
-->

---
class: lecture v5
---

# Cập nhật đồng thời hai tham số

## Đạo hàm theo điểm số của mỗi nhóm bằng số spam thật trừ số spam kỳ vọng.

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

**Nhóm chưa lưu** $(x=0)$ vẫn có $p_0=0{,}5$ vì $wx=0$ và $b$ chưa đổi.

</v-click>

<!--
Thức · CS188 L22

Cập nhật hai biến cùng lúc từ gradient vừa định nghĩa. Mỗi nhóm có ba thư nên số spam kỳ vọng là ba lần xác suất spam của nhóm.

Đạo hàm theo b ban đầu bằng 0 vì toàn bộ có đúng ba spam và kỳ vọng ba. Sau khi w đổi, đạo hàm b sẽ khác 0. Nhấn mạnh không dùng w mới để tính đạo hàm b trong cùng bước.

Bước này dùng cả sáu mẫu. Nếu có hàng triệu mẫu thì chi phí ra sao?
-->

---
class: lecture v5
---

# Khi có hàng triệu email

## Phải đọc hết tập huấn luyện trước mỗi lần cập nhật không?

Với $N$ mẫu và tham số $\theta$, gọi $J$ là nhóm mẫu đang xét, $|J|$ là số mẫu trong nhóm. Mỗi $q_i$ là xác suất của nhãn thật.

$$\theta_{\text{mới}}=\theta+\alpha\frac{1}{|J|}\sum_{i\in J}\nabla_\theta\ln q_i$$

| Cách chọn $J$ | Một bước dùng | Đánh đổi |
|---|---|---|
| Batch | Cả $N$ mẫu | Đúng gradient trung bình, tốn công mỗi bước |
| Stochastic | Một mẫu ngẫu nhiên | Bước rẻ, hướng có thể dao động mạnh |
| Mini-batch | Một nhóm, ví dụ 32 mẫu | Tận dụng tính song song, thường ít nhiễu hơn một mẫu |

Lấy trung bình giúp chuẩn hóa độ lớn bước cập nhật theo số mẫu. Trên cùng tập dữ liệu, tổng và trung bình có cùng nghiệm tối ưu nhưng gradient trung bình bằng gradient tổng chia cho $N$.

<!--
Thức · CS188 L22

Giảm chi phí mỗi bước. Với sáu thư và cùng α, lấy trung bình làm bước ngắn đi sáu lần. SGD thường chỉ stochastic gradient descent trên loss âm. Ta đang dùng stochastic gradient ascent trên log-likelihood, hai hướng cập nhật tương ứng như nhau. Một mẫu rẻ hơn nhưng chưa chắc đạt đích sớm hơn.

Trước đó dùng tổng. Với cùng sáu mẫu, gradient trung bình bằng gradient tổng chia 6, có thể bù bằng đổi α. Nếu lấy mẫu đều, gradient nhóm là ước lượng không chệch của gradient trung bình. Một epoch là một lượt qua tập train khi duyệt từng nhóm.

Vì cỡ nhóm và cách chuẩn hóa ảnh hưởng bước đi, cần thử α.
-->

---
class: lecture v5
---

# Chọn tốc độ học và kiểm tra kết quả

## Mục tiêu cuối cùng là dự đoán đúng trên thư mới.

### 1. Thử vài tốc độ học từ cùng điểm xuất phát

Theo dõi $-\ell$ trung bình trên tập huấn luyện. Tìm khoảng $\alpha$ mà đại lượng này giảm ổn định trước khi dao động mạnh. Đây là ý tưởng của Learning Rate Finder.

### 2. So sánh các lựa chọn trên tập kiểm định

Dùng thư đã gắn nhãn nhưng không tham gia cập nhật trọng số. Chỉ dùng tập kiểm tra cuối sau khi chốt mô hình.

### 3. Nếu tối ưu tốt mà vẫn phân loại sai?

Nếu thuật toán đã tìm được tham số tốt mà vẫn phân loại sai, có thể chính mô hình không biểu diễn được quy luật cần học.

<!--
Thức · CS188 L22

Phân biệt tối ưu chưa tốt và giới hạn của mô hình. Nếu loss dao động, thử giảm α. Nếu mọi bộ tham số đều sai thì đổi α cũng không đủ.

Đi lên ℓ tương đương đi xuống −ℓ, đổi dấu cả mục tiêu lẫn hướng. Không chọn tốc độ chỉ vì một bước đẹp. Nhắc lại train, validation và test ngay tại đây. Trong sáu thư, cùng x có hai nhãn nên thiếu thông tin. Ví dụ tiếp theo sẽ giữ đủ thông tin nhưng vẫn gặp giới hạn hình học.

Xem hình dạng ranh giới khi có hai đặc trưng.
-->

---
class: lecture v5
---

# Giới hạn của một đường thẳng

## Với hai đặc trưng $x_1,x_2$, Logistic vẫn quyết định theo dấu của điểm $z$.

<LectureFigure kind="linear" />

$$z=w_1x_1+w_2x_2+b \qquad p=\sigma(z)\ge 0{,}5 \iff z\ge 0$$

Sigmoid phi tuyến nhưng tăng nghiêm ngặt và $\sigma(0)=0{,}5$. Khi $w_1,w_2$ không đồng thời bằng 0, biên $z=0$ vẫn là đường thẳng trong mặt phẳng đầu vào.

### Có bộ dữ liệu nào mà mọi đường thẳng đều phân loại sai?

<!--
Thức · CS188 L22

Tìm giới hạn của Logistic sau khi tối ưu. Khi cả hai trọng số bằng 0, z cố định nên tất cả đầu vào có cùng dự đoán.

Sigmoid phi tuyến nhưng nó tăng nghiêm ngặt. Ngưỡng cố định trên xác suất vẫn cho ngưỡng trên điểm. Kết luận đang nói về không gian đặc trưng đã chọn. Tách riêng vấn đề thiếu thông tin trong ví dụ email với vấn đề hình dạng đường biên sau đây.

Đưa ra bốn trạng thái công tắc để thử giới hạn này.
-->

---
class: lecture v5
---

# Tại sao Logistic Regression không giải được XOR?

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

Hai đoạn nối các điểm cùng lớp cắt nhau tại $(0{,}5; 0{,}5)$. Nếu tách được, hai đoạn phải nằm ở hai phía và không thể cắt nhau. **Đổi đặc trưng có giúp tách được hai lớp không?**

</v-click>

<!--
Thức · CS188 L22

Chứng minh giới hạn bằng hình học. Nếu tách được, một đoạn phải hoàn toàn trong nửa mặt phẳng z âm, đoạn kia trong nửa mặt phẳng z không âm. Giao điểm không thể thuộc cả hai.

Trang trước cho thấy với hai đặc trưng ban đầu và ngưỡng 0,5, biên quyết định của hồi quy Logistic là một đường thẳng. Ta thử xem đường thẳng có đủ cho luật XOR, tức “hoặc loại trừ”, hay không.

Chỉ vào dòng thứ hai. Công tắc thứ nhất tắt, công tắc thứ hai bật nên đèn sáng. Trục ngang biểu diễn x₁, trục dọc biểu diễn x₂. Dòng này tương ứng với chấm tròn góc trên bên trái. Nếu bật thêm công tắc thứ nhất thì cả hai cùng bật, đèn tắt. Chỉ vào hình vuông góc trên bên phải.

Mời lớp thử kẻ đường phân cách. Hai đường nét đứt nối các điểm cùng nhãn, không phải đường phân cách. Bấm → để giải thích vì sao không thể tách. Tâm (0,5 ; 0,5) là giao điểm hình học, không phải trạng thái công tắc thứ năm.

Kết luận chỉ áp dụng khi dùng trực tiếp x₁ và x₂. Nếu thay hai đầu vào bằng các đặc trưng mới, ta có thể giữ tầng Logistic ở cuối không?

Thử thay tọa độ trước khi đưa vào Logistic.
-->

---
class: lecture v5
---

# Cho mạng học cách biểu diễn đầu vào

## Tầng ẩn biến hai đầu vào $x_1,x_2$ thành hai đặc trưng mới $h_1,h_2$.

<div class="network-zoom" style="width:100%">
<LectureFigure kind="network" />
</div>

$$t_j=a_{j1}x_1+a_{j2}x_2+c_j\quad h_j=g(t_j)
\qquad z=v_1h_1+v_2h_2+b \qquad p=\sigma(z)$$

Mỗi nơ-ron ẩn biến điểm $t_j$ thành đặc trưng $h_j$ qua hàm kích hoạt $g$.

### Ta có thể chọn những hàm nào cho $g$?

<!--
Thức · CS188 L22

Đưa hai nơ-ron vào giữa đầu vào và bộ phân loại vừa xét. Đọc từng cạnh đi vào h₁, nhân mỗi đầu vào với trọng số riêng rồi cộng c₁ và áp dụng g.

Chỉ vào hai nút mới. Chỉ số j là 1 hoặc 2. Một tầng ẩn và một tầng đầu ra có tham số, đầu vào không tính vào hai tầng đó. Có thể xếp thêm tầng ẩn. Cả a, c, v, b đều được học. Đặc trưng cũ là hai công tắc, đặc trưng mới do từng nơ-ron tạo ra.

Chỉ vào g giữa t₁ và h₁. Với cùng một điểm đầu vào, các hàm kích hoạt khác nhau sẽ cho kết quả gì?
-->

---
class: lecture v5
---

# Hàm kích hoạt thay đổi điều gì?

## Cùng nhận điểm $t$ từ tổng có trọng số cộng độ lệch, mỗi hàm biến đổi $t$ ra sao?

<div style="display:grid;grid-template-columns:repeat(3,1fr);align-items:center;text-align:center;color:#2226a3">

$\operatorname{ReLU}(t)=\max(0,t)$

$\operatorname{Tanh}(t)=\dfrac{e^t-e^{-t}}{e^t+e^{-t}}$

$\operatorname{Sigmoid}(t)=\dfrac{1}{1+e^{-t}}$

</div>

<LearningPlots kind="activation" />

Với $t=-1$, ReLU trả về $0$, Tanh cho giá trị âm, còn Sigmoid cho giá trị dương.

### Nếu bỏ qua hàm kích hoạt, tức là lấy $h_j=t_j$, mạng có giải được XOR không?

<!--
Thức · CS188 L22

Quay lại hⱼ = g(tⱼ). Chọn cùng điểm −1 trên ba trục ngang rồi đọc đầu ra. ReLU giữ phần dương và đưa phần âm về 0. Tanh giữ dấu, còn sigmoid đưa giá trị vào khoảng (0, 1).

Tanh và sigmoid khả vi tại mọi điểm hữu hạn. ReLU gấp khúc ở 0 nên không có đạo hàm thông thường tại đó. Khi huấn luyện, thư viện có thể quy ước dùng 0.

Ta vẫn giữ sigmoid ở đầu ra. Điều gì xảy ra nếu tầng ẩn chuyển thẳng t sang h?
-->

---
class: lecture v5
---

# Thêm tầng có đủ để giải XOR?

## Thử bỏ tính phi tuyến ở tầng ẩn bằng cách đặt $g(t)=t$.

Ma trận $A$ chứa trọng số của hai nơ-ron ẩn, vector $c$ chứa hai độ lệch. Các vector $x,h,v,c$ đều có hai phần tử.

$$h=Ax+c \qquad z=v^\top h+b$$

<v-click>

### Thế đặc trưng ẩn vào công thức tính điểm

$$z=v^\top(Ax+c)+b=\underbrace{(v^\top A)}_{\text{trọng số mới}}x+\underbrace{(v^\top c+b)}_{\text{độ lệch mới}}=\boxed{w^\top x+b'}$$

Khi $g(t)=t$, ta gộp được hai tầng thành một. Điểm số vẫn có dạng như trong hồi quy Logistic. Một đường thẳng vẫn không thể tách nhóm đèn sáng khỏi nhóm đèn tắt.

### Để tạo ranh giới phi tuyến, ta cần hàm kích hoạt phi tuyến ở tầng ẩn.

</v-click>

<!--
Thức · CS188 L22

Kiểm tra trường hợp vừa nêu. Ma trận A cỡ 2 × 2, v chuyển vị là hàng 1 × 2 nên tích với A cho hàng hai trọng số. Tích với c là một số. Phép affine có thể không giữ gốc khi độ lệch khác 0.

Ký hiệu ⊤ là chuyển vị. A có hai hàng và hai cột, mỗi hàng tương ứng một nơ-ron ẩn. Nêu trường hợp trọng số mới bằng 0 thì quyết định là hằng. Không cần chứng minh bằng quy nạp cho nhiều tầng.

Thử dùng ReLU để mỗi nơ-ron nhận ra một trong hai trường hợp đèn sáng.
-->

---
class: lecture v5
---

# Tầng ẩn phi tuyến giúp giải XOR như thế nào?

## Không có đường thẳng nào tách được hai lớp trong mặt phẳng $(x_1,x_2)$.

Chọn $t_1=x_1-x_2$ và $t_2=x_2-x_1$. Mỗi hiệu chỉ dương khi riêng công tắc tương ứng bật.

$$h_1=\operatorname{ReLU}(t_1)\qquad h_2=\operatorname{ReLU}(t_2)\qquad z=h_1+h_2-0{,}5$$

<div class="xor-map">
<LectureFigure kind="xor" />
<span>→</span>
<LectureFigure kind="hidden" />
<div>

| Đầu vào | $(h_1,h_2)$ | $z$ | $p=\sigma(z)$ |
|---|---|---|---|
| (0,0) | (0,0) | −0,5 | 0,3775 |
| (1,1) | (0,0) | −0,5 | 0,3775 |
| (0,1) | (0,1) | 0,5 | 0,6225 |
| (1,0) | (1,0) | 0,5 | 0,6225 |

</div>
</div>

Sau ReLU, $h_1+h_2$ bằng **0 khi đèn tắt** và **1 khi đèn sáng**. Ngưỡng $0{,}5$ tách được hai lớp.

### Nếu chưa biết phải chọn trọng số nào, làm sao để mạng tự học từ bốn mẫu này?

<!--
Thức · CS188 L22

Ở slide trước, khi bỏ hàm kích hoạt, hai tầng gộp lại vẫn cho cùng dạng điểm số. Bây giờ chỉ vào hai đồ thị. Tầng ra vẫn dùng một đường thẳng, nhưng tầng ẩn đã thay đổi tọa độ của các mẫu. ReLU chỉ là một cách dựng ví dụ với bộ trọng số cụ thể.

Với (1,0), hai hiệu là 1 và −1. ReLU giữ 1 và đưa −1 về 0. Với (0,1), hai nơ-ron đổi vai. Nếu trừ hai hiệu trực tiếp, hai mẫu sáng nằm ở hai phía của 0 nên một ngưỡng duy nhất không chọn được cả hai.

Chứng minh tồn tại một nghiệm bằng hai hiệu vừa dựng. Hai hàng trọng số là (1,−1) và (−1,1), hai độ lệch ẩn bằng 0. Tổng hai ReLU là trị tuyệt đối của hiệu, trừ 0,5 rồi áp sigmoid. Xác suất trên bảng đã làm tròn.

Hỏi trường hợp (1,1) đã đi đâu. Hai mẫu tắt trùng nhau ở gốc nên chỉ thấy ba vị trí. Điểm ±0,5 đủ cho phân loại, xác suất chưa bằng 0 hay 1. Huấn luyện không nhất thiết tìm đúng bộ trọng số dựng tay, chỉ cần tìm một bộ cho kết quả phù hợp.

Bỏ bộ tham số tự chọn và thử huấn luyện.
-->

---
class: lecture v5
transition: network-grow | network-shrink
---

# Mạng học trọng số và độ lệch như thế nào?

## Stochastic Gradient Ascent — chọn ngẫu nhiên **một mẫu** XOR mỗi lần cập nhật.

<div class="network-zoom">
<LectureFigure kind="network" />
</div>

### Ta muốn tối đa hóa $s=\ln q$, với $q$ là xác suất mạng gán cho nhãn đúng.

$$\theta=\big(\underbrace{a_{11},a_{12},a_{21},a_{22},c_1,c_2}_{\text{Tầng ẩn}},\quad\underbrace{v_1,v_2,b}_{\text{Tầng ra}}\big)^{\top}$$

$$\nabla_\theta s=\left(\frac{\partial s}{\partial a_{11}},\,\frac{\partial s}{\partial a_{12}},\,\frac{\partial s}{\partial a_{21}},\,\frac{\partial s}{\partial a_{22}},\,\frac{\partial s}{\partial c_1},\,\frac{\partial s}{\partial c_2},\,\frac{\partial s}{\partial v_1},\,\frac{\partial s}{\partial v_2},\,\frac{\partial s}{\partial b}\right)^\top$$

$$\theta_{\text{mới}}=\theta+\alpha\,\nabla_\theta s\qquad(\alpha\text{ là tốc độ học})$$

<!--
Thức · CS188 L22

Trước đó ta biết đáp án XOR nên có thể tự chọn trọng số. Bây giờ ta khởi tạo mạng rồi học từ bốn mẫu có nhãn. Đọc θ theo thứ tự trên hình. Dấu chuyển vị biến hàng 9 tham số thành một vectơ cột.

Xét một mẫu trước. Nếu đèn sáng thì q = p, nếu đèn tắt thì q = 1 − p. Vì ln là hàm tăng, tăng s cũng làm tăng q. Gradient gồm 9 đạo hàm riêng theo đúng thứ tự trong θ. α là tốc độ học. Ta dùng dấu cộng vì muốn tăng s.

Slide sau minh họa một bước Gradient Ascent trên một mẫu. Nếu dùng cả bốn mẫu cùng lúc, ta lấy trung bình bốn gradient trước khi cập nhật.
-->

---
class: lecture v5
clicks: 13
---

# Làm sao tính gradient của trọng số tầng ẩn?

<div class="network-zoom enlarged">
<LectureFigure kind="network" show-target :step="$clicks" />
</div>

<div v-if="$clicks===1">

### Giả sử chỉ công tắc thứ nhất bật và mạng có 9 tham số như trên hình.

$$x_1=1,\qquad x_2=0,\qquad y=1\quad\text{(đèn sáng)}$$

</div>
<div v-else-if="$clicks===2">

### Tính điểm của từng nơ-ron ẩn với các trọng số và độ lệch trên hình.

$$t_1=a_{11}x_1+a_{12}x_2+c_1=1\qquad t_2=a_{21}x_1+a_{22}x_2+c_2=0{,}5$$

</div>
<div v-else-if="$clicks===3">

### Chọn $g(t)=\operatorname{ReLU}(t)=\max(0,t)$. Cả hai điểm đều dương.

$$h_1=g(t_1)=1\qquad h_2=g(t_2)=0{,}5$$

</div>
<div v-else-if="$clicks===4">

### Hai nơ-ron ẩn cùng đóng góp vào điểm đầu ra.

$$z=v_1h_1+v_2h_2+b=2\times1+2\times0{,}5-3=0$$

</div>
<div v-else-if="$clicks===5">

### Sigmoid cho xác suất đèn sáng. Với nhãn thật $y=1$, ta có $q=p$.

$$p=\sigma(0)=0{,}5\qquad s=\ln q=\ln(0{,}5)\approx-0{,}6931$$

</div>
<div v-else-if="$clicks>=6" :key="$clicks" class="reverse-math">
<div v-if="$clicks===6">

### 1. Từ $s$ về $p$

$$y=1\quad\Rightarrow\quad q=p\quad\Rightarrow\quad s=\ln p$$

$$\frac{\partial s}{\partial p}=\frac{1}{p}=\frac{1}{0{,}5}=2$$

</div>
<div v-else-if="$clicks===7">

### 2. Từ $p$ về $z$

$$p=\sigma(z)=\frac{1}{1+e^{-z}}$$

$$\frac{\partial p}{\partial z}=p(1-p)=0{,}25\qquad\Rightarrow\qquad
\frac{\partial s}{\partial z}=\frac{\partial s}{\partial p}\cdot\frac{\partial p}{\partial z}=2\times0{,}25=0{,}5$$

</div>
<div v-else-if="$clicks===8">

### 3. Từ $z$ về $h_1$

$$z=v_1h_1+v_2h_2+b$$

$$\frac{\partial z}{\partial h_1}=v_1=2\qquad\Rightarrow\qquad
\frac{\partial s}{\partial h_1}=\frac{\partial s}{\partial z}\cdot v_1=0{,}5\times 2=1$$

</div>
<div v-else-if="$clicks===9">

### 4. Từ $h_1$ về $t_1$

$$h_1=\operatorname{ReLU}(t_1)=\max(0,t_1),\qquad t_1=1>0$$

$$\frac{\partial h_1}{\partial t_1}=g'(t_1)=1\qquad\Rightarrow\qquad
\frac{\partial s}{\partial t_1}=\frac{\partial s}{\partial h_1}\cdot g'(t_1)=1\times1=1$$

</div>
<div v-else-if="$clicks===10">

### 5. Từ $t_1$ về $a_{11}$

$$t_1=a_{11}x_1+a_{12}x_2+c_1$$

$$\frac{\partial t_1}{\partial a_{11}}=x_1=1\qquad\Rightarrow\qquad
\frac{\partial s}{\partial a_{11}}=\frac{\partial s}{\partial t_1}\cdot x_1=1\times1=1$$

</div>
<div v-else-if="$clicks===11">

### Tính tương tự cho nhánh dưới với $a_{21}$

$$t_2=a_{21}x_1+a_{22}x_2+c_2,\qquad h_2=\operatorname{ReLU}(t_2)$$

$$\frac{\partial s}{\partial t_2}=\frac{\partial s}{\partial z}\cdot v_2\cdot g'(t_2)=1\qquad\Rightarrow\qquad\frac{\partial s}{\partial a_{21}}=\frac{\partial s}{\partial t_2}\cdot x_1=1\times1=1$$

</div>
<div v-else-if="$clicks===12">

### Gradient của 9 tham số

$$\nabla_\theta s=\left(\frac{\partial s}{\partial a_{11}},\,\frac{\partial s}{\partial a_{12}},\,\frac{\partial s}{\partial a_{21}},\,\frac{\partial s}{\partial a_{22}},\,\frac{\partial s}{\partial c_1},\,\frac{\partial s}{\partial c_2},\,\frac{\partial s}{\partial v_1},\,\frac{\partial s}{\partial v_2},\,\frac{\partial s}{\partial b}\right)^\top$$

$$\nabla_\theta s=\left(1,\;0,\;1,\;0,\;1,\;1,\;0{,}5,\;0{,}25,\;0{,}5\right)^\top$$

</div>
<div v-else>

### Cập nhật đồng thời 9 tham số

$$\theta_{\text{mới}}=\theta+\alpha\nabla_\theta s\qquad(\alpha=0{,}1)$$

$$\theta_{\text{mới}}=(1;-1;0{,}5;1;0;0;2;2;-3)^\top+0{,}1\cdot(1;0;1;0;1;1;0{,}5;0{,}25;0{,}5)^\top$$

$$\theta_{\text{mới}}=(1{,}1;-1;0{,}6;1;0{,}1;0{,}1;2{,}05;2{,}025;-2{,}95)^\top$$

Tính lại trên cùng mẫu, $p$ tăng từ $0{,}5$ lên $0{,}7166$ và $s$ tăng từ $-0{,}6931$ lên $-0{,}3333$.

</div>
</div>

<style scoped>
.reverse-math h3 {color:#ac4000}
@media screen and (prefers-reduced-motion:no-preference) {
  .reverse-math {animation:show-derivative .22s .5s backwards}
  @keyframes show-derivative {from {opacity:0} to {opacity:1}}
}
</style>

<!--
Thức · CS188 L22

Giữ nguyên mạng vừa giới thiệu. Chỉ vào a₁₁ trên cạnh ngang phía trên. Cố định đầu vào và các tham số còn lại. Nhánh h₂ vẫn góp vào z nhưng không phụ thuộc vào a₁₁.

Bấm → lần lượt để hiện đầu vào, điểm tầng ẩn, ReLU, điểm đầu ra, xác suất. Sau đó bấm thêm năm lần. Mỗi lần đi ngược một cạnh màu cam và nhân thêm một đạo hàm cục bộ theo quy tắc dây chuyền. Đây là tham số minh họa cho một mẫu. Với y = 1, q = p nên đạo hàm log p theo z là 1 − p. Với y = 0, q = 1 − p nên đạo hàm là −p. Cả hai đều bằng y − p.

Ví dụ x₁ = 1, x₂ = 0, y = 1, hai ReLU cho h₁ = 1 và h₂ = 0,5. Chọn v₁ = v₂ = 2 và b = −3 thì z = 0, p = 0,5. Đạo hàm theo a₁₁ bằng (1 − 0,5) × 2 × 1 × 1 = 1. Tăng nhẹ a₁₁ làm tăng log xác suất của nhãn thật trên mẫu này.

Dừng ở đạo hàm của t₁ theo a₁₁ rồi bấm tiếp để ghép tích. Sau đó chuyển sang a₂₁ của nhánh dưới. Các độ lệch có đạo hàm cục bộ bằng 1. Dùng toàn bộ giá trị cũ để tính gradient trước khi cập nhật. Đây là một bước trên một mẫu, chưa phải kết quả của cả bốn mẫu XOR.

Nếu dùng cả bốn mẫu để cập nhật một lần thì sao?
-->

---
class: lecture v5
---

# Nếu đưa cả bốn mẫu XOR vào cùng lúc thì sao?

## Batch Gradient Ascent — dùng **cả bốn mẫu** XOR cho mỗi lần cập nhật.

Với mẫu thứ $i$, gọi $q_i$ là xác suất mạng gán cho nhãn đúng và đặt $s_i=\ln q_i$.

$$\bar{s}=\frac{s_1+s_2+s_3+s_4}{4}$$

### 1. Tính gradient của từng mẫu với cùng một bộ tham số $\theta$.

$$\nabla_\theta s_1,\qquad \nabla_\theta s_2,\qquad \nabla_\theta s_3,\qquad \nabla_\theta s_4$$

### 2. Lấy trung bình bốn gradient.

$$\nabla_\theta \bar{s}=\frac{\nabla_\theta s_1+\nabla_\theta s_2+\nabla_\theta s_3+\nabla_\theta s_4}{4}$$

### 3. Cập nhật cả 9 tham số một lần với tốc độ học $\alpha$.

$$\theta_{\text{mới}}=\theta+\alpha\,\nabla_\theta \bar{s}$$

Ta lấy trung bình để độ lớn của bước cập nhật không phụ thuộc trực tiếp vào số mẫu.

<!--
Thức · CS188 L22

Ở slide trước, ta tính một vector gồm 9 đạo hàm cho một mẫu. Ở đây ta tính bốn vector như vậy, giữ nguyên trọng số và độ lệch cho đến khi tính xong cả bốn mẫu. Chẳng hạn, lấy trung bình bốn đạo hàm theo a₁₁ để được phần tử đầu tiên của gradient trung bình. Làm tương tự với tám phần tử còn lại. Mục tiêu là tối đa hóa trung bình log xác suất của nhãn đúng trên toàn bộ tập XOR.
-->

---
class: lecture v5
---

# Minh họa cách mạng ReLU học XOR

## Mỗi epoch dùng cả bốn mẫu XOR để cập nhật 9 tham số với $\alpha=0{,}1$.

<XorLab />

Nhãn thật: <i class="off">■ Tắt</i>　<i class="on">● Sáng</i>　 Nền mỗi ô dựa trên $p$ tại tâm ô: <i class="on">xanh</i> nếu $p\ge 0{,}5$, <i class="off">cam</i> nếu $p<0{,}5$.

Màu càng đậm, $p$ càng xa $0{,}5$ và mạng càng tự tin vào dự đoán của mình.

<!--
Thức · CS188 L22

Bắt đầu từ mạng ReLU trong ví dụ tính gradient, trước khi cập nhật. Dự đoán sáng khi p ≥ 0,5. Đọc hai hàng (1,1) và (0,1) đang sai. Mỗi epoch lấy trung bình gradient của cả bốn mẫu. Quy ước đạo hàm ReLU tại 0 bằng 0.

Bấm +50 epoch từ trạng thái ban đầu. Mạng chuyển từ đúng 2/4 sang 4/4. Đặt lại để chạy từng bước. Điểm trung bình có thể tăng trước khi số mẫu đúng tăng. Kết quả phụ thuộc vào khởi tạo và tốc độ học.
-->

---
class: lecture v5
---

# Một vòng huấn luyện mạng nơ-ron

## Mỗi vòng huấn luyện gồm ba bước.

<div class="cycle-v5">
<div><strong>1. Tính xuôi</strong><br>Tính xác suất dự đoán và lưu các kết quả trung gian.</div>
<div><strong>2. Lan truyền ngược</strong><br>Dùng quy tắc dây chuyền để tính gradient từ các kết quả đã lưu.</div>
<div><strong>3. Cập nhật tham số</strong><br>Dùng gradient để điều chỉnh trọng số và độ lệch.</div>
</div>
<svg viewBox="0 0 1032 61" aria-label="Lặp lại từ bước 1 với tham số mới"><path d="M877 3V38H155V5m-9 11 9-11 9 11" fill="none" stroke="#2235af" stroke-width="3"/><rect x="345" y="18" width="342" height="40" fill="white"/><text x="516" y="45" text-anchor="middle" fill="#2235af">Tính lại với tham số mới</text></svg>

### Với mạng XOR, ta vừa tính gradient của 9 tham số bằng tay. Nhưng nếu mạng có hàng triệu tham số thì sao?

Trong thực tế, ta chỉ cần xây dựng mạng và hàm mục tiêu. Các thư viện như **PyTorch** sẽ tự động tính gradient cho toàn bộ tham số thông qua **Automatic Differentiation**.

<!--
Thức · CS188 L22

Từ một đường sang cả mạng. Ví dụ đạo hàm theo điểm đầu ra chỉ tính một lần rồi truyền cho cả hai nơ-ron. Nếu một giá trị được dùng ở hai nơi, cộng cả hai đóng góp. Tự động vi phân áp dụng đạo hàm của phép toán, không cần xê dịch tham số để ước lượng.

Nếu chỉ chạy lan truyền ngược, tham số đã đổi chưa? Chưa. Bước này tính gradient, còn thuật toán tối ưu mới dùng gradient để cập nhật. Xem Berkeley L22, trang 33–34.

Chuyển từ kết quả trên tập huấn luyện sang khả năng khái quát hóa.
-->

---
class: lecture v5
---

# Mạng nơ-ron mạnh đến mức nào?

## Ngoài bốn điểm XOR, mạng có thể mô tả những quy luật phức tạp đến đâu?

### 1. Biểu diễn được quy luật nào?

Theo định lý xấp xỉ vạn năng, với một tầng ẩn đủ rộng dùng sigmoid và đầu ra tuyến tính, mạng có thể xấp xỉ một hàm liên tục bất kỳ trên miền compact trong không gian hữu hạn chiều với sai số nhỏ tùy ý.

### 2. Huấn luyện có tìm được tham số phù hợp?

Hàm mục tiêu của mạng thường không lõm. Cực đại địa phương hoặc điểm yên ngựa có thể gây khó khăn cho việc tối ưu, dù tồn tại bộ tham số tốt.

### 3. Mô hình có dự đoán đúng trên dữ liệu mới?

Bốn mẫu XOR đã bao phủ mọi đầu vào nhị phân. Với email, làm sao biết mô hình đang học quy luật hay chỉ ghi nhớ các thư huấn luyện?

<!--
Thức · CS188 L22

Phân biệt tồn tại nghiệm, tìm được nghiệm và dự đoán ngoài tập học. Miền compact trong không gian Euclid là miền đóng và bị chặn. Độ rộng có thể phụ thuộc vào hàm và sai số mong muốn. Điểm yên ngựa có cả hướng tăng và hướng giảm.

Không dùng định lý để chứng minh XOR, vì ta đã dựng được nghiệm cụ thể. Tách khả năng biểu diễn, khả năng tối ưu và khả năng tổng quát hóa. Dẫn lại train và validation trước khi đọc đồ thị.

Quay lại email để kiểm tra trên những thư chưa dùng cập nhật.
-->

---
class: lecture v5
---

# Dừng sớm để hạn chế quá khớp

## Sau mỗi epoch, đo Negative Log-Likelihood trung bình ($-\bar\ell$) trên từng tập thư.

<div class="lesson-split">
<LearningPlots kind="loss" />
<div>

**Huấn luyện (train)** dùng để cập nhật tham số. Loss tiếp tục giảm qua cả năm epoch.

**Kiểm định (validation)** dùng để chọn mô hình, siêu tham số và lúc dừng. Loss thấp nhất là 0,44 ở epoch 3.

**Kiểm tra (test)** chỉ dùng để đánh giá cuối cùng sau khi chốt các lựa chọn.

</div>
</div>

<v-click>

### Với patience = 2, epoch 4 và 5 đều không cải thiện. Dừng ở epoch 5 và khôi phục trọng số đã lưu ở epoch 3.

</v-click>

<!--
Thức · CS188 L22

Dùng dữ liệu kiểm định trả lời câu hỏi vừa đặt. Đọc đường cam qua ba epoch cuối, 0,44 rồi 0,47 và 0,52. Lưu tham số mỗi khi loss kiểm định đạt mức thấp mới. Khôi phục bản lưu tốt nhất sau khi dừng.

Để lớp chọn epoch trước khi bấm hiện đáp án. Dữ liệu minh họa không lấy từ thí nghiệm XOR. Giải thích patience bằng 2 là lựa chọn ví dụ, không phải hằng số. Theo dõi validation chứ không dùng test để dừng.

Nhìn lại từ mục tiêu huấn luyện đến lựa chọn mô hình.
-->

---
class: lecture v5
---

# Từ bộ lọc thư rác đến mạng học XOR

### Làm sao tìm tham số tốt?

Ta tăng log-likelihood bằng Gradient Ascent. Tốc độ học quyết định độ dài bước với cùng gradient. Mỗi bước có thể dùng cả tập (batch), một mẫu hoặc một nhóm nhỏ (mini-batch).

### Khi nào cần mô hình mạnh hơn?

Với hai đầu vào ban đầu, đường thẳng của hồi quy Logistic không tách được XOR. Tầng ẩn phi tuyến tạo ra đặc trưng mới để tầng ra phân loại được bốn điểm.

### Làm sao mạng tự học và dự đoán tốt trên dữ liệu mới?

Lan truyền ngược dùng quy tắc dây chuyền để tính gradient. Sau mỗi lần cập nhật, ta tiếp tục huấn luyện và theo dõi tập kiểm định để dừng sớm. Cuối cùng, đánh giá trên tập kiểm tra.

## Một mô hình học máy tốt cần có khả năng biểu diễn phù hợp, phương pháp tối ưu hiệu quả và khả năng tổng quát hóa tốt.

<!--
Thức · CS188 L22

Khép lại bằng ba quyết định. Hỏi lớp đổi tốc độ học có giúp Identity giải XOR không và vì sao cần thư kiểm định dù đã có loss huấn luyện.

Nguồn tham khảo chính là Berkeley CS188 Spring 2025, Lecture 22, trang 9–35. Dữ liệu số và demo do nhóm minh họa.

Mời lớp đặt câu hỏi về một bước cụ thể trong chuỗi từ tham số tới dự đoán.
-->
