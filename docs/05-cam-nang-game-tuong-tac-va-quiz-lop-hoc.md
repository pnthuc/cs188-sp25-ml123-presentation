# Cẩm Nang Game Tương Tác & Quiz Lớp Học (CS188 ML 1–2–3)

> **Dành cho:** **Tống Phúc Thiện (24120141)** & **Phan Ngọc Thức (24120228)**  
> **Nguyên tắc vàng:** Đạo cụ gần như bằng **0** (chỉ dùng giơ tay, 1–4 bạn tình nguyện, 1 sợi dây/cây thước dài và máy chiếu), dễ khuấy động không khí trong giảng đường đại học, và **mỗi trò chơi đều dẫn thẳng tới một công thức cốt lõi** của CS188 Sp25 Lec 20–22.

---

## Phần 1 — Playbook 4 Mini-Game Lớp Học

### Game 1 (Mở màn — 3 phút): *"Thử Thách Luật If-Else Bất Khả Thi"*
- **Vị trí:** Slide 3 (Cầu nối từ Lec 1–19 sang Machine Learning).
- **Mục tiêu sư phạm:** Cho cả lớp tự nếm trải sự bất lực của việc viết luật thủ công (`if-else`) trước dữ liệu thực tế (chữ viết tay méo, SMS lừa đảo biến thể) → từ đó khao khát Machine Learning.
- **Đạo cụ:** Slide 3 trên máy chiếu (hiện 2 tin nhắn tiếng Việt + 1 số `5` viết tay).
- **Phân vai:** **Thức** làm MC thách đố lớp; **Thiện** đóng vai "Trình biên dịch luật" gõ/đọc phản biện.

**Kịch bản 4 bước:**
1. **Đặt cược (30s):** Thức nói: *"Trước khi dùng AI, thử xem lớp mình viết code `if-else` có chặn được tin nhắn lừa đảo cho FIT-Shield không. Bạn nào cho mình 1 từ khóa để `if`?"*
2. **Lớp đề xuất (60s):** Mời nhanh 2–3 bạn (thường sẽ nói: `"trúng thưởng"`, `"chuyển khoản"`, `"nhấn link"`).
3. **Phản công (60s):** Thiện/Thức bật lần lượt 2 ca bẫy:
   - Bẫy 1 (False Negative): Kẻ gian viết `"Chuc mung ban tr.ung thu.ong 50tr"` hoặc gửi ảnh chụp màn hình → `if` trượt sạch!
   - Bẫy 2 (False Positive): Giáo vụ gửi `"Nhắc đóng học phí bằng chuyển khoản trước thứ 6"` → `if "chuyển khoản"` chặn luôn email quan trọng của trường!
4. **Chốt hạ (30s):** *"Viết 10 luật thì lọt lưới, viết 10 triệu luật thì gãy tay. Ta cần máy **tự học luật từ dữ liệu**!"*

> *Mẹo nếu lớp ngại nói:* Thức tự giơ tay hỏi nhanh kiểu trắc nghiệm: *"Ai nghĩ chỉ cần 5 câu `if` là chặn hết Spam giơ tay? Không ai dám giơ đúng không — vì hacker đổi dấu chấm là chết ngay!"*

---

### Game 2 (Lec 20 — 4 phút): *"Cú Lừa Số 0 — Human Naive Bayes & Phát Minh Ra Laplace Smoothing"*
- **Vị trí:** Slide 8–9 (Ngay trước Demo 1).
- **Mục tiêu sư phạm:** Cả lớp tự tay làm bộ não Naive Bayes, tự đụng phải "Zero-Probability Trap" và **tự phát minh ra Laplace Smoothing (`+k`)** trước khi nhìn công thức.
- **Đạo cụ:** Bảng/Slide hiện sẵn bảng đếm cực gọn (không cần máy tính):
  - Prior: $P(\text{Spam}) = 0.5$, $P(\text{Ham}) = 0.5$.
  - Tin nhắn cần xét: **`"Free hoc bong HCMUS"`**
  - Bảng từ tập Train:
    - `"Free"`: $P(\text{Free}\mid\text{Spam}) = 0.4$, $P(\text{Free}\mid\text{Ham}) = 0.05$
    - `"hoc bong"`: $P(\text{hoc bong}\mid\text{Spam}) = 0.3$, $P(\text{hoc bong}\mid\text{Ham}) = 0.10$
    - `"HCMUS"`: $P(\text{HCMUS}\mid\text{Spam}) = \mathbf{0}$, $P(\text{HCMUS}\mid\text{Ham}) = 0.20$
- **Phân vai:** **Thức** dẫn tính nhẩm và tạo kịch tính; **Thiện** chốt công thức $P_{\text{LAP},k}$ và bật Demo 1.

