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
**Thiện · 1**

Chào thầy và các bạn, mình là Thiện. Nếu chỉ xem vài bức hình đã ghi nhãn, làm sao máy nhận ra một hình mới? Hôm nay nhóm mình sẽ theo dõi cách máy đưa ra và sửa một dự đoán.

**Giải thích** Mình sẽ bắt đầu với thư rác và chữ số viết tay. Sau đó Thức sẽ minh họa cách máy điều chỉnh trọng số và tự học đặc trưng.

**Chuyển ý** Giả sử chưa đọc thư, mình đã biết khoảng một phần ba số thư là rác. Đọc thêm một từ thì dự đoán thay đổi thế nào?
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
**Thiện · 2**

Naïve Bayes trả lời câu hỏi ấy bằng cách đếm. Ta đếm số thư rác, rồi đếm xem mỗi từ xuất hiện thường xuyên đến đâu trong từng loại thư.

**Giải thích** Bayes giúp suy từ bằng chứng về nhãn. Chữ “naïve” chỉ giả định đơn giản hóa cách các bằng chứng liên hệ với nhau khi đã biết nhãn.

**Chuyển ý** Trước khi tính, mình muốn làm rõ máy học phần nào trong mô hình này.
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

<!--
**Thiện · 3**

Ở bài mạng Bayes, đề thường cho sẵn bảng xác suất có điều kiện, viết tắt là CPT. Ta dùng bảng đó để suy luận. Với hộp thư thực tế, ai sẽ điền hàng nghìn con số vào bảng?

**Giải thích** Trong ví dụ hôm nay, ta chọn trước cấu trúc mạng. Máy ước lượng các con số từ thư đã gán nhãn. Đến khi có thư mới, ta lại dùng bảng vừa học để suy luận.

**Chuyển ý** Thử bắt đầu bằng ba email. Các bạn dựa vào dấu hiệu nào để phân loại chúng?
-->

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
**Thiện · 4**

Mời các bạn đọc ba thư. Dấu hiệu nào khiến mình nghi ngờ thư thứ hai? Có thể là chữ in hoa, đường dẫn hoặc lời hứa nhận thưởng.

**Giải thích** Mỗi thư là một mẫu. Spam và ham là hai nhãn có thể chọn. Những tín hiệu đo được như có viết hoa toàn bộ hay không là đặc trưng. Chỉ riêng việc nhắc đến một con số chưa đủ kết luận, vì thư xin điểm cũng có số.

**Chuyển ý** Nếu thay email bằng ảnh và tăng từ hai lên mười nhãn, bài toán thay đổi ra sao?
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
**Thiện · 5**

Thử đọc ảnh có dấu hỏi. Nếu hai bạn đọc ra hai số khác nhau, máy có thể biểu diễn sự phân vân ấy thế nào?

**Giải thích** Máy nhận một lưới độ đậm. Có thể dùng từng ô làm đặc trưng hoặc đếm số vòng khép kín. Nhãn vẫn là một trong mười chữ số. Ta cần cách so sánh các khả năng khi nét viết mơ hồ.

**Chuyển ý** Mình sẽ gọi nhãn chưa biết là Y và dùng những gì nhìn thấy làm bằng chứng.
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

<!--
**Thiện · 6**

Đọc P(Y ∣ F₁,…,Fₙ) là xác suất của từng nhãn sau khi đã quan sát các đặc trưng. Chữ F viết hoa chỉ biến, còn f viết thường là giá trị cụ thể trên ảnh này.

**Giải thích** Theo Bayes, với cùng một ảnh f, ta so sánh P(Y) × P(f ∣ Y). Mẫu số P(f) giống nhau cho mọi nhãn. Nhãn có tích lớn nhất cũng có xác suất hậu nghiệm lớn nhất.

**Chuyển ý** Làm sao tính xác suất của cả một lưới mà không phải lưu bảng cho mọi bức ảnh có thể có?
-->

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
**Thiện · 7**

Đọc sơ đồ từ Y xuống từng ô. Khi cố định chữ số, mô hình coi các ô độc lập với nhau. Ngoài thực tế, các ô kề nhau thường cùng thuộc một nét bút. Đây là giả định để giảm số lượng tham số.

**Giải thích** Lưới 16 × 16 cho 256 giá trị. Dấu ∏ nghĩa là nhân 256 xác suất ứng với trạng thái thực tế của từng ô, kể cả ô trắng. Nhân thêm P(Y) đúng một lần. Dấu ∝ nghĩa là tỉ lệ thuận vì đã lược mẫu số chung.

**Chuyển ý** Thử đọc hai ô được khoanh trên một lưới nhỏ hơn.
-->

---
act: "Mô hình Naïve Bayes"
---

# Ví dụ bảng xác suất điều kiện (Chữ số)

<div style="text-align:center;margin-top:26px;">
  <img src="/images/graph-digit-cpts.png" alt="Bảng xác suất tiên nghiệm P(Y) và xác suất điều kiện của pixel F(3,1) và F(5,5)" class="pdf-img" style="max-height:430px;" />
</div>

<!--
**Thiện · 8**

Chỉ vào hàng số 3. Trước khi nhìn ảnh, mỗi số có xác suất 0,1. Hai bảng bên phải ghi xác suất ô có mực khi đã biết chữ số.

**Giải thích** Ô (3,1) đang trắng nên lấy 1 − 0,05 = 0,95. Ô (5,5) có mực nên lấy 0,90. Chỉ xét hai ô, điểm của số 3 là 0,1 × 0,95 × 0,90 = 0,0855. Đây là điểm chung của nhãn và hai quan sát. Muốn có hậu nghiệm phải chia cho tổng điểm của mọi nhãn.

**Chuyển ý** Nếu thay từng ô ảnh bằng từng vị trí từ, ta dùng lại phép nhân này thế nào?
-->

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

<!--
**Thiện · 9**

Wᵢ là từ xuất hiện ở vị trí i trong thư. Với mỗi nhãn, mọi vị trí cùng tra một bảng. Ta nhân xác suất của nhãn với xác suất từng lần xuất hiện của từ.

**Giải thích** Đổi chỗ “free” và “now” chỉ đổi thứ tự các thừa số nên tích giữ nguyên. Nếu “free” xuất hiện hai lần, xác suất của nó được nhân hai lần. Mô hình giữ tần suất nhưng mất thông tin về trật tự từ.

**Chuyển ý** Thử tra bảng xem từ nào giúp phân biệt hai loại thư.
-->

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

<!--
**Thiện · 10**

Bảng bên trái đếm theo thư. Khoảng hai phần ba là ham và một phần ba là spam. Hai bảng tiếp theo đếm theo lượt từ trong mỗi nhóm thư.

**Giải thích** Ví dụ, 0,0156 là xác suất gặp “và” ở một vị trí trong thư rác. Trong thư thường, con số này là 0,0210. Gặp “và” nghiêng nhẹ về ham. Bảng chỉ liệt kê vài từ phổ biến nên một từ vắng mặt ở đây vẫn có thể có xác suất dương.

**Chuyển ý** Mình sẽ cộng dồn bằng chứng của cả câu và xem đến từ nào dự đoán đổi chiều.
-->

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

<!--
**Thiện · 11**

Bắt đầu bằng ln của tiên nghiệm. Mỗi hàng cộng thêm ln P(từ ∣ nhãn) vì ln của tích bằng tổng các ln. Log tăng nên điểm lớn hơn vẫn thắng, kể cả khi cả hai điểm đều âm.

**Giải thích** Theo cột tổng trên màn hình, “cân” đưa spam lên trước. Từ “khi” có cùng xác suất nên giữ nguyên khoảng cách. Chia cả tử và mẫu cho e mũ −81,4, ta được 1/(1 + exp(−3,3)) ≈ 96,4%. Đây là xác suất cho một thư. Các số hiển thị đã làm tròn, nên dùng cột tổng khi trình bày.

**Chuyển ý** Muốn biết bộ lọc làm tốt trên nhiều thư mới, ta phải đánh giá thế nào?
-->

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

<!--
**Thiện · 12**

Tưởng tượng mình có ba hộp thư riêng. Hộp train dùng để đếm. Hộp held-out dùng để so sánh các cách làm trơn. Khi đã chốt lựa chọn, mình mới mở hộp test để báo cáo kết quả.

**Giải thích** Nếu thấy điểm test thấp rồi quay lại chỉnh mô hình theo chính các lỗi ấy, thông tin từ test đã ảnh hưởng đến lựa chọn. Điểm số sau đó có thể quá lạc quan.

**Chuyển ý** Vậy trong lúc học, ta đang giảm loại lỗi nào?
-->

---
act: "Huấn luyện & Đánh giá"
---

# Tối thiểu hóa Rủi ro Thực nghiệm (ERM)

