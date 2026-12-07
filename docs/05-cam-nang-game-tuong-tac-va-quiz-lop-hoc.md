# Cẩm Nang Hoạt Động Tương Tác & Quiz Lớp Học

> Dành cho: Người Phần Đầu — Tống Phúc Thiện (24120141, Slides 1–16) & Người Phần Cuối — Phan Ngọc Thức (24120228, Slides 17–30)  
> Nguyên tắc vàng: Đạo cụ gần như bằng 0 (chỉ dùng giơ tay, 1–4 bạn tình nguyện, 1 sợi dây/cây thước dài và máy chiếu), dễ khuấy động không khí trong giảng đường đại học, và mỗi hoạt động đều dẫn thẳng tới một công thức cốt lõi.

---

## Phần 1 — Playbook 4 Hoạt Động Lớp Học

### Hoạt Động 1 (Slides 1–16 — 3 phút): *"Thử Thách Luật If-Else Bất Khả Thi"*
- Vị trí: Slide 2 (Bước chuyển sang học trực tiếp từ dữ liệu).
- Mục tiêu sư phạm: Cho cả lớp tự nếm trải sự bất lực của việc viết luật thủ công (`if-else`) trước dữ liệu thực tế (chữ viết tay méo, SMS lừa đảo biến thể) → từ đó thấy rõ lý do cần Học máy.
- Đạo cụ: Máy chiếu / bảng.
- Phụ trách: **Người Phần Đầu (Thiện)** dẫn chính toàn bộ hoạt động.

**Kịch bản 4 bước:**
1. Đặt cược (30s): Thiện hỏi: *"Trước khi dùng Học máy, thử xem lớp mình viết code `if-else` có chặn được tin nhắn lừa đảo không. Bạn nào cho mình 1 từ khóa để `if`?"*
2. Lớp đề xuất (60s): Mời nhanh 2–3 bạn (thường sẽ nói: `"trúng thưởng"`, `"chuyển khoản"`, `"nhấn link"`).
3. Phản công (60s): Thiện đưa ra lần lượt 2 ca bẫy:
   - Bẫy 1 (False Negative): Kẻ gian viết `"Chuc mung ban tr.ung thu.ong 50tr"` hoặc gửi ảnh chụp màn hình → `if` trượt sạch.
   - Bẫy 2 (False Positive): Giáo vụ gửi `"Nhắc đóng học phí bằng chuyển khoản trước thứ 6"` → `if "chuyển khoản"` chặn luôn email quan trọng của trường.
4. Chốt hạ (30s): *"Viết 10 luật thì lọt lưới, viết 10 triệu luật thì không xuể. Ta cần máy tự ước lượng quy luật từ dữ liệu."*

---

### Hoạt Động 2 (Slides 1–16 — 4 phút): *"Cú Lừa Số 0 — Human Naïve Bayes & Phát Minh Ra Laplace Smoothing"*
- Vị trí: Slide 9–10 (Ngay trước thực nghiệm phân loại văn bản).
- Mục tiêu sư phạm: Cả lớp tự tay làm bộ não Naïve Bayes, tự đụng phải "Bẫy xác suất 0" và tự phát minh ra phép làm trơn Laplace (`+k`) trước khi nhìn công thức.
- Đạo cụ: Bảng/Slide hiện sẵn bảng đếm cực gọn:
  - Prior: $P(\text{Spam}) = 0.5$, $P(\text{Ham}) = 0.5$.
  - Tin nhắn cần xét: `"Free hoc bong HCMUS"`
  - Bảng từ tập Train:
    - `"Free"`: $P(\text{Free}\mid\text{Spam}) = 0.4$, $P(\text{Free}\mid\text{Ham}) = 0.05$
    - `"hoc bong"`: $P(\text{hoc bong}\mid\text{Spam}) = 0.3$, $P(\text{hoc bong}\mid\text{Ham}) = 0.10$
    - `"HCMUS"`: $P(\text{HCMUS}\mid\text{Spam}) = 0$, $P(\text{HCMUS}\mid\text{Ham}) = 0.20$
- Phụ trách: **Người Phần Đầu (Thiện)** dẫn chính, hướng dẫn tính nhẩm và chốt công thức $P_{\text{LAP},k}$.

