# Lecture 20: Machine Learning I — Naïve Bayes (Chi Tiết Toàn Diện)

> **Tài liệu chuẩn bị thuyết trình — UC Berkeley CS188 Spring 2025**  
> **Nhóm thực hiện:** Tống Phúc Thiện (`24120141`) & Phan Ngọc Thức (`24120228`)  
> **Nguồn chuẩn đối chiếu:**  
> - Slide chính thức Sp25 Lec 20 (Oliver Grillmeyer & John Canny; bản gốc Dan Klein & Pieter Abbeel): `raw_materials/lec20/cs188-sp25-lec20.pdf` (**42 slides**)  
> - Discussion 09 Sp25 (Bài 2 — Naive Bayes): `raw_materials/lec20/cs188-sp25-disc09-regular.pdf` & `cs188-sp25-disc09-regular-sols.pdf`  
> - Giáo trình CS188 (Mục 9.1 & 9.2): `machine-learning.html` & `naive-bayes.html`

---

## Mục Lục Nhanh

1. [Lộ Trình Chi Tiết 42 Slide Của CS188 Sp25 Lecture 20](#1-lộ-trình-chi-tiết-42-slide-của-cs188-sp25-lecture-20)
2. [Machine Learning Là Gì? Phân Loại Các Nhánh Học Máy](#2-machine-learning-là-gì-phân-loại-các-nhánh-học-máy)
3. [Thiết Lập Thực Nghiệm, Vệ Sinh Dữ Liệu & Chỉ Số Đánh Giá](#3-thiết-lập-thực-nghiệm-vệ-sinh-dữ-liệu--chỉ-số-đánh-giá)
4. [Mô Hình Naïve Bayes (Model-Based / Generative Classification)](#4-mô-hình-naïve-bayes-model-based--generative-classification)
5. [Hai Ứng Dụng Kinh Điển Trong CS188: Spam Filter & Digit Recognition](#5-hai-ứng-dụng-kinh-điển-trong-cs188-spam-filter--digit-recognition)
6. [Ước Lượng Tham Số Bằng Maximum Likelihood Estimation (MLE)](#6-ước-lượng-tham-số-bằng-maximum-likelihood-estimation-mle)
7. [Overfitting & Thảm Họa Xác Suất Bằng 0 (Zero-Probability Catastrophe)](#7-overfitting--thảm-họa-xác-suất-bằng-0-zero-probability-catastrophe)
8. [Tổng Quát Hóa & Laplace Smoothing (+ Bẫy Kinh Điển Về `|X|`)](#8-tổng-quát-hóa--laplace-smoothing--bẫy-kinh-điển-về-x)
9. [Ưu Điểm, Hạn Chế Chí Mạng & Cầu Nối Sang Lecture 21 (Perceptron)](#9-ưu-điểm-hạn-chế-chí-mạng--cầu-nối-sang-lecture-21-perceptron)
10. [Giải Chi Tiết Bài Tập Naive Bayes — Discussion 09 (Sp25)](#10-giải-chi-tiết-bài-tập-naive-bayes--discussion-09-sp25)
11. [Top 6 Câu Hỏi Khó Từ Giảng Viên / Bạn Học & Đáp Án Mẫu](#11-top-6-câu-hỏi-khó-từ-giảng-viên--bạn-học--đáp-án-mẫu)

---

## 1. Lộ Trình Chi Tiết 42 Slide Của CS188 Sp25 Lecture 20

Bảng dưới đây ánh xạ **đầy đủ 100% cả 42 slide** trong `cs188-sp25-lec20.pdf` theo đúng thứ tự giảng dạy của Oliver Grillmeyer (Spring 2025) để hai bạn dễ dàng đối chiếu khi tập thuyết trình và chèn hình minh họa:

| Slide | Tiêu đề gốc trên Slide | Nội dung cốt lõi cần truyền đạt khi thuyết trình |
|---|---|---|
| **1** | *Naïve Bayes* | Trang bìa: CS188 Sp25, John Canny & Oliver Grillmeyer (slides gốc Dan Klein & Pieter Abbeel). |
| **2** | *Announcements* | Thông báo hành chính lớp Berkeley (HW7 4/4/25, Project 4 4/11/25) — **lướt qua** khi thuyết trình. |
| **3** | *Machine Learning* | Chuyển pha lớn của môn học: từ *dùng mô hình có sẵn* (Search, Bayes Nets) $\to$ *học mô hình từ dữ liệu/trải nghiệm* (học tham số, học cấu trúc, học khái niệm ẩn). Hôm nay: **Model-based classification với Naïve Bayes**. |
| **4** | *Classification* | Slide chuyển mục: Bài toán Phân loại. |
| **5** | *Example: Spam Filter* | Ví dụ phân loại email `spam`/`ham`. Nhấn mạnh: cần người gán nhãn dữ liệu huấn luyện; khái niệm **Features** (từ khóa `FREE!`, mẫu văn bản `$dd`, `CAPS`, phi văn bản `SenderInContacts`, `WidelyBroadcast`). |
| **6** | *Example: Digit Recognition* | Ví dụ nhận diện chữ số viết tay `0–9` từ lưới pixel. Features: pixel `(6,8)=ON`, hình học (`NumComponents`, `AspectRatio`, `NumLoops`). Ghi chú xu hướng: feature ngày càng được học tự động (*induced*) thay vì thiết kế tay (*crafted*). |
| **7** | *Other Classification Tasks* | Mở rộng thương mại của Classification: chẩn đoán y khoa, phát hiện gian lận, chấm luận tự động, phân luồng email CSKH, phân tích cảm xúc, nhận diện ngôn ngữ. |
| **8** | *Model-Based Classification* | Slide chuyển mục: Phân loại dựa trên mô hình xác suất. |
| **9** | *Model-Based Classification* | Cách tiếp cận Generative/Model-based: xây dựng Bayes' Net chứa cả nhãn $Y$ và các feature $F_i$; gán bằng chứng (*instantiate*) cho $F_i$ quan sát được và truy vấn $P(Y \mid F_1, \dots, F_n)$. Hai câu hỏi lớn: **Cấu trúc mạng?** và **Học tham số thế nào?** |
| **10** | *Naïve Bayes for Digits* | Áp dụng cho bài toán chữ số: biến $F_{ij} \in \{\text{on}, \text{off}\}$ theo ngưỡng cường độ $0.5$. Giả định Naïve Bayes: mọi feature độc lập có điều kiện khi biết nhãn $Y$. Đồ thị sao $Y \to F_1, F_2, \dots, F_n$. |
| **11** | *General Naïve Bayes* | Mô hình tổng quát: số lượng tham số giảm từ hàm mũ $|Y| \cdot |F|^n$ xuống **tuyến tính**: $|Y|$ (cho $P(Y)$) + $n \times |F| \times |Y|$ (cho các $P(F_i \mid Y)$). Đơn giản nhưng hiệu quả bất ngờ. |
| **12** | *Inference for Naïve Bayes* | Quy trình suy diễn 3 bước: (1) Tính xác suất đồng thời $P(Y=y, f_1, \dots, f_n) = P(y)\prod_i P(f_i \mid y)$ cho từng $y$; (2) Cộng lại ra $P(f_1, \dots, f_n)$; (3) Chuẩn hóa bằng cách chia bước 1 cho bước 2. |
| **13** | *General Naïve Bayes* | Tổng kết 2 mảnh ghép cần có: (1) Thuật toán suy diễn (đã biết từ Bayes Net); (2) Ước lượng các bảng xác suất điều kiện CPT $\theta = \{P(Y), P(F_i \mid Y)\}$ từ dữ liệu huấn luyện (sẽ học ngay sau đây). |
| **14** | *Example: Conditional Probabilities* | Minh họa trực quan bảng $P(Y)$ đều $0.1$ cho $0\dots 9$ và bản đồ nhiệt xác suất pixel bật sáng $P(F_{ij}=1 \mid Y)$ cho từng chữ số $0\dots 9$ (ví dụ chữ số `1` sáng ở cột giữa, chữ `0` sáng thành vòng tròn). |
| **15** | *Naïve Bayes for Text* | **Bag-of-Words Naïve Bayes**: biến $W_i$ là **từ ở vị trí thứ $i$** trong văn bản (không phải từ thứ $i$ trong từ điển!). Giả định *Tied distributions*: mọi vị trí dùng chung 1 bảng $P(W \mid Y)$ $\implies$ bất biến với thứ tự từ. |
| **16** | *Example: Spam Filtering* | Minh họa bảng tham số thực tế: $P(\text{ham})=0.66, P(\text{spam})=0.33$ và các từ phổ biến `the, to, and, of...` kèm xác suất điều kiện trong mỗi lớp. |
| **17** | *Spam Example* | Bảng tính từng bước bằng **log-probability** cho email `"Gary would you like to lose weight while you sleep"`: cộng dồn từ prior (`-1.1` vs `-0.4`) đến cuối câu (`-76.0` vs `-80.5`) $\implies P(\text{spam} \mid w) = 98.9\%$. |
| **18** | *Training and Testing* | Slide chuyển mục: Huấn luyện và Kiểm thử. |
| **19** | *Empirical Risk Minimization* | Nguyên lý ERM: ta muốn mô hình tốt nhất trên phân phối thực tế (*true test distribution*), nhưng không biết nó $\implies$ chọn mô hình tối ưu trên tập train. Nguy cơ chính: **Overfitting**. Giải pháp: thêm dữ liệu hoặc giới hạn độ phức tạp giả thuyết. |
| **20** | *Important Concepts* | Chia 3 tập: **Training Data** (học $\theta$), **Held-Out Data** (tinh chỉnh siêu tham số), **Test Data** (đánh giá cuối, **tuyệt đối không nhìn trộm**). Định nghĩa Accuracy, Overfitting, Generalization. |
| **21** | *Confusion Matrix* | Ma trận nhầm lẫn (TP, FP, TN, FN) cho bài toán nhị phân và đa lớp. |
| **22** | *Performance Metrics* | 4 công thức đánh giá: Accuracy, Precision, Recall, F-score ($F_1$). |
| **23** | *Generalization and Overfitting* | Slide chuyển mục: Tổng quát hóa và Quá khớp. |
| **24** | *Overfitting (Polynomial)* | Biểu đồ minh họa đa thức bậc 15 uốn lượn đi qua khít từng điểm nhiễu trên tập train nhưng dự đoán sai bét ở khoảng giữa. |
| **25** | *Example: Overfitting (Digits)* | Minh họa trực quan: một mẫu chữ số trông giống số 8/khác nhưng bị gán nhãn `2 wins!!` do overfitting vào một vài pixel hiếm. |
| **26** | *Example: Overfitting (Spam Odds Ratios)* | Bảng tỷ lệ chênh (*odds ratios*) $P(w \mid \text{ham}) / P(w \mid \text{spam})$ và ngược lại ra vô cực (`inf`) cho các từ như `south-west`, `seriously`, `minute`, `guaranteed` chỉ vì chúng không xuất hiện ở lớp kia trong tập train! |
| **27** | *Generalization and Overfitting* | Phân tích nguyên nhân: tần suất tương đối (MLE) gán xác suất 0 cho sự kiện chưa thấy $\implies$ quá khớp. Ví dụ cực đoan: dùng nguyên `Document ID` làm feature $\implies$ train 100%, test 0%. Cần **smoothing / regularization**. |
| **28** | *Parameter Estimation* | Slide chuyển mục: Ước lượng tham số. |
| **29** | *Parameter Estimation* | So sánh hỏi chuyên gia (*elicitation*) vs học từ dữ liệu (*empirical*). Ví dụ bốc bóng đỏ/xanh (12 đỏ, 6 xanh hoặc tỉ lệ 2:1) $\implies$ tần suất thực nghiệm chính là **Maximum Likelihood Estimate (MLE)**. |
| **30** | *Smoothing* | Slide chuyển mục: Làm mượt xác suất. |
| **31** | *Maximum Likelihood?* | Đặt vấn đề: MLE chỉ tối đa hóa $P(\text{data} \mid \theta)$, có cách khác là tối đa hóa $P(\theta \mid \text{data})$ (tư duy Bayes / MAP) để tránh kết luận cực đoan từ mẫu nhỏ. |
| **32** | *Unseen Events* | Slide chuyển mục: Xử lý sự kiện chưa từng gặp. |
| **33** | *Laplace Smoothing* | Ước lượng Laplace cơ bản ($k=1$): giả vờ đã thấy mỗi kết quả **thêm 1 lần**. Ghi chú liên hệ nâng cao: tương đương tiên nghiệm Dirichlet (CS281A). |
| **34** | *Laplace Smoothing (Extended)* | Mở rộng với siêu tham số $k$: giả vờ thấy mỗi kết quả **thêm $k$ lần**. Câu hỏi gợi mở trên lớp: *"Laplace với $k=0$ là gì?"* (chính là MLE!). $k$ là độ mạnh của tiên nghiệm (*strength of the prior*). |
| **35** | *Real NB: Smoothing* | Sau khi làm mượt, bảng odds ratios trở nên hợp lý hẳn: `helvetica: 11.4`, `seems: 10.8` (ham) vs `verdana: 28.8`, `Credit: 28.4`, `ORDER: 27.2`, `money: 26.5` (spam) — không còn `inf`! |
| **36** | *What to Do About Errors?* | Từ vựng đơn thuần chưa đủ! Cần thêm feature: đã từng gửi email cho người này chưa? Có 1000 người khác nhận cùng email không? ALL CAPS? URL có khớp chữ hiển thị không? Gọi đúng tên bạn không? |
| **37** | *Tuning* | Slide chuyển mục: Tinh chỉnh siêu tham số. |
| **38** | *Tuning on Held-Out Data* | Phân biệt **Parameters** ($\theta$: $P(X \mid Y), P(Y)$ — học trên Training) và **Hyperparameters** ($k, \alpha$ — tinh chỉnh trên Held-Out). Chốt $k$ tốt nhất rồi mới đánh giá đúng 1 lần trên Test. |
| **39** | *Features* | Slide chuyển mục: Kỹ thuật trích chọn đặc trưng. |
| **40** | *Errors, and What to Do* | Hai ví dụ email thật dễ gây lỗi phân loại (quảng cáo GlobalSCAPE & Amazon $30 certificate — ranh giới mờ giữa quảng cáo hợp lệ và spam). |
| **41** | *Summary* | Tóm tắt 4 ý chính của buổi học: Bayes rule đảo chiều chẩn đoán, giả định độc lập có điều kiện của NB, huấn luyện từ dữ liệu đếm, tầm quan trọng của smoothing. |
| **42** | *Next Time: Discriminative Learning* | Cliffhanger: Buổi sau học **Discriminative Learning** (Perceptron — Lecture 21), giải quyết triệt để điểm yếu khi thêm nhiều feature tương quan của Naive Bayes. |

---

## 2. Machine Learning Là Gì? Phân Loại Các Nhánh Học Máy

### 2.1. Bước ngoặt tư duy trong CS188 (Slide 3 & Giáo trình 9.1)
Từ đầu khóa học CS188 đến hết Lecture 19 (Search, CSP, Games, MDP, Bayes Nets, HMM, Particle Filtering), ta luôn giả định **mô hình đã có sẵn** (ai đó đã cho trước hàm chuyển trạng thái $T(s,a,s')$, hàm thưởng $R$, hay các bảng xác suất có điều kiện CPT).  
**Machine Learning (Học máy)** phá vỡ rào cản trừu tượng đó: thay vì lập trình cứng quy tắc hay bảng xác suất bằng tay, ta **tự động học mô hình từ dữ liệu / trải nghiệm**:
- **Học tham số (Learning parameters):** học các xác suất $P(Y), P(F_i \mid Y)$ hoặc trọng số $w$.
- **Học cấu trúc (Learning structure):** học đồ thị phụ thuộc (ví dụ cấu trúc Bayes Net).
- **Học khái niệm ẩn (Learning hidden concepts):** học biểu diễn ẩn như phân cụm (clustering) hay mạng nơ-ron.

### 2.2. Hệ thống phân loại Học máy (ML Taxonomy)

| Nhánh chính | Bản chất dữ liệu & Tín hiệu học | Nhiệm vụ điển hình | Ví dụ minh họa |
|---|---|---|---|
| **1. Supervised Learning** *(Học có giám sát — Trọng tâm Lec 20–22)* | Dữ liệu có nhãn $(x^{(j)}, y^{(j)})$: biết cả đầu vào $x$ lẫn đáp án đúng $y$. | • **Classification (Phân loại):** $y$ rời rạc (thuộc tập hữu hạn lớp).<br>• **Regression (Hồi quy):** $y$ liên tục (số thực $\mathbb{R}$). | • *Classification:* Spam/Ham, nhận diện chữ số `0–9`, chẩn đoán bệnh.<br>• *Regression:* Dự đoán giá nhà, nhiệt độ ngày mai. |
| **2. Unsupervised Learning** *(Học không giám sát)* | Chỉ có dữ liệu đầu vào $x^{(j)}$, **không có nhãn $y$**. | Tìm cấu trúc ẩn, gom nhóm (Clustering), giảm chiều dữ liệu. | Phân khúc khách hàng, gom nhóm tin tức cùng chủ đề. |
| **3. Reinforcement Learning** *(Học tăng cường — đã học ở phần trước CS188)* | Không có nhãn tĩnh; tác tử tương tác với môi trường, nhận **phần thưởng (reward)** trễ theo chuỗi hành động. | Học chính sách tối ưu $\pi(s)$ để tối đa hóa tổng phần thưởng kỳ vọng. | Pacman tự chơi, robot tự học đi, AlphaGo. |

> [!NOTE]
> **Góc nhấn mạnh khi thuyết trình:** Trong giáo trình CS188 Mục 9.1, hai nhánh đối lập được nhắc trực diện là **Supervised** vs **Unsupervised**. Trong bài giảng này (Lec 20–22), toàn bộ trọng tâm nằm ở **Supervised Classification** — dự đoán nhãn rời rạc $y$ từ vector đặc trưng $f(x)$.

---

## 3. Thiết Lập Thực Nghiệm, Vệ Sinh Dữ Liệu & Chỉ Số Đánh Giá

### 3.1. Empirical Risk Minimization (ERM — Slide 19)
Mục tiêu tối thượng của học máy là tìm mô hình đạt hiệu suất tốt nhất trên **phân phối dữ liệu thực tế trong tương lai** (*true test distribution*). Tuy nhiên, ta không bao giờ biết phân phối thật đó!  
Vì vậy, ta áp dụng nguyên lý **ERM (Tối thiểu hóa rủi ro thực nghiệm)**: chọn mô hình tốt nhất trên tập dữ liệu hữu hạn đang có (Training Set).  
- **Rủi ro lớn nhất của ERM:** Mô hình chỉ "học vẹt" nhiễu của tập train (**Overfitting**).
- **Cách giảm Overfitting:** (1) Thu thập nhiều dữ liệu huấn luyện hơn (giảm phương sai lấy mẫu, phân phối train tiệm cận test); (2) Giới hạn độ phức tạp của không gian giả thuyết (*regularization* hoặc *smoothing*).

### 3.2. Phân chia 3 tập dữ liệu & Luật bất thành văn "Data Hygiene" (Slide 20 & 38)

Một quy trình ML chuẩn mực bắt buộc chia dữ liệu đã gán nhãn thành **3 tập tách biệt hoàn toàn**:

1. **Training Set (Tập huấn luyện):** Dùng để học **Parameters ($\theta$)** — trong Naïve Bayes là các bảng xác suất $P(Y)$ và $P(F_i \mid Y)$.
2. **Held-Out Set / Validation Set (Tập thẩm định):** Dùng để tinh chỉnh **Hyperparameters** (siêu tham số — trong Naïve Bayes là hệ số làm mượt $k$) và chọn lựa mô hình/đặc trưng.
3. **Test Set (Tập kiểm thử):** Đóng vai trò **"kỳ thi cuối kỳ"** (*final exam*). Chỉ được phép chạy đúng **1 lần ở bước cuối cùng** để báo cáo năng lực tổng quát hóa thực sự.

> [!CAUTION]
> **Tại sao chỉnh $k$ trên Test Set là "Rò rỉ dữ liệu chí mạng" (Fatal Data Leakage)?**  
> Slide 20 cảnh báo: *"Very important: never 'peek' at the test set!"*  
> - **Ẩn dụ dễ hiểu:** Hãy tưởng tượng **Training Set** là *sách giáo khoa*, **Held-Out Set** là *đề thi thử* giúp bạn chỉnh chiến lược ôn tập (chọn $k$), còn **Test Set** là *đề thi tốt nghiệp quốc gia*. Nếu bạn mở đề thi thật ra để thử xem $k=1$ hay $k=5$ được điểm cao hơn rồi mới chọn $k$, bạn đang **làm lộ đề và học tủ đề thi thật**. Điểm số trên Test Set lúc đó bị thổi phồng giả tạo và khi triển khai thực tế (gặp khách hàng thật / email thật), mô hình sẽ sụp đổ!

### 3.3. Confusion Matrix & 4 Chỉ Số Đánh Giá (Slide 21–22)

Với bài toán phân loại nhị phân (ví dụ: Positive = `Spam`, Negative = `Ham`), ta có ma trận nhầm lẫn gồm 4 ô: **TP** (True Positive), **FP** (False Positive — báo nhầm email thường thành spam), **TN** (True Negative), **FN** (False Negative — bỏ lọt spam):

$$\text{Accuracy} = \frac{TP + TN}{TP + FP + TN + FN}$$

$$\text{Precision} = \frac{TP}{TP + FP} \quad \text{(Trong những email bị bắt là spam, bao nhiêu \% đúng là spam?)}$$

$$\text{Recall} = \frac{TP}{TP + FN} \quad \text{(Trong tất cả spam thực tế, hệ thống tóm được bao nhiêu \%?)}$$

$$F_1\text{-score} = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2TP}{2TP + FP + FN} \quad \text{(Trung bình điều hòa của Precision và Recall)}$$

> **Mẹo liên hệ thực tế khi nói Slide 22:** Với bộ lọc Spam, **FP cực kỳ nguy hiểm** (bắt nhầm email trúng tuyển đại học hay hóa đơn ngân hàng vào hòm rác) $\implies$ cần **Precision** rất cao. Ngược lại, trong chẩn đoán ung thư, **FN cực kỳ nguy hiểm** (bỏ sót người bệnh) $\implies$ cần **Recall** rất cao.

---

## 4. Mô Hình Naïve Bayes (Model-Based / Generative Classification)

### 4.1. Tại sao cần giả định "Ngây thơ" (Naïve)? (Slide 9–11 & Giáo trình 9.2)
Giả sử một đối tượng được biểu diễn bởi $n$ đặc trưng nhị phân $F_1, F_2, \dots, F_n$ và nhãn $Y$ có $|Y|$ lớp.
- Nếu lưu toàn bộ bảng phân phối đồng thời đầy đủ $P(Y, F_1, \dots, F_n)$, kích thước bảng là **$|Y| \cdot |F|^n$** (ví dụ $2^{n+1}$ với biến nhị phân). Nếu từ điển có $n = 10{,}000$ từ, $2^{10{,}001}$ lớn hơn cả số nguyên tử trong vũ trụ — **bất khả thi về bộ nhớ và dữ liệu huấn luyện!**
- **Giải pháp Naïve Bayes:** Mô hình hóa bằng một **Mạng Bayes (Bayes' Net)** có cấu trúc hình sao: nhãn $Y$ là nút cha duy nhất sinh ra tất cả các đặc trưng $F_1, \dots, F_n$.

```mermaid
graph TD
    Y(("Y (Nhãn: Spam / Ham)")) --> F1(("F₁"))
    Y --> F2(("F₂"))
    Y --> F3(("..."))
    Y --> Fn(("Fₙ"))
```

- **Giả định độc lập có điều kiện (Conditional Independence):** Theo quy tắc $d$-separation trong Bayes Net, khi đã biết (quan sát) $Y$, mọi cặp đặc trưng $F_i$ và $F_j$ ($i \neq j$) đều **độc lập có điều kiện với nhau**:
  $$P(F_1, \dots, F_n \mid Y) = \prod_{i=1}^{n} P(F_i \mid Y)$$
- **Lợi ích bùng nổ (Slide 11):** Tổng số tham số giảm từ **hàm mũ** $|Y| \cdot |F|^n$ xuống còn **tuyến tính theo $n$**:
  $$\text{Số tham số} = \underbrace{|Y|}_{\text{bảng } P(Y)} + \underbrace{n \cdot |F| \cdot |Y|}_{\text{n bảng } P(F_i \mid Y)}$$
  *(Lưu ý: với biến nhị phân, nếu tính số tham số độc lập thì là $1 + 2n$, còn tính tổng số ô trong các CPT như Slide 11 & Giáo trình 9.2 ghi là $2 + 4n$.)*

### 4.2. Công thức suy diễn (Inference) & Mẹo Log-Probability (Slide 12 & 17)

Khi có một mẫu mới $x$ với vector đặc trưng quan sát được $(f_1, f_2, \dots, f_n)$, ta muốn chọn nhãn $\hat{y}$ có xác suất hậu nghiệm lớn nhất:

$$\hat{y} = \arg\max_{y} P(Y = y \mid F_1 = f_1, \dots, F_n = f_n)$$

Áp dụng định lý Bayes:
$$P(Y = y \mid f_1, \dots, f_n) = \frac{P(Y = y, f_1, \dots, f_n)}{P(f_1, \dots, f_n)}$$

Vì mẫu số $P(f_1, \dots, f_n) = \sum_{y'} P(Y=y') \prod_{i=1}^n P(f_i \mid Y=y')$ là **hằng số dương không phụ thuộc vào $y$**, ta chỉ cần tối đa hóa tử số (xác suất đồng thời):

$$\hat{y} = \arg\max_{y} \; P(Y = y) \prod_{i=1}^{n} P(F_i = f_i \mid Y = y)$$

*(Nếu cần biết xác suất chính xác như $98.9\%$ chứ không chỉ chọn nhãn, ta mới thực hiện Bước 2 & Bước 3 trên Slide 12: cộng tổng tất cả các lớp rồi chia để chuẩn hóa.)*

#### Tại sao phải dùng Log-Probability? (Slide 17)
Khi email có $n = 500$ từ, mỗi từ có $P(w_i \mid y) \approx 10^{-4}$. Tích của 500 số nhỏ cỡ $10^{-4}$ là $10^{-2000}$ — **vượt quá giới hạn biểu diễn số thực dấu phẩy động IEEE 754** (`double` chỉ nhỏ tới $\approx 10^{-308}$) và bị máy tính làm tròn thành **`0.0` (Floating-Point Underflow)**!

Vì hàm $\log(\cdot)$ (thường dùng $\ln$ hoặc $\log_2$) là hàm **đồng biến ngặt**, phép $\arg\max$ giữ nguyên kết quả khi lấy log, biến tích thành tổng cực kỳ an toàn về số học:

$$\hat{y} = \arg\max_{y} \left[ \log P(Y = y) + \sum_{i=1}^{n} \log P(F_i = f_i \mid Y = y) \right]$$

> **Giải mã các con số trên Slide 17 cho người thuyết trình:**  
> Trên Slide 17 (*"Gary would you like to lose weight while you sleep"*):  
> - Prior: $P(\text{spam}) = 0.33333 \implies \ln(1/3) \approx -1.1$; $P(\text{ham}) = 0.66666 \implies \ln(2/3) \approx -0.4$.  
> - Sau khi cộng dồn $\ln P(w_i \mid y)$ của cả 10 từ: $\text{Tot Spam} = -76.0$, $\text{Tot Ham} = -80.5$.  
> - Muốn suy ra $P(\text{spam} \mid w) = 98.9\%$: lấy hiệu $\Delta = -76.0 - (-80.5) = +4.5$, rồi đưa qua hàm logistic $\frac{e^{4.5}}{1 + e^{4.5}} \approx 0.9890 = 98.9\%$!

---

## 5. Hai Ứng Dụng Kinh Điển Trong CS188: Spam Filter & Digit Recognition

### 5.1. Nhận diện chữ số viết tay (Digit Recognition — Slide 6, 10, 14)
- **Đầu vào:** Ảnh lưới pixel (ví dụ $28 \times 28 = 784$ pixel), nhãn $Y \in \{0, 1, \dots, 9\}$.
- **Biểu diễn đặc trưng:** Mỗi ô tọa độ $\langle i, j \rangle$ là một biến nhị phân $F_{ij} \in \{0, 1\}$ (tắt/bật dựa trên ngưỡng cường độ sáng $> 0.5$).
- **Đặc điểm:** Mỗi vị trí pixel có **một bảng CPT riêng** $P(F_{ij} \mid Y)$, bởi vì pixel ở giữa ảnh mang ý nghĩa hoàn toàn khác pixel ở góc ảnh. Trên Slide 14, mỗi lớp $y \in \{0..9\}$ tạo thành một "bóng mờ trung bình" (*template*) của chữ số đó.

### 5.2. Lọc thư rác — Spam vs Ham (Bag-of-Words — Slide 5, 15, 16)
Trong CS188, có **2 cách mô hình hóa văn bản** cần phân biệt rõ (vì Slide 15 dùng Bag-of-Words, còn Giáo trình 9.2 dùng Bernoulli):

1. **Multi-variate Bernoulli Model (Giáo trình 9.2):** Mỗi từ $i$ trong từ điển là một biến nhị phân $F_i \in \{0, 1\}$ (từ đó **có xuất hiện** trong email hay không, không quan tâm xuất hiện mấy lần).
2. **Bag-of-Words / Multinomial Model (Slide 15–17):**
   - Biến $W_i$ biểu diễn **từ ở vị trí thứ $i$** trong email (giá trị của $W_i$ thuộc bộ từ điển $V$, ví dụ $W_1 = \text{"Gary"}, W_2 = \text{"would"}, \dots$).
   - **Tied distributions (Phân phối dùng chung):** Mọi vị trí $i = 1, 2, \dots, n$ đều **phân phối giống hệt nhau** (*identically distributed*) và chia sẻ **cùng một bảng CPT** $P(W \mid Y)$.
   - **Tại sao bỏ qua thứ tự từ?** Nếu để mỗi vị trí có một bảng $P(W_i \mid Y)$ riêng, từ `"FREE"` ở vị trí 1 và vị trí 5 sẽ bị học tách rời nhau $\implies$ dữ liệu bị chia nhỏ vô ích. Việc dùng chung $P(W \mid Y)$ giúp mô hình **bất biến với hoán vị từ** (như bốc từ trong một "túi từ" — *Bag-of-Words*) và đếm được cả tần suất lặp lại (như từ `"you"` xuất hiện 2 lần trong Slide 17 được cộng 2 lần).

---

## 6. Ước Lượng Tham Số Bằng Maximum Likelihood Estimation (MLE)

### 6.1. Trực giác & Công thức MLE (Slide 29 & Giáo trình 9.2.1–9.2.2)
Giả sử các mẫu dữ liệu huấn luyện độc lập và cùng phân phối (**i.i.d.**). **MLE** tìm bộ tham số $\theta$ sao cho xác suất sinh ra đúng tập dữ liệu quan sát được là lớn nhất:

$$\theta_{\text{MLE}} = \arg\max_{\theta} \mathcal{L}(\theta) = \arg\max_{\theta} \prod_{j=1}^{N} P_{\theta}(x^{(j)})$$

Bằng cách lấy $\log \mathcal{L}(\theta)$ (biến tích thành tổng), lấy đạo hàm theo $\theta$ và cho bằng $0$ (chi tiết đạo hàm xem Giáo trình 9.2.2), kết quả thu được vô cùng tự nhiên — **chính là tần suất tương đối thực nghiệm (empirical relative frequency)**:

$$P_{\text{MLE}}(Y = y) = \frac{c(y)}{N}, \qquad P_{\text{MLE}}(F_i = x \mid Y = y) = \frac{c(F_i = x, Y = y)}{N_y}$$

Trong đó: $N$ là tổng số mẫu train, $N_y = c(y)$ là số mẫu thuộc lớp $y$, và $c(F_i = x, Y = y)$ là số mẫu vừa có nhãn $y$ vừa có $F_i = x$.

### 6.2. Ví dụ tính tay trọn vẹn (Đã kiểm chứng bằng Python)

Giả sử ta có tập huấn luyện gồm **$N = 6$ email** (3 Spam, 3 Ham) với 3 đặc trưng nhị phân $F_{\text{free}}, F_{\text{meeting}}, F_{\text{prize}} \in \{0, 1\}$:

| Email | Nhãn $Y$ | $F_{\text{free}}$ | $F_{\text{meeting}}$ | $F_{\text{prize}}$ |
|---|---|---|---|---|
| #1 | **Spam** | 1 | 0 | 1 |
| #2 | **Spam** | 1 | 0 | 0 |
| #3 | **Spam** | 1 | 1 | 1 |
| #4 | **Ham** | 0 | 1 | 0 |
| #5 | **Ham** | 0 | 1 | 0 |
| #6 | **Ham** | 1 | 1 | 0 |

**Bảng tham số MLE học được từ 6 email trên** ($P_{\text{MLE}}(\text{Spam}) = 3/6 = 1/2$, $P_{\text{MLE}}(\text{Ham}) = 3/6 = 1/2$):

| Đặc trưng $F_i$ | Giá trị $x$ | $c(x, \text{Spam})$ | $P_{\text{MLE}}(x \mid \text{Spam})$ | $c(x, \text{Ham})$ | $P_{\text{MLE}}(x \mid \text{Ham})$ |
|---|---|---|---|---|---|
| $F_{\text{free}}$ | `1` | 3 | $3/3 = 1$ | 1 | $1/3$ |
| $F_{\text{free}}$ | `0` | 0 | **$0/3 = 0$** | 2 | $2/3$ |
| $F_{\text{meeting}}$ | `1` | 1 | $1/3$ | 3 | $3/3 = 1$ |
| $F_{\text{meeting}}$ | `0` | 2 | $2/3$ | 0 | **$0/3 = 0$** |
| $F_{\text{prize}}$ | `1` | 2 | $2/3$ | 0 | **$0/3 = 0$** |
| $F_{\text{prize}}$ | `0` | 1 | $1/3$ | 3 | $3/3 = 1$ |

---

## 7. Overfitting & Thảm Họa Xác Suất Bằng 0 (Zero-Probability Catastrophe)

Bây giờ, hãy thử phân loại một **email mới trong tập Test**: một đồng nghiệp gửi thông báo trao giải cuộc họp nội bộ, có đặc trưng:
$$x_{\text{test}} = (F_{\text{free}} = 0, \; F_{\text{meeting}} = 1, \; F_{\text{prize}} = 1)$$

Nếu dùng trực tiếp bảng **MLE** ở trên:
- **Với lớp Spam:**
  $$P(\text{Spam}, x_{\text{test}}) = \frac{1}{2} \times \underbrace{P(F_{\text{free}}=0 \mid \text{Spam})}_{= \, 0} \times \frac{1}{3} \times \frac{2}{3} = \mathbf{0}$$
- **Với lớp Ham:**
  $$P(\text{Ham}, x_{\text{test}}) = \frac{1}{2} \times \frac{2}{3} \times 1 \times \underbrace{P(F_{\text{prize}}=1 \mid \text{Ham})}_{= \, 0} = \mathbf{0}$$

**Thảm họa xảy ra:**
1. Chỉ vì **một từ duy nhất** chưa từng thấy trong lớp đó ở tập train (`prize` chưa từng xuất hiện trong Ham), phép nhân $0 \times \text{mọi bằng chứng khác} = 0$ đã **xóa sổ hoàn toàn** mọi bằng chứng mạnh mẽ còn lại (`free=0`, `meeting=1`).
2. Trong ví dụ trên, **cả hai lớp đều bằng 0**, dẫn đến chuẩn hóa $\frac{0}{0+0}$ **vô định (NaN)**!
3. Trên thực tế (Slide 26), khi tính tỷ lệ chênh (*odds ratio*) $\frac{P(w \mid \text{spam})}{P(w \mid \text{ham})}$, các từ như `minute`, `guaranteed`, `seriously` cho kết quả **`inf` (vô cực)** — tức mô hình tự tin 100% một cách mù quáng rằng hễ có từ `minute` thì chắc chắn là Spam!

---

## 8. Tổng Quát Hóa & Laplace Smoothing (+ Bẫy Kinh Điển Về `|X|`)

### 8.1. Công thức Laplace Smoothing chuẩn CS188 (Slide 33–34 & Giáo trình 9.2.3)

Để chặn đứng xác suất bằng $0$, Laplace Smoothing với độ mạnh $k > 0$ giả định rằng **ta đã quan sát thấy mỗi giá trị khả dĩ của biến $X$ thêm $k$ lần ảo** trước khi đếm dữ liệu thật:

- **Công thức không điều kiện (Prior):**
  $$P_{\text{LAP}, k}(x) = \frac{c(x) + k}{N + k \cdot |X|}$$

- **Công thức có điều kiện (Likelihood):**
  $$P_{\text{LAP}, k}(x \mid y) = \frac{c(x, y) + k}{N_y + k \cdot |X|}$$

*(Trong đó $N_y = c(y)$ là tổng số quan sát thuộc lớp $y$, và $|X|$ là số lượng giá trị khác nhau mà biến $X$ có thể nhận.)*

### 8.2. Hai thái cực của siêu tham số $k$ (Giáo trình 9.2.3)
- **Khi $k \to 0$ (hoặc $k = 0$):**
  $$P_{\text{LAP}, 0}(x \mid y) = \frac{c(x, y)}{N_y} = P_{\text{MLE}}(x \mid y)$$
  Mô hình quay về MLE thuần túy — tin tuyệt đối vào dữ liệu train, dễ bị Overfitting và xác suất $0$.
- **Khi $k \to \infty$:**
  $$\lim_{k \to \infty} \frac{c(x, y) + k}{N_y + k \cdot |X|} = \lim_{k \to \infty} \frac{c(x,y)/k + 1}{N_y/k + |X|} = \frac{1}{|X|}$$
  Số đếm thực tế bị lu mờ hoàn toàn bởi $k$ lần giả định ảo $\implies$ phân phối trở thành **phân phối đều (Uniform)**, mô hình bỏ qua dữ liệu train (**Underfitting**).
- **Cách chọn $k$ tối ưu:** $k$ là **hyperparameter**, không thể học bằng MLE mà phải thử nhiều giá trị (ví dụ $k \in \{0.01, 0.1, 1, 5, 10\}$) trên tập **Held-Out (Validation)** để chọn ra $k$ cho độ chính xác cao nhất (Slide 38).

### 8.3. Giải cứu ví dụ 6 email với Laplace Smoothing ($k = 1$)
Vì mỗi đặc trưng $F_{\text{free}}, F_{\text{meeting}}, F_{\text{prize}} \in \{0, 1\}$, nên miền giá trị có kích thước **$|X| = 2$**. Mẫu số mới cho cả Spam và Ham là $N_y + k|X| = 3 + 1 \times 2 = 5$:

- $P_{\text{LAP},1}(F_{\text{free}}=0 \mid \text{Spam}) = \frac{0+1}{5} = \frac{1}{5}$, $P_{\text{LAP},1}(F_{\text{meeting}}=1 \mid \text{Spam}) = \frac{1+1}{5} = \frac{2}{5}$, $P_{\text{LAP},1}(F_{\text{prize}}=1 \mid \text{Spam}) = \frac{2+1}{5} = \frac{3}{5}$.
- $P_{\text{LAP},1}(F_{\text{free}}=0 \mid \text{Ham}) = \frac{2+1}{5} = \frac{3}{5}$, $P_{\text{LAP},1}(F_{\text{meeting}}=1 \mid \text{Ham}) = \frac{3+1}{5} = \frac{4}{5}$, $P_{\text{LAP},1}(F_{\text{prize}}=1 \mid \text{Ham}) = \frac{0+1}{5} = \frac{1}{5}$.

Tính lại xác suất đồng thời cho $x_{\text{test}} = (0, 1, 1)$ (giữ $P(\text{Spam}) = P(\text{Ham}) = 1/2$):
- $P_{\text{LAP},1}(\text{Spam}, x_{\text{test}}) = \frac{1}{2} \times \frac{1}{5} \times \frac{2}{5} \times \frac{3}{5} = \frac{3}{125} = 0.0240$
- $P_{\text{LAP},1}(\text{Ham}, x_{\text{test}}) = \frac{1}{2} \times \frac{3}{5} \times \frac{4}{5} \times \frac{1}{5} = \frac{6}{125} = 0.0480$

Chuẩn hóa: $P(\text{Ham} \mid x_{\text{test}}) = \frac{0.0480}{0.0240 + 0.0480} = \frac{2}{3} \approx \mathbf{66.7\%}$, $P(\text{Spam} \mid x_{\text{test}}) = \mathbf{33.3\%}$ $\implies$ Dự đoán chính xác là **Ham**!

### 8.4. BẪY KINH ĐIỂN TRONG ĐỀ THI CS188: Giá trị của `|X|` là bao nhiêu?

> [!WARNING]
> **Rất nhiều sinh viên mất điểm oan ở câu hỏi Laplace Smoothing vì nhầm lẫn giữa hai mô hình biểu diễn sau:**

| Mô hình | Biến ngẫu nhiên đang ước lượng | $|X|$ bằng bao nhiêu? | $N_y$ (mẫu số gốc) là gì? |
|---|---|---|---|
| **1. Feature nhị phân / rời rạc độc lập** *(Digit pixels, Discussion 09, Giáo trình 9.2)* | $F_i \in \{0, 1\}$ (hoặc $\{a, b, c\}$) | **Kích thước miền giá trị của $F_i$** (ví dụ nhị phân thì $|X| = 2$; 3 giá trị thì $|X| = 3$). | Tổng số **mẫu (emails/ảnh)** thuộc lớp $y$. |
| **2. Multinomial Bag-of-Words** *(Slide 15–17)* | $W \in V$ (một vị trí từ nhận 1 từ trong từ điển $V$) | **Kích thước bộ từ điển $|V|$** (tổng số từ vựng duy nhất, ví dụ $|V| = 10{,}000$). | Tổng số **lượt từ (word tokens)** xuất hiện trong toàn bộ các email thuộc lớp $y$. |

**Cách nhớ nhanh:** $\sum_{x \in \text{domain}(X)} P_{\text{LAP}, k}(x \mid y)$ **bắt buộc phải bằng 1**. Bạn cộng $k$ vào tử số của **bao nhiêu** dòng trong bảng phân phối điều kiện của cùng một $y$, thì bạn phải cộng $k \times (\text{số dòng đó})$ vào mẫu số!

---

## 9. Ưu Điểm, Hạn Chế Chí Mạng & Cầu Nối Sang Lecture 21 (Perceptron)

### 9.1. Điểm mạnh của Naïve Bayes
- **Huấn luyện siêu nhanh ($O(N \cdot n)$):** Chỉ cần một lượt duyệt dữ liệu để đếm tần suất, không cần tối ưu lặp (gradient descent).
- **Ít tham số ($O(n \cdot |Y| \cdot |F|)$):** Hoạt động tốt ngay cả khi số chiều $n$ rất lớn (hàng chục nghìn từ) và tập train nhỏ.
- **Kháng nhiễu tốt và dễ mở rộng trực tuyến:** Có thêm email mới chỉ cần cộng dồn biến đếm.

### 9.2. Ba hạn chế chí mạng (Lý do cần chuyển sang Lecture 21)
1. **Đếm trùng bằng chứng tương quan (Double-counting correlated features):**  
   Giả sử ta lọc email du lịch với hai từ `"San"` và `"Francisco"`. Trong thực tế, nếu thấy `"San"`, khả năng cao từ tiếp theo là `"Francisco"` — chúng **tương quan cực mạnh**, không hề độc lập! Nhưng Naïve Bayes nhân cả $P(\text{"San"} \mid y) \times P(\text{"Francisco"} \mid y)$, tức **đếm sức nặng của cùng một bằng chứng tới 2 lần**. Nếu bạn thêm nhiều feature tương quan (ví dụ vừa có feature `ALL_CAPS`, vừa có `NUM_CAPS_WORDS`, vừa có `HAS_EXCLAMATION`), mô hình bị thiên lệch nặng.
2. **Xác suất hậu nghiệm bị đẩy về cực đoan (Poorly calibrated probabilities):**  
   Do nhân quá nhiều xác suất giả định độc lập, xác suất dự đoán $P(Y \mid F)$ thường bị ép sát về `0.0000` hoặc `0.9999` (*overconfident*), dù ranh giới phân loại ($\arg\max$) đôi khi vẫn đúng.
3. **Chi phí mô hình sinh (Generative overhead) & khó thêm feature tùy ý (Slide 36 & 42):**  
   Naïve Bayes phải tốn công mô hình hóa toàn bộ phân phối $P(F_i \mid Y)$ của từng đặc trưng (cố gắng hiểu *dữ liệu trông như thế nào*), trong khi mục tiêu duy nhất của ta chỉ là **phân biệt ranh giới giữa Spam và Ham**! Khi muốn thêm các đặc trưng phức tạp, liên tục hoặc tương quan nhau (Slide 36: URL có khớp link không, độ dài email, người gửi có trong danh bạ không...), việc dựng bảng CPT cho từng biến trở nên rất cồng kềnh.

> **Cầu nối sang Lecture 21 (Slide 42 — *Next Time: Discriminative Learning*):**  
> Thay vì học mô hình sinh $P(Y, F)$ rồi suy ngược ra $P(Y \mid F)$, **học phân biệt (Discriminative Learning)** — khởi đầu bằng thuật toán **Perceptron** — sẽ học trực tiếp ranh giới quyết định (trọng số $w \cdot f(x)$) từ dữ liệu mà **không cần bất kỳ giả định độc lập nào** giữa các đặc trưng!

---

## 10. Giải Chi Tiết Bài Tập Naive Bayes — Discussion 09 (Sp25)

*(Trích từ Bài 2 — `cs188-sp25-disc09-regular.pdf` & `cs188-sp25-disc09-regular-sols.pdf`)*

**Đề bài:** Huấn luyện bộ phân loại Naïve Bayes dự đoán nhãn nhị phân $Y \in \{0, 1\}$ từ hai đặc trưng nhị phân $A, B \in \{0, 1\}$ trên **10 điểm dữ liệu** sau:

| STT | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| **$A$** | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 |
| **$B$** | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 1 | 1 |
| **$Y$** | **1** | **1** | **0** | **0** | **0** | **1** | **1** | **0** | **0** | **0** |

### Câu 1: Tính các bảng ước lượng MLE $P(Y)$, $P(A \mid Y)$, và $P(B \mid Y)$
Đếm số mẫu theo nhãn $Y$:
- $N = 10$, trong đó có **$6$ mẫu $Y = 0$** (STT 3, 4, 5, 8, 9, 10) và **$4$ mẫu $Y = 1$** (STT 1, 2, 6, 7).
- Suy ra: $P(Y=0) = \frac{6}{10} = \frac{3}{5}$, và $P(Y=1) = \frac{4}{10} = \frac{2}{5}$.

Đếm từng đặc trưng trong nhóm $Y=0$ ($N_0 = 6$) và nhóm $Y=1$ ($N_1 = 4$):
- **Cho $P(A \mid Y)$:**
  - Khi $Y=0$: $A=0$ có $1$ lần (STT 5) $\implies P(A=0 \mid Y=0) = \frac{1}{6}$; $A=1$ có $5$ lần $\implies P(A=1 \mid Y=0) = \frac{5}{6}$.
  - Khi $Y=1$: $A=0$ có $1$ lần (STT 7) $\implies P(A=0 \mid Y=1) = \frac{1}{4}$; $A=1$ có $3$ lần $\implies P(A=1 \mid Y=1) = \frac{3}{4}$.
- **Cho $P(B \mid Y)$:**
  - Khi $Y=0$: $B=0$ có $2$ lần (STT 3, 8) $\implies P(B=0 \mid Y=0) = \frac{2}{6} = \frac{1}{3}$; $B=1$ có $4$ lần $\implies P(B=1 \mid Y=0) = \frac{4}{6} = \frac{2}{3}$.
  - Khi $Y=1$: $B=0$ có $1$ lần (STT 2) $\implies P(B=0 \mid Y=1) = \frac{1}{4}$; $B=1$ có $3$ lần $\implies P(B=1 \mid Y=1) = \frac{3}{4}$.

### Câu 2: Dự đoán nhãn cho điểm dữ liệu mới $(A = 1, B = 1)$
Tính xác suất đồng thời (chưa chuẩn hóa) cho từng nhãn:
- $P(Y=0, A=1, B=1) = P(Y=0) P(A=1 \mid Y=0) P(B=1 \mid Y=0) = \frac{3}{5} \cdot \frac{5}{6} \cdot \frac{2}{3} = \mathbf{\frac{1}{3}} \approx 0.3333$
- $P(Y=1, A=1, B=1) = P(Y=1) P(A=1 \mid Y=1) P(B=1 \mid Y=1) = \frac{2}{5} \cdot \frac{3}{4} \cdot \frac{3}{4} = \mathbf{\frac{9}{40}} = 0.2250$

Vì $\frac{1}{3} > \frac{9}{40}$ (xác suất hậu nghiệm chuẩn hóa $P(Y=0 \mid A=1, B=1) = \frac{40}{67} \approx 59.7\%$), bộ phân loại gán nhãn **$Y = 0$**.

### Câu 3: Tính lại phân phối $P(A \mid Y)$ với Laplace Smoothing $k = 2$
Vì $A \in \{0, 1\}$ là biến nhị phân nên $|X| = 2$, suy ra $k \cdot |X| = 2 \times 2 = 4$:
- **Khi $Y = 0$** (mẫu số mới $N_0 + 4 = 6 + 4 = 10$):
  - $P_{\text{LAP}, 2}(A=0 \mid Y=0) = \frac{1 + 2}{6 + 4} = \mathbf{\frac{3}{10}}$
  - $P_{\text{LAP}, 2}(A=1 \mid Y=0) = \frac{5 + 2}{6 + 4} = \mathbf{\frac{7}{10}}$
- **Khi $Y = 1$** (mẫu số mới $N_1 + 4 = 4 + 4 = 8$):
  - $P_{\text{LAP}, 2}(A=0 \mid Y=1) = \frac{1 + 2}{4 + 4} = \mathbf{\frac{3}{8}}$
  - $P_{\text{LAP}, 2}(A=1 \mid Y=1) = \frac{3 + 2}{4 + 4} = \mathbf{\frac{5}{8}}$

---

## 11. Top 6 Câu Hỏi Khó Từ Giảng Viên / Bạn Học & Đáp Án Mẫu

**Câu 1: *"Giả định mọi đặc trưng độc lập có điều kiện khi biết nhãn $Y$ rõ ràng là sai trong thực tế (ví dụ các từ trong câu có ngữ pháp, các pixel cạnh nhau luôn giống nhau). Vậy tại sao Naïve Bayes vẫn hoạt động rất tốt?"***  
> **Đáp án mẫu:** Để phân loại đúng, ta **không cần** giá trị xác suất $P(Y \mid F)$ phải chính xác tuyệt đối — ta chỉ cần **thứ tự xếp hạng (ranking)** của $\arg\max_y P(Y=y, F)$ đúng là đủ! Ngay cả khi các đặc trưng tương quan làm xác suất bị đẩy lệch về `0` hoặc `1`, nhãn đứng đầu bảng vẫn thường giữ nguyên vị trí dẫn đầu. Ngoài ra, việc giảm số tham số từ hàm mũ xuống tuyến tính giúp mô hình ít bị Overfitting hơn hẳn trên tập dữ liệu vừa và nhỏ.

**Câu 2: *"Tại sao trong Slide 15, Bag-of-Words lại dùng chung một bảng $P(W \mid Y)$ cho mọi vị trí $W_i$, thay vì mỗi vị trí một bảng như nhận diện chữ số ở Slide 10?"***  
> **Đáp án mẫu:** Trong ảnh chữ số, vị trí pixel mang ý nghĩa cố định (pixel chính giữa luôn đại diện cho tâm chữ số). Ngược lại, trong văn bản, một từ khóa như `"FREE"` mang tín hiệu spam như nhau dù nó đứng ở từ thứ 2 hay từ thứ 50 của email. Dùng chung bảng $P(W \mid Y)$ (*tied distributions*) giúp gộp toàn bộ dữ liệu đếm của mọi vị trí về một bảng duy nhất, giúp ước lượng thống kê chính xác hơn gấp nhiều lần.

**Câu 3: *"Khi tính Laplace Smoothing cho một email chứa một từ hoàn toàn mới chưa từng có trong từ điển huấn luyện (Out-of-Vocabulary — OOV), công thức sẽ xử lý thế nào?"***  
> **Đáp án mẫu:** Nếu không dự trù token đặc biệt `<UNK>` (unknown) trong bộ từ điển $V$, từ OOV sẽ không có dòng nào trong bảng $P(W \mid Y)$ và thường bị **bỏ qua** khi suy diễn (vì đóng góp một hệ số bằng nhau cho mọi lớp $y$ nếu coi $c(\text{UNK}, y)=0$). Trong thực tế triển khai Bag-of-Words chuẩn, người ta thêm một token `<UNK>` vào $V$ (làm $|V|$ tăng thêm $1$) để mọi từ lạ đều được ánh xạ về $P_{\text{LAP},k}(\text{UNK} \mid y) = \frac{0 + k}{N_y + k|V|}$.

**Câu 4: *"Nếu giữ nguyên $k=1$ trên một tập dữ liệu cực lớn ($N_y = 10^7$) so với tập dữ liệu rất nhỏ ($N_y = 5$), tác động của Laplace Smoothing khác nhau thế nào?"***  
> **Đáp án mẫu:** Độ ảnh hưởng của Laplace tỷ lệ nghịch với kích thước mẫu $N_y$. Khi $N_y = 5$, thêm $k=1$ chiếm tới $\sim 16\text{--}28\%$ trọng số (kéo xác suất mạnh về phân phối đều). Khi $N_y = 10^7$, thêm $k=1$ hầu như không làm thay đổi các xác suất đã quan sát nhiều lần, nhưng **vẫn cứu sống** những sự kiện hiếm có $c(x,y) = 0$ khỏi thảm họa nhân với $0$.

**Câu 5: *"Tại sao không chọn $k$ thật lớn (ví dụ $k = 100$) để đảm bảo không bao giờ bị Overfitting?"***  
> **Đáp án mẫu:** Như ta đã chứng minh giới hạn $k \to \infty \implies P_{\text{LAP}, k}(x \mid y) \to \frac{1}{|X|}$, khi $k$ quá lớn, mô hình bỏ qua hoàn toàn thông tin học được từ dữ liệu thật và dự đoán giống hệt nhau cho mọi đặc trưng (**Underfitting**). Giá trị $k$ tối ưu là điểm cân bằng giữa *Overfitting* ($k$ quá nhỏ) và *Underfitting* ($k$ quá lớn), và phải được tìm bằng tập **Held-Out (Validation)**.

**Câu 6: *"Trong công thức suy diễn $\arg\max_y P(y) \prod_i P(f_i \mid y)$, tại sao Slide 12 vẫn dạy Bước 2 (cộng tổng) và Bước 3 (chia chuẩn hóa) nếu chỉ cần chọn nhãn?"***  
> **Đáp án mẫu:** Nếu chỉ cần xuất ra nhãn $\hat{y}$, ta đúng là không cần Bước 2 và 3. Tuy nhiên, trong nhiều bài toán thực tế (hoặc bài thi CS188), ta cần **mức độ tự tin (confidence)** hoặc cần đưa xác suất hậu nghiệm $P(Y \mid F)$ vào một bài toán ra quyết định có hàm chi phí bất đối xứng (ví dụ: chỉ chuyển email vào thùng rác nếu $P(\text{spam} \mid w) > 0.95$, tránh False Positive). Lúc đó bắt buộc phải chuẩn hóa để ra xác suất hợp lệ tổng bằng $1$.