<div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:28px 0 20px;">
  <div style="flex:1;min-height:140px;border:2px dashed #5B627D;background:#f8f9fc;padding:16px 14px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">
    <div style="font-size:23px;font-weight:700;color:#404e68;">Thế giới thực</div>
    <div style="color:#5B627D;margin-top:4px;">(phân phối thật)</div>
    <div style="color:#C23B22;margin-top:6px;font-size:0.86em;">Không biết trước</div>
  </div>

  <div style="display:flex;flex-direction:column;align-items:center;color:#2226a3;min-width:86px;">
    <div style="font-size:0.78em;font-weight:600;">Lấy mẫu</div>
    <div style="font-size:30px;line-height:1;">→</div>
  </div>

  <div style="flex:1;min-height:140px;border:2.5px solid #2226a3;background:#f4f6fd;padding:16px 14px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">
    <div style="font-size:23px;font-weight:700;color:#2226a3;">Tập Train</div>
    <div style="display:flex;gap:10px;margin-top:14px;align-items:center;">
      <span style="width:14px;height:14px;border-radius:50%;background:#2226a3;display:inline-block;"></span>
      <span style="width:14px;height:14px;border-radius:50%;background:#C23B22;display:inline-block;"></span>
      <span style="width:14px;height:14px;border-radius:50%;background:#2226a3;display:inline-block;"></span>
      <span style="width:14px;height:14px;border-radius:50%;background:#C23B22;display:inline-block;"></span>
      <span style="width:14px;height:14px;border-radius:50%;background:#2226a3;display:inline-block;"></span>
    </div>
  </div>

  <div style="display:flex;flex-direction:column;align-items:center;color:#2226a3;min-width:76px;">
    <div style="font-size:0.78em;font-weight:600;">Tối ưu</div>
    <div style="font-size:30px;line-height:1;">→</div>
  </div>

  <div style="flex:1;min-height:140px;background:#2226a3;color:#fff;padding:16px 14px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">
    <div style="font-size:23px;font-weight:700;">Mô hình tốt nhất</div>
    <div style="color:#dbe3ff;margin-top:6px;font-size:0.86em;">lỗi thấp nhất trên Train</div>
  </div>
</div>

<div style="border:1.5px solid #C23B22;background:#fff4f2;color:#C23B22;text-align:center;padding:10px 20px;font-weight:600;max-width:780px;margin:0 auto 24px;">
  Rủi ro: Tốt trên Train ≠ Chắc chắn tốt ngoài đời (Overfitting)
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
  <div style="border-left:4px solid #2226a3;padding:10px 16px;background:#f4f6fd;">
    <strong>Cách 1 · Thêm dữ liệu Train</strong><br/>
    Giúp mẫu gần giống phân phối thật hơn.
  </div>
  <div style="border-left:4px solid #2226a3;padding:10px 16px;background:#f4f6fd;">
    <strong>Cách 2 · Giới hạn độ phức tạp</strong><br/>
    Tránh mô hình “học vẹt” (regularization / làm trơn).
  </div>
</div>

<!--
**Thiện · 13**

Đi từ đám mây bên trái đến tập train. Ta chỉ quan sát được một mẫu hữu hạn từ thế giới thực. ERM chọn mô hình có mất mát trung bình nhỏ nhất trên mẫu ấy.

**Giải thích** Với mất mát 0–1, đúng tính 0 và sai tính 1. Sai 3 trong 100 thư cho rủi ro thực nghiệm 0,03. Thêm mẫu đại diện hoặc hạn chế độ phức tạp có thể giúp mô hình dự đoán tốt hơn ngoài tập train.

**Chuyển ý** Nhìn hình kế tiếp, thử chọn đường mà bạn tin nhất khi cần dự đoán giữa hai chấm.
-->

---
act: "Tổng quát hóa & Quá khớp"
---

# Tổng quát hóa và Quá khớp (Overfitting)

<div class="mono-cols-2" style="grid-template-columns:1.15fr 1fr;align-items:center;">
<div>
  <img src="/images/graph-overfit-poly15.png" alt="Đồ thị đa thức bậc 15 quá khớp các điểm dữ liệu" class="pdf-img" style="max-height:305px;" />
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

<!--
**Thiện · 14**

Chỉ vào hai biên của đường bậc 15. Nó đi sát các điểm đã thấy nhưng dao động mạnh ở nơi ít dữ liệu. Một thay đổi nhỏ ở đầu vào có thể khiến dự đoán thay đổi rất lớn.

**Giải thích** Quá khớp thường thể hiện qua lỗi train thấp và lỗi trên mẫu mới cao hơn nhiều. Nếu đường quá đơn giản đến mức bỏ qua cả xu hướng chính, lỗi trên train cũng cao. Đó là thiếu khớp.

**Chuyển ý** Trong Naïve Bayes, quá khớp có thể nằm gọn trong một con số ở bảng xác suất.
-->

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

<!--
**Thiện · 15**

Che hàng cuối và so sánh hai cột. Tiên nghiệm và ô đầu bằng nhau. Hai ô tiếp theo nghiêng về số 3 với tỉ số 0,9/0,1 và 0,7/0,1. Như vậy số 3 đang dẫn 63 lần.

**Giải thích** Mở hàng cuối. Một ô có mực được gán xác suất 0 nếu nhãn là 3. Cả tích của số 3 lập tức bằng 0, nên số 2 thắng trong phép so sánh này. Chưa từng quan sát một nét bút không có nghĩa nét đó bất khả thi.

**Chuyển ý** Con số 0 ấy xuất hiện từ đâu khi ta học bảng xác suất?
-->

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

<!--
**Thiện · 16**

Giả sử mình rút ba viên kẹo và thấy hai đỏ, một xanh. Ước lượng đơn giản nhất cho xác suất đỏ là số lần thấy đỏ chia tổng số lượt, tức 2/3.

**Giải thích** Công thức là c(x)/N. Khi tính P(từ ∣ spam), mẫu số là tổng lượt từ trong thư rác. Khi tính P(spam), mẫu số là tổng số thư. Chọn đúng tập để đếm là điều quan trọng nhất.

**Chuyển ý** Vì sao tần suất quan sát lại là một lựa chọn hợp lý về mặt toán học?
-->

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

$$\begin{aligned}
\theta_{\text{ML}} &= \arg\max_\theta P(\mathbf{X} \mid \theta) \\
&= \arg\max_\theta \prod_i P_\theta(X_i)
\end{aligned}$$

</div>


</div>
<div class="mono-panel recessed">

### Maximum A Posteriori (MAP)

Chọn tham số $\theta$ **có khả năng đúng nhất khi đã biết dữ liệu**:

<div class="mono-formula">

$$\begin{aligned}
\theta_{\text{MAP}} &= \arg\max_\theta P(\theta \mid \mathbf{X}) \\
&= \arg\max_\theta \frac{P(\mathbf{X} \mid \theta) P(\theta)}{P(\mathbf{X})}
\end{aligned}$$

</div>

Vì mẫu số $P(\mathbf{X})$ không phụ thuộc $\theta$:

$$\theta_{\text{MAP}} = \arg\max_\theta P(\mathbf{X} \mid \theta)\, P(\theta)$$

</div>
</div>

<!--
**Thiện · 17**

Đọc arg max là tìm giá trị θ làm biểu thức lớn nhất. Ta giữ dữ liệu X cố định rồi thử các θ. Với các lần rút độc lập và xác suất đỏ θ, chuỗi đỏ, đỏ, xanh cho likelihood θ²(1−θ), lớn nhất tại 2/3.

**Giải thích** MAP cân nhắc thêm niềm tin ban đầu P(θ). Theo Bayes, P(X) giữ nguyên khi thay θ nên có thể bỏ lúc so sánh. Nếu tiên nghiệm đều trên cùng miền tham số, MLE và MAP cho cùng lựa chọn.

**Chuyển ý** Nếu cả ba lần đều ra đỏ, MLE sẽ dự đoán gì cho màu xanh?
-->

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

<!--
**Thiện · 18**

Hãy nhìn hai hình mặt trời. Mình có thể rất tin vào điều đã quan sát nhiều lần, nhưng một lịch sử hữu hạn vẫn có thể bỏ sót một khả năng.

**Giải thích** Với ba viên đỏ và chưa có viên xanh, ước lượng trực tiếp cho xanh là 0/3. Trong Naïve Bayes, chỉ một thừa số 0 cũng xóa hết các bằng chứng khác. Làm trơn dành một phần xác suất cho kết quả có thể xảy ra mà ta chưa gặp.

**Chuyển ý** Ta phải cộng bao nhiêu vào tử và mẫu để tổng xác suất vẫn bằng 1?
-->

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

<!--
**Thiện · 19**

Quay lại hai viên đỏ và một viên xanh. Ta thêm k lượt giả cho mỗi màu. Có hai màu nên tổng số lượt tăng thêm 2k. Tổng quát, có ∣X∣ khả năng thì mẫu số là N + k∣X∣.

**Giải thích** Với k = 1, đỏ thành 3/5, xanh thành 2/5. Tổng vẫn là 1. Khi k = 100, số đếm giả lấn át ba lần rút thật nên cả hai gần 1/2. Trong bài toán từ, ∣X∣ là kích thước từ vựng.

**Chuyển ý** Vậy chọn k nhỏ để tin dữ liệu hay k lớn để tránh quá tin vào vài mẫu?
-->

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

