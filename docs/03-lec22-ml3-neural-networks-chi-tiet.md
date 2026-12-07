# CS188 Spring 2025 — Lecture 22: Optimization & Neural Networks (ML III)

> **Môn học:** UC Berkeley CS188: Introduction to Artificial Intelligence (Spring 2025)
> **Bài giảng:** Lecture 22 — *Optimization and Neural Nets* (Giảng viên: Oliver Grillmeyer; bộ slide gốc: Dan Klein & Pieter Abbeel)
> **Nhóm thuyết trình:** Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228)
> **Tài liệu nguồn đối chiếu:** `cs188-sp25-lec22.pdf` (47 slides), `cs188-sp25-lec21.pdf` (slides 22–30), `cs188-sp25-disc11-regular-sols.pdf`, và CS188 Textbook mục 9.5–9.9.

---

## 1. Lộ trình từng slide của Lecture 22 (`cs188-sp25-lec22.pdf` — 47 slides)

> **Lưu ý chuyển tiếp từ Lecture 21:** Các slide 22–30 ở cuối Lecture 21 (*Improving the Perceptron*, *Sigmoid*, *Multi-class Logistic Regression*, *Hill Climbing*) được nhắc lại ở đầu Lecture 22 (slides 3–9) để nối mạch liên tục từ **Perceptron** sang **Optimization** và **Neural Networks**.

| Nhóm Slide | Chủ đề chính | Nội dung trọng tâm |
| :--- | :--- | :--- |
| **1–2** | Giới thiệu & Thông báo | Tiêu đề *Optimization and Neural Nets*, lịch HW9, HW10, Project 5, Final Exam. |
| **3–5** | Từ Linear Classifier đến Logistic Regression | Nhắc lại Perceptron ($z = w \cdot f(x)$); hàm Sigmoid $\phi(z) = \frac{1}{1+e^{-z}}$ biến điểm số thành xác suất; Maximum Likelihood Estimation (MLE) $\max_w ll(w)$. |
| **6–7** | Multi-Class Logistic Regression | Mở rộng $K$ lớp: mỗi lớp có vector trọng số $w_y$; dùng **Softmax** biến vector điểm số thành phân phối xác suất; MLE cho đa lớp. |
| **8–14** | Ý tưởng Tối ưu hóa & Gradient Ascent | Bài toán $\max_w ll(w)$ trên không gian liên tục; từ 1-D derivative đến 2-D/n-D **Gradient** $\nabla f(w)$; chứng minh bằng khai triển Taylor bậc 1 rằng **hướng gradient là hướng dốc nhất** (steepest ascent). |
| **15–16** | Learning Rate ($\alpha$) & Learning Rate Finder | Thuật toán Gradient Ascent lặp; quy tắc chọn $\alpha$ (mỗi bước làm $w$ đổi khoảng $0.1\% - 1\%$); đồ thị Learning Rate Finder (ví dụ vùng tối ưu $5\times 10^{-5} - 3\times 10^{-4}$). |
| **17–20** | Batch, Stochastic & Mini-Batch Gradient Ascent | So sánh Batch (toàn bộ dữ liệu), Stochastic (1 mẫu ngẫu nhiên $j$), Mini-batch (tập con $J$ để song song hóa GPU); đặt câu hỏi: *Làm sao tính tất cả đạo hàm khi mô hình phức tạp?* |
| **21–25** | Kiến trúc Neural Networks (MLP) | Multi-class Logistic Regression là trường hợp đặc biệt 1 tầng; **Deep Neural Network** xếp nhiều tầng tuyến tính + hàm kích hoạt phi tuyến $g(\cdot)$ để **tự động học đặc trưng** (learn the features). |
| **26** | Các hàm kích hoạt phổ biến | **Sigmoid**, **Hyperbolic Tangent (tanh)**, và **ReLU** $\max(0, z)$ kèm công thức đạo hàm $g'(z)$. |
| **27–31** | Huấn luyện, Universal Approximation & Overfitting | Huấn luyện mạng nơ-ron giống Logistic Regression nhưng nhiều trọng số hơn; **Định lý Xấp xỉ Phổ quát** (Cybenko 1989, Hornik 1991, Leshno & Schocken 1991); nguy cơ overfitting & **Early Stopping**; demo TensorFlow Playground. |
| **32–34** | Chain Rule & Automatic Differentiation | Bảng đạo hàm cơ bản + **Chain Rule** $f'(x) = g'(h(x))h'(x)$; phần mềm Autodiff (PyTorch, TensorFlow) lưu giá trị trung gian ở **forward pass** và truyền ngược gradient ở **backward pass (backpropagation)** với chi phí xấp xỉ forward pass. |
| **35** | Summary of Key Ideas | Tóm tắt 4 trụ cột: MLE/Continuous Optimization, Gradient Ascent + Early Stopping, Deep Nets học đặc trưng, Universal Function Approximation + Autodiff. |
| **36–47** | Ứng dụng thực tế & Kết nối bài sau | Computer Vision & Object Detection; nhược điểm của đặc trưng thủ công (HoG — Dalal & Triggs 2005) so với đột phá của **AlexNet** trên ImageNet; hé lộ bài sau (Decision Trees, **Transformers**). |

---

## 2. Khắc phục Điểm yếu #1 & #2 của Perceptron: Dự đoán Mượt & Tối ưu hóa Có Nguyên tắc