**Kịch bản 4 bước:**
1. **Chia phe (30s):** Thức chỉ định nửa lớp bên trái tính điểm **Ham**, nửa lớp bên phải tính điểm **Spam**.
2. **Tính nhẩm (60s):**
   - Bên Ham tính: $0.5 \times 0.05 \times 0.10 \times 0.20 = 0.0005$ (nhỏ nhưng $> 0$).
   - Bên Spam tính: $0.5 \times 0.4 \times 0.3 \times \mathbf{0} = \mathbf{0}$!
3. **Bắt quả tang (90s):** Thức hỏi bên Spam: *"Ơ, có `Free` rất rõ ràng mà sao kết quả lại bằng 0 tuyệt đối, thua cả bên Ham?!"* → Cho lớp 15 giây thảo luận cách sửa: *"Làm sao để một từ chưa từng thấy không biến phép nhân thành 0?"* (Sinh viên sẽ hét lên: *"Cộng thêm 1!"* hoặc *"Đừng cho nó bằng 0!"*).
4. **Chốt hạ (60s):** Thiện vỗ tay: *"Chính xác! Lớp mình vừa phát minh lại công thức của nhà toán học Laplace từ thế kỷ 18: **Laplace Smoothing** $+k$!"* → Chuyển sang Slide 9 kéo thanh trượt Demo 1.

---

### Game 3 (Lec 21 — 5 phút): *"Sợi Dây Perceptron & Lời Nguyền XOR"*
- **Vị trí:** Slide 17 (Sau Demo 2 Perceptron).
- **Mục tiêu sư phạm:** Trải nghiệm bằng mắt thường tại sao **1 Perceptron = 1 đường thẳng**, tại sao **XOR bất khả thi** với 1 đường thẳng, và tại sao **2 đường thẳng (Hidden Layer)** giải được XOR.
- **Đạo cụ:** **4 bạn tình nguyện** + **1 sợi dây dài ~3m** (hoặc 1 cây thước dài / dây sạc laptop dài; nếu không có dây, dùng 2 cánh tay dang thẳng).
- **Phân vai:** **Thức** đạo diễn 4 bạn đứng đội hình; **Thiện** cùng Thức cầm 2 đầu sợi dây thử tách nhóm.

**Kịch bản 4 bước:**
1. **Dựng sân khấu 2D (60s):** Mời 4 bạn lên đứng thành hình vuông 4 góc trước bục giảng. Quy ước bài toán: **"Đi học vui = (Có Trà Sữa) XOR (Có Bài Khó)"**:
   - $(0,0)$ Không trà sữa, không bài khó → **Chán (`-1`)** *(khoanh tay mặt buồn)*
   - $(0,1)$ Không trà sữa, có bài hay/vừa sức (hoặc 1 yếu tố vui) → **Vui (`+1`)** *(giơ tay chữ V)*
   - $(1,0)$ Có trà sữa, không bài khó → **Vui (`+1`)** *(giơ tay chữ V)*
   - $(1,1)$ Có trà sữa + Bài siêu khó → **Khóc (`-1`)** *(khoanh tay mặt buồn)*
   *(Hoặc dùng quy ước siêu dễ nhớ: "Trà sữa XOR Cà phê: Uống đúng 1 ly thì TỈNH (`+1`), không uống hoặc uống cả 2 ly thì XỈU (`-1`)!")*
2. **Thử thách 1 sợi dây (90s):** Thiện & Thức cầm 1 sợi dây thẳng: *"Sợi dây này là 1 Perceptron. Đố cả lớp tụi mình căng sợi dây thẳng sao cho 2 bạn Vui (`+1`) ở một bên, 2 bạn Xỉu (`-1`) ở bên kia!"* → Thử cắt ngang, cắt dọc, cắt chéo → đều dính 1 bạn đối phương!
3. **Bẻ cong không gian (90s):** Hỏi lớp: *"Làm sao cứu?"* → Gợi ý 2 cách:
   - Cách A: Dùng **2 sợi dây** (2 đường thẳng kẹp ở giữa) → 2 bạn `+1` nằm gọn trong dải giữa! Đó chính là **2 nơ-ron ở Hidden Layer**!
   - Cách B: Cho 1 bạn `+1`... đứng lên ghế (thêm chiều thứ 3 = Hidden feature mới) → 1 mặt phẳng cắt ngọt!
4. **Chốt hạ (60s):** *"Đây là khoảnh khắc lịch sử suýt làm AI đóng băng thập niên 1970 (Minsky & Papert): 1 Perceptron thua XOR, nhưng ghép nhiều Perceptron qua tầng ẩn sẽ giải quyết tất cả!"*