**Kịch bản 4 bước:**
1. Chia phe (30s): Thiện chỉ định nửa lớp bên trái tính điểm Ham, nửa lớp bên phải tính điểm Spam.
2. Tính nhẩm (60s):
   - Bên Ham tính: $0.5 \times 0.05 \times 0.10 \times 0.20 = 0.0005$ (nhỏ nhưng $> 0$).
   - Bên Spam tính: $0.5 \times 0.4 \times 0.3 \times 0 = 0$.
3. Bắt quả tang (90s): Thiện hỏi bên Spam: *"Có `Free` rất rõ ràng mà sao kết quả lại bằng 0 tuyệt đối, thua cả bên Ham?"* → Cho lớp 15 giây thảo luận cách sửa: *"Làm sao để một từ chưa từng thấy không biến phép nhân thành 0?"* (Sinh viên sẽ đề xuất cộng thêm 1).
4. Chốt hạ (60s): Thiện chốt: *"Lớp mình vừa phát minh lại công thức làm trơn Laplace $+k$."* → Chuyển sang Slide 10 kéo thanh trượt thực nghiệm.

---

### Hoạt Động 3 (Slides 1–16 — 5 phút): *"Sợi Dây Perceptron & Bài Toán XOR"*
- Vị trí: Slide 15–16 (Tại thực nghiệm Perceptron 2D).
- Mục tiêu sư phạm: Trải nghiệm bằng mắt thường tại sao 1 Perceptron = 1 đường thẳng, tại sao XOR bất khả thi với 1 đường thẳng, và tại sao 2 đường thẳng (tầng ẩn) giải được XOR.
- Đạo cụ: 4 bạn tình nguyện + 1 sợi dây dài ~3m (hoặc 1 cây thước dài).
- Phụ trách: **Người Phần Đầu (Thiện)** dẫn chính và giải thích toàn bộ hoạt động; Người Phần Cuối (Thức) chỉ phụ giữ đầu dây đối diện nếu cần.

**Kịch bản 4 bước:**
1. Dựng sân khấu 2D (60s): Thiện mời 4 bạn lên đứng thành hình vuông 4 góc trước bục giảng theo bảng chân trị XOR: $(0,0)\to -1$, $(0,1)\to +1$, $(1,0)\to +1$, $(1,1)\to -1$ (ví dụ: *"Uống đúng 1 ly trà sữa hoặc cà phê thì tỉnh táo (+1), không uống hoặc uống cả 2 ly thì mệt (-1)"*).
2. Thử thách 1 sợi dây (90s): Căng 1 sợi dây thẳng: *"Sợi dây này là 1 Perceptron. Đố cả lớp làm sao căng sợi dây thẳng sao cho 2 bạn +1 ở một bên, 2 bạn -1 ở bên kia."* → Thử cắt ngang, cắt dọc, cắt chéo → đều dính 1 bạn đối phương.
3. Bẻ cong không gian (90s): Hỏi lớp: *"Làm sao cứu?"* → Gợi ý 2 cách:
   - Cách A: Dùng 2 sợi dây kẹp ở giữa → 2 bạn `+1` nằm gọn trong dải giữa (tương ứng 2 nơ-ron ở tầng ẩn).
   - Cách B: Thêm chiều thứ 3 (nhấc 1 bạn lên cao hơn) → 1 mặt phẳng cắt ngọt.
4. Chốt hạ (60s): *"Một Perceptron đơn lẻ thua XOR, nhưng ghép nhiều Perceptron qua tầng ẩn sẽ giải quyết được bài toán phi tuyến này."*

---

### Hoạt Động 4 (Slides 17–30 — 4 phút): *"Bịt Mắt Xuống Đồi ($\alpha$) & Truyền Tin Đổ Lỗi (Lan Truyền Ngược)"*
- Vị trí: Slide 21 (Hạ gradient & tốc độ học $\alpha$) và Slide 27 (Quy tắc dây chuyền).
- Mục tiêu sư phạm: Cảm nhận trực quan vai trò của tốc độ học $\alpha$ và quy tắc dây chuyền (Chain Rule) trong Lan truyền ngược.
- Đạo cụ: 1 tờ giấy ghi chữ `ĐÁY LOSS` đặt dưới sàn, 1 bạn tình nguyện nhắm mắt.
- Phụ trách: **Người Phần Cuối (Thức)** dẫn chính toàn bộ hoạt động.