### 2.1. Vì sao hàm bước cứng `sign(z)` làm tê liệt tối ưu hóa bằng đạo hàm?
Ở Perceptron cổ điển, đầu ra là hàm bước nhảy cứng (hard threshold):
$$\hat{y} = \text{sign}(z) = \begin{cases} +1 & \text{nếu } z = \mathbf{w} \cdot \mathbf{f}(\mathbf{x}) \ge 0 \\ -1 & \text{nếu } z < 0 \end{cases}$$
Hàm này có **hai khuyết tật chí mạng** khi đưa vào bài toán tối ưu liên tục:
1. **Đạo hàm bằng 0 ở mọi nơi ($z \neq 0$):** Dù bạn dịch trọng số $\mathbf{w}$ một lượng nhỏ $\Delta \mathbf{w}$, miễn là $z$ chưa vượt qua $0$, đầu ra $\text{sign}(z)$ không hề nhúc nhích $\implies \frac{\partial \text{Loss}}{\partial \mathbf{w}} = 0$. Không có tín hiệu chỉ đường (gradient) để biết nên tăng hay giảm $\mathbf{w}$.
2. **Gián đoạn tại $z = 0$:** Tại ranh giới quyết định, hàm nhảy vọt từ $-1$ lên $+1$, không khả vi. Ngoài ra, nếu dữ liệu không tách biệt tuyến tính (non-separable), thuật toán cập nhật Perceptron sẽ dao động mãi không hội tụ (*thrashing*), và ngay cả khi tách biệt được, nó cũng chỉ tìm ra một siêu phẳng "vừa đủ tách" (*barely separating*) với biên (margin) kém.

### 2.2. Làm mượt đầu ra: Sigmoid (Nhị phân) & Softmax (Đa lớp)

#### A. Binary Logistic Regression — Hàm Sigmoid
Thay vì nhảy cứng, ta ánh xạ điểm số $z = \mathbf{w} \cdot \mathbf{f}(\mathbf{x}) \in (-\infty, +\infty)$ vào khoảng xác suất $(0, 1)$ bằng **hàm Sigmoid** (Slide 4):
$$\phi(z) = \sigma(z) = \frac{1}{1 + e^{-z}}$$
- Khi $z \gg 0 \implies \sigma(z) \to 1$ (rất tự tin là lớp $+1$).
- Khi $z \ll 0 \implies \sigma(z) \to 0$ (rất tự tin là lớp $-1$ hoặc $0$).
- Tại $z = 0 \implies \sigma(0) = 0.5$ (ranh giới bất định).
- **Tính chất vàng của đạo hàm Sigmoid** (dùng xuyên suốt trong Backprop và Disc 11):
  $$\sigma'(z) = \frac{e^{-z}}{(1 + e^{-z})^2} = \frac{1}{1 + e^{-z}} \cdot \frac{e^{-z}}{1 + e^{-z}} = \sigma(z)\big(1 - \sigma(z)\big)$$

#### B. Multi-Class Logistic Regression — Hàm Softmax
Khi có $K$ lớp ($y \in \{1, \dots, K\}$), mỗi lớp $c$ sở hữu một vector trọng số $\mathbf{w}_c$, cho điểm số thô (logit) $z_c = \mathbf{w}_c \cdot \mathbf{f}(\mathbf{x})$. Hàm **Softmax** chuẩn hóa vector điểm số $(z_1, \dots, z_K)$ thành một phân phối xác suất hợp lệ (dương và có tổng bằng $1$, Slide 6–7):
$$P(y = k \mid \mathbf{x}; \mathbf{w}) = \text{softmax}(\mathbf{z})_k = \frac{e^{z_k}}{\sum_{c=1}^{K} e^{z_c}} = \frac{e^{\mathbf{w}_k \cdot \mathbf{f}(\mathbf{x})}}{\sum_{c=1}^{K} e^{\mathbf{w}_c \cdot \mathbf{f}(\mathbf{x})}}$$
Hàm mũ $e^{z_k}$ đảm bảo mọi xác suất đều dương và khuếch đại sự khác biệt: lớp nào có điểm số cao nhất sẽ chiếm phần lớn xác suất, nhưng vẫn giữ độ mượt khả vi ở mọi nơi.

### 2.3. Hàm mục tiêu & Hàm mất mát: L2 Loss vs. Negative Log-Likelihood (Cross-Entropy)

Trong CS188 Lecture 22 (Slide 5 & 7), ta chọn trọng số $\mathbf{w}$ theo nguyên lý **Maximum Likelihood Estimation (MLE)** — cực đại hóa log-likelihood của tập dữ liệu huấn luyện $\{(x^{(i)}, y^{(i)})\}_{i=1}^N$:
$$\max_{\mathbf{w}} \; ll(\mathbf{w}) = \max_{\mathbf{w}} \sum_{i=1}^{N} \log P\big(y^{(i)} \mid x^{(i)}; \mathbf{w}\big)$$

Đổi dấu thành bài toán **cực tiểu hóa hàm mất mát** (Loss Function) tương đương với việc dùng **Negative Log-Likelihood (NLL)**, hay còn gọi là **Cross-Entropy Loss**:
- **Nhị phân** ($y \in \{0, 1\}$, $\hat{y} = \sigma(z)$):
  $$L_{\text{CE}}(\hat{y}, y) = -\big[y \ln \hat{y} + (1 - y) \ln(1 - \hat{y})\big]$$
- **Đa lớp** ($t_{i,k} = 1$ nếu $y^{(i)} = k$, ngược lại $0$):
  $$L_{\text{CE}} = -\sum_{i=1}^{N} \sum_{k=1}^{K} t_{i,k} \log P\big(y^{(i)} = k \mid x^{(i)}; \mathbf{w}\big)$$

**So sánh với Squared Error ($L_2$ Loss):** $L_2(\hat{y}, y) = \frac{1}{2}(y - \hat{y})^2$ (Textbook 9.5, 9.7 và Disc 11 phần 2).
Vì sao trong phân loại, **Cross-Entropy** vượt trội hơn **$L_2$ Loss** khi dùng chung với Sigmoid?
- Với $L_2$: $\frac{\partial L_2}{\partial z} = (\hat{y} - y)\cdot \hat{y}(1 - \hat{y})$. Nếu mô hình dự đoán sai hoàn toàn (ví dụ $y=1$ nhưng $\hat{y} \approx 0.0001$), nhân tử $\hat{y}(1 - \hat{y}) \approx 0.0001$ bóp nghẹt gradient về $0$ (bão hòa Sigmoid), khiến việc học cực kỳ chậm!
- Với Cross-Entropy: $\frac{\partial L_{\text{CE}}}{\partial z} = \hat{y} - y$ (nhân tử $\hat{y}(1-\hat{y})$ đã bị triệt tiêu hoàn toàn với mẫu số của $\ln \hat{y}$!). Sai càng nặng thì gradient càng lớn, học càng nhanh.