<!--
**Thiện · 20**

Chỉ vào hai đầu đồ thị. k nhỏ dễ giữ lại các ước lượng cực đoan. k rất lớn kéo các xác suất về gần nhau, khiến những từ vốn hữu ích khó phân biệt hai lớp.

**Giải thích** Với mỗi k, dùng cùng tập train để lập bảng rồi so độ chính xác trên cùng tập held-out. Chọn k cho kết quả tốt nhất theo tiêu chí đã định. Đỉnh trên hình chỉ minh họa cho một bộ dữ liệu.

**Chuyển ý** Sau khi chọn k, mình vẫn cần đọc những email mà bộ lọc đoán sai.
-->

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

<!--
**Thiện · 21**

Mời lớp đọc hai thư quảng cáo. Giá tiền và đường dẫn có thể xuất hiện cả trong thư hợp lệ. Mình muốn biết thêm điều gì về người gửi trước khi đánh dấu spam?

**Giải thích** Ta có thể mã hóa việc từng liên hệ bằng một biến 0 hoặc 1. Hãy kiểm tra trên held-out xem tín hiệu mới có giảm lỗi không. Hai tín hiệu gần như trùng nhau có thể khiến Naïve Bayes tính cùng một bằng chứng hai lần.

**Chuyển ý** Một cách khác là cho mỗi tín hiệu một trọng số và cộng chúng thành một điểm.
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
**Thiện · 22**

Hình dung mỗi đặc trưng có một lá phiếu với độ mạnh và chiều tác động riêng. Ký hiệu w chuyển vị nhân x nghĩa là nhân từng cặp wⱼ, xⱼ rồi cộng lại. Sau cùng cộng b.

**Giải thích** Khi mọi xⱼ bằng 0, điểm xuất phát là b. Trọng số âm làm điểm giảm khi đặc trưng tăng. Theo quy ước ở đây, điểm từ 0 trở lên được xếp vào spam. Mặt z = 0 là ranh giới quyết định.

**Chuyển ý** Thử giữ đúng một tín hiệu là người gửi có trong danh bạ hay chưa.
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
**Thiện · 23**

Cho lớp tính thư B trước. Người gửi đã lưu nên x = 1. Điểm giảm 2,9 từ mức ban đầu 3, còn 0,1. Với thư A, x = 0 nên điểm giữ nguyên ở 3.

**Giải thích** Cả hai điểm đều dương. B chỉ vừa qua ngưỡng, còn A cách ngưỡng xa hơn. Không thể đọc 0,1 thành 10% vì z có thể nhận bất kỳ số thực nào. Các trọng số ở đây dùng để minh họa.

**Chuyển ý** Ta cần một hàm giữ nguyên thứ tự hai điểm và đưa chúng về khoảng từ 0 đến 1.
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
**Thiện · 24**

Chỉ vào giữa đường cong. Khi z = 0 thì e mũ 0 bằng 1 nên p = 1/2. Khi z tăng, e mũ âm z giảm, mẫu số nhỏ đi và p tăng.

**Giải thích** Thư A có xác suất dự đoán 95,3%, thư B chỉ 52,5%. Với ngưỡng 50%, cả hai vẫn bị đánh dấu. Các con số này phụ thuộc vào trọng số. Muốn biết mô hình dự đoán tốt đến đâu, ta cần nhãn thật.

**Chuyển ý** Nếu B thực ra là thư thường, ta nên ghi nhận 52,5% hay phần còn lại?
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
**Thiện · 25**

pᵢ luôn chỉ xác suất spam. qᵢ chỉ xác suất gán cho nhãn đúng. Nếu B là thư thường thì qᵢ = 1 − 0,525 = 0,475. Mô hình càng tự tin vào nhãn sai, qᵢ càng gần 0 và ln qᵢ càng âm.

**Giải thích** Giả sử các mẫu độc lập khi đã biết tham số, ta nhân các qᵢ để được L. Lấy ln biến tích thành tổng ℓ, giữ nguyên bộ tham số tối ưu. Tăng ℓ cũng tương đương giảm mất mát −ℓ.

**Chuyển ý** Nếu có ba thư mục, ta lấy xác suất của nhãn đúng từ đâu?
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
**Thiện · 26**

Mỗi thư mục có một bộ trọng số và một điểm riêng. Softmax lấy hàm mũ để mọi giá trị đều dương, rồi chia cho tổng để các xác suất cộng thành 1.

**Giải thích** Vì e mũ ln 2 bằng 2, e mũ 0 bằng 1 và e mũ ln 7 bằng 7, mẫu số là 10. Nếu nhãn thật là học tập, ta lấy 2/10 dù spam đứng đầu. Mẫu này đóng góp ln(0,2) ≈ −1,61.

**Chuyển ý** Mình đã có cách chấm điểm một bộ trọng số. Mời Thức tiếp tục với câu hỏi làm sao tìm được bộ trọng số tốt hơn.
-->

---
class: lecture v5
---

# Tối ưu hóa và mạng nơ-ron

<div class="intro-course">Phan Ngọc Thức · CS 188 · Bài 22</div>

## Máy tìm bộ trọng số tốt hơn bằng cách nào?

→ Dùng **Gradient Ascent** để điều chỉnh từng bước các tham số của hồi quy Logistic.

## Nếu bộ trọng số tốt nhất vẫn phân loại sai thì sao?

→ Qua bài toán **XOR**, ta sẽ xem mạng nơ-ron tạo đặc trưng mới và học bằng cách nào.

<!--
**Thức · 27**

Cảm ơn Thiện. Mình là Thức. Ta vừa biết cách chấm một bộ trọng số bằng log xác suất của các nhãn thật. Nhưng nếu có hàng nghìn bộ để thử, ta nên thử bộ nào tiếp theo?

**Giải thích** Mình sẽ tách hai vấn đề. Với email, ta tìm tham số tốt hơn trong cùng một mô hình. Với hai công tắc, ta sẽ thấy vì sao đôi khi phải thay cách biểu diễn đầu vào.

**Chuyển ý** Để nhìn rõ từng bước, mình bắt đầu với ba thư và chỉ một tham số có tác dụng.
-->

---
class: lecture v5
---

# Tìm độ lệch cho ba email

## Dùng hồi quy Logistic để lọc thư rác. Ta có hai thư rác và một thư thường.

Cả ba người gửi đều chưa có trong danh bạ ($x=0$). Vì vậy, điểm $z=wx+b=b$ chỉ phụ thuộc vào độ lệch $b$. Xác suất spam là $p=\sigma(b)$.

| Dữ liệu huấn luyện | Thư 1 | Thư 2 | Thư 3 |
|---|---|---|---|
| Nhãn đã biết | Spam | Spam | Thường |
| Xác suất của nhãn thật $(q)$ | $p$ | $p$ | $1-p$ |

Với mỗi thư, $\ell_i=\ln q_i$, trong đó $q_i$ là xác suất mô hình gán cho nhãn thật.

$$\ell(b)=\sum_{i=1}^{3}\ell_i(b)=\sum_{i=1}^{3}\ln q_i=\ln p+\ln p+\ln(1-p)=2\ln p+\ln(1-p)$$

### Mục tiêu là tìm $b$ để tối đa hóa log-likelihood $\ell(b)$.

Khi $b=0$, mô hình dự đoán 50% cho mỗi thư. Để tăng $\ell(b)$, ta nên tăng hay giảm $b$?

<!--
**Thức · 28**

Đây là ba thư giả lập mới. Cả ba đều có x = 0 nên wx luôn bằng 0, dù w thay đổi thế nào. Vì vậy cả ba nhận cùng xác suất spam p = σ(b).

**Giải thích** Hai nhãn spam cho hai thừa số p, một nhãn thường cho 1 − p. Lấy log của p²(1 − p) được 2 ln p + ln(1 − p). Tại b = 0, ta dự đoán 50% trong khi tỉ lệ quan sát là 2/3. Mời lớp đoán nên tăng hay giảm b.

**Chuyển ý** Dùng đạo hàm để kiểm tra dự đoán ấy.
-->

---
class: lecture v5
---

# Đạo hàm cho biết hướng đi

### Đạo hàm của sigmoid $p=\sigma(b)=\dfrac{1}{1+e^{-b}}$

$$\frac{dp}{db}=\frac{-(-e^{-b})}{(1+e^{-b})^2}
=\underbrace{\frac{1}{1+e^{-b}}}_{p}\cdot\underbrace{\frac{e^{-b}}{1+e^{-b}}}_{1-p}=p(1-p)$$

### Áp dụng quy tắc móc xích cho $\ell=2\ln p+\ln(1-p)$

$$\frac{d\ell}{db}=\frac{d\ell}{dp}\frac{dp}{db}=\left(\frac{2}{p}-\frac{1}{1-p}\right)p(1-p)=2(1-p)-p=2-3p$$

<v-click>

### Tại $b=0$, ta có $p=\sigma(0)=0{,}5$.

$$\ell'(0)=2-3\times 0{,}5=0{,}5>0$$