**Kịch bản nhanh (2 hiệp x 2 phút):**
- Hiệp A — Bịt mắt xuống đồi ($\alpha$):
  - Thức mời 1 bạn đứng cách tờ giấy `ĐÁY LOSS` khoảng 3 mét, nhắm mắt lại. Thức chỉ nói hướng (`"Tiến"` / `"Lùi"` = dấu của Gradient), cả lớp hô kích thước bước ($\alpha$):
    - Lần 1: Lớp hô $\alpha = 0.05$ (bước nhích 5cm) → mãi không tới đích.
    - Lần 2: Lớp hô $\alpha = 10$ (nhảy sải 2m) → nhảy vọt qua tờ giấy, rồi nhảy ngược lại lố tiếp (phân kỳ / overshoot).
    - Lần 3: Lớp hô $\alpha$ vừa phải → đáp trúng tờ giấy `ĐÁY LOSS`.
- Hiệp B — Truyền tin đổ lỗi (Chain Rule):
  - Thức chỉ vào 1 hàng 3 bạn ngồi bàn đầu (Bạn 1 = $w_1$, Bạn 2 = $h$, Bạn 3 = $\hat{y}$).
  - Thức đưa Bạn 3 con số lỗi `"-10"` và nói: *"Bạn 3 nhân với hệ số `2` của bạn rồi truyền về Bạn 2."* → Bạn 3 hô `"-20"` → Bạn 2 nhân hệ số `0.5` của mình truyền về Bạn 1 → Bạn 1 hô `"-10"`.
  - Chốt: *"Đó là Lan truyền ngược: mỗi nút chỉ cần biết đạo hàm cục bộ của riêng mình rồi nhân dây chuyền ngược về trước."*

---

## Phần 2 — 8 Câu Hỏi Interactive Quiz Lớp Học

> Có thể tích hợp hoặc đọc nhanh cho lớp giơ tay A–B–C–D.

### Câu 1 (Bước chuyển sang Học máy)
**Hệ thống nhận được một tin nhắn lừa đảo viết kiểu biến thể: `"Chuc m.ung b@n tr.ung iPh0ne 16"`. Tại sao bộ lọc `if-else` truyền thống dễ thất bại?**
- A. Vì Python không hỗ trợ đọc ký tự `@` và `.`
- B. Vì kẻ gian tạo ra vô số biến thể mới không thể liệt kê hết bằng tay (Đáp án đúng)
- C. Vì `if-else` chạy chậm hơn mạng nơ-ron sâu
- D. Vì sinh viên thường không đọc tin nhắn lạ
> Giải thích (1 câu): Thế giới thực có vô hạn biến thể nhiễu, nên ta cần Học máy tự ước lượng quy luật từ dữ liệu thay vì viết luật cứng.

### Câu 2 (Phần 1 — Naïve Bayes)
**Tại sao gọi thuật toán Naïve Bayes là "Naïve" (Ngây thơ)?**
- A. Vì nó hay tin vào các tin nhắn trúng thưởng
- B. Vì nó không biết tính tích xác suất
- C. Vì nó giả định các đặc trưng (từ ngữ) độc lập có điều kiện với nhau khi biết nhãn $Y$ (Đáp án đúng)
- D. Vì nó chỉ chạy được trên 2 nhãn Spam và Ham
> Giải thích (1 câu): Giả định độc lập có điều kiện giúp giảm mạnh số tham số cần ước lượng từ hàm mũ xuống tuyến tính dù trong thực tế các từ thường liên quan nhau.

### Câu 3 (Phần 1 — Làm trơn Laplace)
**Nếu không dùng phép làm trơn Laplace ($k = 0$), điều gì xảy ra khi gặp một từ mới toanh `"HCMUS"` chưa từng xuất hiện trong tập Train của lớp Spam?**
- A. Xác suất $P(\text{Spam} \mid \text{email})$ bị kéo thẳng về `0` (Đáp án đúng)
- B. Máy tự động xóa từ `"HCMUS"` khỏi từ điển tiếng Việt
- C. Mô hình tự chuyển sang dùng Mạng nơ-ron
- D. Độ chính xác trên tập Test tăng lên 100%
> Giải thích (1 câu): Trong phép nhân xác suất, chỉ cần một thừa số $P(w \mid y) = 0$ sẽ triệt tiêu toàn bộ tích về 0 (bẫy xác suất 0).