### 2.4. Gradient Descent / Ascent & Các biến thể

#### Chứng minh hướng dốc nhất (Slide 13)
Xét khai triển Taylor bậc 1 quanh điểm $\mathbf{w}$ với bước dịch nhỏ $\Delta \mathbf{w}$ có độ dài cố định $\|\Delta \mathbf{w}\| = \epsilon$:
$$f(\mathbf{w} + \Delta \mathbf{w}) \approx f(\mathbf{w}) + \nabla_{\mathbf{w}} f(\mathbf{w}) \cdot \Delta \mathbf{w} = f(\mathbf{w}) + \|\nabla_{\mathbf{w}} f(\mathbf{w})\|\,\|\Delta \mathbf{w}\|\cos\theta$$
Để $f(\mathbf{w} + \Delta \mathbf{w})$ tăng nhanh nhất, ta cần $\cos\theta = 1 \implies \Delta \mathbf{w}$ cùng hướng với $\nabla_{\mathbf{w}} f(\mathbf{w})$ (**Gradient Ascent**). Ngược lại, để cực tiểu hóa hàm mất mát $L(\mathbf{w})$, ta đi ngược hướng gradient (**Gradient Descent**):
$$\mathbf{w} \leftarrow \mathbf{w} - \alpha \nabla_{\mathbf{w}} L(\mathbf{w})$$

#### So sánh Batch GD, Stochastic GD (SGD) và Mini-Batch GD (Slides 17–19, Textbook 9.6)

| Biến thể | Công thức cập nhật (cho Loss $L = \frac{1}{N}\sum_{i=1}^N L_i$) | Ưu điểm | Nhược điểm |
| :--- | :--- | :--- | :--- |
| **Batch GD** | $\mathbf{w} \leftarrow \mathbf{w} - \alpha \frac{1}{N}\sum_{i=1}^{N} \nabla_{\mathbf{w}} L_i(\mathbf{w})$ | Gradient chính xác, đường đi mượt, hội tụ ổn định. | Quá chậm và tốn RAM/VRAM khi $N$ hàng triệu mẫu; mỗi bước phải duyệt hết toàn bộ tập dữ liệu. |
| **Stochastic GD (SGD)** | Chọn ngẫu nhiên 1 mẫu $j$: $\mathbf{w} \leftarrow \mathbf{w} - \alpha \nabla_{\mathbf{w}} L_j(\mathbf{w})$ | Cập nhật tức thì sau mỗi mẫu; nhiễu giúp thoát khỏi cực tiểu địa phương nông. | Quỹ đạo dao động mạnh (noisy), khó tận dụng tính toán vector hóa/song song trên GPU. |
| **Mini-Batch GD** | Chọn tập con ngẫu nhiên $J$ kích thước $m$ (vd: 32, 64, 256): $\mathbf{w} \leftarrow \mathbf{w} - \alpha \frac{1}{\|J\|}\sum_{j \in J} \nabla_{\mathbf{w}} L_j(\mathbf{w})$ | **Tiêu chuẩn vàng trong Deep Learning:** cân bằng giữa độ ổn định của Batch và tốc độ của SGD; song song hóa tối đa trên GPU. | Thêm siêu tham số batch size $m$ cần tinh chỉnh. |

#### Vai trò sống còn của Learning Rate $\alpha$ (Slides 15–16)
- **$\alpha$ quá nhỏ:** Bước đi quá bé, quá trình tối ưu bò chậm như sên (*glacial convergence*), dễ kẹt hoặc hết ngân sách thời gian.
- **$\alpha$ quá lớn:** Bước nhảy vượt qua đáy thung lũng (*overshoot*), hàm mất mát dao động dữ dội hoặc phân kỳ ra vô cực ($\text{NaN}$).
- **Thực hành chọn $\alpha$ (Slide 15–16):**
  - Quy tắc ngón tay cái (*crude rule of thumb*): một bước cập nhật nên làm thay đổi $\mathbf{w}$ khoảng **$0.1\% - 1\%$**.
  - **Learning Rate Finder:** Quét $\alpha$ tăng dần theo thang log và vẽ đồ thị Training Loss; chọn $\alpha$ ở vùng mà **Loss đang giảm dốc nhất** ngay trước khi chạm đáy và vọt lên (trên Slide 16 là khoảng $5\times 10^{-5} - 3\times 10^{-4}$).
  - **Learning Rate Decay (Textbook 9.6):** Khởi đầu với $\alpha$ đủ lớn để đi nhanh, sau đó giảm dần theo epoch để hội tụ mịn vào đáy.

---

## 3. Khắc phục Điểm yếu #3 của Perceptron: Phá vỡ giới hạn Tách biệt Tuyến tính