Đạo hàm dương nên tăng nhẹ $b$ sẽ làm $\ell$ tăng. Ta nên tăng bao nhiêu?

</v-click>

<!--
**Thức · 29**

Viết sigmoid thành (1 + exp(−b))⁻¹. Khi lấy đạo hàm, hai dấu âm triệt tiêu. Tách kết quả thành p nhân với 1 − p. Đây là độ nhạy của xác suất khi ta thay đổi b.

**Giải thích** Vì ℓ phụ thuộc vào b qua p, ta nhân đạo hàm của ℓ theo p với đạo hàm của p theo b. Mỗi thư rác đóng góp 1 − p, thư thường góp −p, tổng là 2 − 3p. Mời lớp đoán dấu rồi bấm →.

[click] Tại b = 0, độ dốc là 0,5 nên tăng nhẹ b sẽ tăng ℓ. Khi p vượt 2/3, độ dốc đổi sang âm. Chính sự đổi dấu này cho thấy ta đi qua cực đại.

**Chuyển ý** Biết hướng rồi, nên bước bao xa?
-->

---
class: lecture v5
---

# Một bước Gradient Ascent

## Ta học $b$ từ dữ liệu và chọn tốc độ học $\alpha$ để điều chỉnh độ dài bước.

$$b_{\text{mới}}=b+\alpha\,\ell'(b)$$

Ở mỗi bước, ta tính lại đạo hàm tại vị trí hiện tại. Chọn $\alpha=1$ và bắt đầu ở $b=0$.

$$b_{\text{mới}}=0+1\times0{,}5=0{,}5$$

| | $b$ | Xác suất spam $p$ | Log-likelihood $\ell$ |
|---|---|---|---|
| Trước bước đi | 0 | 0,500 | −2,079 |
| Sau bước đi | 0,5 | 0,622 | −1,922 |

### Tăng $\alpha$ có luôn tốt hơn?

<!--
**Thức · 30**

Ta dùng dấu cộng vì muốn tăng ℓ. α là tốc độ học do mình chọn. Với α = 1 và độ dốc 0,5, b mới bằng 0 + 1 × 0,5 = 0,5.

**Giải thích** Lưu ý hai số 0,5 có vai trò khác nhau. Ban đầu 0,5 là xác suất. Sau bước này 0,5 là độ lệch, tương ứng p ≈ 0,622. ℓ tăng từ khoảng −2,079 lên −1,922 vì số sau ít âm hơn. Bước tiếp theo phải tính lại độ dốc.

**Chuyển ý** Nếu chọn α = 4 thì bước đầu đã tới b = 2. Liệu đi xa hơn có tốt hơn?
-->

---
class: lecture v5
---

# Thử ba tốc độ học trên cùng ba email

## Hai thư rác, một thư thường. Từ $b=0$, tăng $\alpha$ có giúp ta đến đỉnh nhanh hơn?

<AscentLab />

<!--
**Thức · 31**

Cho lớp chọn tốc độ học trước khi chạy. Giữ nguyên dữ liệu và điểm bắt đầu để so sánh công bằng.

**Giải thích** Chọn 1, đi một bước và đối chiếu ℓ ≈ −1,922. Thử 4 trong bốn bước để thấy điểm nhảy qua lại. Thử 0,1 để thấy bước ngắn. Đỉnh thỏa p = 2/3, tức tỉ số p/(1 − p) bằng 2. Vì tỉ số này bằng exp(b), ta có b = ln 2. Một bước quá dài có thể vượt đỉnh dù hướng ban đầu đúng.

**Nếu cần nói thêm** Nếu thầy hỏi vì sao mạng nơ-ron thường không có log-likelihood lõm, viết lên bảng một mạng với x = y = 1, một nút ReLU, trọng số đầu ra bằng 1 và các bias bằng 0. Chỉ thay đổi trọng số đầu vào w. Khi đó ℓ(w) = ln σ(ReLU(w)). Với w = −1, 0, 1, lần lượt được −0,693, −0,693, −0,313. Tại 0, đồ thị thấp hơn trung điểm dây cung (−0,503), vi phạm tính lõm. Đây là phản ví dụ cho tính lõm nói chung. Nếu giữ cố định tầng ẩn và chỉ học tầng Logistic cuối thì log-likelihood vẫn lõm theo tham số tầng cuối.

**Chuyển ý** Bây giờ mình thêm ba người gửi đã lưu để xem w làm thay đổi dự đoán thế nào.
-->

---
class: lecture v5
---

# Từ một biến sang hai biến

## Thêm ba thư từ người đã lưu. Bây giờ cả $w$ và $b$ đều ảnh hưởng đến dự đoán.

| Nhóm thư | Số spam | Thư thường | Tỷ lệ spam | Dự đoán |
|---|---|---|---|---|
| Chưa lưu, $x=0$ | 2 | 1 | $\frac{2}{3}$ | $p_0=\sigma(b)$ |
| Đã lưu, $x=1$ | 1 | 2 | $\frac{1}{3}$ | $p_1=\sigma(w+b)$ |

### Cộng log xác suất của sáu nhãn thật

$$\ell(w,b)=\sum_{i=1}^{6}\ell_i(w,b)=\sum_{i=1}^{6}\ln q_i=\underbrace{2\ln p_0+\ln(1-p_0)}_{x=0}
+\underbrace{\ln p_1+2\ln(1-p_1)}_{x=1}$$

### Mục tiêu là tìm $w$ và $b$ để tối đa hóa log-likelihood $\ell(w,b)$.

### Làm sao để cập nhật đồng thời cả $w$ và $b$?

<!--
**Thức · 32**

Nhìn hàng đầu, x = 0 nên nhóm cũ vẫn dùng p₀ = σ(b). Ở hàng sau, x = 1 nên nhóm mới dùng p₁ = σ(w + b). Chỉ số dưới chỉ nhóm người gửi.

**Giải thích** Mỗi nhóm có ba thư. Nhóm đầu góp 2 ln p₀ + ln(1 − p₀), nhóm sau góp ln p₁ + 2 ln(1 − p₁). Vì nhóm đã lưu có tỉ lệ spam thấp hơn, ta kỳ vọng w âm. Nếu khớp hai tỉ lệ thì b = ln 2 và w + b = −ln 2.

**Chuyển ý** Thử xuất phát từ w và b đều bằng 0. Gradient có đưa w về phía âm như ta đoán không?
-->

---
class: lecture v5
---

# Gradient Ascent trên sáu email

## Gradient $\nabla\ell=\left(\frac{\partial\ell}{\partial w},\,\frac{\partial\ell}{\partial b}\right)$ chỉ hướng tăng nhanh nhất.

<GradientWalk>

### Gradient tại $(w,b)=(0{,}000;0{,}000)$

$$\frac{\partial\ell}{\partial w}=1-3p_1=-0{,}500$$

$$\frac{\partial\ell}{\partial b}=(2-3p_0)+(1-3p_1)=0{,}000$$

### Bước đầu đi ngang sang trái với $\alpha=1$

$$(0{,}000;0{,}000)+1\cdot(-0{,}500;0{,}000)=(-0{,}500;0{,}000)$$

</GradientWalk>

<!--
**Thức · 33**

Mỗi đường đồng mức nối những điểm có cùng ℓ. Ở gốc, hai nhóm đều dự đoán 1,5 thư rác. Nhóm đã lưu chỉ có một thư rác, nên đạo hàm theo w là 1 − 1,5 = −0,5.

**Giải thích** b tác động lên cả hai nhóm. Phần dư +0,5 của nhóm đầu và −0,5 của nhóm sau triệt tiêu. Vì vậy bước đầu chỉ đổi w. Bấm “Đi một bước” rồi hỏi lớp vì sao bước sau có thể đổi cả b. Lúc này p₁ đã giảm, hai phần dư không còn bù nhau.

**Nếu cần nói thêm** Nếu cần minh họa, bấm “Xem 3D”. Hai trục w và b nằm ở độ cao 0. Lúc bắt đầu, chấm cam nằm bên dưới tại ℓ(0,0) = −6 ln 2. Bấm “Xem 2D” để nhìn từ trên xuống.

Mỗi bước cộng α lần gradient vào (w,b) rồi tính lại gradient ở vị trí mới. Bấm “Đi một bước” nhiều lần để thấy điểm tiến dần tới đỉnh (−2 ln 2, ln 2). Dùng định lý Pythagore với hai thành phần gradient. Bình phương từng đạo hàm riêng, cộng lại rồi lấy căn bậc hai. Ở gốc, độ dài là 0,500. Chọn ngưỡng minh họa 0,010 cho độ dài gradient. Với α = 1, bước 12 vẫn có độ dài 0,024. Đến bước 16, độ dài lần đầu nhỏ hơn ngưỡng, còn 0,008. Tính bằng số chưa làm tròn, chỉ làm tròn khi hiển thị. Tại đỉnh, ℓ ≈ −3,819.

**Chuyển ý** Mỗi bước vừa rồi cần đọc cả sáu thư. Nếu có hàng triệu thư thì sao?
-->

---
class: lecture v5
---

