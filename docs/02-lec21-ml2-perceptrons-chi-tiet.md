# Lecture 21 (ML II): Perceptrons & Logistic Regression — Tài liệu Chuyên sâu

> **Môn học:** UC Berkeley CS188 — Introduction to Artificial Intelligence (Spring 2025)  
> **Giảng viên:** Oliver Grillmeyer (dựa trên bộ slide gốc của Dan Klein & Pieter Abbeel)  
> **Nhóm thuyết trình:** Tống Phúc Thiện (`24120141`) & Phan Ngọc Thức (`24120228`)  
> **Nguồn đối chiếu chính thức:** `cs188-sp25-lec21.pdf` (30 slides), `cs188-sp25-disc10-regular.pdf` & `sols.pdf`, CS188 Textbook Ch. 9.3–9.4.

---

## 1. Lộ trình từng Slide của `cs188-sp25-lec21.pdf` (30 Slides)

Trong học kỳ Spring 2025, Lecture 21 có tiêu đề **"Perceptrons and Logistic Regression"**. Khác với một số học kỳ cũ tách riêng hai bài, Oliver Grillmeyer gộp phần cốt lõi của Perceptron (Slides 1–18) và phần chuyển tiếp sang Logistic Regression + Tối ưu hóa (Slides 19–30) thành một mạch logic liên tục: *từ phân loại tuyến tính dựa trên lỗi sang phân loại xác suất bằng cực đại hóa hợp lý (MLE)*.

| Nhóm Slide | Tiêu đề Slide | Nội dung trọng tâm |
| :--- | :--- | :--- |
| **1–2** | *Perceptrons and Logistic Regression / Announcements* | Giới thiệu chủ đề, thông báo Project 4 & HW8. |
| **3–4** | *Linear Classifiers / Feature Vectors* | Biểu diễn dữ liệu (Email Spam, chữ số viết tay) thành vector đặc trưng $f(x)$. |
| **5–7** | *Some (Simplified) Biology / Linear Classifiers / Weights* | Cảm hứng từ nơ-ron sinh học; hàm kích hoạt $w \cdot f(x)$ và ý nghĩa trọng số $w$. |
| **8–9** | *Decision Rules / Binary Decision Rule* | Diễn giải hình học: siêu phẳng $w \cdot f(x) = 0$, vai trò của `BIAS` ($-3$ trong ví dụ Spam/Ham). |
| **10–13** | *Weight Updates / Learning: Binary Perceptron / Examples* | Thuật toán Binary Perceptron: khởi tạo $w=0$, giữ nguyên khi đúng, cộng/trừ $f(x)$ khi sai; minh họa trường hợp khả phân. |
| **14–16** | *Multiclass Decision Rule / Learning / Example* | Mở rộng đa lớp với vector $w_y$ cho mỗi lớp, $\arg\max_y w_y \cdot f(x)$; ví dụ 3 lớp (*Sports, Politics, Tech*). |
| **17–18** | *Properties of Perceptrons / Problems with the Perceptron* | Tính khả phân, định lý hội tụ, giới hạn số lỗi (Mistake Bound); 3 vấn đề lớn: nhiễu/thrashing, biên kém, overtraining. |
| **19–21** | *Improving the Perceptron / Non-Separable Case* | So sánh quyết định tất định (Deterministic) và quyết định xác suất (Probabilistic) khi dữ liệu không tách được. |
| **22–23** | *How to get probabilistic decisions? / Best w?* | Hàm **Sigmoid** $\phi(z) = \frac{1}{1+e^{-z}}$ và **Logistic Regression** qua Maximum Likelihood Estimation (MLE). |
| **24–25** | *Separable Case: Deterministic vs Probabilistic* | Ngay cả khi dữ liệu tách được, Logistic Regression vẫn chọn biên có độ tự tin rõ ràng thay vì dừng ở biên tùy ý. |
| **26–27** | *Multiclass Logistic Regression / Best w?* | Hàm **Softmax** chuyển vector điểm số $(z_1, z_2, z_3)$ thành phân phối xác suất; công thức MLE đa lớp. |
| **28–30** | *Choosing weights / Hill Climbing / 1-D Optimization* | Bài toán tối ưu hóa hàm log-likelihood trên không gian liên tục; giới hạn của leo đồi rời rạc và ý tưởng dùng đạo hàm. |

---

## 2. Vì sao rời bỏ Naive Bayes? Generative vs. Discriminative

Ở Lecture 20 (ML I), **Naive Bayes** tiếp cận bài toán phân loại theo hướng **Sinh (Generative)**:

