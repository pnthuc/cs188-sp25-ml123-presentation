# Bài 00: Kiến Thức Nền Tảng Trước Khi Vào Machine Learning (CS188 Lec 1–19 → Lec 20–22)

> **Tài liệu chuẩn bị giảng dạy CS188 Spring 2025 (UC Berkeley)**  
> **Nhóm thực hiện:** Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228)  
> **Mục tiêu:** Hệ thống hóa toàn bộ kiến thức tiền đề từ các bài giảng trước (Lec 1–19) và toán học cốt lõi để tự tin làm chủ bộ ba bài giảng **ML I (Naive Bayes – Lec 20)**, **ML II (Perceptrons – Lec 21)** và **ML III (Neural Networks – Lec 22)**.

---

## Mục Lục
1. [Bước Ngoặt Lớn Trong CS188: Từ "Con Người Lập Trình Luật" Sang "Máy Tự Học Từ Dữ Liệu"](#1-bước-ngoặt-lớn-trong-cs188-từ-con-người-lập-trình-luật-sang-máy-tự-học-từ-dữ-liệu)
2. [Nền Tảng Xác Suất (CS188 Lec 12: Probability)](#2-nền-tảng-xác-suất-cs188-lec-12-probability)
3. [Bayes' Nets & Độc Lập Có Điều Kiện (CS188 Lec 13–14)](#3-bayes-nets--độc-lập-có-điều-kiện-cs188-lec-1314)
4. [CPTs Đến Từ Đâu? Cầu Nối Từ HMMs (Lec 18–19) Sang Học Tham Số (MLE)](#4-cpts-đến-từ-đâu-cầu-nối-từ-hmms-lec-1819-sang-học-tham-số-mle)
5. [Ôn Tập Toán Học Cốt Lõi Cho Lec 21–22 (Perceptron & Neural Networks)](#5-ôn-tập-toán-học-cốt-lõi-cho-lec-2122-perceptron--neural-networks)
6. [10 Câu Hỏi Tự Kiểm Tra (Kèm Lời Giải Chi Tiết Từng Bước)](#6-10-câu-hỏi-tự-kiểm-tra-kèm-lời-giải-chi-tiết-từng-bước)

---

## 1. Bước Ngoặt Lớn Trong CS188: Từ "Con Người Lập Trình Luật" Sang "Máy Tự Học Từ Dữ Liệu"

Nếu nhìn lại toàn bộ hành trình CS188 Spring 2025, ta thấy một sự chuyển dịch tư duy (paradigm shift) cực kỳ rõ rệt giữa **Phần 1–3 (Lec 1–19)** và **Phần 4 (Lec 20–22)**:

| Giai đoạn | Nội dung CS188 | Con người phải làm gì? | Máy làm gì? |
| :--- | :--- | :--- | :--- |
| **Phần 1: Search & CSPs (Lec 1–6)** | DFS/BFS, A*, CSPs | Tự thiết kế hàm chi phí, hàm heuristic $h(s)$, các ràng buộc (constraints). | Tìm đường đi / lời giải tối ưu dựa trên luật đã cho sẵn. |
| **Phần 1b: Game Trees (Lec 7)** | Minimax, Alpha-Beta | Tự thiết kế hàm đánh giá $\text{Eval}(s)$. | Duyệt cây trò chơi để chọn nước đi tốt nhất. |
| **Phần 2: MDPs & RL (Lec 8–11)** | Value Iteration, Q-Learning | Với MDP: cho sẵn $T(s,a,s')$, $R(s,a,s')$. Với RL: thiết kế đặc trưng $f(s,a)$. | **Approximate Q-Learning** bắt đầu tự học trọng số $w$ từ trải nghiệm! |
| **Phần 3: Probabilistic Reasoning (Lec 12–19)** | Probability, Bayes' Nets, HMMs | Tự vẽ đồ thị nhân quả và **cho sẵn bảng xác suất (CPTs)**. | Suy diễn (inference) $P(\text{Query} \mid \text{Evidence})$. |
| **Phần 4: Machine Learning (Lec 20–22)** | Naive Bayes, Perceptrons, Neural Nets | **Không viết luật cứng, không điền CPT bằng tay!** Chỉ chọn mô hình và cung cấp **Dữ liệu (Data)**. | **Tự học tham số** ($\text{CPTs}$ hoặc trọng số $w$) từ dữ liệu để dự đoán nhãn $Y$ cho dữ liệu mới. |

### Hai cây cầu nối quan trọng từ Lec 7 và Lec 10–11 sang ML
Thực ra, Machine Learning không hề "từ trên trời rơi xuống" ở Lec 20. CS188 đã ngầm chuẩn bị cho bạn qua 2 bài giảng trước đó:

1. **Cầu nối 1 — Hàm đánh giá tuyến tính trong Game Trees (Lec 7):**  
   Khi chơi Pacman hay Cờ vua, cây trò chơi quá sâu để duyệt đến lá. Ta xấp xỉ giá trị một trạng thái $s$ bằng tổ hợp tuyến tính của các đặc trưng (features):
   $$V(s) = w_1 f_1(s) + w_2 f_2(s) + \dots + w_n f_n(s) = w \cdot f(s)$$
   Ở Lec 7, con người phải *đoán mò* các trọng số $w_i$ (ví dụ: $w_{\text{food}} = +10, w_{\text{ghost}} = -500$).

2. **Cầu nối 2 — Approximate Q-Learning trong RL (Lec 10–11):**  
   Ta cũng dùng dạng tuyến tính $Q(s, a) = w \cdot f(s, a)$, nhưng lần này **máy tự cập nhật $w$** sau mỗi bước đi qua quy tắc:
   $$w_i \leftarrow w_i + \alpha \Big[ \big(r + \gamma \max_{a'} Q(s', a')\big) - Q(s, a) \Big] f_i(s, a)$$
   Hãy nhìn kỹ cấu trúc của công thức này: $\text{Trọng số mới} = \text{Trọng số cũ} + \text{Tốc độ học} \times (\text{Sai số}) \times \text{Đặc trưng}$.  
   Lên **Lec 21 (Perceptron)** và **Lec 22 (Neural Networks)**, bạn sẽ thấy lại chính xác cấu trúc cập nhật này!

> **Tóm tắt 1 câu:** Trước Lec 20, ta giải bài toán *"Biết mô hình $\rightarrow$ Tìm quyết định"*. Từ Lec 20 trở đi, ta giải bài toán *"Có dữ liệu $\rightarrow$ Học mô hình $\rightarrow$ Ra quyết định trên dữ liệu chưa từng thấy"*.

---

## 2. Nền Tảng Xác Suất (CS188 Lec 12: Probability)

Để hiểu **Naive Bayes (Lec 20)**, ta bắt buộc phải nắm vững ký hiệu và các phép biến đổi xác suất chuẩn của CS188 Lec 12.

### 2.1. Biến ngẫu nhiên (Random Variables) & Phân phối đồng thời (Joint Distribution)
- **Biến ngẫu nhiên:** Ký hiệu bằng **chữ in hoa** ($R, T, W, Y, F_i$). Mỗi biến có một miền giá trị (domain), ví dụ $R \in \{\text{true}, \text{false}\}$ (CS188 thường viết tắt là $\{+r, -r\}$), hoặc $W \in \{\text{sun}, \text{rain}\}$.
- **Xác suất của một giá trị cụ thể (chữ thường):** $P(W = \text{rain}) = 0.1$, viết tắt là $P(\text{rain}) = 0.1$. Luôn thỏa mãn $0 \le P(x) \le 1$ và $\sum_{x} P(x) = 1$.
- **Phân phối đồng thời (Joint Distribution):** $P(X_1, X_2, \dots, X_n)$ gán một xác suất cho **mỗi tổ hợp giá trị** $(x_1, x_2, \dots, x_n)$. Nếu có $n$ biến và mỗi biến có $d$ giá trị, bảng phân phối đồng thời có kích thước **$d^n$** dòng!

### 2.2. Biên hóa (Marginalization) & Xác suất có điều kiện (Conditional Probability)
- **Marginalization (Summing out):** Muốn tính phân phối biên $P(T)$ từ bảng đồng thời $P(T, W)$, ta **cộng dồn** theo biến cần loại bỏ ($W$):
  $$P(t) = \sum_{w} P(t, w)$$
- **Conditional Probability:** Xác suất của $X = x$ khi đã biết bằng chứng (evidence) $Y = y$ (với $P(y) > 0$):
  $$P(x \mid y) = \frac{P(x, y)}{P(y)}$$

### 2.3. Ba quy tắc vàng: Product Rule, Chain Rule, Bayes' Rule
1. **Product Rule (Quy tắc nhân):**
   $$P(x, y) = P(x \mid y) P(y) = P(y \mid x) P(x)$$
2. **Chain Rule (Quy tắc dây chuyền):** Phân rã phân phối đồng thời bất kỳ thành tích các xác suất có điều kiện:
   $$P(x_1, x_2, \dots, x_n) = \prod_{i=1}^{n} P(x_i \mid x_1, \dots, x_{i-1})$$
3. **Bayes' Rule (Định lý Bayes):** Từ Product Rule, chia hai vế cho $P(f)$ (với $Y$ là nhãn cần dự đoán, $F$ là đặc trưng quan sát được):
   $$P(Y \mid F) = \frac{P(F \mid Y)\, P(Y)}{P(F)}$$
   Trong đó (theo ngôn ngữ Machine Learning):
   - $P(Y)$: **Prior** (tiên nghiệm — xác suất nhãn $Y$ trước khi thấy dữ liệu).
   - $P(F \mid Y)$: **Likelihood** (khả năng sinh ra đặc trưng $F$ nếu biết nhãn là $Y$).
   - $P(F)$: **Evidence** (hằng số chuẩn hóa, $P(F) = \sum_y P(F \mid y)P(y)$).
   - $P(Y \mid F)$: **Posterior** (hậu nghiệm — điều ta thực sự muốn biết!).

### 2.4. Tại sao `argmax_y P(y | f) = argmax_y P(y) P(f | y)` lại bỏ được `P(f)`?
Trong Lec 12, CS188 giới thiệu **Normalization Trick (Mẹo chuẩn hóa)**: để tìm $P(Y \mid f)$, ta tính các giá trị *chưa chuẩn hóa* $\text{unnormalized } P(y \mid f) = P(y) P(f \mid y)$, rồi mới chia cho tổng $Z = \sum_y P(y) P(f \mid y) = P(f)$ để tổng bằng $1$.

Khi làm **phân loại (Classification)**, ta chỉ cần chọn nhãn $y^*$ có xác suất hậu nghiệm lớn nhất:
$$\hat{y} = \arg\max_{y} P(y \mid f) = \arg\max_{y} \frac{P(y)\, P(f \mid y)}{P(f)}$$
Vì mẫu số $P(f) > 0$ là **một hằng số dương không phụ thuộc vào $y$**, việc chia tất cả các ứng viên $y$ cho cùng một số dương $P(f)$ **không làm thay đổi thứ tự lớn nhỏ** giữa chúng. Do đó:
$$\arg\max_{y} P(y \mid f) = \arg\max_{y} P(y)\, P(f \mid y)$$
*(Tiết kiệm được hoàn toàn bước tính tổng $P(f)$ trên hàng triệu tổ hợp!)*

### 2.5. Ví dụ số cụ thể: Phân loại thời tiết từ mặt sân (CS188 Lec 12 Quiz)
Trong bài giảng Lec 12 (slide 50–51), ta có:
- **Prior $P(W)$:** $P(\text{sun}) = 0.8$, $P(\text{rain}) = 0.2$.
- **Likelihood $P(D \mid W)$** (mặt sân $D \in \{\text{wet}, \text{dry}\}$):
  - $P(\text{dry} \mid \text{sun}) = 0.9$, $P(\text{wet} \mid \text{sun}) = 0.1$
  - $P(\text{dry} \mid \text{rain}) = 0.3$, $P(\text{wet} \mid \text{rain}) = 0.7$

**Câu hỏi:** Sáng nay bước ra thấy sân **khô** ($D = \text{dry}$). Hỏi xác suất trời nắng hay mưa cao hơn?
- Tính phần chưa chuẩn hóa $P(w) P(\text{dry} \mid w)$:
  - Với $w = \text{sun}$: $0.8 \times 0.9 = 0.72$
  - Với $w = \text{rain}$: $0.2 \times 0.3 = 0.06$
- Nếu chỉ cần **dự đoán nhãn** ($\arg\max_w$), ta kết luận ngay: $\hat{w} = \text{sun}$ vì $0.72 > 0.06$ (không cần tính $P(\text{dry})$!).
- Nếu muốn biết **xác suất chính xác**, ta chuẩn hóa bằng $Z = P(\text{dry}) = 0.72 + 0.06 = 0.78$:
  - $P(\text{sun} \mid \text{dry}) = \frac{0.72}{0.78} = \frac{12}{13} \approx 0.923$
  - $P(\text{rain} \mid \text{dry}) = \frac{0.06}{0.78} = \frac{1}{13} \approx 0.077$

---

## 3. Bayes' Nets & Độc Lập Có Điều Kiện (CS188 Lec 13–14)

### 3.1. Thảm họa $2^n$ của bảng phân phối đồng thời đầy đủ
Giả sử ta muốn xây dựng bộ lọc email rác ($Y \in \{\text{spam}, \text{ham}\}$) dựa trên $n$ đặc trưng nhị phân $F_1, F_2, \dots, F_n$ (ví dụ: $F_i = 1$ nếu từ thứ $i$ trong từ điển xuất hiện trong email).
- Nếu dùng **Full Joint Distribution** $P(Y, F_1, \dots, F_n)$: bảng xác suất có $2 \times 2^n = 2^{n+1}$ dòng (tức cần lưu và ước lượng $2^{n+1} - 1 \approx O(2^n)$ tham số).
- Chỉ với $n = 30$ từ vựng: $2^{30} \approx 10^9$ (1 tỷ tham số!). Với từ điển $n = 10{,}000$ từ: $2^{10{,}000}$ lớn hơn gấp bội số nguyên tử trong vũ trụ quan sát được! **Không thể lưu trữ, và càng không thể học đủ dữ liệu cho từng ô trong bảng.**

### 3.2. Cấu trúc Common Cause (Lec 14) & Xương sống của Naive Bayes
Trong **Lec 13–14**, CS188 giải bài toán $2^n$ bằng **Bayes' Net**: biểu diễn phân phối đồng thời bằng đồ thị có hướng không chu trình (DAG), trong đó:
$$P(x_1, \dots, x_n) = \prod_{i=1}^{n} P(x_i \mid \text{parents}(X_i))$$

Hãy nhớ lại **Triple Type 2: Common Cause (Nguyên nhân chung)** trong **Lec 14** (ví dụ: `Project due` $\to$ `Forums busy` và `Lab full`):
- Hai hiệu ứng $F_i$ và $F_j$ **không** độc lập tuyệt đối ($F_i \not\perp F_j$), vì khi diễn đàn đông thì phòng lab cũng dễ đông theo.
- Nhưng **khi đã biết nguyên nhân chung $Y$**, mọi đường truyền ảnh hưởng giữa các hiệu ứng bị **chặn đứng (d-separated)**:
  $$F_i \perp F_j \mid Y \quad (\forall i \neq j)$$
  Tức là: $P(F_1, F_2, \dots, F_n \mid Y) = \prod_{i=1}^{n} P(F_i \mid Y)$.

Khi áp dụng cấu trúc hình sao (Common Cause) này cho bài toán phân loại với nhãn $Y$ làm gốc và $n$ đặc trưng $F_1, \dots, F_n$ làm lá:
```
        Y  (Nhãn: Spam / Ham)
     /  |  \
   F1  F2 ... Fn   (Các đặc trưng quan sát được)
```
Ta thu được công thức cốt lõi của **Mô hình Naive Bayes (Lec 20)**:
$$P(Y, F_1, \dots, F_n) = P(Y) \prod_{i=1}^{n} P(F_i \mid Y)$$

**Độ phức tạp tham số giảm từ $O(2^n)$ xuống còn $O(n)$!**  
Cụ thể với $Y$ nhị phân và $n$ đặc trưng nhị phân $F_i$:
- Bảng $P(Y)$: cần **1** tham số độc lập ($P(Y=1)$, vì $P(Y=0) = 1 - P(Y=1)$).
- Mỗi bảng $P(F_i \mid Y)$: có 2 hàng ứng với $Y=0$ và $Y=1$, mỗi hàng cần **1** tham số độc lập ($P(F_i=1 \mid Y=y)$). Tổng cộng $2n$ tham số.
- **Tổng số tham số:** chỉ **$2n + 1 = O(n)$**! Với $n = 10{,}000$ từ, ta chỉ cần học $20{,}001$ con số thay vì $2^{10{,}001}$!

> **Tại sao gọi là "Naive" (Ngây thơ)?** Vì thực tế các từ trong email *có* liên quan đến nhau (ví dụ thấy từ `"credit"` thì hay đi kèm `"card"`), không thực sự độc lập có điều kiện hoàn toàn. Nhưng giả định "ngây thơ" $F_i \perp F_j \mid Y$ giúp mô hình cực kỳ gọn nhẹ, nhanh và hoạt động đáng kinh ngạc trong thực tế!

---

## 4. CPTs Đến Từ Đâu? Cầu Nối Từ HMMs (Lec 18–19) Sang Học Tham Số (MLE)

Trong suốt **Lec 13–19** (từ Bayes' Nets đến Hidden Markov Models — HMMs với ma trận chuyển trạng thái $P(X_t \mid X_{t-1})$ và ma trận phát xạ $P(E_t \mid X_t)$), mọi bài tập đều bắt đầu bằng cụm từ: *"Given the following CPTs..."* (Cho trước các bảng xác suất có điều kiện).

**Câu hỏi đặt ra ở ngưỡng cửa Lec 20:** Ngoài đời thực, ai viết ra các con số trong CPT đó?

Câu trả lời là **Hợp lý cực đại — Maximum Likelihood Estimation (MLE)** bằng cách **đếm trên tập dữ liệu huấn luyện (Training Data)** gồm $N$ mẫu đã gán nhãn $\{(y^{(k)}, f_1^{(k)}, \dots, f_n^{(k)})\}_{k=1}^N$:

1. **Ước lượng Prior $P(Y = y)$:**
   $$\hat{P}_{\text{MLE}}(Y = y) = \frac{\text{count}(Y = y)}{N}$$
2. **Ước lượng CPTs $P(F_i = f_i \mid Y = y)$:**
   $$\hat{P}_{\text{MLE}}(F_i = f_i \mid Y = y) = \frac{\text{count}(F_i = f_i,\, Y = y)}{\text{count}(Y = y)}$$

*(Đây chính là công thức đếm tần suất tự nhiên nhất: trong số các email là Spam, có bao nhiêu phần trăm chứa từ `"free"`?)*

> **Cảnh báo nhỏ dẫn vào Lec 20 (Zero-count problem):** Điều gì xảy ra nếu trong tập dữ liệu huấn luyện, từ `"blockchain"` chưa từng xuất hiện trong email Spam nào ($\text{count}(\text{blockchain}, \text{spam}) = 0$)? Khi đó $\hat{P}_{\text{MLE}}(\text{blockchain} \mid \text{spam}) = 0$. Vì Naive Bayes **nhân** các xác suất lại, chỉ một số $0$ sẽ triệt tiêu toàn bộ tích $P(Y)\prod_i P(F_i \mid Y) = 0$ bất chấp mọi bằng chứng khác! Để xử lý lỗi này, Lec 20 sẽ giới thiệu **Laplace Smoothing** (cộng thêm $k$ vào tử số và $k|V|$ vào mẫu số).

---

## 5. Ôn Tập Toán Học Cốt Lõi Cho Lec 21–22 (Perceptron & Neural Networks)

### 5.1. Tích vô hướng (Dot Product) & Hình học siêu phẳng (Hyperplane Geometry)
Cho vector trọng số $w = (w_1, \dots, w_d) \in \mathbb{R}^d$ và vector đặc trưng $x = (x_1, \dots, x_d) \in \mathbb{R}^d$:
$$w \cdot x = \sum_{i=1}^{d} w_i x_i = \|w\| \|x\| \cos\theta$$
- **Đường/Siêu phẳng phân tách (Decision Boundary):** Tập hợp các điểm thỏa mãn $w \cdot x + b = 0$ (nếu ghép bias $b$ vào $w$ bằng cách thêm $x_0 = 1$, ta viết gọn thành $w \cdot x = 0$).
  - Trong 2D: đây là một đường thẳng.
  - Trong 3D: đây là một mặt phẳng.
- **Ý nghĩa hình học của vector $w$:**
  1. $w$ luôn **vuông góc (orthogonal)** với siêu phẳng $w \cdot x = 0$. (Vì với mọi vector $\Delta x$ nằm trên siêu phẳng đi qua gốc tọa độ, $w \cdot \Delta x = 0 \Rightarrow \cos\theta = 0 \Rightarrow \theta = 90^\circ$).
  2. $w$ **chỉ về phía lớp dương ($+1$)**! Vì nếu $x$ nằm cùng phía với $w$ ($\theta < 90^\circ$), thì $\cos\theta > 0 \Rightarrow w \cdot x > 0$ (dự đoán $+1$). Ngược lại, nếu $\theta > 90^\circ$ thì $w \cdot x < 0$ (dự đoán $-1$).

### 5.2. Tại sao quy tắc cập nhật Perceptron `w ← w + y* x` lại "xoay" đúng hướng?
Trong **Lec 21 (Perceptron)**, khi mô hình dự đoán sai trên một mẫu $(x, y^*)$ với $y^* \in \{+1, -1\}$:
$$w_{\text{new}} = w_{\text{old}} + y^* x$$
Hãy kiểm tra điều gì xảy ra với tích vô hướng $w_{\text{new}} \cdot x$:
$$w_{\text{new}} \cdot x = (w_{\text{old}} + y^* x) \cdot x = w_{\text{old}} \cdot x + y^* \|x\|^2$$
- **Trường hợp 1 ($y^* = +1$, nhưng máy đoán nhầm $-1$ vì $w_{\text{old}} \cdot x \le 0$):**  
  Ta cộng thêm $x$ vào $w_{\text{old}}$. Về mặt hình học (quy tắc hình bình hành), vector $w_{\text{new}}$ bị **kéo nghiêng về phía $x$**, đồng thời $w_{\text{new}} \cdot x = w_{\text{old}} \cdot x + \|x\|^2 > w_{\text{old}} \cdot x$, đẩy $x$ sang phía dương!
- **Trường hợp 2 ($y^* = -1$, nhưng máy đoán nhầm $+1$ vì $w_{\text{old}} \cdot x \ge 0$):**  
  Ta trừ đi $x$ ($w_{\text{new}} = w_{\text{old}} - x$). Vector $w_{\text{new}}$ bị **đẩy ra xa khỏi $x$**, và $w_{\text{new}} \cdot x = w_{\text{old}} \cdot x - \|x\|^2 < w_{\text{old}} \cdot x$, đẩy $x$ về phía âm!

### 5.3. Thủ thuật Logarit (Log Trick) chống tràn số dưới (Underflow)
Khi tính $\prod_{i=1}^{n} P(f_i \mid y)$ với $n = 1{,}000$ đặc trưng, mỗi xác suất có thể nhỏ cỡ $0.01$. Tích của chúng là $0.01^{1000} = 10^{-2000}$. Trong máy tính (chuẩn `float64` chỉ biểu diễn được số dương nhỏ nhất cỡ $10^{-308}$), giá trị này bị làm tròn thành **`0.0` (floating-point underflow)**!

**Giải pháp:** Lấy $\log$ (vì $\log$ là hàm **đồng biến ngặt**, nên $\arg\max_y g(y) = \arg\max_y \log g(y)$):
$$\log\Big(P(y) \prod_{i=1}^{n} P(f_i \mid y)\Big) = \log P(y) + \sum_{i=1}^{n} \log P(f_i \mid y)$$
Phép nhân các số siêu nhỏ biến thành **phép cộng các số âm vừa phải** (ví dụ $\log_{10}(0.01) = -2$, cộng 1000 lần chỉ thành $-2000$, hoàn toàn an toàn!).

### 5.4. Đạo hàm & Gradient $\nabla L(w)$ — Leo núi vs. Xuống dốc (Lec 22)
Cho hàm mất mát (Loss function) $L(w)$ với $w = (w_1, \dots, w_d)$:
- **Gradient** là vector các đạo hàm riêng:
  $$\nabla_w L(w) = \left[ \frac{\partial L}{\partial w_1},\, \frac{\partial L}{\partial w_2},\, \dots,\, \frac{\partial L}{\partial w_d} \right]^T$$
- **Tính chất hình học quan trọng nhất:** $\nabla_w L(w)$ luôn chỉ theo **hướng tăng nhanh nhất (lên dốc — uphill)** của hàm $L$.
- Vì ta muốn **cực tiểu hóa (minimize)** hàm mất mát $L(w)$, ta phải đi theo **hướng ngược lại $-\nabla_w L(w)$ (xuống dốc — downhill)**. Đó chính là thuật toán **Gradient Descent**:
  $$w \leftarrow w - \eta \nabla_w L(w)$$
  (với $\eta > 0$ là learning rate — kích thước mỗi bước đi).

### 5.5. Quy tắc dây chuyền nhiều biến (Multivariable Chain Rule) — Nền tảng Backpropagation
Trong **Neural Networks (Lec 22)**, đầu ra được tính qua nhiều lớp lồng nhau, ví dụ:
$$z = w \cdot x + b \quad \longrightarrow \quad a = \sigma(z) \quad \longrightarrow \quad L = \frac{1}{2}(a - y^*)^2$$
Để tính $\frac{\partial L}{\partial w_i}$, ta nhân các đạo hàm cục bộ dọc theo đường đi từ $L$ ngược về $w_i$:
$$\frac{\partial L}{\partial w_i} = \frac{\partial L}{\partial a} \cdot \frac{\partial a}{\partial z} \cdot \frac{\partial z}{\partial w_i}$$
Nếu một nút ẩn $h$ ảnh hưởng đến $L$ qua **nhiều nhánh** $z_1, z_2, \dots, z_m$ (như ở lớp ẩn của mạng nơ-ron đa tầng), quy tắc dây chuyền nhiều biến phát biểu rằng ta **cộng** đóng góp từ tất cả các nhánh:
$$\frac{\partial L}{\partial h} = \sum_{k=1}^{m} \frac{\partial L}{\partial z_k} \cdot \frac{\partial z_k}{\partial h}$$
Nắm vững đúng 2 công thức này là bạn đã nắm 90% bản chất toán học của thuật toán **Backpropagation** ở Lec 22!

---

## 6. 10 Câu Hỏi Tự Kiểm Tra (Kèm Lời Giải Chi Tiết Từng Bước)

Hãy thử tự giải 10 câu hỏi dưới đây trước khi mở phần lời giải để kiểm tra độ sẵn sàng của bạn cho Lec 20–22.

### Câu 1 (Paradigm Shift)
So sánh vai trò của vector trọng số $w$ trong hàm đánh giá Game Trees (Lec 7), Approximate Q-Learning (Lec 10–11) và Perceptron (Lec 21). Điểm khác biệt cốt lõi giữa Lec 7 và Lec 10–11/21 là gì?

### Câu 2 (Probability & Marginalization)
Cho bảng phân phối đồng thời $P(T, W)$ như sau:
- $P(\text{hot}, \text{sun}) = 0.4$, $P(\text{hot}, \text{rain}) = 0.1$
- $P(\text{cold}, \text{sun}) = 0.2$, $P(\text{cold}, \text{rain}) = 0.3$

Tính $P(\text{sun})$, $P(\text{rain})$, và $P(T = \text{hot} \mid W = \text{rain})$.

### Câu 3 (Bayes' Rule & Argmax)
Trong bài toán phân loại bệnh nhân: biết tỉ lệ mắc bệnh $P(+d) = 0.01$, $P(-d) = 0.99$. Xét nghiệm cho kết quả dương tính ($+t$) với xác suất $P(+t \mid +d) = 0.90$ và báo giả dương $P(+t \mid -d) = 0.05$.  
a) Nếu chỉ dùng $\arg\max_d P(d) P(+t \mid d)$, mô hình dự đoán $+d$ hay $-d$ khi thấy $+t$?  
b) Tính xác suất hậu nghiệm chính xác $P(+d \mid +t)$.

### Câu 4 (Joint Size vs. Naive Bayes Size)
Một hệ thống chẩn đoán xét $n = 20$ triệu chứng nhị phân $S_1, \dots, S_{20}$ để phân loại $4$ loại bệnh $D \in \{d_1, d_2, d_3, d_4\}$.  
a) Bảng phân phối đồng thời đầy đủ $P(D, S_1, \dots, S_{20})$ có bao nhiêu dòng?  
b) Nếu dùng cấu trúc Naive Bayes (Common Cause: $D \to S_i$), cần lưu tổng cộng bao nhiêu tham số độc lập?

### Câu 5 (Conditional Independence & D-separation)
Trong mô hình Naive Bayes $Y \to F_1, F_2, F_3$:  
a) $F_1$ và $F_2$ có độc lập tuyệt đối ($F_1 \perp F_2$) không? Tại sao?  
b) Khi đã quan sát được $Y$, $F_1$ và $F_2$ có độc lập có điều kiện ($F_1 \perp F_2 \mid Y$) không? Dựa vào loại triple nào trong Lec 14?

### Câu 6 (MLE Counting)
Cho tập dữ liệu 5 email sau (với 2 từ khóa $F_1 = \text{free}$, $F_2 = \text{meeting}$):
1. $(Y=\text{spam}, F_1=1, F_2=0)$
2. $(Y=\text{spam}, F_1=1, F_2=1)$
3. $(Y=\text{spam}, F_1=1, F_2=0)$
4. $(Y=\text{ham}, F_1=0, F_2=1)$
5. $(Y=\text{ham}, F_1=0, F_2=1)$

Tính các ước lượng MLE: $\hat{P}(\text{spam})$, $\hat{P}(F_1=1 \mid \text{spam})$, $\hat{P}(F_1=1 \mid \text{ham})$, và $\hat{P}(F_2=1 \mid \text{spam})$. Chỉ ra rủi ro khi phân loại một email mới có $F_1=1, F_2=1$.

### Câu 7 (Hyperplane Geometry)
Trong không gian 2D, bộ phân loại tuyến tính có $w = (2, -1)$ và $b = 1$, tức biên quyết định là $2x_1 - x_2 + 1 = 0$.  
a) Điểm $A = (1, 1)$ và $B = (0, 3)$ được phân loại vào lớp $+1$ hay $-1$?  
b) Nếu ta dịch chuyển điểm $A$ theo hướng của vector $w$, giá trị $w \cdot x + b$ tăng hay giảm?

### Câu 8 (Perceptron Update Intuition)
Cho $w_{\text{old}} = (1, 1)$ (không có bias), mẫu huấn luyện $x = (-2, 1)$ có nhãn thật $y^* = +1$.  
a) Mô hình hiện tại dự đoán nhãn gì cho $x$?  
b) Thực hiện 1 bước cập nhật Perceptron $w_{\text{new}} = w_{\text{old}} + y^* x$ và kiểm tra lại giá trị $w_{\text{new}} \cdot x$.

