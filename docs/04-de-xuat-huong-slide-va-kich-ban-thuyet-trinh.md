# Đề Xuất Hướng Làm Slide & Kịch Bản Thuyết Trình Song Ca (28 Slides)

> **Môn học:** CS188 (UC Berkeley Spring 2025) — Lectures 20, 21, 22 (Machine Learning 1–2–3)  
> **Nhóm trình bày:** **Tống Phúc Thiện (24120141)** & **Phan Ngọc Thức (24120228)**  
> **Mục tiêu cốt lõi:** Không đọc lại slide lý thuyết khô khan; biến 3 bài giảng *Naive Bayes → Perceptrons & Logistic Regression → Optimization & Neural Networks* thành **một câu chuyện liền mạch có cao trào, có demo sống, có game lớp học** để bạn bè thực sự *hiểu bản chất* ngay tại lớp.

---

## Phần A — Đề Xuất 4 Hướng Làm Slide (Slide-Making Directions)

Trước khi chốt bộ slide cuối cùng, nhóm có thể cân nhắc 4 hướng tiếp cận khác nhau dưới đây. Mỗi hướng có một "linh hồn" riêng:

### Hướng 1 (Khuyên dùng làm Xương Sống): *"Biên Niên Sử Bộ Não Học Máy — Ba Lần Vấp Ngã, Ba Lần Tiến Hóa"* (Hero's Journey 3 Hồi)
- **Ý tưởng trung tâm:** Toàn bộ bài thuyết trình xoay quanh **một nhiệm vụ thực tế duy nhất**: chế tạo **"FIT-Shield AI"** — hệ thống AI bảo vệ sinh viên FIT-HCMUS khỏi tin nhắn/email lừa đảo và phân loại thông báo khẩn.
- **Cấu trúc 3 Hồi:**
  - *Hồi 1 (Lec 20 — Naive Bayes):* Tạo bộ não biết **đếm xác suất**. Thành công bước đầu, nhưng sụp đổ vì "Bẫy Số 0" (gặp từ lạ `"HCMUS"`) và giả định độc lập ngây thơ.
  - *Hồi 2 (Lec 21 — Perceptron & Logistic Regression):* Tiến hóa thành bộ não **vẽ ranh giới tuyến tính & sửa sai trực tiếp**. Mạnh mẽ hơn, nhưng gục ngã trước dữ liệu nhiễu và bài toán **XOR**.
  - *Hồi 3 (Lec 22 — Optimization & Neural Networks):* Tiến hóa tối thượng: **Gradient Descent** (dò đường xuống núi) + **Hidden Layer & Activation phi tuyến** (bẻ cong không gian giải XOR) + **Backpropagation** (truyền tin đổ lỗi bằng Chain Rule).
- **Vì sao hiệu quả:** Mọi công thức toán đều trả lời cho một nỗi đau cụ thể của mô hình trước đó. Người nghe không bao giờ tự hỏi *"Học cái này để làm gì?"*.

### Hướng 2: *"Red Team vs. Blue Team — Kẻ Xây Mô Hình & Kẻ Phá Mô Hình"*
- **Ý tưởng trung tâm:** Biến sân khấu thành cuộc đấu trí đối kháng giữa hai diễn giả:
  - **Thiện (Blue Team — Kỹ sư AI):** Tự hào mang từng mô hình ra giới thiệu và chứng minh nó chạy tốt.
  - **Thức (Red Team — Hacker / Thế giới thực hỗn loạn):** Liên tục tung "ca khó" để đánh sập mô hình của Thiện — ném 1 từ lạ để làm Naive Bayes ra `0`, ném điểm nhiễu làm Perceptron quay cuồng, ném bài toán XOR khiến đường thẳng bó tay — buộc Thiện phải nâng cấp lên kiến trúc tiếp theo.
- **Vì sao hiệu quả:** Tạo năng lượng tung hứng (banter) cực kỳ tự nhiên cho nhóm 2 người, giữ lớp học tỉnh táo suốt 45–73 phút.

### Hướng 3: *"Lớp Học Là Bộ Máy AI Sống"* (Experiential / Game-Driven Deck)
- **Ý tưởng trung tâm:** Slide tối giản hết mức (chỉ hình lớn, câu hỏi ngắn, không chữ đặc), nhường thời lượng cho **4 thí nghiệm trực tiếp với cả lớp**:
  1. Cả lớp thử viết luật `if-else` nhận diện SMS lừa đảo → thất bại.
  2. Cả lớp đóng vai Naive Bayes tính điểm → tự "phát minh" ra Laplace Smoothing (`+k`) khi đụng số `0`.
  3. 4 bạn tình nguyện đứng thành 4 góc bài toán **XOR** với 1 sợi dây thẳng → tự chứng minh 1 đường thẳng bất lực và cần 2 đường thẳng (Hidden Layer).
  4. 1 bạn bịt mắt bước theo độ dốc → trực giác hóa **Learning Rate $\alpha$** và **Backprop Chain Rule**.
- **Vì sao hiệu quả:** "Nghe thì quên, tự tay làm thì nhớ mãi." Sinh viên nhớ bài vì chính họ đã đóng vai neuron và trọng số.