1. **Cách làm của Naive Bayes (Generative):** Mô hình hóa toàn bộ phân phối xác suất đồng thời $P(Y, F_1, \dots, F_n) = P(Y) \prod_{i=1}^n P(F_i \mid Y)$, sau đó dùng định lý Bayes để suy ra $P(Y \mid F)$.
2. **Nhược điểm cốt lõi:**
   - Phải ước lượng rất nhiều tham số phân phối $P(F_i \mid Y)$ cho từng đặc trưng, ngay cả khi mục tiêu cuối cùng chỉ là *vẽ một đường ranh giới phân tách các lớp*.
   - Giả định độc lập có điều kiện (conditional independence) thường bị vi phạm nặng nề trong thực tế (ví dụ: hai từ `"free"` và `"win"` trong email spam thường đi cùng nhau, khiến Naive Bayes bị *tự tin thái quá* khi nhân xác suất).
3. **Bước chuyển sang Perceptron (Discriminative & Error-Driven):**
   - **Discriminative (Phân biệt):** Không bận tâm dữ liệu được sinh ra như thế nào ($P(F \mid Y)$), mà học **trực tiếp** hàm quyết định / siêu phẳng phân cách giữa các lớp.
   - **Error-Driven (Học từ lỗi sai):** Chỉ điều chỉnh tham số khi mô hình thực sự đoán sai trên tập huấn luyện. Nếu phân loại đã đúng, mô hình giữ nguyên trạng thái hiện tại.

---

## 3. Từ Nơ-ron Sinh học đến Bộ Phân loại Tuyến tính & Bias Trick

### 3.1. Cảm hứng sinh học (Slide 5–6)
Nơ-ron sinh học nhận xung điện từ nhiều nhánh (dendrites), mỗi khớp nối (synapse) có độ mạnh yếu khác nhau; thân tế bào (soma) cộng dồn các tín hiệu, và nếu tổng vượt ngưỡng kích thích thì nơ-ron phát xung dọc theo sợi trục (axon). Mô hình toán học đơn giản hóa cơ chế này thành **Linear Classifier**:

- Đầu vào: vector đặc trưng $f(x) = [f_1(x), f_2(x), \dots, f_d(x)]^T \in \mathbb{R}^d$ (ví dụ với email: `# free = 2`, `YOUR_NAME = 0`, `MISSPELLED = 2`, `FROM_FRIEND = 0`; với ảnh chữ số: `PIXEL-7,12 = 1`, `NUM_LOOPS = 1`).
- Trọng số: vector $w = [w_1, w_2, \dots, w_d]^T \in \mathbb{R}^d$.
- Độ kích hoạt (**Activation / Score**):
  $$\text{score}(x) = w \cdot f(x) + b = \sum_{i=1}^d w_i f_i(x) + b$$
- Quy tắc phân loại nhị phân:
  $$\hat{y} = \begin{cases} +1 & \text{nếu } w \cdot f(x) + b \ge 0 \\ -1 & \text{nếu } w \cdot f(x) + b < 0 \end{cases}$$

### 3.2. Bias Trick — Thủ thuật gộp độ lệch vào không gian $(d+1)$ chiều
Nếu không có hệ số tự do $b$ (bias), phương trình $w \cdot f(x) = 0$ **bắt buộc siêu phẳng phải đi qua gốc tọa độ $0$**. Điều này cực kỳ gò bó: ngay cả hai cụm điểm tách biệt hoàn toàn nhưng nằm lệch về một góc phần tư cũng không thể phân tách bằng đường thẳng qua gốc tọa độ!

**Giải pháp (Bias Trick):**
Ta bổ sung một đặc trưng giả luôn bằng $1$ vào mọi mẫu dữ liệu và gắn cho nó trọng số $w_0 = b$:
$$f_{\text{aug}}(x) = \begin{bmatrix} 1 \\ f_1(x) \\ \vdots \\ f_d(x) \end{bmatrix} \in \mathbb{R}^{d+1}, \qquad w_{\text{aug}} = \begin{bmatrix} b \\ w_1 \\ \vdots \\ w_d \end{bmatrix} \in \mathbb{R}^{d+1}$$

Khi đó:
$$w_{\text{aug}} \cdot f_{\text{aug}}(x) = b \cdot 1 + \sum_{i=1}^d w_i f_i(x) = w \cdot f(x) + b$$

Nhờ vậy, trong không gian $(d+1)$ chiều, siêu phẳng phân tách vẫn đi qua gốc tọa độ mới và có ngưỡng bằng $0$, nhưng khi chiếu xuống không gian $d$ chiều ban đầu, nó trở thành một siêu phẳng tổng quát (affine hyperplane) có thể dịch chuyển tự do khỏi gốc tọa độ! Ví dụ ở Slide 9: `BIAS: -3, free: 4, money: 2` tương ứng với đường thẳng $4 \cdot \text{free} + 2 \cdot \text{money} - 3 = 0$.

---

## 4. Trực giác Hình học của Siêu phẳng Quyết định

Trong không gian đặc trưng $\mathbb{R}^d$ (với quy ước đã gộp bias vào $f(x)$ và $w$):