### Câu 9 (Log Trick)
Một mô hình Naive Bayes có $P(+y) = 0.5$ và $100$ đặc trưng nhị phân đều có $P(f_i \mid +y) = 0.1$.  
a) Giá trị thực của $P(+y) \prod_{i=1}^{100} P(f_i \mid +y)$ là bao nhiêu?  
b) Tính giá trị bằng Log Trick (dùng $\log_{10}$).

### Câu 10 (Gradient Descent & Chain Rule)
Cho hàm mất mát $L(w) = \frac{1}{2}(a - y^*)^2$ với $a = \sigma(z)$ và $z = w x$. Giả sử tại bước hiện tại: $x = 2$, $y^* = 1$, $z = 0$, biết $\sigma(0) = 0.5$ và đạo hàm $\sigma'(0) = 0.25$.  
a) Dùng Chain Rule tính $\frac{\partial L}{\partial w}$.  
b) Với tốc độ học $\eta = 0.4$ và $w_{\text{old}} = 0$, tính $w_{\text{new}}$ sau 1 bước Gradient Descent.

---

### Lời Giải Chi Tiết

<details>
<summary><strong>Xem lời giải chi tiết 10 câu hỏi</strong></summary>

1. **Câu 1:**  
   - Cả 3 đều biểu diễn hàm đánh giá/dự đoán dạng tích vô hướng $w \cdot f(\cdot)$.  
   - **Điểm khác biệt cốt lõi:** Ở Lec 7 (Game Trees), con người tự chọn trọng số $w$ bằng tay và $w$ cố định. Ở Lec 10–11 (Approximate Q-Learning) và Lec 21 (Perceptron), máy **tự động học và cập nhật $w$** từ sai số giữa dự đoán và thực tế/trải nghiệm.