### Hướng 4: *"Interactive Visual Playground"* (Phong cách 3Blue1Brown / Web Slide Deck)
- **Ý tưởng trung tâm:** Thay thế hình vẽ tĩnh bằng **Web Slide Deck HTML5 chạy trực tiếp trên trình duyệt** với 4 mô phỏng tương tác thời gian thực:
  1. Kéo thanh trượt `k` của Laplace Smoothing và gõ thử email có từ lạ `"hcmus"`.
  2. Click đặt điểm xanh/đỏ trên mặt phẳng 2D để xem Perceptron cập nhật vector $w$ từng bước và quay cuồng khi gặp XOR.
  3. Kéo thanh Learning Rate $\alpha$ để xem Gradient Descent đi êm, bò chậm hay "nổ tung" phân kỳ.
  4. Bật/tắt Activation Function (`ReLU` vs `Tuyến tính`) để thấy ranh giới XOR sụp đổ ngay lập tức nếu thiếu phi tuyến, kèm đồ thị Forward/Backward Chain Rule phát sáng.
- **Vì sao hiệu quả:** Công thức trừu tượng biến thành chuyển động trực quan ngay trước mắt người xem.

### Bảng So Sánh 4 Hướng & Công Thức "Hybrid Master Blueprint"

| Tiêu chí | Hướng 1: Hero's Journey 3 Hồi | Hướng 2: Red vs. Blue Team | Hướng 3: Lớp Học AI Sống | Hướng 4: Interactive Web Deck |
| :--- | :--- | :--- | :--- | :--- |
| **Vibe (Không khí)** | Kể chuyện điện ảnh, mạch lạc | Kịch tính, hài hước, đối kháng | Sôi nổi, tương tác vật lý | Hiện đại, trực quan kiểu 3B1B |
| **Công sức chuẩn bị** | Trung bình | Trung bình (cần khớp thoại) | Thấp (đạo cụ tối giản) | Cao (nhưng đã code sẵn!) |
| **Độ cuốn hút lớp học** | Cao (dễ theo dõi từ đầu–cuối) | Rất cao (2 người tung hứng) | Cực cao (cả lớp tham gia) | Rất cao (nhìn là hiểu ngay) |
| **Phù hợp thời lượng** | 45–73 phút | 45–60 phút | 50–73 phút | 45–73 phút |
| **Rủi ro & Cách né** | Dễ dài dòng → cắt gọt ví dụ lặp | Dễ lố hài → giữ nhịp bằng slide | Lớp ngại tương tác → mời xung phong nhanh | Lỗi kỹ thuật → có sẵn `.pptx` dự phòng |