1. **Biên quyết định (Decision Boundary):** Tập hợp các điểm có $w \cdot f(x) = 0$ tạo thành một siêu phẳng có số chiều $d-1$ (đường thẳng trong 2D, mặt phẳng trong 3D) chia không gian thành hai nửa.
2. **Vector pháp tuyến $w$:** Mọi vector $x$ nằm trên biên đều thỏa $w \cdot f(x) = 0$, tức $w \perp f(x)$. Do đó, $w$ chính là **vector pháp tuyến** của siêu phẳng và **hướng thẳng vào nửa không gian dương ($+1$)**.
3. **Vì sao dấu tích vô hướng quyết định phía?**
   $$w \cdot f(x) = \|w\| \, \|f(x)\| \cos\theta$$
   Vì chuẩn $\|w\| \ge 0$ và $\|f(x)\| \ge 0$, dấu của phép chiếu hoàn toàn do $\cos\theta$ (với $\theta$ là góc giữa $w$ và $f(x)$) quyết định:
   - $\theta < 90^\circ \implies \cos\theta > 0 \implies$ $f(x)$ cùng phía với $w$ $\implies$ dự đoán $+1$.
   - $\theta > 90^\circ \implies \cos\theta < 0 \implies$ $f(x)$ ngược phía với $w$ $\implies$ dự đoán $-1$.
   - $\theta = 90^\circ \implies \cos\theta = 0 \implies$ $f(x)$ nằm ngay trên siêu phẳng biên.

---

## 5. Thuật toán Binary Perceptron

### 5.1. Mã giả thuật toán (Slides 11–12)
Cho tập huấn luyện $\{(x^{(i)}, y^{*(i)})\}$ với $y^{*(i)} \in \{-1, +1\}$:

1. **Khởi tạo:** $w \leftarrow \mathbf{0}$.
2. **Lặp** qua từng mẫu huấn luyện $(x, y^*)$ cho đến khi không còn lỗi nào trên toàn bộ tập dữ liệu (hoặc đạt số vòng lặp tối đa):
   - Tính nhãn dự đoán theo trọng số hiện tại:
     $$\hat{y} = \begin{cases} +1 & \text{nếu } w \cdot f(x) \ge 0 \\ -1 & \text{nếu } w \cdot f(x) < 0 \end{cases}$$
   - **Nếu $\hat{y} = y^*$:** Không làm gì cả (*no change!*).
   - **Nếu $\hat{y} \neq y^*$:** Cập nhật trọng số:
     $$w \leftarrow w + y^* f(x)$$
     - Khi $y^* = +1$ (đoán nhầm thành $-1$): $w \leftarrow w + f(x)$.
     - Khi $y^* = -1$ (đoán nhầm thành $+1$, kể cả trường hợp hòa $w \cdot f(x) = 0$): $w \leftarrow w - f(x)$.

### 5.2. Chứng minh đại số: Điểm số mới LUÔN dịch chuyển đúng hướng!
Giả sử tại bước hiện tại, mẫu $(x, y^*)$ bị phân loại sai. Sau khi cập nhật $w_{\text{new}} = w + y^* f(x)$, ta tính lại điểm số kích hoạt cho chính mẫu $x$ đó:

$$w_{\text{new}} \cdot f(x) = \big(w + y^* f(x)\big) \cdot f(x) = w \cdot f(x) + y^* \big(f(x) \cdot f(x)\big) = w \cdot f(x) + y^* \|f(x)\|^2$$

Vì $\|f(x)\|^2 = \sum_j f_j(x)^2 > 0$ (do có ít nhất feature bias $f_0(x) = 1$):
- **Trường hợp 1 ($y^* = +1$, bị đoán sai là $-1$):** Điểm số mới tăng thêm $+\|f(x)\|^2 > 0$. Điểm số tiến về phía dương, và về mặt hình học, vector $w$ xoay lại gần $f(x)$ hơn (góc $\theta$ giảm xuống).
- **Trường hợp 2 ($y^* = -1$, bị đoán sai là $+1$):** Điểm số mới giảm đi $-\|f(x)\|^2 < 0$. Điểm số tiến về phía âm, tức $w$ xoay ra xa khỏi $f(x)$ hơn (góc $\theta$ tăng lên).

> **Tại sao lại cộng/trừ chính vector $f(x)$?**  
> Mỗi trọng số $w_j$ chịu trách nhiệm tỉ lệ thuận với độ lớn của đặc trưng $f_j(x)$ trong sai số. Nếu $f_j(x)$ lớn, $w_j$ bị điều chỉnh mạnh; nếu $f_j(x) = 0$, $w_j$ không hề đóng góp vào điểm số sai nên được giữ nguyên (*"don't fix what isn't broken"*).