2. **Câu 2:**  
   - Marginalization: $P(\text{sun}) = 0.4 + 0.2 = 0.6$; $P(\text{rain}) = 0.1 + 0.3 = 0.4$.  
   - Conditional Probability: $P(\text{hot} \mid \text{rain}) = \frac{P(\text{hot}, \text{rain})}{P(\text{rain})} = \frac{0.1}{0.4} = 0.25$.

3. **Câu 3:**  
   - a) Tính tích chưa chuẩn hóa:
     - Với $+d$: $P(+d) P(+t \mid +d) = 0.01 \times 0.90 = 0.009$.
     - Với $-d$: $P(-d) P(+t \mid -d) = 0.99 \times 0.05 = 0.0495$.
     - Vì $0.0495 > 0.009$, $\arg\max_d$ chọn **$-d$ (không mắc bệnh)** dù xét nghiệm dương tính! (Vì bệnh quá hiếm).
   - b) Chuẩn hóa: $Z = P(+t) = 0.009 + 0.0495 = 0.0585$.  
     $P(+d \mid +t) = \frac{0.009}{0.0585} \approx 0.1538$ ($\approx 15.4\%$).

4. **Câu 4:**  
   - a) $D$ có $4$ giá trị, mỗi $S_i$ có $2$ giá trị $\Rightarrow$ bảng đồng thời có $4 \times 2^{20} = 2^{22} = 4{,}194{,}304$ dòng.  
   - b) Với Naive Bayes:  
     - Bảng $P(D)$ cần $4 - 1 = 3$ tham số độc lập.  
     - Mỗi bảng $P(S_i \mid D)$ có $4$ hàng (ứng với 4 giá trị của $D$), mỗi hàng cần $2 - 1 = 1$ tham số $\Rightarrow$ $4$ tham số cho mỗi triệu chứng. Với $20$ triệu chứng cần $20 \times 4 = 80$ tham số.  
     - Tổng cộng: $3 + 80 = \mathbf{83}$ tham số (giảm từ hơn 4 triệu xuống 83!).