### 3.1. Kỹ thuật đặc trưng thủ công (Manual Feature Engineering) vs. Tự động học đặc trưng
Một bộ phân loại tuyến tính chỉ vẽ được một đường thẳng (hoặc siêu phẳng) trong không gian đặc trưng đầu vào. Khi dữ liệu không tách biệt tuyến tính (ví dụ phân bố hình tròn đồng tâm, parabol, hoặc bài toán XOR):
- **Cách cũ (Manual Feature Engineering, Textbook 9.9.1 & Slides 39–41):** Con người tự thiết kế hàm biến đổi phi tuyến $\mathbf{f}(\mathbf{x}) = [x_1, x_2, x_1 x_2, x_1^2, x_2^2, \dots]$ hoặc các bộ mô tả ảnh phức tạp như **HoG (Histogram of Oriented Gradients)** trong Computer Vision để chiếu dữ liệu lên không gian chiều cao hơn, nơi một siêu phẳng có thể tách được. Nhược điểm: cực kỳ tốn công sức chuyên gia, đặc thù theo từng miền (domain-specific), và khó tổng quát hóa (ví dụ ảnh pixel thô có hàng triệu chiều tương tác).
- **Cách của Deep Neural Networks (Slides 22–25):** Thay vì cố định $\mathbf{f}(\mathbf{x})$ bằng tay, ta xếp nhiều tầng tính toán tuyến tính kèm hàm kích hoạt phi tuyến $g(\cdot)$ trước tầng Softmax cuối cùng:
  $$\mathbf{h}^{(1)} = g(W^{(1)}\mathbf{x} + \mathbf{b}^{(1)}), \quad \dots, \quad \hat{\mathbf{y}} = \text{softmax}(W^{(L)}\mathbf{h}^{(L-1)} + \mathbf{b}^{(L)})$$
  Khi đó, **toàn bộ các tầng ẩn đóng vai trò là hàm $\mathbf{f}_{\theta}(\mathbf{x})$ có thể học được!** Tầng cuối vẫn là Multi-Class Logistic Regression, nhưng đầu vào của nó là biểu diễn đặc trưng (learned representations) được tối ưu trực tiếp cho bài toán.

---

## 4. Chinh phục bài toán XOR bằng tay & Hình học

Bài toán **XOR** có 4 điểm đầu vào $(x_1, x_2) \in \{0, 1\}^2$:
- Lớp $0$: $(0, 0)$ và $(1, 1)$
- Lớp $1$: $(0, 1)$ và $(1, 0)$

Không tồn tại đường thẳng nào $w_1 x_1 + w_2 x_2 + b = 0$ tách được hai cặp đường chéo này trên mặt phẳng $(x_1, x_2)$.

### 4.1. Xây dựng mạng 2 tầng giải XOR bằng logic tường minh
Ta biết đẳng thức logic:
$$x_1 \oplus x_2 = (x_1 \lor x_2) \land \neg(x_1 \land x_2)$$
Ta thiết kế tầng ẩn gồm 2 nơ-ron $h_1, h_2$:
1. **Cách 1 — Dùng hàm bước Perceptron ($\mathbb{I}(z \ge 0)$):**
   - Nơ-ron ẩn 1 (cổng **OR**): $h_1 = \mathbb{I}(x_1 + x_2 - 0.5 \ge 0)$
   - Nơ-ron ẩn 2 (cổng **AND**): $h_2 = \mathbb{I}(x_1 + x_2 - 1.5 \ge 0)$
   - Nơ-ron đầu ra ($h_1 \land \neg h_2$): $y = \mathbb{I}(h_1 - h_2 - 0.5 \ge 0)$

2. **Cách 2 — Dùng ReLU ($g(z) = \max(0, z)$, khả vi hầu khắp nơi như mạng hiện đại):**
   - Tầng ẩn:
     $$h_1 = \text{ReLU}(x_1 + x_2), \qquad h_2 = \text{ReLU}(x_1 + x_2 - 1)$$
   - Tầng đầu ra:
     $$z_{\text{out}} = h_1 - 2h_2 - 0.5, \qquad \hat{y} = \mathbb{I}(z_{\text{out}} > 0)$$

### 4.2. Bảng biến đổi tọa độ sang không gian ẩn $(h_1, h_2)$ (đã kiểm chứng bằng Python)

| Đầu vào $(x_1, x_2)$ | Nhãn thật $x_1 \oplus x_2$ | Cách 1 (Step): $(h_1, h_2)$ | Cách 1: $y$ | Cách 2 (ReLU): $(h_1, h_2)$ | Cách 2: $z_{\text{out}} = h_1 - 2h_2 - 0.5$ | Dự đoán $\hat{y}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $(0, 0)$ | **0** | $(0, 0)$ | 0 | $(0, 0)$ | $-0.5 < 0$ | **0** |
| $(0, 1)$ | **1** | $(1, 0)$ | 1 | $(1, 0)$ | $+0.5 > 0$ | **1** |
| $(1, 0)$ | **1** | $(1, 0)$ | 1 | $(1, 0)$ | $+0.5 > 0$ | **1** |
| $(1, 1)$ | **0** | $(1, 1)$ | 0 | $(2, 1)$ | $-0.5 < 0$ | **0** |

**Ý nghĩa hình học tuyệt đẹp:**
Trong không gian gốc $(x_1, x_2)$, $(0,1)$ và $(1,0)$ nằm ở hai góc đối diện bị ngăn cách bởi đường chéo $(0,0)-(1,1)$. Nhưng qua phép biến đổi phi tuyến của tầng ẩn (ReLU), **cả hai điểm $(0,1)$ và $(1,0)$ gập lại trùng khít lên cùng một tọa độ $(h_1, h_2) = (1, 0)$**, còn $(0,0) \mapsto (0,0)$ và $(1,1) \mapsto (2,1)$. Trên mặt phẳng mới $(h_1, h_2)$, chỉ cần **một đường thẳng duy nhất** $h_1 - 2h_2 - 0.5 = 0$ (tức $h_2 = \frac{1}{2}h_1 - \frac{1}{4}$) là tách sạch lớp $1$ ở phía dưới đường thẳng khỏi lớp $0$ ở phía trên!

---

## 5. Tại sao BẮT BUỘC phải có Hàm kích hoạt Phi tuyến (Non-Linear Activation)?

### 5.1. Chứng minh đại số: Sụp đổ tuyến tính (Linear Collapse)
Giả sử ta xây một mạng 2 tầng **không có hàm kích hoạt phi tuyến** (tức $g(z) = z$):
- Tầng 1: $\mathbf{h} = W_1 \mathbf{x} + \mathbf{b}_1$
- Tầng 2: $\mathbf{y} = W_2 \mathbf{h} + \mathbf{b}_2$