### 5.3. Theo dõi từng bước (4-Step Numerical Trace — Đã kiểm chứng bằng Python)
Xét không gian 2D kèm bias $f(x) = [1, x_1, x_2]^T$, khởi tạo $w^{(0)} = [0, 0, 0]^T$, quy ước $\hat{y} = +1$ nếu $w \cdot f(x) \ge 0$:

| Bước | Mẫu $f(x)$ | Nhãn thật $y^*$ | $w_{\text{cũ}}$ | Điểm số $w_{\text{cũ}} \cdot f(x)$ | Dự đoán $\hat{y}$ | Đúng? | Cập nhật | $w_{\text{mới}}$ |
| :---: | :--- | :---: | :--- | :---: | :---: | :---: | :--- | :--- |
| **1** | $[1, 1, 2]$ | $-1$ | $[0, 0, 0]$ | $0$ | $+1$ *(hòa tại 0)* | Sai | $w - f(x)$ | $[-1, -1, -2]$ |
| **2** | $[1, 3, 1]$ | $+1$ | $[-1, -1, -2]$ | $-1 - 3 - 2 = -6$ | $-1$ | Sai | $w + f(x)$ | $[0, 2, -1]$ |
| **3** | $[1, 2, 1]$ | $+1$ | $[0, 2, -1]$ | $0 + 4 - 1 = +3$ | $+1$ | **Đúng** | *Không đổi* | $[0, 2, -1]$ |
| **4** | $[1, 2, 2]$ | $-1$ | $[0, 2, -1]$ | $0 + 4 - 2 = +2$ | $+1$ | Sai | $w - f(x)$ | $[-1, 0, -3]$ |

Quan sát Bước 1: ngay tại $w = \mathbf{0}$, tích vô hướng bằng $0$ bị quy ước thành $+1$, dẫn tới sai với $y^* = -1$ và kích hoạt ngay lần cập nhật đầu tiên.

---

## 6. Multiclass Perceptron (Phân loại Đa lớp)

### 6.1. Cơ chế tính điểm & Cập nhật (Slides 14–15)
Khi có $K$ lớp, thay vì chỉ một vector $w$, ta duy trì **một vector trọng số $w_y$ cho mỗi lớp $y \in \{1, \dots, K\}$** (có thể xếp thành các hàng của ma trận $W$).

- **Điểm số của lớp $y$:** $s_y = w_y \cdot f(x)$.
- **Dự đoán:** Lớp có điểm số cao nhất thắng:
  $$\hat{y} = \arg\max_y \, w_y \cdot f(x)$$
  *(Nhận xét hay trên Slide 14: Binary Perceptron thực chất là trường hợp đặc biệt của Multiclass với 2 lớp khi trọng số của lớp âm bị cố định bằng $\mathbf{0}$!)*
- **Quy tắc cập nhật khi $\hat{y} \neq y^*$:**
  - **Thưởng lớp đúng:** $w_{y^*} \leftarrow w_{y^*} + f(x)$ *(kéo $w_{y^*}$ lại gần $f(x)$ để tăng điểm)*.
  - **Phạt lớp thắng nhầm:** $w_{\hat{y}} \leftarrow w_{\hat{y}} - f(x)$ *(đẩy $w_{\hat{y}}$ ra xa $f(x)$ để hạ điểm)*.
  - **Các lớp còn lại ($y \notin \{y^*, \hat{y}\}$):** Giữ nguyên hoàn toàn!

### 6.2. Theo dõi ví dụ 3 lớp chuẩn Slide 16 (Sports, Politics, Tech — Đã kiểm chứng Python)
Xét 5 đặc trưng `[BIAS, win, game, vote, the]` và 3 lớp `S` (Sports), `P` (Politics), `T` (Tech). Tại thời điểm bắt đầu ví dụ trên Slide 16:
$$w_S = [1, 0, 0, 0, 0], \qquad w_P = [0, 0, 0, 0, 0], \qquad w_T = [0, 0, 0, 0, 0]$$

1. **Sample A:** `"win the vote"` $\implies f_A = [1, 1, 0, 1, 1]$, nhãn thật $y^* = \mathbf{P}$.
   - Điểm số: $w_S \cdot f_A = 1$, $w_P \cdot f_A = 0$, $w_T \cdot f_A = 0 \implies$ dự đoán $\hat{y} = \mathbf{S} \neq \mathbf{P}$ (**Sai**).
   - Cập nhật:
     $$w_P \leftarrow w_P + f_A = [1, 1, 0, 1, 1]$$
     $$w_S \leftarrow w_S - f_A = [0, -1, 0, -1, -1]$$
     $$w_T = [0, 0, 0, 0, 0] \text{ (giữ nguyên)}$$