# Khi có hàng triệu email

## Mỗi lần cập nhật, ta cần đọc bao nhiêu mẫu?

Một **epoch** là một lượt qua tập huấn luyện. Mỗi cặp ngoặc ứng với một lần cập nhật.

| Phương pháp | Nhóm thư trong một epoch | Số lần cập nhật |
|---|---|---:|
| Batch | [1 2 3 4 5 6] | 1 |
| Stochastic | [1] [2] [3] [4] [5] [6] | 6 |
| Mini-batch | [1 2] [3 4] [5 6] | 3 |

### Từ log-likelihood của nhóm $J$ đến bước cập nhật

$\theta=(w,b)$ và $J$ là tập chỉ số các thư dùng trong một bước, ví dụ $J=\{1,2\}$.

$$\ell_J(\theta)=\sum_{i\in J}\ln q_i
\qquad\Longrightarrow\qquad
\nabla_\theta\ell_J(\theta)=\nabla_\theta\left(\sum_{i\in J}\ln q_i\right)=\sum_{i\in J}\nabla_\theta\ln q_i$$

$$\theta_{\text{mới}}=\theta+\alpha\,\nabla_\theta\ell_J(\theta)$$

### Các cách trên đều tối ưu cùng một mô hình Logistic — liệu nó có phân loại được mọi quy luật?

<style scoped>
.slidev-layout.lecture.v5 table {margin:8px 0}
.slidev-layout.lecture.v5 :is(th,td) {padding-block:6px}
.slidev-layout.lecture.v5 :deep(.katex-display) {margin:6px 0}
.slidev-layout.lecture.v5 p {margin:6px 0}
.slidev-layout.lecture.v5 h3 {margin-top:8px}
</style>

<!--
**Thức · 34**

Đọc mỗi cặp ngoặc là một lần cập nhật. Cùng đi qua sáu thư một lượt, batch cập nhật một lần, stochastic sáu lần và mini-batch cỡ hai cập nhật ba lần.

**Giải thích** J là nhóm đang dùng. Vì đạo hàm của tổng bằng tổng các đạo hàm, ta tính từng gradient tại cùng θ trong nhóm, cộng lại rồi mới cập nhật. Nếu đổi từ tổng sang trung bình, với cùng α, bước sẽ ngắn đi bằng số mẫu trong nhóm.

**Chuyển ý** Cả ba cách đều học cùng một mô hình Logistic. Liệu có quy luật nào mà dù chọn trọng số thế nào ta cũng đoán sai?
-->

---
class: lecture v5
---

# Tại sao Logistic Regression không giải được XOR?

## Bài toán mới (XOR): Từ hai công tắc $x_1, x_2$, dự đoán bóng đèn $y$ sáng hay tắt.

Quy ước 0 là tắt, 1 là bật: **khác trạng thái thì đèn sáng, cùng trạng thái thì đèn tắt** (như đèn cầu thang).

<div class="lesson-split" style="grid-template-columns:40% 1fr;gap:20px">

<div :class="{waiting: $clicks === 0}"><LectureFigure kind="xor" /></div>

<div>

| Công tắc $x_1$ | Công tắc $x_2$ | Đèn $y$ |
|---|---|---|
| Tắt (0) | Tắt (0) | <i class="off">■ Tắt (0)</i> |
| Tắt (0) | Bật (1) | <i class="on">● Sáng (1)</i> |
| Bật (1) | Tắt (0) | <i class="on">● Sáng (1)</i> |
| Bật (1) | Bật (1) | <i class="off">■ Tắt (0)</i> |

Logistic Regression dự đoán **đèn sáng** khi $p=\sigma(z)\ge 0{,}5 \iff w_1x_1+w_2x_2+b\ge 0$, nên biên quyết định là **một đường thẳng**.

</div>
</div>

<v-click>

Hai đoạn nối các điểm cùng lớp cắt nhau tại $(0{,}5; 0{,}5)$ nên không thể nằm ở hai phía của cùng một đường thẳng. **Nếu đổi tọa độ của bốn điểm trước khi phân loại thì sao?**

</v-click>

<style scoped>
.waiting :deep(path[stroke-dasharray]) {visibility:hidden}
.slidev-layout.lecture.v5 h2 {margin-bottom:8px;font-size:26px}
.slidev-layout.lecture.v5 p {margin:8px 0}
.slidev-layout.lecture.v5 table {margin:6px 0 10px}
</style>

<!--
**Thức · 35**

Mời lớp thử hai công tắc. Từ (0,1) đèn sáng, bật thêm công tắc thứ nhất thành (1,1) thì đèn tắt. XOR nghĩa là đúng một trong hai công tắc bật.

**Giải thích** Sigmoid tăng và σ(0) = 0,5 nên ngưỡng p ≥ 0,5 tương đương z ≥ 0. Với hai đầu vào, biên z = 0 là đường thẳng nếu có trọng số khác 0. Thử kẻ một đường tách hai màu rồi bấm →.

[click] Mỗi đoạn nối hai điểm cùng nhãn phải nằm trọn về phía của nhãn đó. Hai đoạn cùng đi qua tâm, nên không thể nằm ở hai phía. Tâm chỉ là giao điểm hình học.

**Chuyển ý** Nếu giữ Logistic ở cuối nhưng đổi tọa độ của bốn điểm trước thì sao?
-->

---
class: lecture v5
---

# Tầng ẩn tạo đặc trưng mới như thế nào?

## Giữ bộ phân loại Logistic ở cuối. Thêm hai nơ-ron để tạo đầu vào cho nó.

<div class="network-zoom" style="width:100%">
<LectureFigure kind="network" />
</div>

<div class="pair-v5">
<div>

### Một nơ-ron ẩn

Tính điểm rồi áp dụng hàm kích hoạt $g$.

$$t_1=a_{11}x_1+a_{12}x_2+c_1,\quad h_1=g(t_1)$$

</div>
<div>

### Tầng ra Logistic

Dùng hai đặc trưng mới $h_1,h_2$ để dự đoán.

$$z=v_1h_1+v_2h_2+b,\quad p=\sigma(z)$$

</div>
</div>

### Nếu bỏ qua $g$ (đặt $h_j=t_j$), thêm tầng ẩn có đủ để giải XOR không?

<style scoped>
.network-zoom {max-width:830px}
</style>

<!--
**Thức · 36**

Theo hai cạnh đi vào nơ-ron thứ nhất. a₁₁ nhân x₁, a₁₂ nhân x₂, rồi cộng độ lệch c₁ để được t₁. Áp dụng hàm g mới cho ra đặc trưng h₁.

**Giải thích** Nơ-ron thứ hai có bộ trọng số riêng. Tầng cuối xem h₁ và h₂ như hai đầu vào mới, nhân với v₁ và v₂ rồi cộng b. Ta vẫn dùng sigmoid để tính xác suất đèn sáng. Cả trọng số và độ lệch của hai tầng đều có thể học.

**Chuyển ý** Nếu bỏ bước biến đổi và cho h bằng đúng t, thêm tầng có giúp gì không?
-->

---
class: lecture v5
---

# Thêm tầng có đủ để giải XOR?

## Thử bỏ tính phi tuyến ở tầng ẩn bằng cách đặt $g(t)=t$.

Với một đầu vào, nếu $h=2x+1$ thì $z=3h+2=6x+5$. Ta vừa gộp hai phép tính thành một.

Với hai đầu vào, gom trọng số tầng ẩn vào ma trận $A$ và độ lệch vào vector $c$.

$$h=Ax+c \qquad z=v^\top h+b$$

<v-click>

### Thế đặc trưng ẩn vào công thức tính điểm