Thế $\mathbf{h}$ vào $\mathbf{y}$:
$$\mathbf{y} = W_2 (W_1 \mathbf{x} + \mathbf{b}_1) + \mathbf{b}_2 = (W_2 W_1)\mathbf{x} + (W_2 \mathbf{b}_1 + \mathbf{b}_2) = W_{\text{eff}}\mathbf{x} + \mathbf{b}_{\text{eff}}$$
trong đó $W_{\text{eff}} = W_2 W_1$ là một ma trận đơn lẻ và $\mathbf{b}_{\text{eff}} = W_2 \mathbf{b}_1 + \mathbf{b}_2$ là một vector đơn lẻ.

**Kết luận:** Bằng quy nạp, một mạng sâu **1000 tầng** không có phi tuyến tính $g(\cdot)$ **tương đương toán học tuyệt đối** với một mô hình tuyến tính **1 tầng** duy nhất — hoàn toàn bất lực trước bài toán XOR!

### 5.2. So sánh các hàm kích hoạt phổ biến (Slide 26)

| Hàm kích hoạt | Công thức $g(z)$ | Miền giá trị | Đạo hàm $g'(z)$ | Ưu điểm | Nhược điểm |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **Sigmoid** | $\frac{1}{1 + e^{-z}}$ | $(0, 1)$ | $g(z)(1 - g(z))$ | Mượt, dễ hiểu như xác suất (dùng ở đầu ra nhị phân). | **Vanishing Gradient:** $\max g'(z) = 0.25$ tại $z=0$, tiến về $0$ nhanh khi $|z|$ lớn; đầu ra không đối xứng quanh $0$. |
| **Tanh** | $\frac{e^z - e^{-z}}{e^z + e^{-z}}$ | $(-1, 1)$ | $1 - g(z)^2$ | Đối xứng quanh $0$ (zero-centered), đạo hàm cực đại $= 1$ tại $z=0$, hội tụ nhanh hơn Sigmoid. | Vẫn bị **Vanishing Gradient** ở hai đuôi bão hòa ($|z|$ lớn). |
| **ReLU** | $\max(0, z)$ | $[0, +\infty)$ | $\begin{cases} 1 & z > 0 \\ 0 & z < 0 \end{cases}$ | **Không bão hòa ở miền dương** ($g'(z)=1$ giữ nguyên gradient qua nhiều tầng); tính toán cực nhanh (chỉ so sánh với 0). | **Dying ReLU:** nếu $z < 0$ với mọi mẫu, đạo hàm luôn bằng $0$, nơ-ron "chết" vĩnh viễn không cập nhật được nữa. |

---

## 6. Định lý Xấp xỉ Phổ quát (Universal Function Approximation) & Overfitting

### 6.1. Phát biểu & Trực giác hình học (Slides 28–30)
> **Định lý (Cybenko 1989; Hornik 1991; Leshno & Schocken 1991):** Một mạng nơ-ron 2 tầng (1 tầng ẩn với số lượng nơ-ron đủ lớn và hàm kích hoạt phi tuyến bị chặn/không đa thức như Sigmoid hoặc ReLU) có thể xấp xỉ **bất kỳ hàm liên tục nào** trên miền đóng bị chặn với độ chính xác tùy ý.

**Trực giác trực quan (cách các hàm ReLU/Sigmoid ghép lại thành đường cong bất kỳ):**
- **Với Sigmoid:** Hai nơ-ron Sigmoid ngược dấu dịch chuyển cạnh nhau $\sigma(M(x - a)) - \sigma(M(x - b))$ tạo ra một **cục lồi hình chữ nhật (bump)** có chiều cao tùy chỉnh trên đoạn $[a, b]$. Cộng nhiều cục lồi này lại giống như ghép các cột Riemann để xấp xỉ mọi đường cong!
- **Với ReLU:** Mỗi nơ-ron $\text{ReLU}(w_i x + b_i)$ tạo ra một điểm gãy khúc (hinge) tại $x = -b_i/w_i$. Tổ hợp tuyến tính $\sum_i c_i \text{ReLU}(w_i x + b_i)$ tạo thành một **hàm tuyến tính từng khúc (piecewise linear)** — càng nhiều nơ-ron ẩn, số đoạn gấp khúc càng dày và bám sát mọi đường cong liên tục.

### 6.2. Sức chứa mô hình (Capacity), Overfitting & Early Stopping (Slides 27–28, 35)
- **Định lý chỉ nói về khả năng biểu diễn (existence), không đảm bảo khả năng tổng quát hóa (generalization)!**
- Khi tăng số lượng nơ-ron/tầng, mạng có sức chứa lớn dễ **học vẹt nhiễu** của tập train (*overfitting* / *memorizing training data*).
- **Đồ thị điển hình:** Độ chính xác trên tập Train tăng đều lên gần $100\%$, nhưng trên tập **Validation / Held-out**, độ chính xác tăng lên một đỉnh rồi **bắt đầu giảm xuống**.
- **Giải pháp cốt lõi trong CS188:** **Early Stopping** — theo dõi hiệu năng trên tập validation sau mỗi epoch và **dừng huấn luyện ngay khi validation accuracy bắt đầu đi xuống** (hoặc validation loss bắt đầu tăng).

---

## 7. Huấn luyện mạng sâu: Computation Graphs & Backpropagation

### 7.1. Nguyên lý hoạt động (Slides 32–34)
Khi mạng có hàng triệu trọng số, việc viết công thức đạo hàm bằng tay cho từng trọng số là bất khả thi. Các framework hiện đại (PyTorch, TensorFlow) biểu diễn biểu thức tính toán dưới dạng **Đồ thị tính toán (Computation Graph)** và dùng **Automatic Differentiation (Autodiff)** qua hai pha:
1. **Forward Pass (Lượt xuôi):** Tính giá trị từng nút từ đầu vào đến Loss $L$, đồng thời **lưu đệm (cache)** các giá trị trung gian (như $z, a$) cần dùng cho đạo hàm.
2. **Backward Pass / Backpropagation (Lượt ngược):** Đi ngược từ $L$ ($\frac{\partial L}{\partial L} = 1$) về đầu vào theo **Chain Rule**:
   $$\frac{\partial L}{\partial x} = \frac{\partial L}{\partial z} \cdot \frac{\partial z}{\partial x} \quad (\text{Upstream gradient} \times \text{Local gradient})$$
   **Chi phí tính toán:** Thời gian chạy Backward Pass chỉ xấp xỉ bằng Forward Pass!

### 7.2. Quy tắc truyền gradient tại các cổng cơ bản
- **Cổng cộng ($z = x + y$):** Phân phối nguyên vẹn (*gradient distributor*): $\frac{\partial L}{\partial x} = \frac{\partial L}{\partial z} \cdot 1$, $\frac{\partial L}{\partial y} = \frac{\partial L}{\partial z} \cdot 1$.
- **Cổng nhân ($z = x \cdot y$):** Đổi chéo (*gradient swapper*): $\frac{\partial L}{\partial x} = \frac{\partial L}{\partial z} \cdot y$, $\frac{\partial L}{\partial y} = \frac{\partial L}{\partial z} \cdot x$.
- **Cổng `ReLU` ($a = \max(0, z)$):** Van đóng/mở (*gradient router*): nếu $z > 0$ thì cho đi qua ($\frac{\partial L}{\partial z} = \frac{\partial L}{\partial a}$), nếu $z \le 0$ thì chặn về $0$.
- **Cổng `exp` ($u = e^v$):** Nhân với chính giá trị forward: $\frac{\partial L}{\partial v} = \frac{\partial L}{\partial u} \cdot e^v = \frac{\partial L}{\partial u} \cdot u$.
- **Nhánh rẽ quạt (Fan-out):** Nếu biến $a$ đi tới nhiều nhánh con (ví dụ $z_2$ và $p$), **tổng hợp (cộng) gradient từ tất cả các nhánh gửi về**:
  $$\frac{\partial L}{\partial a} = \left.\frac{\partial L}{\partial a}\right|_{\text{nhánh 1}} + \left.\frac{\partial L}{\partial a}\right|_{\text{nhánh 2}}$$

### 7.3. Ví dụ tính tay đầy đủ Forward + Backward (đã kiểm chứng bằng Python & Sai phân hữu hạn)

Xét đồ thị tính toán chứa đầy đủ `+`, `*`, `ReLU`, `exp`, **nhánh rẽ quạt (skip connection)** và $L_2$ Loss:
- **Tham số & đầu vào:** $x = 2.0,\; w_1 = -1.5,\; b_1 = 4.0,\; w_2 = 0.5,\; y^* = 1.0$.
- **Các phép toán:**
  1. $m_1 = w_1 \cdot x$
  2. $z_1 = m_1 + b_1$
  3. $a_1 = \max(0, z_1)$ (`ReLU`)
  4. $a_1$ rẽ nhánh (*fan-out*): $p = w_2 \cdot a_1$ và $z_2 = p + a_1$ (kết nối tắt)
  5. Hàm Sigmoid tách thành các nút sơ cấp: $u_1 = -z_2 \;\to\; u_2 = \exp(u_1) \;\to\; u_3 = 1 + u_2 \;\to\; \hat{y} = \frac{1}{u_3}$
  6. Sai số & Loss: $e = \hat{y} - y^* \;\to\; L = \frac{1}{2} e^2$

#### Bước 1: Forward Pass (lưu các giá trị trung gian)
- $m_1 = (-1.5)(2.0) = -3.000000$
- $z_1 = -3.0 + 4.0 = 1.000000$
- $a_1 = \max(0, 1.0) = 1.000000$
- $p = 0.5 \times 1.0 = 0.500000$
- $z_2 = 0.5 + 1.0 = 1.500000$
- $u_1 = -1.500000 \;\to\; u_2 = e^{-1.5} \approx 0.223130 \;\to\; u_3 = 1.223130 \;\to\; \hat{y} = \frac{1}{1.223130} \approx 0.817574$
- $e = 0.817574 - 1.0 = -0.182426$
- $L = \frac{1}{2}(-0.182426)^2 \approx 0.016640$

#### Bước 2: Backward Pass (truyền ngược từ $L$ về các trọng số)
1. $\frac{\partial L}{\partial e} = e = -0.182426 \implies \frac{\partial L}{\partial \hat{y}} = \frac{\partial L}{\partial e} \cdot 1 = -0.182426$
2. Qua nút $1/u_3$: $\frac{\partial L}{\partial u_3} = (-0.182426) \cdot \left(-\frac{1}{1.223130^2}\right) = +0.121938$
3. Qua nút $+1$: $\frac{\partial L}{\partial u_2} = 0.121938$
4. Qua nút `exp`: $\frac{\partial L}{\partial u_1} = 0.121938 \cdot u_2 = 0.121938 \times 0.223130 = +0.027208$
5. Qua nút đổi dấu $-z_2$: $\frac{\partial L}{\partial z_2} = -0.027208$ *(Kiểm tra nhanh công thức gộp Sigmoid: $e \cdot \hat{y}(1-\hat{y}) = -0.182426 \times 0.817574 \times 0.182426 = -0.027208$, khớp tuyệt đối!)*
6. Qua cổng `+` ($z_2 = p + a_1$):
   - $\frac{\partial L}{\partial p} = -0.027208$
   - $\left.\frac{\partial L}{\partial a_1}\right|_{\text{skip}} = -0.027208$
7. Qua cổng `*` ($p = w_2 \cdot a_1$):
   - $\frac{\partial L}{\partial w_2} = \frac{\partial L}{\partial p} \cdot a_1 = (-0.027208)(1.0) = \mathbf{-0.027208}$
   - $\left.\frac{\partial L}{\partial a_1}\right|_{\text{mult}} = \frac{\partial L}{\partial p} \cdot w_2 = (-0.027208)(0.5) = -0.013604$
8. **Tổng hợp tại nhánh rẽ quạt $a_1$:**
   $$\frac{\partial L}{\partial a_1} = \left.\frac{\partial L}{\partial a_1}\right|_{\text{skip}} + \left.\frac{\partial L}{\partial a_1}\right|_{\text{mult}} = -0.027208 + (-0.013604) = -0.040812$$
9. Qua cổng `ReLU` ($z_1 = 1.0 > 0 \implies$ đạo hàm $= 1$): $\frac{\partial L}{\partial z_1} = -0.040812$
10. Qua cổng `+` ($z_1 = m_1 + b_1$):
    - $\frac{\partial L}{\partial b_1} = \mathbf{-0.040812}$
    - $\frac{\partial L}{\partial m_1} = -0.040812$
11. Qua cổng `*` ($m_1 = w_1 \cdot x$):
    - $\frac{\partial L}{\partial w_1} = \frac{\partial L}{\partial m_1} \cdot x = (-0.040812)(2.0) = \mathbf{-0.081624}$
    - $\frac{\partial L}{\partial x} = \frac{\partial L}{\partial m_1} \cdot w_1 = (-0.040812)(-1.5) = \mathbf{+0.061218}$

*(Tất cả gradient $\frac{\partial L}{\partial x}, \frac{\partial L}{\partial w_1}, \frac{\partial L}{\partial b_1}, \frac{\partial L}{\partial w_2}$ đã được đối chiếu bằng sai phân hữu hạn $\frac{L(\theta+\epsilon)-L(\theta-\epsilon)}{2\epsilon}$ với $\epsilon = 10^{-6}$, sai lệch $< 2 \times 10^{-11}$.)*

---

## 8. Giải chi tiết Discussion 11 (`cs188-sp25-disc11-regular-sols.pdf`)

### 8.1. Bài 1: Optimization — Logistic Regression với Cross-Entropy Loss
Cho $h(\mathbf{x}) = s\left(\sum_i w_i x_i\right)$ với $s(\gamma) = \frac{1}{1+e^{-\gamma}}$ và hàm mất mát cho từng mẫu:
$$L = -\big[y \ln h(\mathbf{x}) + (1 - y) \ln(1 - h(\mathbf{x}))\big]$$
- **(a) Đạo hàm Sigmoid:** $s'(\gamma) = -(1+e^{-\gamma})^{-2}(-e^{-\gamma}) = \frac{1}{1+e^{-\gamma}}\cdot\frac{e^{-\gamma}}{1+e^{-\gamma}} = s(\gamma)(1-s(\gamma))$.
- **(b) Đạo hàm theo $w_j$:** Áp dụng Chain Rule và câu (a):
  $$\frac{dL}{dw_j} = -\left[\frac{y}{h(\mathbf{x})} h(\mathbf{x})(1-h(\mathbf{x}))x_j - \frac{1-y}{1-h(\mathbf{x})} h(\mathbf{x})(1-h(\mathbf{x}))x_j\right] = -x_j\big(y - h(\mathbf{x})\big)$$
- **(c) Vector Gradient:** $\nabla_{\mathbf{w}} L = -\mathbf{x}\big(y - h(\mathbf{x})\big)$.
- **(d) Cập nhật SGD với step size $\eta$:** $\mathbf{w} \leftarrow \mathbf{w} - \eta \nabla_{\mathbf{w}} L = \mathbf{w} + \eta \mathbf{x}\big(y - h(\mathbf{x})\big)$. *(Lưu ý: dạng thức giống hệt quy tắc cập nhật Perceptron, nhưng thay nhãn dự đoán cứng bằng sai số xác suất mượt $y - h(\mathbf{x})$!)*

### 8.2. Bài 2: Neural Nets — Backpropagation trên mạng 2 tầng đơn giản
Mạng chuỗi: $x \xrightarrow{\cdot w_1} z_1 \xrightarrow{g_1} a_1 \xrightarrow{\cdot w_2} z_2 \xrightarrow{g_2} a_2 \to \text{Loss}(a_2, y^*) = \frac{1}{2}(a_2 - y^*)^2$, với $g_1, g_2$ là Sigmoid.
1. **Forward pass:** $z_1 = x w_1,\; a_1 = g_1(z_1),\; z_2 = a_1 w_2,\; a_2 = g_2(z_2)$.
2. **Đạo hàm theo $w_2$:**
   $$\frac{\partial \text{Loss}}{\partial w_2} = \frac{\partial \text{Loss}}{\partial a_2}\frac{\partial a_2}{\partial z_2}\frac{\partial z_2}{\partial w_2} = (a_2 - y^*) \cdot a_2(1 - a_2) \cdot a_1$$
3. **Đạo hàm theo $w_1$ (Chain Rule qua 5 mắt xích):**
   $$\frac{\partial \text{Loss}}{\partial w_1} = \frac{\partial \text{Loss}}{\partial a_2}\frac{\partial a_2}{\partial z_2}\frac{\partial z_2}{\partial a_1}\frac{\partial a_1}{\partial z_1}\frac{\partial z_1}{\partial w_1} = (a_2 - y^*) \cdot a_2(1 - a_2) \cdot w_2 \cdot a_1(1 - a_1) \cdot x$$
4. **Cập nhật Gradient Descent:** $w_1 \leftarrow w_1 - \alpha \frac{\partial \text{Loss}}{\partial w_1}$.

---

## 9. Kết nối tới AI Hiện đại (Slides 37–47)

- **Cuộc cách mạng Thị giác Máy tính (AlexNet, 2012 — Slides 39–46):** Trước năm 2012, các hệ thống nhận dạng vật thể dùng đặc trưng thiết kế thủ công như **HoG** kết hợp với bộ phân loại tuyến tính/SVM, hiệu năng trên ImageNet cải thiện rất chậm qua từng năm. Năm 2012, mạng nơ-ron tích chập sâu (**CNN — AlexNet**) tự động học các tầng đặc trưng phân cấp (từ cạnh, góc ở tầng nông đến bộ phận vật thể ở tầng sâu) đã tạo ra bước nhảy vọt giảm mạnh tỷ lệ lỗi, mở ra kỷ nguyên Deep Learning.
- **Từ MLP đến CNN và Transformers (Slide 47 — Lecture 24):** Dù cấu trúc kết nối khác nhau (CNN dùng tích chập chia sẻ trọng số cho không gian ảnh; **Transformers** dùng cơ chế Self-Attention cho chuỗi văn bản/đa phương thức), tất cả đều vận hành trên cùng 3 nguyên lý cốt lõi của Lecture 22: **biểu diễn phi tuyến phân tầng**, **tối ưu hóa bằng Mini-Batch Gradient Descent**, và **lan truyền ngược (Backpropagation)**.

---

## 10. Top 6 Câu hỏi Vấn đáp Khó (Q&A) kèm Trả lời Chuẩn

1. **Hỏi:** *Nếu Định lý Xấp xỉ Phổ quát khẳng định chỉ cần **1 tầng ẩn** (mạng 2 tầng) đủ rộng là xấp xỉ được mọi hàm liên tục, tại sao thực tế người ta lại xây mạng **sâu (Deep)** nhiều tầng?*
   **Đáp:** Định lý chỉ đảm bảo *tồn tại* mạng 2 tầng xấp xỉ được, nhưng số nơ-ron cần thiết ở tầng ẩn đơn lẻ đó có thể tăng theo cấp số mũ theo số chiều đầu vào. Mạng sâu phân rã hàm phức tạp thành các đặc trưng phân cấp (hierarchical features) tái sử dụng qua nhiều tầng, nhờ đó đạt cùng độ biểu diễn với số tham số ít hơn theo cấp số mũ và tổng quát hóa tốt hơn.

2. **Hỏi:** *Tại sao trong Lecture 22 slide dùng **Gradient Ascent** với Log-Likelihood, còn trong Discussion 11 và code PyTorch lại dùng **Gradient Descent** với Cross-Entropy?*
   **Đáp:** Hai cách hoàn toàn tương đương toán học. Cực đại hóa $\sum \log P(y^{(i)}|x^{(i)}; w)$ (Gradient Ascent: $w \leftarrow w + \alpha \nabla ll$) chính là cực tiểu hóa $-\sum \log P(y^{(i)}|x^{(i)}; w)$, tức Negative Log-Likelihood / Cross-Entropy Loss (Gradient Descent: $w \leftarrow w - \alpha \nabla L$).

3. **Hỏi:** *Tại sao hàm ReLU $\max(0, z)$ không khả vi tại đúng $z = 0$ mà vẫn dùng được cho Gradient Descent?*
   **Đáp:** Về mặt xác suất, khi trọng số khởi tạo liên tục, xác suất một nút rơi đúng vào $z = 0$ bằng $0$; về mặt thực hành, ta quy ước subgradient tại $z = 0$ bằng $0$ (như Slide 26 ghi $g'(z) = 0$ khi $z \le 0$). Đổi lại, ReLU giữ $g'(z) = 1$ trên toàn miền $z > 0$, giải quyết triệt để vấn đề triệt tiêu đạo hàm (vanishing gradient) của Sigmoid/Tanh.

4. **Hỏi:** *Tại sao với bài toán phân loại nhị phân dùng Sigmoid ở đầu ra, Cross-Entropy lại huấn luyện tốt hơn $L_2$ Loss?*
   **Đáp:** Với $L_2 = \frac{1}{2}(y - \hat{y})^2$, đạo hàm theo logit $z$ có thêm thừa số $\sigma'(z) = \hat{y}(1-\hat{y})$. Khi dự đoán sai nặng ($\hat{y} \to 0$ khi $y=1$), $\hat{y}(1-\hat{y}) \to 0$ làm gradient biến mất. Ngược lại, đạo hàm của Cross-Entropy triệt tiêu thừa số này, cho $\frac{\partial L_{\text{CE}}}{\partial z} = \hat{y} - y$, tỷ lệ thuận trực tiếp với độ lớn sai số.

5. **Hỏi:** *Khi một nơ-ron hoặc biến trung gian (như $a_1$) được dùng ở nhiều nơi (fan-out / skip connection), tại sao ở Backward Pass ta lại **cộng** các gradient từ các nhánh gửi về thay vì nhân hay lấy trung bình?*
   **Đáp:** Theo Quy tắc Dây chuyền Đa biến (Multivariable Chain Rule), nếu $L = f(u(a), v(a))$, thì $\frac{\partial L}{\partial a} = \frac{\partial L}{\partial u}\frac{\partial u}{\partial a} + \frac{\partial L}{\partial v}\frac{\partial v}{\partial a}$. Thay đổi nhỏ $\Delta a$ đồng thời gây ra hai hiệu ứng cộng dồn lên $L$ qua cả hai con đường, nên độ nhạy tổng cộng phải là tổng các đạo hàm riêng.

6. **Hỏi:** *Mini-Batch Gradient Descent có kích thước batch $m$ càng lớn có phải càng tốt không?*
   **Đáp:** Không hẳn. Batch quá lớn làm mỗi bước tốn nhiều VRAM và tính toán hơn, đồng thời gradient quá "mượt" dễ khiến mô hình hội tụ vào các cực tiểu nhọn (sharp minima) có khả năng tổng quát hóa kém hơn, trong khi một lượng nhiễu vừa phải từ mini-batch nhỏ/vừa giúp thuật toán thoát khỏi cực tiểu xấu và tìm đến vùng phẳng (flat minima) tổng quát hóa tốt hơn.