2. **Sample B:** `"win the election"` $\implies f_B = [1, 1, 0, 0, 1]$, nhãn thật $y^* = \mathbf{P}$.
   - Điểm số: $w_S \cdot f_B = 0 - 1 + 0 + 0 - 1 = -2$, $w_P \cdot f_B = 1 + 1 + 0 + 0 + 1 = 3$, $w_T \cdot f_B = 0$.
   - Dự đoán $\hat{y} = \mathbf{P} = y^*$ (**Đúng**) $\implies$ **Không cập nhật trọng số**.

3. **Sample C:** `"win the game"` $\implies f_C = [1, 1, 1, 0, 1]$, nhãn thật $y^* = \mathbf{S}$.
   - Điểm số: $w_S \cdot f_C = -2$, $w_P \cdot f_C = 3$, $w_T \cdot f_C = 0 \implies$ dự đoán $\hat{y} = \mathbf{P} \neq \mathbf{S}$ (**Sai**).
   - Cập nhật:
     $$w_S \leftarrow w_S + f_C = [0, -1, 0, -1, -1] + [1, 1, 1, 0, 1] = [1, 0, 1, -1, 0]$$
     $$w_P \leftarrow w_P - f_C = [1, 1, 0, 1, 1] - [1, 1, 1, 0, 1] = [0, 0, -1, 1, 0]$$
     $$w_T = [0, 0, 0, 0, 0] \text{ (giữ nguyên)}$$

---

## 7. Tính chất & 3 Điểm Yếu Chí Tử của Perceptron (Mở đường cho Lecture 22)

### 7.1. Tính chất hội tụ (Slide 17)
- **Linear Separability (Tính khả phân tuyến tính):** Tồn tại một bộ trọng số phân loại đúng $100\%$ tập huấn luyện.
- **Định lý hội tụ Perceptron (Novikoff):** Nếu tập dữ liệu khả phân tuyến tính, thuật toán Binary Perceptron **chắc chắn hội tụ** sau hữu hạn bước cập nhật.
- **Mistake Bound:** Nếu mọi mẫu thỏa $\|f(x)\| \le R$ và tồn tại vector đơn vị $w^*$ tách dữ liệu với lề (margin) $\gamma > 0$ (tức $y^*(w^* \cdot f(x)) \ge \gamma$), số lỗi tối đa không vượt quá $(R/\gamma)^2$. Lề càng hẹp, số bước sửa sai càng lớn.

### 7.2. Ba điểm yếu chí tử (The 3 Fatal Flaws)

#### Điểm yếu 1: Xoay vòng vô tận khi dữ liệu nhiễu / không khả phân (Non-Separable Thrashing)
Nếu tập huấn luyện có dù chỉ **một điểm nhiễu (outlier)** khiến dữ liệu không còn khả phân tuyến tính, Perceptron sẽ **không bao giờ dừng**: cứ sửa cho đúng điểm nhiễu thì lại làm sai các điểm khác, trọng số dao động liên tục (*thrashing*).
- *Biện pháp giảm nhẹ cục bộ:* **Early Stopping** (dừng sớm dựa trên tập validation), **Averaged Perceptron** (Slide 18: lấy trung bình cộng các vector trọng số qua các bước thời gian giúp ổn định biên), hoặc **Pocket Algorithm** (lưu lại bộ trọng số tốt nhất từng đạt được).

#### Điểm yếu 2: Biên kém tối ưu, Overtraining & Không có Xác suất (Mediocre Margin & No Probabilities)
- **Mediocre generalization (Slide 18):** Perceptron dừng ngay lập tức khi tìm thấy **bất kỳ** siêu phẳng nào tách được dữ liệu, kể cả siêu phẳng nằm sượt sát ngay bên cạnh một điểm dữ liệu (lề cực hẹp $\implies$ rất dễ đoán sai trên dữ liệu mới).
- **Overtraining:** Khi huấn luyện quá lâu trên dữ liệu thực tế có nhiễu, độ chính xác trên tập test/held-out thường tăng lên rồi bắt đầu **giảm xuống** (một dạng overfitting).
- **Không có xác suất:** Perceptron chỉ trả về nhãn cứng $-1$ hoặc $+1$, không cho biết điểm dữ liệu đó chắc chắn $99\%$ hay chỉ $51\%$.

#### Điểm yếu 3: Bức tường Khả phân Tuyến tính — **Thảm họa XOR (The XOR Catastrophe)**
Perceptron là mô hình tuyến tính nên bất lực hoàn toàn trước các bài toán không khả phân tuyến tính, kinh điển nhất là cổng logic **XOR** trên 4 điểm $(x_1, x_2) \in \{0, 1\}^2$:
$$(0, 0) \to -1, \qquad (0, 1) \to +1, \qquad (1, 0) \to +1, \qquad (1, 1) \to -1$$