---

### Game 4 (Lec 22 — 4 phút): *"Bịt Mắt Xuống Đồi ($\alpha$) & Truyền Tin Đổ Lỗi (Backprop)"*
- **Vị trí:** Slide 29 (hoặc tách thành 2 mini-act ở Slide 21 & 25 nếu chạy bản 75 phút).
- **Mục tiêu sư phạm:** Cảm nhận trực quan vai trò của **Learning Rate $\alpha$** và **Chain Rule trong Backpropagation**.
- **Đạo cụ:** Không cần (hoặc 1 tờ giấy ghi chữ `ĐÁY LOSS` đặt dưới sàn, 1 bạn tình nguyện nhắm mắt).
- **Phân vai:** **Thức** làm "Đạo hàm $\nabla L$" chỉ hướng; **Thiện** bình luận thuật toán.

**Kịch bản nhanh (2 hiệp x 2 phút):**
- **Hiệp A — Bịt mắt xuống đồi ($\alpha$):**
  - Mời 1 bạn đứng cách tờ giấy `ĐÁY LOSS` khoảng 3 mét, nhắm mắt lại. Thức chỉ nói hướng (`"Tiến"` / `"Lùi"` = dấu của Gradient), cả lớp hô kích thước bước (`alpha`):
    - Lần 1: Lớp hô `α = 0.05` (bước nhích 5cm) → mãi không tới đích!
    - Lần 2: Lớp hô `α = 10` (nhảy sải 2m) → nhảy vọt qua tờ giấy, rồi nhảy ngược lại lố tiếp (**phân kỳ / overshoot**)!
    - Lần 3: Lớp hô `α` vừa phải → đáp trúng tờ giấy `ĐÁY LOSS`!
- **Hiệp B — Truyền tin đổ lỗi (Chain Rule):**
  - Chỉ vào 1 hàng 3 bạn ngồi bàn đầu (Bạn 1 = $w_1$, Bạn 2 = $h$, Bạn 3 = $\hat{y}$).
  - Thức (đóng vai Loss) đưa Bạn 3 con số lỗi `"Sai -10 điểm!"` và nói: *"Bạn 3 nhân với hệ số `2` của bạn rồi truyền về Bạn 2!"* → Bạn 3 hô `"-20!"` → Bạn 2 nhân hệ số `0.5` của mình truyền về Bạn 1 → Bạn 1 hô `"-10!"`.
  - **Chốt:** *"Đó chính xác là Backpropagation: mỗi nút chỉ cần biết đạo hàm cục bộ của riêng mình rồi nhân dây chuyền ngược về trước!"*

---

## Phần 2 — 8 Câu Hỏi Interactive Quiz / Kahoot Lớp Học

> Có thể chiếu trực tiếp qua **Classroom Quiz Popup** trong `presentation/index.html` hoặc đọc nhanh cho lớp giơ tay A–B–C–D.

### Câu 1 (Cầu nối ML)
**FIT-Shield nhận được một tin nhắn lừa đảo viết kiểu teencode: `"Chuc m.ung b@n tr.ung iPh0ne 16"`. Tại sao bộ lọc `if-else` truyền thống dễ thất bại?**
- A. Vì Python không hỗ trợ đọc ký tự `@` và `.`
- B. Vì kẻ gian tạo ra vô số biến thể mới không thể liệt kê hết bằng tay ✅
- C. Vì `if-else` chạy chậm hơn mạng nơ-ron sâu
- D. Vì sinh viên HCMUS thường không đọc tin nhắn lạ
> **Giải thích (1 câu):** Thế giới thực có vô hạn biến thể nhiễu, nên ta cần Machine Learning tự học quy luật từ dữ liệu thay vì viết luật cứng.

### Câu 2 (Lec 20 — Naive Bayes)
**Tại sao gọi thuật toán ở Lecture 20 là "Naive" (Ngây thơ)?**
- A. Vì nó hay tin vào mấy tin nhắn trúng thưởng iPhone
- B. Vì nó không biết tính tích xác suất
- C. Vì nó giả định các đặc trưng (từ ngữ) độc lập có điều kiện với nhau khi biết nhãn $Y$ ✅
- D. Vì nó chỉ chạy được trên 2 nhãn Spam và Ham
> **Giải thích (1 câu):** Giả định độc lập có điều kiện giúp giảm mạnh số tham số cần ước lượng dù trong thực tế các từ thường liên quan nhau.