5. **Câu 5:**  
   - a) **Không**, nói chung $F_1$ và $F_2$ không độc lập tuyệt đối, vì chúng cùng phụ thuộc vào $Y$ (thấy $F_1=1$ làm thay đổi niềm tin về $Y$, từ đó làm thay đổi dự đoán về $F_2$).  
   - b) **Có**, $F_1 \perp F_2 \mid Y$. Đây chính là **Triple Type 2: Common Cause** trong Lec 14 ($F_1 \leftarrow Y \to F_2$): quan sát nút cha chung $Y$ sẽ chặn đường truyền ảnh hưởng giữa hai nút con.

6. **Câu 6:**  
   - $\hat{P}(\text{spam}) = \frac{3}{5} = 0.6$.  
   - Trong 3 email spam: $F_1=1$ xuất hiện 3 lần $\Rightarrow \hat{P}(F_1=1 \mid \text{spam}) = \frac{3}{3} = 1.0$.  
   - Trong 2 email ham: $F_1=1$ xuất hiện 0 lần $\Rightarrow \hat{P}(F_1=1 \mid \text{ham}) = \frac{0}{2} = 0$.  
   - Trong 3 email spam: $F_2=1$ xuất hiện 1 lần $\Rightarrow \hat{P}(F_2=1 \mid \text{spam}) = \frac{1}{3}$.  
   - **Rủi ro:** Khi gặp email mới có $(F_1=1, F_2=1)$, do $\hat{P}(F_1=1 \mid \text{ham}) = 0$ nên xác suất cho lớp `ham` bị nhân với $0$ thành $0$ tuyệt đối (Zero-count problem $\rightarrow$ cần Laplace Smoothing ở Lec 20).