**Chứng minh đại số không tồn tại $(w_0, w_1, w_2)$ nào giải được XOR:**
Giả sử tồn tại $(w_0, w_1, w_2)$ sao cho $h(x_1, x_2) = w_0 + w_1 x_1 + w_2 x_2$ phân loại đúng cả 4 điểm:
1. Tại $(0, 0)$, nhãn $-1 \implies w_0 < 0$
2. Tại $(0, 1)$, nhãn $+1 \implies w_0 + w_2 \ge 0$
3. Tại $(1, 0)$, nhãn $+1 \implies w_0 + w_1 \ge 0$
4. Tại $(1, 1)$, nhãn $-1 \implies w_0 + w_1 + w_2 < 0$

Cộng bất đẳng thức (2) và (3):
$$(w_0 + w_2) + (w_0 + w_1) \ge 0 \implies 2w_0 + w_1 + w_2 \ge 0$$
Mặt khác, cộng bất đẳng thức (1) và (4):
$$w_0 + (w_0 + w_1 + w_2) < 0 \implies 2w_0 + w_1 + w_2 < 0$$
Hai kết quả mâu thuẫn trực tiếp ($0 \le 2w_0 + w_1 + w_2 < 0$)! Vậy **không có bất kỳ siêu phẳng tuyến tính nào** phân tách được XOR.

> **Ghi chú lịch sử (Minsky & Papert, 1969):**  
> Năm 1969, Marvin Minsky và Seymour Papert xuất bản cuốn sách kinh điển *Perceptrons*, chứng minh chặt chẽ giới hạn của Perceptron một tầng trước hàm XOR. Dù họ biết mạng nhiều tầng có thể giải quyết được, sự thiếu vắng thuật toán huấn luyện hiệu quả lúc bấy giờ đã khiến giới nghiên cứu bi quan, góp phần lớn châm ngòi cho **AI Winter** lần thứ nhất đối với mạng nơ-ron — cho đến khi **Multilayer Perceptron (MLP)** và **Backpropagation** hồi sinh lĩnh vực này (nội dung của Lecture 22).

---

## 8. Phần Mở rộng trong Spring 2025 Lec 21 (Slides 19–30): Từ Perceptron đến Logistic Regression & Optimization

Để khắc phục Điểm yếu 1 & 2 của Perceptron (quyết định cứng, không tự tin khi dữ liệu không khả phân hoặc có nhiều biên khả dĩ), nửa sau của `cs188-sp25-lec21.pdf` chuyển sang **Logistic Regression**:

### 8.1. Sigmoid & Binary Logistic Regression (Slides 20–25)
Thay vì lấy dấu $\text{sign}(z)$ của điểm số $z = w \cdot f(x)$, ta đưa $z$ qua hàm **Sigmoid**:
$$\phi(z) = \frac{1}{1 + e^{-z}}$$
- Khi $z \gg 0 \implies \phi(z) \to 1$; khi $z \ll 0 \implies \phi(z) \to 0$; tại $z = 0 \implies \phi(0) = 0.5$.
- Mô hình xác suất:
  $$P(y^{(i)} = +1 \mid x^{(i)}; w) = \frac{1}{1 + e^{-w \cdot f(x^{(i)})}}, \qquad P(y^{(i)} = -1 \mid x^{(i)}; w) = 1 - \frac{1}{1 + e^{-w \cdot f(x^{(i)})}}$$
- **Tìm $w$ tốt nhất bằng Maximum Likelihood Estimation (MLE):**
  $$\max_w \, ll(w) = \max_w \sum_i \log P(y^{(i)} \mid x^{(i)}; w)$$
  Ngay cả khi dữ liệu khả phân (Slide 24–25), MLE ưu tiên đẩy xác suất của các điểm đúng về gần $1$, tức chọn biên nằm cân đối giữa hai đám mây điểm thay vì sượt sát như Perceptron.

### 8.2. Multiclass Logistic Regression & Softmax (Slides 26–27)
Với $K$ lớp có điểm số $z_y = w_y \cdot f(x)$, ta dùng hàm **Softmax** để chuẩn hóa thành phân phối xác suất có tổng bằng $1$:
$$P(y^{(i)} \mid x^{(i)}; w) = \frac{e^{w_{y^{(i)}} \cdot f(x^{(i)})}}{\sum_y e^{w_y \cdot f(x^{(i)})}}$$
Và tiếp tục tối đa hóa tổng log-likelihood $\max_w \sum_i \log P(y^{(i)} \mid x^{(i)}; w)$.