### Câu 3 (Lec 20 — Laplace Smoothing)
**Nếu không dùng Laplace Smoothing ($k = 0$), điều gì xảy ra khi gặp một từ mới toanh `"HCMUS"` chưa từng xuất hiện trong tập Train của lớp Spam?**
- A. Xác suất $P(\text{Spam} \mid \text{email})$ bị kéo thẳng về `0` ✅
- B. Máy tự động xóa từ `"HCMUS"` khỏi từ điển tiếng Việt
- C. Mô hình tự chuyển sang dùng Neural Network
- D. Độ chính xác trên tập Test tăng lên 100%
> **Giải thích (1 câu):** Trong phép nhân xác suất, chỉ cần một thừa số $P(w \mid y) = 0$ sẽ triệt tiêu toàn bộ tích về 0 ("Zero-Probability Trap").

### Câu 4 (Lec 20 — Overfitting & Tuning)
**Ta nên chọn giá trị siêu tham số $k$ tốt nhất cho Laplace Smoothing trên tập dữ liệu nào?**
- A. Tập Train — vì càng đúng trên bài cũ càng tốt
- B. Tập Test — để biết trước đáp án đề thi thật
- C. Tập Validation (Held-out) — tách riêng khỏi Train và Test ✅
- D. Chọn bừa $k = 2025$ cho hợp năm học
> **Giải thích (1 câu):** Tinh chỉnh hyperparameter trên Validation giúp tránh Overfitting và giữ tập Test khách quan hoàn toàn.

### Câu 5 (Lec 21 — Perceptron Update)
**Trong Binary Perceptron, khi mô hình dự đoán SAI một điểm có nhãn thật $y^* = -1$ (nhưng lại đoán ra $+1$), ta cập nhật vector trọng số $w$ như thế nào?**
- A. Giữ nguyên $w$ và bỏ qua điểm đó cho đỡ buồn
- B. $w \leftarrow w + f(x)$
- C. $w \leftarrow w + y^* f(x) = w - f(x)$ ✅
- D. Nhân đôi $w$ lên để lần sau tự tin hơn
> **Giải thích (1 câu):** Công thức tổng quát $w \leftarrow w + y^* f(x)$ kéo vector pháp tuyến $w$ xoay ngược lại khỏi điểm bị đoán nhầm $+1$.

### Câu 6 (Lec 21 — Giới hạn Perceptron)
**Perceptron 1 lớp chắc chắn KHÔNG BAO GIỜ hội tụ (đường thẳng cứ quay cuồng mãi) trong trường hợp nào sau đây?**
- A. Dữ liệu chỉ có 2 chiều $(x_1, x_2)$
- B. Dữ liệu không tách được tuyến tính (ví dụ: có nhiễu chéo phe hoặc bài toán XOR) ✅
- C. Số lượng mẫu dữ liệu lớn hơn 100
- D. Khởi tạo ban đầu $w = 0$
> **Giải thích (1 câu):** Định lý hội tụ Perceptron chỉ đúng khi dữ liệu tách tuyến tính (linearly separable); gặp nhiễu hoặc XOR thì trọng số sẽ dao động vô hạn.

### Câu 7 (Lec 22 — Gradient Descent & $\alpha$)
**Khi chạy Gradient Descent để tìm đáy hàm lỗi Loss, nếu đặt Learning Rate $\alpha$ quá lớn, chuyện gì dễ xảy ra nhất?**
- A. Mô hình hội tụ siêu nhanh về đúng đáy trong 1 bước
- B. Bước nhảy vọt qua đáy thung lũng, làm Loss dao động mạnh hoặc phân kỳ (nổ tung) ✅
- C. Đạo hàm tự động biến mất bằng 0
- D. Máy tự động chuyển từ Gradient Descent sang Naive Bayes
> **Giải thích (1 câu):** Bước đi $-\alpha \nabla L(w)$ quá dài khiến điểm mới nhảy sang vách dốc đối diện cao hơn, gây dao động hoặc phân kỳ.

### Câu 8 (Lec 22 — Neural Networks & Backprop)
**Điều gì xảy ra nếu ta xây một mạng Neural Network sâu 10 tầng ẩn, nhưng lại BỎ HẾT hàm Activation phi tuyến (chỉ dùng hàm tuyến tính $g(z) = z$)?**
- A. Mạng vẫn giải được bài toán XOR nhưng tốn gấp 10 lần RAM
- B. Toàn bộ 10 tầng sụp đổ thành tương đương đúng 1 bộ phân loại tuyến tính (1 đường thẳng) ✅
- C. Backpropagation không thể tính được đạo hàm
- D. Mạng tự động học nhanh hơn gấp 100 lần
> **Giải thích (1 câu):** Tích của nhiều ma trận tuyến tính vẫn chỉ là một phép biến đổi tuyến tính, nên không thể uốn cong không gian để giải XOR.