7. **Câu 7:**  
   - a) Điểm $A(1, 1)$: $2(1) - 1 + 1 = 2 > 0 \Rightarrow$ lớp **$+1$**.  
        Điểm $B(0, 3)$: $2(0) - 3 + 1 = -2 < 0 \Rightarrow$ lớp **$-1$**.  
   - b) Nếu dịch chuyển theo hướng $w$ ($A' = A + \alpha w$ với $\alpha > 0$): $w \cdot A' + b = (w \cdot A + b) + \alpha \|w\|^2$, giá trị luôn **tăng** vì $w$ chỉ về phía $+1$.

8. **Câu 8:**  
   - a) $w_{\text{old}} \cdot x = (1)(-2) + (1)(1) = -1 < 0 \Rightarrow$ máy dự đoán nhầm là **$-1$**.  
   - b) $w_{\text{new}} = (1, 1) + (+1)(-2, 1) = (-1, 2)$.  
     Kiểm tra lại: $w_{\text{new}} \cdot x = (-1)(-2) + (2)(1) = 2 + 2 = +4 > 0$ (chính xác bằng $-1 + \|x\|^2 = -1 + 5 = 4$).

9. **Câu 9:**  
   - a) $0.5 \times (0.1)^{100} = 0.5 \times 10^{-100} = 5 \times 10^{-101}$.  
   - b) $\log_{10}(0.5) + \sum_{i=1}^{100} \log_{10}(0.1) \approx -0.301 + 100 \times (-1) = \mathbf{-100.301}$.

10. **Câu 10:**  
    - a) Ta có $\frac{\partial L}{\partial a} = a - y^* = 0.5 - 1 = -0.5$; $\frac{\partial a}{\partial z} = \sigma'(0) = 0.25$; $\frac{\partial z}{\partial w} = x = 2$.  
      Theo Chain Rule: $\frac{\partial L}{\partial w} = (-0.5) \times 0.25 \times 2 = \mathbf{-0.25}$.  
    - b) Cập nhật Gradient Descent: $w_{\text{new}} = w_{\text{old}} - \eta \frac{\partial L}{\partial w} = 0 - 0.4 \times (-0.25) = \mathbf{+0.1}$.  
      *(Hợp lý: vì $a = 0.5 < y^* = 1$, ta cần tăng $z = wx$ lên, nên $w$ tăng từ $0$ lên $+0.1$!)*.

</details>