### 8.3. Tối ưu hóa trên không gian liên tục (Slides 28–30)
Làm sao giải bài toán $\max_w ll(w)$?
- Ý tưởng **Hill Climbing** (từ bài CSPs): bắt đầu từ một điểm bất kỳ, bước sang lân cận tốt hơn cho đến khi không cải thiện được nữa.
- **Vấn đề trong không gian liên tục:** Có **vô hạn lân cận**! Trong 1 chiều, ta có thể thử $g(w_0 + h)$ và $g(w_0 - h)$ để chọn hướng, hoặc tổng quát hơn là tính **đạo hàm**:
  $$\frac{\partial g(w_0)}{\partial w} = \lim_{h \to 0} \frac{g(w_0 + h) - g(w_0 - h)}{2h}$$
  Dấu và độ lớn của đạo hàm (và Gradient trong nhiều chiều) chỉ ra chính xác hướng tăng nhanh nhất — đây chính là cầu nối trực tiếp sang **Gradient Ascent / Descent** ở Lecture 22.

---

## 9. Giải bài tập Discussion 10 (Spring 2025) — Dự đoán Doanh thu Phim

Trong `cs188-sp25-disc10-regular.pdf`, bài toán số 1 yêu cầu phân loại phim có sinh lời (`+`) hay không (`-`) dựa trên điểm đánh giá (thang 1–4) của hai nhà phê bình $A$ và $B$, sử dụng đặc trưng $[f_0, f_1, f_2] = [1, A, B]$:

| # | Tên phim | $A$ ($f_1$) | $B$ ($f_2$) | Lợi nhuận ($y^*$) |
| :---: | :--- | :---: | :---: | :---: |
| 1 | Pellet Power | 1 | 1 | $-$ |
| 2 | Ghosts! | 3 | 2 | $+$ |
| 3 | Pac is Bac | 2 | 4 | $+$ |
| 4 | Not a Pizza | 3 | 4 | $+$ |
| 5 | Endless Maze | 2 | 3 | $-$ |

1. **Tính khả phân tuyến tính:** Khi vẽ lên mặt phẳng $(A, B)$, nhóm $-$ gồm $(1,1), (2,3)$ nằm tách biệt hoàn toàn về phía dưới/trái so với nhóm $+$ gồm $(3,2), (2,4), (3,4)$ $\implies$ **Dữ liệu khả phân tuyến tính**.
2. **Chạy 1 lượt (1 pass) từ trọng số khởi tạo $w = [-1, 0, 0]$** *(quy ước $w \cdot f \ge 0 \to +$)*:
   - **Bước 1 (Pellet Power, $y^*=-1$):** $w \cdot f = -1(1) + 0(1) + 0(1) = -1 < 0 \implies$ **Đúng** $\implies w = [-1, 0, 0]$.
   - **Bước 2 (Ghosts!, $y^*=+1$):** $w \cdot f = -1(1) + 0(3) + 0(2) = -1 < 0 \implies$ **Sai** $\implies w \leftarrow [-1,0,0] + [1,3,2] = [0, 3, 2]$.
   - **Bước 3 (Pac is Bac, $y^*=+1$):** $w \cdot f = 0(1) + 3(2) + 2(4) = 14 \ge 0 \implies$ **Đúng** $\implies w = [0, 3, 2]$.
   - **Bước 4 (Not a Pizza, $y^*=+1$):** $w \cdot f = 0(1) + 3(3) + 2(4) = 17 \ge 0 \implies$ **Đúng** $\implies w = [0, 3, 2]$.
   - **Bước 5 (Endless Maze, $y^*=-1$):** $w \cdot f = 0(1) + 3(2) + 2(3) = 12 \ge 0 \implies$ **Sai** $\implies w \leftarrow [0,3,2] - [1,2,3] = [-1, 1, -1]$.
   - **Trọng số sau 1 pass:** $w_{\text{final}} = [-1, 1, -1]$.
3. **Đã tách được dữ liệu chưa?**  
   **Chưa!** Biên hiện tại là $-1 + A - B \ge 0 \iff A - B \ge 1$:
   - Điểm 2 $(3,2)$: $-1 + 3 - 2 = 0 \ge 0 \implies$ đúng (nhờ quy ước $\ge 0$ chọn $+$).
   - Nhưng Điểm 3 $(2,4)$ cho $-1 + 2 - 4 = -3 < 0$ (sai) và Điểm 4 $(3,4)$ cho $-1 + 3 - 4 = -2 < 0$ (sai). Cần chạy thêm nhiều pass nữa mới hội tụ.
4. **Năng lực biểu diễn của bộ đặc trưng $[1, A, B]$:**
   - *(a) Có lời nếu $A + B > 8$:* **Làm được** (ví dụ $w = [-8, 1, 1]$, hoặc $[-8.5, 1, 1]$ nếu xét bất đẳng thức chặt với số thực).
   - *(b) Có lời khi và chỉ khi mỗi người cho điểm $2$ hoặc $3$:* **Không làm được** (vùng $[2,3] \times [2,3]$ là hình vuông đóng không thể tách bằng một đường thẳng đơn lẻ khỏi phần còn lại).
   - *(c) Có lời khi và chỉ khi hai người cho điểm giống nhau ($A = B$):* **Không làm được** (tập điểm nằm trên đường chéo $A=B$ bị kẹp giữa hai nửa mặt phẳng $A > B$ và $A < B$ đều mang nhãn âm).