### Câu 4 (Phần 1 — Quá khớp & Tinh chỉnh)
**Ta nên chọn giá trị siêu tham số $k$ tốt nhất cho phép làm trơn Laplace trên tập dữ liệu nào?**
- A. Tập Train — vì càng đúng trên bài cũ càng tốt
- B. Tập Test — để biết trước đáp án đề thi thật
- C. Tập Validation (Held-out) — tách riêng khỏi Train và Test (Đáp án đúng)
- D. Chọn bừa một số bất kỳ cho đẹp
> Giải thích (1 câu): Tinh chỉnh siêu tham số trên tập Validation giúp tránh quá khớp và giữ tập Test khách quan hoàn toàn.

### Câu 5 (Phần 2 — Cập nhật Perceptron)
**Trong Binary Perceptron, khi mô hình dự đoán sai một điểm có nhãn thật $y^* = -1$ (nhưng lại đoán ra $+1$), ta cập nhật vector trọng số $w$ như thế nào?**
- A. Giữ nguyên $w$ và bỏ qua điểm đó
- B. $w \leftarrow w + f(x)$
- C. $w \leftarrow w + y^* f(x) = w - f(x)$ (Đáp án đúng)
- D. Nhân đôi $w$ lên
> Giải thích (1 câu): Công thức tổng quát $w \leftarrow w + y^* f(x)$ kéo vector pháp tuyến $w$ xoay ngược lại khỏi điểm bị đoán nhầm $+1$.

### Câu 6 (Phần 2 — Giới hạn Perceptron)
**Perceptron 1 lớp chắc chắn không bao giờ hội tụ (đường thẳng cứ dao động mãi) trong trường hợp nào sau đây?**
- A. Dữ liệu chỉ có 2 chiều $(x_1, x_2)$
- B. Dữ liệu không tách được tuyến tính (ví dụ: có nhiễu chéo phe hoặc bài toán XOR) (Đáp án đúng)
- C. Số lượng mẫu dữ liệu lớn hơn 100
- D. Khởi tạo ban đầu $w = 0$
> Giải thích (1 câu): Định lý hội tụ Perceptron chỉ đúng khi dữ liệu tách tuyến tính; gặp nhiễu hoặc XOR thì trọng số sẽ dao động vô hạn.

### Câu 7 (Phần 3 — Hạ gradient & $\alpha$)
**Khi chạy Hạ gradient để tìm đáy hàm lỗi Loss, nếu đặt tốc độ học $\alpha$ quá lớn, chuyện gì dễ xảy ra nhất?**
- A. Mô hình hội tụ về đúng đáy trong 1 bước
- B. Bước nhảy vọt qua đáy thung lũng, làm Loss dao động mạnh hoặc phân kỳ (Đáp án đúng)
- C. Đạo hàm tự động biến mất bằng 0
- D. Máy tự động chuyển từ Hạ gradient sang Naïve Bayes
> Giải thích (1 câu): Bước đi $-\alpha \nabla L(w)$ quá dài khiến điểm mới nhảy sang vách dốc đối diện cao hơn, gây dao động hoặc phân kỳ.

### Câu 8 (Phần 3 — Mạng nơ-ron & Tính phi tuyến)
**Điều gì xảy ra nếu ta xây một mạng nơ-ron sâu 10 tầng ẩn, nhưng lại bỏ hết hàm kích hoạt phi tuyến (chỉ dùng hàm tuyến tính $g(z) = z$)?**
- A. Mạng vẫn giải được bài toán XOR nhưng tốn gấp 10 lần RAM
- B. Toàn bộ 10 tầng sụp đổ thành tương đương đúng 1 bộ phân loại tuyến tính (1 đường thẳng) (Đáp án đúng)
- C. Lan truyền ngược không thể tính được đạo hàm
- D. Mạng tự động học nhanh hơn gấp 100 lần
> Giải thích (1 câu): Tích của nhiều ma trận tuyến tính vẫn chỉ là một phép biến đổi tuyến tính, nên không thể uốn cong không gian để giải XOR.