$$z=v^\top(Ax+c)+b=\underbrace{(v^\top A)}_{\text{trọng số mới}}x+\underbrace{(v^\top c+b)}_{\text{độ lệch mới}}=\boxed{w^\top x+b'}$$

Khi $g(t)=t$, ta gộp được hai tầng thành một. Điểm số vẫn có dạng như trong hồi quy Logistic. Một đường thẳng vẫn không thể tách nhóm đèn sáng khỏi nhóm đèn tắt.

### Để phá vỡ đường thẳng, $g$ phải phi tuyến. Ta có thể chọn hàm nào cho $g$?

</v-click>

<!--
**Thức · 37**

Thử phép thế một biến. Với h = 2x + 1, thay vào 3h + 2 chỉ được 6x + 5. Ta vẫn có một hệ số nhân x và một số cộng thêm.

**Giải thích** Với hai đầu vào, mỗi hàng của A là trọng số của một nơ-ron, c chứa hai độ lệch. Dấu ⊤ nghĩa là chuyển vị. Bấm → để nhóm lại các số hạng.

[click] v chuyển vị nhân A cho hai trọng số mới. v chuyển vị nhân c rồi cộng b cho một độ lệch mới. Dù thêm tầng, biên quyết định vẫn là đường thẳng hoặc dự đoán là hằng.

**Chuyển ý** Muốn giải XOR bằng mạng này, ta cần một phép biến đổi phi tuyến. Thử so sánh ba lựa chọn.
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

Với $t=-1$, ba đầu ra lần lượt là $0$, $-0{,}762$ và $0{,}269$ (làm tròn). Tầng ra vẫn dùng sigmoid.

### Hãy thử dùng ReLU ở tầng ẩn: hai nơ-ron có tách được XOR không?

<!--
**Thức · 38**

Chọn cùng t = −1 trên ba trục ngang. ReLU trả 0, tanh khoảng −0,76, sigmoid khoảng 0,27. Tại t = 0, hai hàm đầu cho 0 còn sigmoid cho 0,5.

**Giải thích** ReLU chặn phần âm và giữ nguyên phần dương. Tanh giữ dấu và giới hạn đầu ra giữa −1 và 1. Sigmoid đưa điểm về khoảng (0,1), phù hợp để đọc xác suất ở đầu ra. ReLU gấp khúc tại 0, trong demo ta quy ước đạo hàm ở đó bằng 0.

**Chuyển ý** Thử dùng ReLU để mỗi nơ-ron nhận ra đúng một trường hợp đèn sáng.
-->

---
class: lecture v5
---

# Tầng ẩn phi tuyến giúp giải XOR như thế nào?

## Ta tự chọn trọng số để mỗi nơ-ron nhận ra một trường hợp đèn sáng.

$t_1=x_1-x_2$ dương khi chỉ công tắc 1 bật. $t_2=x_2-x_1$ dương khi chỉ công tắc 2 bật.

$$h_1=\operatorname{ReLU}(t_1)\qquad h_2=\operatorname{ReLU}(t_2)\qquad z=h_1+h_2-0{,}5$$

<div class="xor-map">
<LectureFigure kind="xor" />
<span>→</span>
<LectureFigure kind="hidden" />
<div>

| Đầu vào | $(h_1,h_2)$ | $z$ | $p=\sigma(z)$ |
|---|---|---|---|
| $(0,0)$ | $(0,0)$ | $-0{,}5$ | $0{,}3775$ |
| $(1,1)$ | $(0,0)$ | $-0{,}5$ | $0{,}3775$ |
| $(0,1)$ | $(0,1)$ | $0{,}5$ | $0{,}6225$ |
| $(1,0)$ | $(1,0)$ | $0{,}5$ | $0{,}6225$ |

</div>
</div>

Hai mẫu đèn tắt trùng nhau tại $(0,0)$. Đường $h_1+h_2=0{,}5$ giờ tách được hai lớp.

### Nếu chưa biết phải chọn trọng số nào, làm sao để mạng tự học từ bốn mẫu này?

<!--
**Thức · 39**

Theo điểm (1,0) từ hình trái sang hình phải. Hai hiệu là 1 và −1, qua ReLU còn (1,0). Với (0,1), hai nơ-ron đổi vai. Cả (0,0) lẫn (1,1) đều về gốc nên chỉ còn ba vị trí.

**Giải thích** Tổng h₁ + h₂ bằng trị tuyệt đối của x₁ − x₂. Khi hai công tắc khác nhau, tổng là 1. Khi giống nhau, tổng là 0. Trừ 0,5 cho điểm ±0,5, tương ứng xác suất khoảng 62,2% hoặc 37,8%. Chỉ cần nằm đúng phía ngưỡng là phân loại đúng.

**Chuyển ý** Mình vừa chọn tay trọng số vì biết quy luật. Nếu chỉ có bốn mẫu đã ghi nhãn thì mạng học bằng cách nào?
-->

---
class: lecture v5 gradient-intro
transition: network-grow | network-shrink
---

# Mạng học trọng số và độ lệch như thế nào?

## Stochastic Gradient Ascent — chọn ngẫu nhiên **một mẫu** XOR mỗi lần cập nhật.

<div class="network-zoom">
<LectureFigure kind="network" />
</div>

### Tối đa hóa $\ell_i=\ln q_i$, với $q_i$ là xác suất của nhãn thật ở mẫu thứ $i$.

$$\theta=\big(\underbrace{a_{11},a_{12},a_{21},a_{22},c_1,c_2}_{\text{Tầng ẩn}},\quad\underbrace{v_1,v_2,b}_{\text{Tầng ra}}\big)$$

$$\nabla_\theta \ell_i=\left(\frac{\partial \ell_i}{\partial a_{11}},\,\frac{\partial \ell_i}{\partial a_{12}},\,\frac{\partial \ell_i}{\partial a_{21}},\,\frac{\partial \ell_i}{\partial a_{22}},\,\frac{\partial \ell_i}{\partial c_1},\,\frac{\partial \ell_i}{\partial c_2},\,\frac{\partial \ell_i}{\partial v_1},\,\frac{\partial \ell_i}{\partial v_2},\,\frac{\partial \ell_i}{\partial b}\right)$$

$$\theta_{\text{mới}}=\theta+\alpha\,\nabla_\theta \ell_i\qquad(\alpha\text{ là tốc độ học})$$

### Tầng ra tính như Logistic — còn trọng số tầng ẩn như $a_{11}$ tính đạo hàm sao?

<style scoped>
.slidev-layout.lecture.v5 :deep(.katex-display) {margin:4px 0;font-size:1.04em}
.slidev-layout.lecture.v5 h3 {margin:6px 0 2px;font-size:23px}
</style>

<!--
**Thức · 40**

Đếm các tham số trên hình. Bốn cạnh vào tầng ẩn, hai độ lệch ẩn, hai cạnh ra và một độ lệch đầu ra, tổng cộng chín số trong θ.

**Giải thích** Với một mẫu i, qᵢ bằng p nếu đèn sáng và 1 − p nếu đèn tắt. Mục tiêu ℓᵢ = ln qᵢ tăng khi mạng gán xác suất cao hơn cho nhãn thật. Mỗi thành phần gradient cho biết ℓᵢ nhạy thế nào khi thay đổi riêng một tham số.

**Chuyển ý** Chọn một cạnh ở xa đầu ra, a₁₁. Làm sao biết thay đổi cạnh ấy sẽ ảnh hưởng đến ℓᵢ bao nhiêu?
-->

---
class: lecture v5
clicks: 19
---

# Làm sao tính gradient của trọng số tầng ẩn?

<div class="network-zoom enlarged" :class="{preview: $clicks===0}">
<LectureFigure kind="network" show-target :step="$clicks" />
</div>

<div v-if="$clicks >= 1" class="phases" :class="{back: $clicks >= 7 && $clicks <= 13, upd: $clicks === 14}">
<span v-if="$clicks <= 6">Bước 1: Tính xuôi</span>
<span v-else-if="$clicks <= 13">Bước 2: Lan truyền ngược</span>
<span v-else-if="$clicks === 14">Bước 3: Cập nhật tham số</span>
<span v-else>Lặp lại bước 1: Tính xuôi với tham số mới</span>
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

### Sigmoid chuyển điểm $z$ thành xác suất đèn sáng $p$.

$$p=\sigma(z)=\sigma(0)=\frac{1}{1+e^0}=0{,}5$$

</div>
<div v-else-if="$clicks===6">

### So với nhãn thật $y=1$, ta có $q_i=p$ và tính log xác suất $\ell_i$.

$$y=1\quad\Rightarrow\quad q_i=p=0{,}5\qquad\Rightarrow\qquad \ell_i=\ln q_i=\ln(0{,}5)\approx-0{,}6931$$

</div>
<div v-else-if="$clicks>=7 && $clicks<=14" :key="$clicks" class="reverse-math">
<div v-if="$clicks===7">

### 1. Từ $\ell_i$ về $p$

$$y=1\quad\Rightarrow\quad q_i=p\quad\Rightarrow\quad \ell_i=\ln p$$

$$\frac{\partial \ell_i}{\partial p}=\frac{1}{p}=\frac{1}{0{,}5}=2$$

</div>
<div v-else-if="$clicks===8">

### 2. Từ $p$ về $z$

$$p=\sigma(z)=\frac{1}{1+e^{-z}}$$

$$\frac{\partial p}{\partial z}=p(1-p)=0{,}25\qquad\Rightarrow\qquad
\frac{\partial \ell_i}{\partial z}=\frac{\partial \ell_i}{\partial p}\cdot\frac{\partial p}{\partial z}=2\times0{,}25=0{,}5$$

</div>
<div v-else-if="$clicks===9">

### 3. Từ $z$ về $h_1$

$$z=v_1h_1+v_2h_2+b$$

$$\frac{\partial z}{\partial h_1}=v_1=2\qquad\Rightarrow\qquad
\frac{\partial \ell_i}{\partial h_1}=\frac{\partial \ell_i}{\partial z}\cdot v_1=0{,}5\times 2=1$$

</div>
<div v-else-if="$clicks===10">

### 4. Từ $h_1$ về $t_1$

$$h_1=\operatorname{ReLU}(t_1)=\max(0,t_1),\qquad t_1=1>0$$

$$\frac{\partial h_1}{\partial t_1}=g'(t_1)=1\qquad\Rightarrow\qquad
\frac{\partial \ell_i}{\partial t_1}=\frac{\partial \ell_i}{\partial h_1}\cdot g'(t_1)=1\times1=1$$

</div>
<div v-else-if="$clicks===11">

### 5. Từ $t_1$ về $a_{11}$

$$t_1=a_{11}x_1+a_{12}x_2+c_1$$

$$\frac{\partial t_1}{\partial a_{11}}=x_1=1\qquad\Rightarrow\qquad
\frac{\partial \ell_i}{\partial a_{11}}=\frac{\partial \ell_i}{\partial t_1}\cdot x_1=1\times1=1$$

</div>
<div v-else-if="$clicks===12">

### Tái sử dụng $\frac{\partial \ell_i}{\partial z}=0{,}5$ cho nhánh dưới ($a_{21}$)

$$t_2=a_{21}x_1+a_{22}x_2+c_2,\qquad h_2=\operatorname{ReLU}(t_2)$$

$$\frac{\partial \ell_i}{\partial t_2}=\underbrace{\frac{\partial \ell_i}{\partial z}}_{0{,}5}\cdot v_2\cdot g'(t_2)=1\qquad\Rightarrow\qquad\frac{\partial \ell_i}{\partial a_{21}}=\frac{\partial \ell_i}{\partial t_2}\cdot x_1=1\times1=1$$

</div>
<div v-else-if="$clicks===13">

### Gradient của 9 tham số

$$\nabla_\theta \ell_i=\left(\frac{\partial \ell_i}{\partial a_{11}},\,\frac{\partial \ell_i}{\partial a_{12}},\,\frac{\partial \ell_i}{\partial a_{21}},\,\frac{\partial \ell_i}{\partial a_{22}},\,\frac{\partial \ell_i}{\partial c_1},\,\frac{\partial \ell_i}{\partial c_2},\,\frac{\partial \ell_i}{\partial v_1},\,\frac{\partial \ell_i}{\partial v_2},\,\frac{\partial \ell_i}{\partial b}\right)$$

$$\nabla_\theta \ell_i=\left(1;\;0;\;1;\;0;\;1;\;1;\;0{,}5;\;0{,}25;\;0{,}5\right)$$

Hai đạo hàm theo $a_{12},\,a_{22}$ bằng $0$ vì $x_2=0$; tầng ra cũng tái sử dụng $\frac{\partial \ell_i}{\partial z}=0{,}5$.

</div>
<div v-else>

### Cập nhật đồng thời 9 tham số

$$\theta_{\text{mới}}=\theta+\alpha\,\nabla_\theta \ell_i\qquad(\alpha=0{,}1)$$

$$\theta_{\text{mới}}=(1;\,-1;\,0{,}5;\,1;\,0;\,0;\,2;\,2;\,-3)+0{,}1\cdot(1;\,0;\,1;\,0;\,1;\,1;\,0{,}5;\,0{,}25;\,0{,}5)$$

$$\theta_{\text{mới}}=(1{,}1;\,-1;\,0{,}6;\,1;\,0{,}1;\,0{,}1;\,2{,}05;\,2{,}025;\,-2{,}95)$$

</div>
</div>

<div v-else-if="$clicks===15">

### Giữ nguyên mẫu $x_1=1,\ x_2=0,\ y=1$ và tính lại điểm của hai nơ-ron ẩn.

$$t_1=1{,}1\times 1-1\times 0+0{,}1=1{,}2$$

$$t_2=0{,}6\times 1+1\times 0+0{,}1=0{,}7$$

</div>
<div v-else-if="$clicks===16">

### Áp dụng ReLU cho hai điểm vừa tính.

$$h_1=\max(0,1{,}2)=1{,}2\qquad h_2=\max(0,0{,}7)=0{,}7$$

</div>
<div v-else-if="$clicks===17">

### Tính lại điểm đầu ra với trọng số và độ lệch mới.

$$z=2{,}05\times1{,}2+2{,}025\times0{,}7-2{,}95=0{,}9275$$

</div>
<div v-else-if="$clicks===18">

### Tính lại xác suất đèn sáng.

$$p=\sigma(0{,}9275)=\frac{1}{1+e^{-0{,}9275}}\approx0{,}7166$$

</div>
<div v-else-if="$clicks===19">

### Tính lại log xác suất của nhãn thật.

$$y=1\quad\Rightarrow\quad q_i=p\quad\Rightarrow\quad \ell_i=\ln\sigma(0{,}9275)\approx-0{,}3333$$

Trên cùng mẫu, $p$ tăng từ $0{,}5$ lên $0{,}7166$ và $\ell_i$ tăng từ $-0{,}6931$ lên $-0{,}3333$.

</div>

<style scoped>
.enlarged {position:relative;top:0;transition:top .32s ease}
.enlarged.preview {top:110px}
@media (prefers-reduced-motion:reduce){.enlarged {transition:none}}
.phases {display:flex;align-items:center;gap:16px;color:#2226a3;padding:4px 0;font-weight:600}
.phases.back {color:#b4490b}
.phases.upd {color:#087244}
.phases::before,.phases::after {content:"";flex:1;height:1px;background:currentColor;opacity:.6}
.reverse-math :deep(.katex-display) {margin:7px 0}
.reverse-math :deep(h3) {margin-top:8px}
.reverse-math :deep(p) {margin:6px 0}
.reverse-math h3 {color:#ac4000}
.phases.upd + .reverse-math h3 {color:#087244}
@media screen and (prefers-reduced-motion:no-preference) {
  .reverse-math {animation:show-derivative .22s .5s backwards}
  @keyframes show-derivative {from {opacity:0} to {opacity:1}}
}
</style>

<!--
**Thức · 41**

Chỉ vào a₁₁. Ta sẽ đi xuôi để tính dự đoán, đi ngược để đo tác động của cạnh này, rồi kiểm tra lại trên cùng mẫu. Bấm → theo từng bước.

[click] **1 · Đầu vào** Chỉ công tắc thứ nhất bật nên nhãn đúng là sáng.

[click] **2 · Điểm ẩn** Vì x₂ bằng 0, hai cạnh từ công tắc thứ hai chưa đóng góp. Ta được 1 và 0,5.

[click] **3 · ReLU** Cả hai điểm dương nên đầu ra giữ nguyên.

[click] **4 · Điểm cuối** Hai nhánh góp 2 và 1, vừa đủ bù độ lệch −3.

[click] **5 · Xác suất** z bằng 0 đưa ta về giữa đường sigmoid, p bằng 0,5.

[click] **6 · Mục tiêu** Nhãn đúng là sáng nên lấy ln p, bằng khoảng −0,6931. Nhớ số này để lát nữa so sánh.

[click] **7 · Đi ngược** Đạo hàm ln p là 1/p. Tại p bằng một nửa, độ nhạy bằng 2.

[click] **8 · Qua sigmoid** Nhân với p(1 − p) = 0,25 được 0,5. Dạng chung là y − p vì nếu y bằng 0, đạo hàm ln(1 − p) theo z là −p.

[click] **9 · Nhánh trên** Khi h₁ tăng một lượng nhỏ, z tăng gấp đôi lượng đó vì v₁ = 2. Nhân 0,5 với 2 được 1.

[click] **10 · Qua ReLU** Tại t₁ dương, độ dốc bằng 1 nên tín hiệu truyền ngược giữ nguyên.

[click] **11 · Dừng tại a₁₁** Đạo hàm t₁ theo a₁₁ là x₁. Nhân thêm 1, kết quả vẫn là 1. Tăng nhẹ trọng số này sẽ làm ℓᵢ tăng.

[click] **12 · Nhánh dưới** Dùng lại đạo hàm theo z bằng 0,5. Ta chỉ cần nhân tiếp các đạo hàm trên nhánh dưới. Đây là cách lan truyền ngược tiết kiệm phép tính.

[click] **13 · Cả chín số** Hai cạnh từ x₂ có gradient 0 vì x₂ bằng 0. Đạo hàm theo v₂ bằng 0,5 × h₂ = 0,25. Mỗi độ lệch có đạo hàm cục bộ bằng 1.

[click] **14 · Cập nhật** Dùng cùng bộ tham số cũ để tính cả chín đạo hàm rồi mới cộng 0,1 lần gradient. Chẳng hạn a₁₁ tăng từ 1 lên 1,1.

[click] **15 · Tính lại** Giữ nguyên đầu vào. Cả trọng số và độ lệch ẩn đã tăng nên hai điểm mới là 1,2 và 0,7.

[click] **16 · Kích hoạt** Hai điểm vẫn dương, ReLU giữ cả hai.

[click] **17 · Điểm mới** Hai đóng góp là 2,46 và 1,4175. Cộng độ lệch −2,95 được 0,9275.

[click] **18 · Xác suất mới** Từ 50% lên 71,66%, mạng nghiêng nhiều hơn về nhãn sáng.

[click] **19 · Đối chiếu** −0,3333 lớn hơn −0,6931. Ta đã cải thiện trên mẫu vừa xét. Ba mẫu còn lại có thể thay đổi theo hướng khác.

**Chuyển ý** Muốn xét cả bốn mẫu trước khi cập nhật, ta kết hợp bốn gradient ra sao?
-->

---
class: lecture v5
---

# Nếu đưa cả bốn mẫu XOR vào cùng lúc thì sao?

## Batch Gradient Ascent — dùng **cả bốn mẫu** XOR cho mỗi lần cập nhật.

Với mẫu thứ $i$, gọi $q_i$ là xác suất mạng gán cho nhãn đúng và đặt $\ell_i=\ln q_i$.

$$\bar{\ell}=\frac{\ell_1+\ell_2+\ell_3+\ell_4}{4}$$

### 1. Tính gradient của từng mẫu với cùng một bộ tham số $\theta$.

$$\nabla_\theta \ell_1,\qquad \nabla_\theta \ell_2,\qquad \nabla_\theta \ell_3,\qquad \nabla_\theta \ell_4$$

### 2. Lấy trung bình bốn gradient.

$$\nabla_\theta \bar{\ell}=\frac{\nabla_\theta \ell_1+\nabla_\theta \ell_2+\nabla_\theta \ell_3+\nabla_\theta \ell_4}{4}$$

### 3. Cập nhật cả 9 tham số một lần với tốc độ học $\alpha$.

$$\theta_{\text{mới}}=\theta+\alpha\,\nabla_\theta \bar{\ell}$$

Khác với cách cộng tổng ở ví dụ email, ta chia trung bình để độ lớn bước cập nhật không phình theo số mẫu.

<!--
**Thức · 42**

Giữ nguyên chín tham số trong lúc tính cả bốn mẫu. Mỗi mẫu cho một vector chín đạo hàm. Hãy tưởng tượng xếp chúng thành bốn hàng rồi lấy trung bình theo từng cột.

**Giải thích** Đạo hàm của trung bình bằng trung bình các đạo hàm. Chẳng hạn, cộng bốn đạo hàm theo a₁₁ rồi chia 4. Hai mẫu có thể kéo cùng một trọng số theo hai hướng ngược nhau. Ta chỉ cập nhật một lần sau khi gộp.

**Chuyển ý** Quay lại bộ tham số ban đầu, trước bước tính tay, rồi xem mạng học cả bốn mẫu thế nào.
-->

---
class: lecture v5
---

# Minh họa cách mạng ReLU học XOR

## Từ cùng điểm khởi tạo, mỗi epoch cập nhật một lần với cả bốn mẫu và $\alpha=0{,}1$.

<XorLab />

Nhãn thật: <i class="off">■ Tắt</i>　<i class="on">● Sáng</i>　 Nền mỗi ô dựa trên $p$ tại tâm ô: <i class="on">xanh</i> nếu $p\ge 0{,}5$, <i class="off">cam</i> nếu $p<0{,}5$.

<!--
**Thức · 43**

Bắt đầu với hai hàng sai (1,1) và (0,1). Mỗi ô nền cho biết dự đoán tại tâm ô. Màu càng đậm thì xác suất càng xa 0,5. Mỗi epoch dùng cả bốn mẫu để cập nhật một lần.

**Giải thích** Bấm +1 epoch, đặt lại rồi thử +10. Số dự đoán đúng vẫn là 2/4 nhưng log xác suất trung bình tăng từ −0,687 lên −0,587. Xác suất có thể tiến gần nhãn đúng trước khi vượt ngưỡng. Đặt lại rồi thử +50 để thấy 4/4 với khởi tạo này.

**Chuyển ý** Nếu chuyển từ đoán sáng hay tắt sang vẽ một đường liên tục, cách sắp xếp các nơ-ron có ảnh hưởng gì?
-->

---
class: lecture v5
---

# Cùng 8 nơ-ron ẩn, mạng nào học sát hơn?

## Mỗi mạng có 25 tham số. Vẽ một nét hoặc chọn đường mẫu rồi bấm **So sánh**.

<CurveLab duel />

<!--
**Thức · 44**

Bây giờ đầu ra là độ cao dự đoán ŷ tại x. Mạng rộng dùng một tầng tám nút, mạng sâu dùng bốn tầng, mỗi tầng hai nút. Cả hai đều có 16 trọng số và 9 độ lệch.

**Giải thích** Chọn Chữ V rồi bấm So sánh. Tạm dừng và kéo x để đọc hai dự đoán. Adam giảm trung bình bình phương sai số. RMSE là căn bậc hai của trung bình các (ŷ − y)², cùng đơn vị với y. Sau 1.200 epoch, mạng có RMSE nhỏ hơn trên 129 điểm bám nét này sát hơn. Thử Sóng sin trước khi kết luận vì kết quả còn phụ thuộc khởi tạo và dữ liệu.

**Chuyển ý** Hai mạng có cấu trúc khác nhau nhưng mỗi vòng học đều làm ba việc quen thuộc.
-->

---
class: lecture v5
---

# Một vòng huấn luyện mạng nơ-ron

## Mỗi vòng huấn luyện gồm ba bước.

<div class="cycle-v5">
<div><strong>1. Tính xuôi</strong><br>Tính xác suất dự đoán và lưu các kết quả trung gian.</div>
<div><strong>2. Lan truyền ngược</strong><br>Dùng quy tắc móc xích để tính gradient từ các kết quả đã lưu.</div>
<div><strong>3. Cập nhật tham số</strong><br>Dùng gradient để điều chỉnh trọng số và độ lệch.</div>
</div>
<svg viewBox="0 0 1032 61" aria-label="Lặp lại từ bước 1 với tham số mới"><path d="M877 3V38H155V5m-9 11 9-11 9 11" fill="none" stroke="#2235af" stroke-width="3"/><rect x="345" y="18" width="342" height="40" fill="white"/><text x="516" y="45" text-anchor="middle" fill="#2235af">Tính lại với tham số mới</text></svg>

### Với mạng XOR, ta vừa tính gradient của 9 tham số bằng tay. Nhưng nếu mạng có hàng triệu tham số thì sao?

Trong thực tế, ta chỉ cần xây dựng mạng và hàm mục tiêu. Các thư viện như **PyTorch** sẽ tự động tính gradient cho toàn bộ tham số thông qua **Automatic Differentiation**.

<style scoped>
.cycle-v5 > div:nth-child(2) {border-top-color:#b42320}
.cycle-v5 > div:nth-child(2) strong {color:#b42320}
.cycle-v5 > div:nth-child(3) {border-top-color:#087244}
.cycle-v5 > div:nth-child(3) strong {color:#087244}
</style>

<!--
**Thức · 45**

Mời lớp nhớ lại ví dụ a₁₁. Tính xuôi cho p và lưu các giá trị trung gian. Lan truyền ngược dùng lại chúng để tính gradient. Cuối cùng thuật toán tối ưu mới đổi tham số.

**Giải thích** Nếu chỉ chạy lan truyền ngược, trọng số đã đổi chưa? Chưa. Dọc một đường, ta nhân các đạo hàm cục bộ. Khi một giá trị ảnh hưởng đến mục tiêu qua nhiều đường, ta cộng các đóng góp. Sau khi cập nhật, ta tính xuôi lại vì dự đoán đã thay đổi.

**Chuyển ý** Trở lại hai ví dụ chính. Khi nào chỉ cần chỉnh tham số, khi nào cần học đặc trưng mới?
-->

---
class: lecture v5
---

# Tổng kết

### Với bộ lọc thư rác, ta đã học được gì?

Sau một bước Gradient Ascent, độ lệch $b$ tăng từ 0 lên 0,5 → xác suất spam tăng từ 50% lên 62,2%, gần hơn với tỷ lệ 2/3 trong ba email.

### Tầng ẩn giúp giải XOR như thế nào?

Một đường thẳng không thể tách hai lớp trong hệ tọa độ ban đầu. Hai nơ-ron ReLU tạo ra hai đặc trưng mới → tầng Logistic cuối cùng có thể tách hai lớp bằng một đường thẳng.

### Mạng học các đặc trưng đó bằng cách nào?

Tính xuôi → lan truyền ngược để tính gradient → cập nhật trọng số và độ lệch → lặp lại.

**Naïve Bayes** học các xác suất từ số đếm. **Hồi quy Logistic** học trọng số trên đặc trưng có sẵn. **Mạng nơ-ron** còn học cách tạo đặc trưng.

<!--
**Thức · 46**

Với ba email, đổi b từ 0 lên 0,5 đã đưa dự đoán từ 50% lên 62,2%, gần tỉ lệ 2/3 hơn. Với XOR, chỉnh một đường thẳng mãi vẫn không tách được hai lớp. Hai nơ-ron ReLU đã thay đổi cách biểu diễn để tầng cuối làm được việc đó.

**Giải thích** Naïve Bayes học các bảng xác suất từ số đếm. Logistic học trọng số trên những đặc trưng ta chọn. Mạng nơ-ron còn học cách tạo đặc trưng. Với dữ liệu thực tế, ta vẫn cần kiểm tra trên mẫu mới để biết mô hình tổng quát hóa đến đâu.

**Kết bài** Em cảm ơn thầy và các bạn đã lắng nghe. Nhóm em xin nhận câu hỏi.
-->