---

## 10. Top 6 Câu hỏi Hỏi–Đáp (Q&A) Hóc búa khi Thuyết trình

1. **Hỏi:** *Tại sao Binary Perceptron chỉ cần 1 vector trọng số $w$, còn Multiclass lại cần tới $K$ vector $w_y$? Binary có phải là Multiclass với $K=2$ không?*  
   **Đáp:** Đúng, Binary chính là Multiclass với $K=2$ khi ta cố định vector trọng số của lớp âm bằng $0$ ($w_{-1} = \mathbf{0}$). Nếu đặt $w = w_{+1} - w_{-1}$, điều kiện $w_{+1}\cdot f(x) > w_{-1}\cdot f(x)$ tương đương hoàn toàn với $w \cdot f(x) > 0$.

2. **Hỏi:** *Nếu dữ liệu khả phân tuyến tính, thứ tự duyệt các mẫu huấn luyện có làm thay đổi kết quả cuối cùng không?*  
   **Đáp:** Có! Định lý Novikoff đảm bảo thuật toán luôn hội tụ về *một* siêu phẳng tách được dữ liệu, nhưng không đảm bảo tính duy nhất. Thay đổi thứ tự mẫu hoặc trọng số khởi tạo sẽ cho ra các siêu phẳng khác nhau (đây chính là lý do Perceptron có thể dừng ở một biên sát rìa dữ liệu).

3. **Hỏi:** *Trong công thức cập nhật $w \leftarrow w + y^* f(x)$, tại sao không nhân thêm một hệ số học (learning rate $\alpha$) như Gradient Descent?*  
   **Đáp:** Nếu khởi tạo $w = \mathbf{0}$ và nhân mọi cập nhật với hằng số $\alpha > 0$, toàn bộ chuỗi vector $w$ chỉ bị phóng đại hoặc thu nhỏ đi đúng $\alpha$ lần, nên **dấu của $w \cdot f(x)$ và biên quyết định không hề thay đổi**. Hệ số $\alpha$ chỉ có ý nghĩa khi $w$ khởi tạo khác $0$ hoặc khi giảm dần $\alpha$ theo thời gian để hạn chế dao động trên dữ liệu nhiễu.

4. **Hỏi:** *Nếu chuẩn hóa dữ liệu (scale tất cả feature lên gấp 10 lần) thì Mistake Bound $(R/\gamma)^2$ có bị ảnh hưởng không?*  
   **Đáp:** Không! Khi nhân $f(x)$ lên $c$ lần, cả bán kính $R$ và khoảng cách lề $\gamma$ đều tăng lên $c$ lần, nên tỉ số $(R/\gamma)^2$ là bất biến theo tỉ lệ đồng nhất. Tuy nhiên, nếu chỉ scale *một vài* đặc trưng (không đồng nhất), $\gamma$ và $R$ thay đổi khác nhau và tốc độ hội tụ sẽ bị ảnh hưởng mạnh (đặc trưng có biên độ quá lớn dễ lấn át bước cập nhật).

5. **Hỏi:** *Làm sao giải bài toán XOR nếu chỉ được dùng đúng 1 Perceptron mà không thêm tầng ẩn (hidden layer)?*  
   **Đáp:** Dùng **Feature Engineering (biến đổi đặc trưng phi tuyến)**! Nếu ta bổ sung thêm đặc trưng tích $f_3(x) = x_1 x_2$ vào vector đầu vào $[1, x_1, x_2, x_1 x_2]$, bài toán XOR trở nên khả phân tuyến tính trong không gian 3D mới (ví dụ: $w = [-0.5, 1, 1, -2]$ cho kết quả $-0.5, +0.5, +0.5, -0.5$ tại 4 đỉnh). Đây cũng là trực giác mở đầu cho Kernel methods và Hidden Layers ở Lecture 22.

6. **Hỏi:** *Sự khác biệt bản chất nhất giữa Perceptron và Logistic Regression là gì nếu cả hai đều dùng tích vô hướng $w \cdot f(x)$?*  
   **Đáp:** Cả hai đều có biên quyết định tuyến tính dạng $w \cdot f(x) = 0$, nhưng khác nhau ở **hàm mục tiêu và cách học**: Perceptron chỉ quan tâm phân loại đúng/sai (0-1 loss, cập nhật khi sai, dừng ngay khi tách được), nên không tối ưu khoảng cách lề và không ra xác suất. Logistic Regression tối đa hóa log-likelihood trên hàm Sigmoid/Softmax, nên ngay cả những điểm đã phân loại đúng vẫn tiếp tục kéo biên ra xa hơn để tăng xác suất, giúp chống nhiễu tốt hơn và xuất ra xác suất có ý nghĩa.