> **Quyết định thiết kế — Hybrid Master Blueprint (Kết hợp cả 4 hướng):**  
> Bộ kit này hợp nhất tinh hoa của cả 4 hướng trên đúng **28 slide đồng bộ 1-1** giữa Web Deck (`presentation/index.html`) và PowerPoint (`presentation/CS188-Sp25-ML123-Thien-Thuc.pptx`):  
> 1. Lấy **Hướng 1 (Hero's Journey — Sứ mệnh FIT-Shield AI)** làm xương sống nội dung 28 slide.  
> 2. Lấy **Hướng 2 (Tung hứng Ping-Pong giữa Thiện & Thức)** làm nhịp đối thoại song ca: **12 slide Thiện + 12 slide Thức + 4 slide Cả hai**, tối đa chỉ **2 slide solo liên tiếp**!  
> 3. Cài **Hướng 3 (4 Mini-Game lớp học + Quiz)** vào các điểm rơi chiến lược.  
> 4. Tích hợp **Hướng 4 (4 Live Demos trong `presentation/index.html`)** kèm đồng hồ bấm giờ `45p / 73p` trực tiếp trên thanh điều khiển.

---

## Phần B — Sườn Xương Sống Câu Chuyện 1 Trang (The Golden Spine)

```text
[Lec 1–19: Thế Giới Có Sẵn Luật]
  Search, CSP, MDP, RL, Bayes' Nets → Ta ĐÃ BIẾT mô hình/luật chuyển trạng thái.
       │
       ▼  ⚡ CLIFFHANGER 1: "Ai viết nổi 10 triệu luật if-else cho SMS lừa đảo & chữ viết tay?"
       │
[HỒI 1 — Lec 20: NAIVE BAYES (Nhà Thống Kê Ngây Thơ)]
  • Học bằng cách ĐẾM dữ liệu (MLE): P(Y | X_1...X_n) ∝ P(Y) ∏ P(X_i | Y).
  • Chiến thắng: Phân loại Spam cực nhanh với Bag-of-Words.
       │
       ▼  💥 CÚ VẤP NGÃ 1: Gặp 1 từ lạ ("HCMUS") → P = 0 kéo cả tích về 0! (Giải cứu tạm bằng Laplace +k).
       │                    Nhưng sâu xa hơn: Giả định các từ ĐỘC LẬP là quá ngây thơ,
       │                    và ta phải đoán xác suất mọi từ thay vì học thẳng ranh giới!
       │
[HỒI 2 — Lec 21: PERCEPTRON & LOGISTIC REGRESSION (Kẻ Vẽ Ranh Giới)]
  • Chuyển từ Generative (đoán dữ liệu) → Discriminative (vẽ thẳng mặt phẳng w·f(x) + b = 0).
  • Học bằng SỬA SAI: w ← w + y* f(x) (Binary) và Multiclass Perceptron.
  • Nâng cấp xác suất: Sigmoid / Softmax + Maximum Likelihood (Logistic Regression).
       │
       ▼  💥 CÚ VẤP NGÃ 2: Dữ liệu nhiễu → Perceptron quay cuồng không hội tụ!
       │                    Gặp bài toán XOR → 1 đường thẳng BẤT LỰC hoàn toàn!
       │                    Và tìm w tối ưu cho Logistic Regression cần biết "đi hướng nào"?
       │
[HỒI 3 — Lec 22: OPTIMIZATION & NEURAL NETWORKS (Bộ Não Tiến Hóa)]
  • Động cơ tìm trọng số: Gradient Ascent / Descent (bước theo độ dốc -α∇L) + SGD / Mini-Batch.
  • Bẻ cong không gian giải XOR: Xếp nhiều tầng (Hidden Layer) + Activation phi tuyến (ReLU/Sigmoid)
    → Tự học đặc trưng (Feature Learning) + Universal Function Approximation Theorem.
  • Huấn luyện cả triệu trọng số: Backpropagation = Chain Rule truyền gradient ngược từ Loss về đầu vào!
```

### 3 "Cầu Nối Cliffhanger" Bắt Buộc Phải Nhấn Mạnh Khi Nói
1. **Cầu nối 0 → 1 (Lec 1–19 → Lec 20):** *"Từ đầu kỳ đến giờ (Search, CSP, MDP), chúng ta luôn được thầy cho sẵn bản đồ hoặc luật chơi. Nhưng ngoài đời, không ai đưa cho bạn công thức thế nào là một tin nhắn lừa đảo — máy phải tự nhìn dữ liệu để học!"*
2. **Cầu nối 1 → 2 (Lec 20 → Lec 21):** *"Naive Bayes sửa được 'Bẫy số 0' nhờ Laplace `+k`, nhưng nó vẫn làm việc vòng vo: cố mô tả cả thế giới chỉ để trả lời câu hỏi Có/Không. Sao ta không dạy máy vẽ thẳng một đường ranh giới và cứ sai đâu sửa đó?"*
3. **Cầu nối 2 → 3 (Lec 21 → Lec 22):** *"Đường thẳng của Perceptron quá cứng nhắc — chỉ cần bài toán XOR đơn giản là gãy cánh. Muốn uốn cong không gian và tự động tìm ra đặc trưng ẩn, ta phải nối nhiều nơ-ron thành mạng sâu và dùng Gradient Descent + Backprop để dạy nó!"*

---

## Phần C — Bản Thiết Kế 28 Slide Đồng Bộ 1-1 & Kịch Bản Song Ca Ping-Pong

### Phân Vai Tổng Thể (Ping-Pong Co-Teaching — Chuẩn 12 Thiện / 12 Thức / 4 Cả Hai)
- **Tống Phúc Thiện (24120141) — 12 slide solo:** Dẫn nhập bước ngoặt CS188, mô hình Naive Bayes, Overfitting/Validation, thuật toán Binary/Multiclass Perceptron, Sigmoid & Softmax/MLE, Gradient Descent lý thuyết, MLP & Universal Approximation, và Demo 4B Backprop Chain Rule.
- **Phan Ngọc Thức (24120228) — 12 slide solo:** Lộ trình 3 Hồi, Bag-of-Words + Game 2 Bẫy Số 0, Demo 1 Laplace `k`, Hình học Linear Classifier + Demo 2 & Game 3 Dây XOR, Ba căn bệnh Perceptron, Game 4 Bịt mắt dò $\alpha$ + Demo 3, Sức mạnh Phi tuyến, Demo 4A XOR Live, và Autodiff/AlexNet.
- **Cả hai (Thiện & Thức) — 4 slide:** Slide 1 (Mở màn), Slide 10 (Quiz Hồi 1), Slide 18 (Quiz Hồi 2), Slide 28 (Tổng kết & Q&A).
- **Kỷ luật chuyển mic:** Không ai nói quá **2 slide solo liên tiếp**; mỗi lần đổi người đều có câu chốt chuyển mic rõ ràng (`👉 Chuyền mic cho Thức / Thiện`).

### Bảng Thời Lượng Dual-Track (45 Phút Chuẩn vs. 73 Phút Đầy Đủ)

| Chặng | Slide | Nội dung chính | Bản 45 phút (Chuẩn) | Bản 73 phút (Đầy đủ) |
| :--- | :--- | :--- | :--- | :--- |
| **Mở đầu** | 1 – 3 | Title + Bước ngoặt CS188 (Game 1) + Lộ trình 3 Hồi | `00:00 – 04:30` (4.5p) | `00:00 – 07:00` (7p) |
| **Hồi 1: Lec 20** | 4 – 10 | Naive Bayes + Bag-of-Words + Game 2 + Demo 1 (`k`) + Quiz 1 | `04:30 – 15:30` (11p) | `07:00 – 25:00` (18p) |
| **Hồi 2: Lec 21** | 11 – 18 | Linear Classifier + Perceptron + Demo 2 + Game 3 (XOR) + Sigmoid/Softmax + Quiz 2 | `15:30 – 28:30` (13p) | `25:00 – 45:30` (20.5p) |
| **Hồi 3: Lec 22** | 19 – 27 | Gradient Descent + Game 4 ($\alpha$) + Demo 3 + MLP + Demo 4A/4B + Autodiff | `28:30 – 43:30` (15p) | `45:30 – 69:30` (24p) |
| **Tổng kết** | 28 | Bảng Vàng Tổng Kết 3 Hồi & Q&A | `43:30 – 45:00` (1.5p) | `69:30 – 73:00` (3.5p) |
| **Tổng cộng** | **28 slides** | **12 Thiện + 12 Thức + 4 Cả hai** | **45:00** | **73:00** |

---

### Kịch Bản Chi Tiết Từng Slide (Slide 1 → Slide 28)

#### MỞ ĐẦU: HÀNH TRÌNH BẮT ĐẦU (Slides 1–3)

- **[Slide 1: Hành Trình Dạy Máy Biết Học]**
  - **Presenter:** **Thiện & Thức** | **Timing:** `⏱ 45p: 00:00–01:30 | 73p: 00:00–02:00`
  - **On-Slide Visual & Text:** Nền Navy-Gold, 2 thẻ diễn giả (*Tống Phúc Thiện - 24120141* & *Phan Ngọc Thức - 24120228*, đều ghi *"Thay phiên cả 3 Hồi"*). Text: *"Từ Nhà Thống Kê Ngây Thơ Đến Bộ Não Nơ-ron (CS188 Sp25 • Lec 20–22)"*.
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Chào thầy/cô và các bạn! Mình là Thiện, cùng với Thức, hôm nay tụi mình sẽ không đọc lại lý thuyết khô khan của 3 bài giảng cuối CS188. Thay vào đó, cả lớp sẽ cùng theo dõi một câu chuyện tiến hóa: làm sao dạy cỗ máy từ chỗ mù tịt trở thành một bộ não nơ-ron."
    - *Thức:* "Và tụi mình đặt ra một nhiệm vụ chung: xây dựng **FIT-Shield AI** — trợ lý lọc tin nhắn lừa đảo và phân loại thông báo cho sinh viên FIT-HCMUS. Thiện mở màn xem trước đây máy móc làm việc thế nào nhé! 👉 *Chuyền mic cho Thiện.*"

- **[Slide 2: Bước Ngoặt Lịch Sử Trong CS188 (+ Game 1 If-Else)]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 01:30–03:00 | 73p: 02:00–05:00`
  - **On-Slide Visual & Text:** Sơ đồ 2 cột: Trái (`Lec 1–19: Đã có sẵn mô hình/luật`) → Phải (`Lec 20–22: Tự học mô hình từ dữ liệu`).
  - **Live Demo / Game Trigger:** **GAME 1 (If-Else Bất Khả Thi)** — Hỏi nhanh lớp 1–2 từ khóa `if` chặn spam rồi tung biến thể `"tr.úng th.ưởng"` để chứng minh luật cứng thất bại.
  - **Spoken Script + Transition:**
    - *Thiện:* "Từ Lecture 1 đến 19 (Search, CSP, MDP), đề bài luôn cho sẵn bản đồ hoặc luật chơi. Nhưng sang Lecture 20, Machine Learning đảo ngược cuộc chơi: ta chỉ có dữ liệu thô. Thử chơi nhanh Game 1: nếu lớp mình viết `if` bắt chữ `'trúng thưởng'`, kẻ gian chỉ cần chèn một dấu chấm `'tr.úng th.ưởng'` là bộ luật sập ngay! Vậy ta cần máy tự học. Thức vẽ bản đồ hành trình giúp mình nào! 👉 *Chuyền mic cho Thức.*"

- **[Slide 3: Lộ Trình 3 Hồi Kịch Tính]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 03:00–04:30 | 73p: 05:00–07:00`
  - **On-Slide Visual & Text:** 3 thẻ lộ trình: `Hồi 1: Naïve Bayes (Đếm)` → `Hồi 2: Perceptron (Vẽ đường thẳng)` → `Hồi 3: Neural Nets (Uốn cong không gian)`.
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thức:* "Đây là 3 bậc tiến hóa của FIT-Shield AI. Điểm hay nhất của CS188 là mỗi mô hình mới sinh ra đúng vào lúc mô hình cũ gục ngã! Ta bước ngay vào **Hồi 1: Naïve Bayes** cùng Thiện! 👉 *Chuyền mic cho Thiện.*"

---

#### HỒI 1: NAÏVE BAYES — LEC 20 (Slides 4–10)

- **[Slide 4: Bài Toán Phân Loại & Mô Hình Sinh]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 04:30–06:00 | 73p: 07:00–09:30`
  - **On-Slide Visual & Text:** Sơ đồ Input $x \to$ Model $\to y \in \{\text{Spam}, \text{Ham}\}$ + tư duy Generative ($Y$ sinh ra $X_i$).
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Bài toán cốt lõi là **Classification**: nhận đầu vào $x$, gán nhãn $y$. Với tư duy **Model-Based (Generative)**, ta giả sử chính nhãn $Y$ (Spam hay Ham) là nguyên nhân sinh ra các đặc trưng $X_1 \dots X_n$."

- **[Slide 5: Giả Định "Ngây Thơ" & Suy Luận 3 Bước]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 06:00–07:30 | 73p: 09:30–12:00`
  - **On-Slide Visual & Text:** Bayes' Net hình sao ($Y$ trỏ xuống $X_1\dots X_n$) + $P(Y \mid X_1\dots X_n) \propto P(Y)\prod_i P(X_i \mid Y)$. Text: *"Giảm tham số từ $O(2^n)$ xuống $O(n)$."*
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Để tránh bùng nổ tham số theo cấp số nhân, Naïve Bayes giả định ngây thơ rằng: **khi đã biết nhãn $Y$, mọi đặc trưng $X_i$ độc lập có điều kiện với nhau**. Nhờ vậy ta chỉ cần nhân các xác suất riêng lẻ. Áp dụng lên văn bản thế nào, Thức giải thích giúp lớp nhé! 👉 *Chuyền mic cho Thức.*"

- **[Slide 6: Bag-of-Words: Khi Naïve Bayes Đọc Email]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 07:30–09:00 | 73p: 12:00–14:30`
  - **On-Slide Visual & Text:** Túi chữ (`free`, `money`, `hoc`, `hcmus`) + công thức $P_{\text{MLE}}(w \mid y) = \frac{c(w, y)}{N_y}$.
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thức:* "Với **Bag-of-Words**, máy coi email là một túi các từ $W_i$ độc lập, rồi 'học' bằng cách **đếm** tần suất (MLE): từ `'free'` xuất hiện bao nhiêu lần trong Spam chia cho tổng số từ của Spam. Nghe rất mượt, nhưng để xem bộ não đếm này có bị lừa không nhé!"

- **[Slide 7: Huấn Luyện, Kiểm Thử & Bóng Ma Overfitting (+ Game 2 Bẫy Số 0)]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 09:00–10:30 | 73p: 14:30–17:30`
  - **On-Slide Visual & Text:** Thanh chia `Train | Held-Out (Validation) | Test` + biểu đồ Overfitting.
  - **Live Demo / Game Trigger:** **GAME 2 (Cú Lừa Số 0)** — Lớp tính nhẩm `"Free hoc bong HCMUS"` → từ `"HCMUS"` chưa từng thấy trong Spam có $P=0$, kéo cả tích về `0`!
  - **Spoken Script + Transition:**
    - *Thức:* "Chơi nhanh **Game 2**: tin nhắn `'Free hoc bong HCMUS'` có từ `'Free'` rất đáng ngờ, nhưng `'HCMUS'` chưa từng có trong tập Spam nên $P=0$ → nhân cả câu ra **0**! Đây vừa là lỗi học vẹt (**Overfitting** vào tập Train), vừa là **Zero-Probability Trap**. Lớp mình sửa bằng cách nào? Cộng thêm một số $k$! Thiện chốt công thức cứu tinh đi! 👉 *Chuyền mic cho Thiện.*"

- **[Slide 8: Cứu Tinh Laplace Smoothing]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 10:30–12:00 | 73p: 17:30–20:00`
  - **On-Slide Visual & Text:** Công thức chuẩn CS188: $P_{\text{LAP},k}(x \mid y) = \frac{c(x, y) + k}{N_y + k|X|}$. Text: *"Giả vờ thấy mỗi kết quả thêm $k$ lần — Tune $k$ trên Held-Out!"*
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Chính xác! **Laplace Smoothing** cộng thêm $k$ vào tử và $k|X|$ vào mẫu (với $|X|$ là kích thước miền giá trị / từ vựng). Và nhớ: $k$ là siêu tham số phải tinh chỉnh trên tập **Held-Out (Validation)**, tuyệt đối không nhìn lén Test. Thức kéo thanh trượt cho lớp xem tận mắt nào! 👉 *Chuyền mic cho Thức.*"

- **[Slide 9: Demo 1: Bộ Lọc Spam Naïve Bayes & Laplace Smoothing (k)]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 12:00–14:00 | 73p: 20:00–23:00`
  - **On-Slide Visual & Text:** **DEMO LIVE #1** nhúng trực tiếp trong slide (input email có `"hcmus"`, slider $k \in [0, 5]$, bảng xác suất từng từ).
  - **Live Demo / Game Trigger:** **DEMO 1** — Bấm `k = 0` thấy tích Spam sụp về `0.0000`, kéo lên `k = 1` thấy dự đoán hồi sinh ngay lập tức.
  - **Spoken Script + Transition:**
    - *Thức:* "Nhìn màn hình Demo 1: khi $k=0$, một chữ `'hcmus'` kéo xác suất Spam về `0.0000`. Chỉ cần kéo $k=1$, bộ lọc FIT-Shield hồi sinh ngay! Trước khi qua Hồi 2, hai đứa mình kiểm tra nhanh lớp mình với Quiz Hồi 1 nhé!"

- **[Slide 10: Giới Hạn Của Nhà Thống Kê & Câu Hỏi Lớp Học (Quiz Hồi 1)]**
  - **Presenter:** **Thiện & Thức** | **Timing:** `⏱ 45p: 14:00–15:30 | 73p: 23:00–25:00`
  - **On-Slide Visual & Text:** Cliffhanger 1 → 2 (`Generative` vs `Discriminative`) + Nút bật Quiz Hồi 1.
  - **Live Demo / Game Trigger:** **Quiz Popup (Hồi 1)** — 2 câu hỏi nhanh về Giả định Naive & Bẫy số 0.
  - **Spoken Script + Transition:**
    - *Thức:* "Chơi nhanh 2 câu Quiz Hồi 1 nào cả lớp!" *(chốt đáp án)*. "Nhưng dù có Laplace, Naïve Bayes vẫn làm việc vòng vo: cố mô tả phân phối mọi từ thay vì học thẳng ranh giới phân loại."
    - *Thiện:* "Đúng vậy! Vậy ở **Hồi 2**, ta bỏ phép đếm vòng vo, dạy máy vẽ thẳng lằn ranh quyết định! 👉 *Thiện bắt đầu Hồi 2.*"

---

#### HỒI 2: PERCEPTRON & LOGISTIC REGRESSION — LEC 21 (Slides 11–18)

- **[Slide 11: Bước Ngoặt Discriminative: Vẽ Ranh Giới Quyết Định]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 15:30–17:00 | 73p: 25:00–27:30`
  - **On-Slide Visual & Text:** Mặt phẳng 2D chia đôi bởi $w \cdot f(x) + b = 0$, vector pháp tuyến $w$ chỉ hướng `+1`.
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Chào mừng đến **Linear Classifier**! Mỗi đặc trưng có một trọng số $w_i$. Về hình học, $w \cdot f(x) + b = 0$ là một siêu phẳng cắt không gian làm hai nửa: dương thì đoán `+1`, âm thì đoán `-1`."

- **[Slide 12: Thuật Toán Binary Perceptron: Học Từ Sai Lầm]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 17:00–18:30 | 73p: 27:30–30:00`
  - **On-Slide Visual & Text:** Khởi tạo $w = 0$; đoán đúng giữ nguyên; đoán sai cập nhật $w \leftarrow w + y^* f(x)$.
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Quy tắc học của **Binary Perceptron** cực kỳ trực diện: đúng thì thôi, sai thì xoay vector $w$ bằng cách cộng $y^* f(x)$. Còn nếu có nhiều hơn 2 lớp thì sao? Thức giải thích Multiclass giúp mình nhé! 👉 *Chuyền mic cho Thức.*"

- **[Slide 13: Multiclass Perceptron: Cuộc Đua Điểm Số Giữa Các Lớp]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 18:30–20:00 | 73p: 30:00–32:30`
  - **On-Slide Visual & Text:** Mỗi lớp có 1 vector $w_y$. Khi đoán nhầm $y$ thay vì $y^*$: $w_{y^*} \leftarrow w_{y^*} + f(x)$ và $w_y \leftarrow w_y - f(x)$.
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thức:* "Khi phân loại nhiều nhãn (Spam / Quảng cáo / Học vụ), mỗi lớp giữ một vector $w_y$, ai điểm cao nhất thì thắng. Nếu đoán nhầm lớp $y$, ta thưởng cho lớp đúng $w_{y^*}$ cộng thêm $f(x)$ và phạt lớp đoán nhầm $w_y$ trừ đi $f(x)$. Giờ xem nó xoay trực tiếp trên Demo 2 và thử thách sợi dây XOR!"

- **[Slide 14: Demo 2: Huấn Luyện Perceptron 2D Từng Bước (+ Game 3 Dây XOR)]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 20:00–22:30 | 73p: 32:30–37:30`
  - **On-Slide Visual & Text:** **DEMO LIVE #2** (`[-5, 5]×[-5, 5]`, preset `Tách Tuyến Tính`, `Dữ Liệu Nhiễu`, `XOR`).
  - **Live Demo / Game Trigger:** **DEMO 2** (chạy hội tụ rồi bật `Dữ Liệu Nhiễu` thấy đường thẳng quay cuồng) + **GAME 3 (Sợi Dây XOR)** (4 bạn đứng góc XOR, 1 sợi dây thẳng bất lực!).
  - **Spoken Script + Transition:**
    - *Thức:* "Trên Demo 2, dữ liệu tách tuyến tính thì hội tụ rất đẹp; nhưng bấm `Dữ Liệu Nhiễu` là đường thẳng quay cuồng mãi không dừng! Còn tệ hơn nữa — mời 4 bạn lên chơi **Game 3: Sợi Dây XOR**! Thiện cầm giúp mình một đầu dây: làm sao căng **1 sợi dây thẳng** tách 2 bạn `+1` khỏi 2 bạn `-1`? Bất khả thi! Thiện tổng kết 3 căn bệnh của Perceptron đi! 👉 *Chuyền mic cho Thiện.*"

- **[Slide 15: Ba Căn Bệnh Chí Mạng Của Perceptron]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 22:30–24:00 | 73p: 37:30–39:30`
  - **On-Slide Visual & Text:** 3 bệnh: `1. Quay cuồng khi nhiễu (Non-separable)` | `2. Tự tin thái quá (Chỉ ra ±1 cứng)` | `3. Bất lực trước phi tuyến (XOR)`.
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Ba căn bệnh đó tóm gọn giới hạn của Perceptron: nhiễu là dao động, không cho biết độ tự tin xác suất, và bất lực trước XOR. Ta chữa ngay bệnh 1 và 2 bằng đường cong mượt mà!"

- **[Slide 16: Cứu Tinh Xác Suất: Sigmoid & Logistic Regression]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 24:00–25:30 | 73p: 39:30–41:30`
  - **On-Slide Visual & Text:** Đường cong $\sigma(z) = \frac{1}{1 + e^{-z}} \in (0, 1)$. Text: *"Biến điểm số thô $z = w \cdot f(x)$ thành xác suất mượt mà!"*
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Thay hàm bước nhảy cứng bằng hàm **Sigmoid**, mọi điểm số $z$ đều được nén mượt mà vào $(0, 1)$, giúp mô hình biết nói 'Tôi chắc 85% đây là Spam'. Còn mở rộng ra nhiều lớp thì sao, Thức tiếp tục nhé! 👉 *Chuyền mic cho Thức.*"

- **[Slide 17: Mở Rộng Đa Lớp: Softmax & Maximum Likelihood]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 25:30–27:00 | 73p: 41:30–43:30`
  - **On-Slide Visual & Text:** Công thức $P(y \mid x; w) = \frac{e^{w_y \cdot f(x)}}{\sum_{y'} e^{w_{y'} \cdot f(x)}}$ + mục tiêu $\max_w \sum \log P(y^{(i)} \mid x^{(i)}; w)$.
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thức:* "Với $K$ lớp, Sigmoid tổng quát hóa thành **Softmax** biến mọi điểm số thành phân phối xác suất tổng bằng 1. Và ta chọn $w$ bằng **Maximum Likelihood (MLE)**. Giờ tụi mình kiểm tra nhanh Hồi 2 trước khi sang Hồi 3 nhé!"

- **[Slide 18: Từ Đường Thẳng Đến Tối Ưu Hóa Liên Tục (Quiz Hồi 2)]**
  - **Presenter:** **Thiện & Thức** | **Timing:** `⏱ 45p: 27:00–28:30 | 73p: 43:30–45:30`
  - **On-Slide Visual & Text:** Cliffhanger 2 → 3 (*"Làm sao tìm $w$ tối ưu & giải XOR?"*) + Nút Quiz Hồi 2.
  - **Live Demo / Game Trigger:** **Quiz Popup (Hồi 2)** — 2 câu về Perceptron update & Non-separable.
  - **Spoken Script + Transition:**
    - *Thức:* "Làm nhanh 2 câu Quiz Hồi 2 nào!" *(chốt đáp án)*. "Có hàm mục tiêu mượt mà rồi, nhưng làm sao dò đường tìm $w$ tối ưu?"
    - *Thiện:* "Và làm sao giải lời nguyền XOR? Mời cả lớp bước vào **Hồi 3: Optimization & Neural Networks**! 👉 *Thiện mở đầu Hồi 3.*"

---

#### HỒI 3: OPTIMIZATION & NEURAL NETWORKS — LEC 22 (Slides 19–27)

- **[Slide 19: La Bàn Xuống Núi: Gradient Descent]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 28:30–30:00 | 73p: 45:30–48:00`
  - **On-Slide Visual & Text:** Đường cong Loss $L(w)$, khai triển Taylor bậc 1, công thức $w \leftarrow w - \alpha \nabla_w L(w)$ (hoặc $+\alpha\nabla\ell$ cho Ascent).
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Nhờ khai triển Taylor bậc nhất, vector đạo hàm **Gradient** $\nabla L(w)$ luôn chỉ hướng dốc nhất. Muốn xuống đáy hàm lỗi Loss, ta chỉ việc bước ngược hướng Gradient một bước cỡ $\alpha$. Nhưng chọn $\alpha$ thế nào mới khó — Thức cho lớp chơi thử đi! 👉 *Chuyền mic cho Thức.*"

- **[Slide 20: Nghệ Thuật Chọn Learning Rate ($\alpha$) & Mini-Batch SGD (+ Game 4)]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 30:00–31:30 | 73p: 48:00–51:00`
  - **On-Slide Visual & Text:** So sánh Batch / SGD / Mini-Batch + 3 kịch bản $\alpha$ (quá nhỏ, chuẩn, quá lớn).
  - **Live Demo / Game Trigger:** **GAME 4 (Bịt Mắt Xuống Đồi $\alpha$)** — 1 bạn nhắm mắt bước về tờ giấy `ĐÁY LOSS` theo bước nhỏ (`0.05`) vs bước sải quá lớn (`10`).
  - **Spoken Script + Transition:**
    - *Thức:* "Trong **Game 4**, bạn thấy ngay: $\alpha$ nhỏ quá thì bò mãi không tới đáy Loss, còn $\alpha$ to quá thì bước hụt văng luôn sang vách đối diện! Và thực tế trên dữ liệu lớn, ta dùng **Mini-Batch SGD** để vừa nhanh vừa êm. Xem trực tiếp trên Demo 3 nhé!"

- **[Slide 21: Demo 3: Mô Phỏng Gradient Descent & Learning Rate ($\alpha$)]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 31:30–33:30 | 73p: 51:00–54:00`
  - **On-Slide Visual & Text:** **DEMO LIVE #3** (Curve Convex/Non-Convex, slider $\alpha$, preset `Quá nhỏ 0.02`, `Chuẩn đẹp 0.18`, `Nổ phân kỳ 1.05`).
  - **Live Demo / Game Trigger:** **DEMO 3** — Bấm chạy cả 3 preset $\alpha$ để lớp thấy viên bi bò, lăn êm về đáy, rồi văng nổ tung!
  - **Spoken Script + Transition:**
    - *Thức:* "Nhìn Demo 3: $\alpha=0.18$ lăn êm ru về đáy, còn $\alpha=1.05$ nổ phân kỳ ngay lập tức! Ta đã có động cơ tối ưu rồi, giờ Thiện nâng cấp kiến trúc để phá lời nguyền XOR đi! 👉 *Chuyền mic cho Thiện.*"

- **[Slide 22: Từ Hồi Quy Logistic Đến Mạng Nơ-ron Sâu]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 33:30–35:00 | 73p: 54:00–56:30`
  - **On-Slide Visual & Text:** Sơ đồ 1-layer Logistic Regression → 2-layer MLP có Hidden Layer $h_1, h_2$. Text: *"Deep Neural Net = Tự học luôn đặc trưng!"*
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Nếu Logistic Regression chỉ có 1 lớp thì **Neural Network** xếp thêm **Hidden Layer** ở giữa. Các nơ-ron ẩn này tự động biến đổi dữ liệu đầu vào thành các đặc trưng mới — máy không còn đợi con người cắt đặc trưng giúp nữa!"

- **[Slide 23: Định Lý Xấp Xỉ Vạn Năng (Universal Approximation)]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 35:00–36:30 | 73p: 56:30–59:00`
  - **On-Slide Visual & Text:** Cybenko (1989) & Hornik (1991): *"Mạng 2 tầng đủ rộng với activation phi tuyến có thể xấp xỉ bất kỳ hàm liên tục nào."*
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thiện:* "Và **Định lý Xấp xỉ Vạn năng** đảm bảo rằng chỉ cần một mạng 2 lớp đủ rộng, nó có thể xấp xỉ mọi hàm liên tục bất kỳ! Nhưng có một điều kiện sống còn về hàm kích hoạt — Thức chứng minh cho lớp xem nếu bỏ nó thì sao nhé! 👉 *Chuyền mic cho Thức.*"

- **[Slide 24: Sức Mạnh Phi Tuyến: Tại Sao Phải Có Activation?]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 36:30–38:00 | 73p: 59:00–61:00`
  - **On-Slide Visual & Text:** Đồ thị `ReLU`, `Sigmoid`, `Tanh` + chứng minh $W_2(W_1 x) = (W_2 W_1) x$. Text: *"Thiếu Activation phi tuyến → 100 tầng vẫn sụp về 1 đường thẳng!"*
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thức:* "Nếu không có hàm Activation phi tuyến (`ReLU`, `Sigmoid`, `Tanh`), phép nhân 100 ma trận liên tiếp vẫn rút gọn thành đúng 1 ma trận $W_{\text{gộp}}$ — tức là quay về đúng 1 đường thẳng! Xem Demo 4A để thấy điều đó xảy ra ngay trước mắt!"

- **[Slide 25: Demo 4A: Mạng Nơ-ron 2 Tầng Giải XOR & Phép Bẻ Cong Không Gian]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 38:00–40:00 | 73p: 61:00–64:00`
  - **On-Slide Visual & Text:** **DEMO LIVE #4A** (Heatmap XOR + Không gian ẩn $(h_1, h_2)$ + nút chọn `[ReLU | Sigmoid | Tanh | Tuyến tính]`).
  - **Live Demo / Game Trigger:** **DEMO 4A** — Train XOR bằng `ReLU` tách hoàn hảo 4 góc, sau đó bấm `Tuyến tính` → ranh giới sụp về 1 đường thẳng thất bại ngay lập tức!
  - **Spoken Script + Transition:**
    - *Thức:* "Với `ReLU`, mạng 2 tầng bẻ cong không gian ẩn $(h_1, h_2)$ tách ngọt 4 điểm XOR. Giờ mình bấm chuyển sang `Tuyến tính`: bùm, sụp ngay về 1 đường thẳng! Nhưng mạng có nhiều tầng như vậy, làm sao tính đạo hàm cho từng trọng số? Thiện giải mã Backprop nào! 👉 *Chuyền mic cho Thiện.*"

- **[Slide 26: Demo 4B: Đồ Thị Tính Toán & Lan Truyền Ngược (Backprop)]**
  - **Presenter:** **Thiện** | **Timing:** `⏱ 45p: 40:00–42:00 | 73p: 64:00–67:30`
  - **On-Slide Visual & Text:** **DEMO LIVE #4B** (Computation Graph có nút `Forward ->` xanh & `<- Backward Chain Rule` đỏ, chỉnh được $x, w, b, y^*$).
  - **Live Demo / Game Trigger:** **DEMO 4B** — Bấm `Forward ->` cho giá trị xanh chạy tới Loss, bấm `<- Backward` cho gradient đỏ truyền ngược về từng trọng số.
  - **Spoken Script + Transition:**
    - *Thiện:* "**Backpropagation** chính là **Chain Rule** chạy ngược trên đồ thị tính toán: lượt **Forward** tính đầu ra và Loss, lượt **Backward** nhân dồn đạo hàm cục bộ từ phải sang trái để biết mỗi trọng số $w$ 'góp lỗi' bao nhiêu. Ngày nay framework tự động hóa hết việc này ra sao, Thức chốt thực tế giúp mình nhé! 👉 *Chuyền mic cho Thức.*"

- **[Slide 27: Automatic Differentiation & Cuộc Cách Mạng Deep Learning]**
  - **Presenter:** **Thức** | **Timing:** `⏱ 45p: 42:00–43:30 | 73p: 67:30–69:30`
  - **On-Slide Visual & Text:** PyTorch / TensorFlow Autodiff + đối chiếu Manual Feature (`HoG`) vs Learned Features (`AlexNet` giảm lỗi ImageNet).
  - **Live Demo / Game Trigger:** Không.
  - **Spoken Script + Transition:**
    - *Thức:* "Với PyTorch hay TensorFlow, bạn chỉ cần viết hàm Forward, hệ thống tự dựng đồ thị và chạy Backprop. Nhờ vậy AI thoát khỏi thời kỳ cắt đặc trưng thủ công như HoG để tự học từ cạnh, hình khối đến vật thể, tạo cú nhảy vọt ImageNet! Giờ hai đứa mình tổng kết lại toàn bộ hành trình nhé! 👉 *Chuyền mic cho cả hai.*"

---

#### TỔNG KẾT HÀNH TRÌNH (Slide 28)

- **[Slide 28: Bảng Vàng Tổng Kết 3 Hồi & Hỏi Đáp (Q&A)]**
  - **Presenter:** **Thiện & Thức** | **Timing:** `⏱ 45p: 43:30–45:00 | 73p: 69:30–73:00`
  - **On-Slide Visual & Text:** Bảng so sánh 3 Hồi (`Naïve Bayes` | `Perceptron & Logistic` | `Neural Networks`) + Quiz cuối giờ + tên **Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228)**.
  - **Live Demo / Game Trigger:** **Quiz Tổng Kết** (nếu còn thời gian ở bản 73p) + Q&A.
  - **Spoken Script + Transition:**
    - *Thiện:* "Nhìn lại 3 hồi: **Xác suất** cho ta Naïve Bayes (nhanh, gọn cho văn bản); **Hình học** cho ta Perceptron & Logistic Regression (tách tuyến tính rõ ràng); **Giải tích Tối ưu** cho ta Neural Networks (tự học đặc trưng giải bài toán phi tuyến)."
    - *Thức:* "Cảm ơn thầy/cô và các bạn đã đồng hành cùng tụi mình trong hành trình xây dựng FIT-Shield AI. Mời cả lớp đặt câu hỏi — hoặc thử 'hack' lại một trong 4 demo vừa rồi nhé!"
