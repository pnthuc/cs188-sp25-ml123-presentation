(() => {
  const PRESENTER_THIEN = "🎤 Tống Phúc Thiện - 24120141";
  const PRESENTER_THUC = "🎤 Phan Ngọc Thức - 24120228";
  const PRESENTER_BOTH = "🎤 Thiện (24120141) & Thức (24120228)";

  const QUIZZES = {
    act1: {
      question: "Hồi 1 — Tại sao Naïve Bayes được gọi là 'Ngây Thơ', và k = 0 trong Laplace Smoothing gây ra thảm họa gì?",
      options: [
        "A. Giả sử mọi từ/đặc trưng độc lập có điều kiện theo nhãn Y; k=0 khiến 1 từ lạ làm tích xác suất sập về 0.0000.",
        "B. Giả sử mọi từ đều có xác suất bằng nhau; k=0 làm mô hình chạy chậm hơn.",
        "C. Chỉ dùng được cho bài toán hồi quy; k=0 gây tràn số thực."
      ],
      correct: 0,
      explain: "Chính xác! Naïve Bayes giả định các đặc trưng độc lập có điều kiện khi biết Y: P(F1..Fn|Y) = Π P(Fi|Y). Với k=0 (MLE), một từ chưa từng thấy trong tập train có P(w|Y)=0, kéo cả tích xác suất về 0!"
    },
    act2: {
      question: "Hồi 2 — Trong Binary Perceptron, khi đoán ĐÚNG (y = y*) trọng số w thay đổi thế nào, và tại sao Softmax/Logistic tốt hơn?",
      options: [
        "A. w cộng thêm f(x); Softmax giúp chạy nhanh hơn trên CPU.",
        "B. w KHÔNG đổi (Mistake-driven); Logistic/Softmax cho ra xác suất tin cậy mượt mà thay vì +1/-1 cứng nhắc.",
        "C. w bị trừ đi f(x); Softmax giải được bài toán XOR chỉ với 1 lớp."
      ],
      correct: 1,
      explain: "Chuẩn xác! Perceptron chỉ cập nhật khi sai: w ← w + y*·f(x). Còn Logistic Regression (Sigmoid) & Softmax biến điểm số tuyến tính thành phân phối xác suất P(y|x) liên tục, tối ưu bằng MLE!"
    }
  };

  const SLIDES = [
    // 1
    {
      act: "Mở Đầu • Hành Trình Bắt Đầu",
      title: "Hành Trình Dạy Máy Biết Học",
      subtitle: "Từ Nhà Thống Kê Ngây Thơ Đến Bộ Não Nơ-ron (UC Berkeley CS188 Sp25 • Lec 20–22)",
      presenter: PRESENTER_BOTH,
      notes: "Chào mừng thầy/cô và các bạn! Hôm nay Tống Phúc Thiện và Phan Ngọc Thức sẽ dẫn dắt mọi người qua 3 bài giảng Machine Learning cốt lõi của UC Berkeley CS188 Spring 2025 (Lectures 20, 21, 22) như một câu chuyện 3 hồi liền mạch.",
      render: () => `
        <div class="hero-wrap">
          <span class="act-pill">UC Berkeley CS188 • Spring 2025 • Lectures 20, 21, 22</span>
          <h1 class="hero-title">Hành Trình Dạy Máy Biết Học:<br/>Từ Nhà Thống Kê Ngây Thơ Đến Bộ Não Nơ-ron</h1>
          <p class="hero-sub">Một câu chuyện 3 hồi về cách AI bước ra khỏi những luật lập trình sẵn để tự học từ dữ liệu — kèm <strong>4 mô phỏng ML tương tác trực tiếp</strong> ngay trên slide.</p>
          <div class="presenter-cards">
            <div class="presenter-card">
              <div class="name">Tống Phúc Thiện</div>
              <div class="mssv">MSSV: 24120141 • Thay phiên cả 3 Hồi</div>
            </div>
            <div class="presenter-card">
              <div class="name">Phan Ngọc Thức</div>
              <div class="mssv">MSSV: 24120228 • Thay phiên cả 3 Hồi</div>
            </div>
          </div>
          <div class="callout" style="margin-top:6px;">
            Phím tắt trình chiếu: <strong>← / → / Space</strong> chuyển slide • <strong>G</strong> mở Grid • <strong>S</strong> mở Speaker Notes • Hoặc bấm <strong>Demo Live</strong> trên thanh trên cùng!
          </div>
        </div>
      `
    },
    // 2
    {
      act: "Mở Đầu • Bức Tranh CS188",
      title: "Bước Ngoặt Lịch Sử Trong CS188",
      subtitle: "Từ 'Dùng mô hình có sẵn' (Lec 1–19) sang 'Tự học mô hình từ dữ liệu' (Lec 20–22)",
      presenter: PRESENTER_THIEN,
      notes: "Từ bài 1 đến 19 (Search, CSP, MDP, Bayes Nets), ta luôn giả sử đã có sẵn hàm chi phí, ma trận chuyển trạng thái hay bảng xác suất CPT. Từ bài 20, Machine Learning trả lời câu hỏi: những con số đó lấy từ đâu ra? Câu trả lời: Học từ dữ liệu!",
      render: () => `
        <div class="grid-2">
          <div class="card">
            <h3>Trước Đây (Lectures 1–19): Có Sẵn Luật &amp; Mô Hình</h3>
            <ul>
              <li><strong>Search &amp; CSP:</strong> Đã biết trước bản đồ, ràng buộc.</li>
              <li><strong>MDP &amp; Expectimax:</strong> Đã biết trước hàm thưởng R và xác suất chuyển T.</li>
              <li><strong>Bayes Nets:</strong> Đã có sẵn bảng CPT do chuyên gia cung cấp.</li>
            </ul>
            <div class="callout">Hạn chế: Con người không thể viết tay hàng triệu tham số cho ảnh, văn bản, giọng nói!</div>
          </div>
          <div class="card gold">
            <h3>Từ Lecture 20 (Machine Learning): Học Từ Kinh Nghiệm</h3>
            <ul>
              <li><strong>Đầu vào:</strong> Dữ liệu gán nhãn (x, y*) thu thập từ thực tế.</li>
              <li><strong>Mục tiêu:</strong> Tự động tìm tham số θ / trọng số w sao cho dự đoán đúng nhất trên dữ liệu chưa từng thấy.</li>
              <li><strong>3 Trường Phái Chính:</strong> Generative (Naïve Bayes) → Discriminative Tuyến Tính (Perceptron/Logistic) → Học Đặc Trưng Sâu (Neural Nets).</li>
            </ul>
          </div>
        </div>
      `
    },
    // 3
    {
      act: "Mở Đầu • Cốt Truyện 3 Hồi",
      title: "Lộ Trình 3 Hồi Kịch Tính",
      subtitle: "Mỗi hồi giải quyết đúng điểm yếu chí mạng của hồi trước",
      presenter: PRESENTER_BOTH,
      notes: "Cấu trúc bài nói gồm 3 hồi. Hồi 1: Naïve Bayes đơn giản nhưng bị bẫy xác suất 0 và giả định độc lập. Hồi 2: Perceptron & Logistic Regression vẽ đường ranh giới trực tiếp nhưng bó tay trước bài toán phi tuyến như XOR. Hồi 3: Gradient Descent & Neural Networks tự học đặc trưng phi tuyến qua Backpropagation.",
      render: () => `
        <div class="grid-3">
          <div class="card cyan">
            <h3>Hồi 1: Nhà Thống Kê Ngây Thơ</h3>
            <p><strong>Lecture 20 — Naïve Bayes</strong></p>
            <ul>
              <li>Học phân phối sinh P(Y, F₁..Fₙ).</li>
              <li>Đếm tần suất từ trong Email Spam/Ham.</li>
              <li><strong>Kịch tính:</strong> Cái bẫy xác suất 0 &amp; phép cứu nguy Laplace Smoothing (k).</li>
            </ul>
          </div>
          <div class="card gold">
            <h3>Hồi 2: Đường Thẳng Tàn Nhẫn</h3>
            <p><strong>Lecture 21 — Perceptron &amp; Logistic</strong></p>
            <ul>
              <li>Bỏ đếm xác suất, vẽ thẳng siêu phẳng w·f(x)=0.</li>
              <li>Cập nhật khi sai: w ← w + y*·f(x).</li>
              <li><strong>Kịch tính:</strong> Gãy cánh trước dữ liệu nhiễu &amp; XOR → Sigmoid/Softmax ra đời.</li>
            </ul>
          </div>
          <div class="card emerald">
            <h3>Hồi 3: Đánh Thức Bộ Não Nơ-ron</h3>
            <p><strong>Lecture 22 — Gradient &amp; Neural Nets</strong></p>
            <ul>
              <li>Tối ưu liên tục bằng Gradient Descent &amp; learning rate α.</li>
              <li>Mạng nhiều tầng + Activation phi tuyến bẻ cong không gian giải XOR.</li>
              <li><strong>Đỉnh cao:</strong> Chain Rule &amp; Backpropagation.</li>
            </ul>
          </div>
        </div>
      `
    },
    // 4
    {
      act: "Hồi 1 • Naïve Bayes (Lec 20)",
      title: "Bài Toán Phân Loại & Mô Hình Sinh",
      subtitle: "Classification: Đầu vào x → Nhãn rời rạc y",
      presenter: PRESENTER_THIEN,
      notes: "Mở đầu Hồi 1 (Lecture 20). Phân loại (Classification) xuất hiện ở mọi nơi: lọc Spam/Ham, nhận dạng chữ số 0-9, chẩn đoán y tế. Cách tiếp cận Model-Based (Generative): xây dựng một Bayes Net mô tả cách nhãn Y sinh ra các đặc trưng F.",
      render: () => `
        <div class="grid-asym">
          <div class="card">
            <h3>Ví Dụ Kinh Điển Trong CS188</h3>
            <ul>
              <li><strong>Spam Filter:</strong> Input là email → Output: <code>spam</code> hoặc <code>ham</code>.</li>
              <li><strong>Digit Recognition:</strong> Input là lưới pixel 28×28 → Output: chữ số <code>0..9</code>.</li>
              <li><strong>Tư duy Model-Based:</strong> Xây dựng mô hình xác suất đồng thời <code>P(Y, F₁, ..., Fₙ)</code>, sau đó dùng quy tắc Bayes để suy ra <code>P(Y | F₁, ..., Fₙ)</code>.</li>
            </ul>
            <div class="formula-box">Mục tiêu phân loại: y* = argmax_y P(Y = y | F₁ = f₁, ..., Fₙ = fₙ)</div>
          </div>
          <div class="card cyan" style="align-items:center;justify-content:center;">
            <h3>Cấu Trúc Bayes Net Của Naïve Bayes</h3>
            <svg viewBox="0 0 300 180" width="100%" style="max-width:300px;">
              <circle cx="150" cy="36" r="24" fill="#fdb515" stroke="#fff" stroke-width="2"/>
              <text x="150" y="41" text-anchor="middle" fill="#09111e" font-weight="bold" font-size="16">Y</text>
              <line x1="135" y1="56" x2="55" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
              <line x1="150" y1="60" x2="150" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
              <line x1="165" y1="56" x2="245" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
              <circle cx="50" cy="140" r="22" fill="#173158" stroke="#38bdf8" stroke-width="2"/>
              <text x="50" y="145" text-anchor="middle" fill="#f1f5f9" font-size="14">F₁</text>
              <circle cx="150" cy="140" r="22" fill="#173158" stroke="#38bdf8" stroke-width="2"/>
              <text x="150" y="145" text-anchor="middle" fill="#f1f5f9" font-size="14">F₂</text>
              <circle cx="250" cy="140" r="22" fill="#173158" stroke="#38bdf8" stroke-width="2"/>
              <text x="250" y="145" text-anchor="middle" fill="#f1f5f9" font-size="14">Fₙ</text>
            </svg>
            <p style="font-size:12.5px;text-align:center;color:var(--text-muted);">Y là nguyên nhân chung; mọi đặc trưng Fᵢ chỉ phụ thuộc trực tiếp vào Y.</p>
          </div>
        </div>
      `
    },
    // 5
    {
      act: "Hồi 1 • Naïve Bayes (Lec 20)",
      title: "Giả Định 'Ngây Thơ' & Suy Luận 3 Bước",
      subtitle: "Giảm số tham số từ hàm mũ xuống tuyến tính O(n)",
      presenter: PRESENTER_THIEN,
      notes: "Tại sao gọi là Naïve (Ngây thơ)? Vì ta giả sử mọi đặc trưng F_i độc lập có điều kiện với nhau khi đã biết nhãn Y. Nhờ vậy số tham số chỉ còn tuyến tính theo số đặc trưng. Quy trình suy luận gồm đúng 3 bước: Tính Joint -> Cộng Marginal -> Chuẩn hóa.",
      render: () => `
        <div class="card gold">
          <h3>Giả Định Độc Lập Có Điều Kiện (Conditional Independence)</h3>
          <div class="formula-box">P(Y, F₁, F₂, ..., Fₙ) = P(Y) · ∏ᵢ₌₁ⁿ P(Fᵢ | Y)</div>
          <p>Dù trong thực tế các từ trong email hay các pixel ảnh có liên quan nhau, giả định "ngây thơ" này giúp mô hình cực nhẹ, không bị bùng nổ tổ hợp tham số.</p>
        </div>
        <div class="grid-3">
          <div class="card cyan">
            <h3>Bước 1: Joint</h3>
            <p>Tính xác suất đồng thời cho từng nhãn y:</p>
            <div class="formula-box" style="font-size:13px;">P(y, f₁..fₙ) = P(y) ∏ P(fᵢ | y)</div>
          </div>
          <div class="card cyan">
            <h3>Bước 2: Evidence</h3>
            <p>Cộng gộp qua mọi nhãn có thể của Y:</p>
            <div class="formula-box" style="font-size:13px;">P(f₁..fₙ) = ∑_y P(y, f₁..fₙ)</div>
          </div>
          <div class="card emerald">
            <h3>Bước 3: Normalize</h3>
            <p>Chia Bước 1 cho Bước 2 để ra hậu nghiệm:</p>
            <div class="formula-box" style="font-size:13px;">P(y | f₁..fₙ) = P(y, f₁..fₙ) / P(f₁..fₙ)</div>
          </div>
        </div>
      `
    },
    // 6
    {
      act: "Hồi 1 • Naïve Bayes (Lec 20)",
      title: "Bag-of-Words: Khi Naïve Bayes Đọc Email",
      subtitle: "Biến một bức thư bất kỳ thành túi các từ độc lập Wᵢ",
      presenter: PRESENTER_THIEN,
      notes: "Với văn bản có độ dài thay đổi, CS188 dùng mô hình Bag-of-Words: mỗi vị trí từ i có biến W_i dùng chung một bảng phân phối P(W | Y). Không quan tâm thứ tự từ, chỉ quan tâm tần suất xuất hiện!",
      render: () => `
        <div class="grid-2">
          <div class="card">
            <h3>Mô Hình Bag-of-Words</h3>
            <ul>
              <li>Mỗi vị trí từ <code>i</code> trong email là một đặc trưng <code>Wᵢ</code>.</li>
              <li>Chia sẻ cùng bảng tham số <code>P(W | Y)</code> cho mọi vị trí.</li>
              <li><strong>Ưu điểm:</strong> Xử lý được email dài ngắn tùy ý với bộ từ điển cố định <code>|V|</code>.</li>
            </ul>
            <div class="formula-box">P(spam | w₁..wₙ) ∝ P(spam) · ∏ᵢ P(wᵢ | spam)</div>
          </div>
          <div class="card gold">
            <h3>Ví Dụ Bảng Tỷ Lệ Cược (Odds Ratio)</h3>
            <table class="demo-table">
              <thead><tr><th>Từ w</th><th>P(w | spam)</th><th>P(w | ham)</th><th>Tỷ lệ Spam/Ham</th></tr></thead>
              <tbody>
                <tr><td><code>free / miễn phí</code></td><td>0.080</td><td>0.005</td><td style="color:var(--rose);font-weight:700;">16.0×</td></tr>
                <tr><td><code>winner / trúng</code></td><td>0.060</td><td>0.002</td><td style="color:var(--rose);font-weight:700;">30.0×</td></tr>
                <tr><td><code>deadline / bài tập</code></td><td>0.004</td><td>0.045</td><td style="color:var(--emerald);font-weight:700;">0.09×</td></tr>
                <tr><td><code>lecture / thầy</code></td><td>0.002</td><td>0.050</td><td style="color:var(--emerald);font-weight:700;">0.04×</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },
    // 7
    {
      act: "Hồi 1 • Naïve Bayes (Lec 20)",
      title: "Huấn Luyện, Kiểm Thử & Bóng Ma Overfitting",
      subtitle: "Empirical Risk Minimization & Chia tập Train / Held-Out / Test",
      presenter: PRESENTER_THIEN,
      notes: "Làm sao biết mô hình học tốt thật hay chỉ học vẹt? Ta chia dữ liệu thành Training set (học tham số P(X|Y)), Validation/Held-out set (tinh chỉnh hyperparameter như k), và Test set (chỉ dùng 1 lần cuối cùng để đo độ chính xác thực tế). Nếu dùng tần suất thô trên tập train, mô hình rất dễ Overfit!",
      render: () => `
        <div class="grid-2">
          <div class="card cyan">
            <h3>Nguyên Lý Tối Thiểu Rủi Ro Thực Nghiệm (ERM)</h3>
            <ul>
              <li><strong>Training Set:</strong> Học tham số mô hình (<code>P(Y), P(W|Y)</code>).</li>
              <li><strong>Held-Out (Validation) Set:</strong> Chọn siêu tham số (hyperparameters) như độ mượt <code>k</code>.</li>
              <li><strong>Test Set:</strong> Đánh giá độ tổng quát hóa (Generalization) trên dữ liệu chưa từng thấy!</li>
            </ul>
            <div class="formula-box" style="font-size:13.5px;">Accuracy = (TP + TN) / (TP + FP + TN + FN)</div>
          </div>
          <div class="card rose">
            <h3>Bi Kịch Overfitting Khi Ước Lượng MLE Thuần Túy</h3>
            <ul>
              <li>Maximum Likelihood Estimate (MLE): <code>P_MLE(x) = c(x) / N</code>.</li>
              <li>Nếu từ <code>"hcmus"</code> chưa từng xuất hiện trong tập train Spam: <code>c("hcmus", spam) = 0</code>.</li>
              <li>Hệ quả: Chỉ 1 từ lạ khiến <strong>toàn bộ tích xác suất sập về 0</strong>, bất chấp 10 từ spam khác rõ rành rành!</li>
            </ul>
          </div>
        </div>
      `
    },
    // 8
    {
      act: "Hồi 1 • Naïve Bayes (Lec 20)",
      title: "Cứu Tinh Laplace Smoothing",
      subtitle: "Giả vờ như đã thấy mỗi kết quả thêm k lần!",
      presenter: PRESENTER_THIEN,
      notes: "Đây là công thức vàng của Lec 20: P_{LAP,k}(x) = (c(x) + k) / (N + k|X|). Khi k=0 ta quay về MLE và dính bẫy xác suất 0. Khi k >= 1, mọi từ đều có xác suất dương nhỏ, giúp mô hình không bao giờ bị triệt tiêu cả tích chỉ vì một từ mới.",
      render: () => `
        <div class="card gold">
          <h3>Công Thức Laplace Smoothing (Chuẩn CS188 Sp25)</h3>
          <div class="formula-box">P_{LAP, k}(x) = ( c(x) + k ) / ( N + k · |X| )</div>
          <div class="formula-box" style="margin-top:8px;">P_{LAP, k}(w | y) = ( c(w, y) + k ) / ( ∑_{w'} c(w', y) + k · |V| )</div>
        </div>
        <div class="grid-2">
          <div class="card rose">
            <h3>Khi k = 0 (MLE — Không Làm Mượt)</h3>
            <p>Không cộng thêm gì cả. Bất kỳ từ mới nào ngoài từ điển train sẽ có <code>P = 0</code> → Phá hủy toàn bộ phép nhân xác suất!</p>
          </div>
          <div class="card emerald">
            <h3>Khi k &gt; 0 (k là độ mạnh của Prior)</h3>
            <p><code>k</code> nhỏ (0.5 – 1): Tin dữ liệu vừa đủ, vẫn bảo vệ được trước từ lạ. <code>k → ∞</code>: Ép mọi từ về phân phối đều <code>1/|V|</code>.</p>
          </div>
        </div>
      `
    },
    // 9 — DEMO 1
    {
      act: "Hồi 1 • DEMO LIVE #1",
      title: "Demo 1: Bộ Lọc Spam Naïve Bayes & Laplace Smoothing (k)",
      subtitle: "Thử bấm k = 0 để chứng kiến 'Cái Bẫy Xác Suất 0' trực tiếp!",
      presenter: PRESENTER_THIEN,
      notes: "Slide Demo 1! Hãy chọn preset có từ lạ 'hcmus' hoặc 'freeship', bấm nút 'k = 0 (Bẫy MLE!)' để cả lớp thấy P(spam|email) và P(ham|email) sập về 0.0000 (hoặc NaN), rồi kéo slider k lên 1.0 để giải cứu mô hình ngay lập tức!",
      render: () => `
        <div class="demo-shell two-col" id="demo1Root">
          <div class="demo-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="color:var(--california-gold);font-size:13.5px;">1. Nhập hoặc chọn Email mẫu:</strong>
              <div class="btn-row">
                <button class="btn" id="d1PresetSpam">Spam + "hcmus"</button>
                <button class="btn" id="d1PresetHam">Ham + "freeship"</button>
                <button class="btn" id="d1PresetClean">Spam thuần</button>
              </div>
            </div>
            <textarea class="demo-input" id="d1EmailInput">Chuc mung ban trung thuong free voucher tai hcmus ngay hom nay</textarea>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <label style="font-size:13px;font-weight:700;">Hệ số làm mượt Laplace <span style="color:var(--california-gold);">k = <span id="d1KVal">1.0</span></span></label>
              <button class="btn danger" id="d1TrapBtn">⚠️ Đặt k = 0 (Bẫy MLE!)</button>
            </div>
            <input type="range" id="d1KSlider" min="0" max="5" step="0.5" value="1" />
            <div class="stat-row">
              <div class="stat-box"><div class="lbl">P(spam | email)</div><div class="val" id="d1PSpam" style="color:var(--rose);">--</div></div>
              <div class="stat-box"><div class="lbl">P(ham | email)</div><div class="val" id="d1PHam" style="color:var(--emerald);">--</div></div>
              <div class="stat-box"><div class="lbl">Kết Luận</div><div class="val" id="d1Verdict">--</div></div>
            </div>
            <div id="d1TrapAlert" class="callout" style="display:none;border-color:var(--rose);background:rgba(251,113,133,0.16);color:#fecdd3;"></div>
          </div>
          <div class="demo-panel" style="overflow-y:auto;">
            <strong style="color:var(--cyan);font-size:13.5px;">2. Bảng Xác Suất Từng Từ P_LAP,k(w | Y):</strong>
            <table class="demo-table">
              <thead><tr><th>Từ (w)</th><th>c(w,spam)</th><th>P(w|spam)</th><th>c(w,ham)</th><th>P(w|ham)</th></tr></thead>
              <tbody id="d1TableBody"></tbody>
            </table>
          </div>
        </div>
      `,
      mount: mountDemo1
    },
    // 10
    {
      act: "Hồi 1 • Tổng Kết & Chuyển Hồi",
      title: "Giới Hạn Của Nhà Thống Kê & Câu Hỏi Lớp Học",
      subtitle: "Tại sao ta cần bước sang Hồi 2: Perceptron?",
      presenter: PRESENTER_THIEN,
      notes: "Tóm lại Hồi 1: Naïve Bayes nhanh, dễ cài, hiệu quả cao với Laplace Smoothing. Nhưng nó lãng phí công sức mô hình hóa P(X|Y) cho mọi đặc trưng, trong khi ta CHỈ cần biết ranh giới phân tách Spam với Ham! Bấm nút Quiz để kiểm tra lớp trước khi chuyển mic cho Phan Ngọc Thức.",
      render: () => `
        <div class="grid-2">
          <div class="card">
            <h3>Điều Naïve Bayes Làm Tốt</h3>
            <ul>
              <li>Huấn luyện siêu nhanh: chỉ cần đếm tần suất (1 lượt qua dữ liệu).</li>
              <li>Laplace Smoothing xử lý gọn từ hiếm / từ chưa gặp.</li>
            </ul>
          </div>
          <div class="card rose">
            <h3>Điểm Yếu Dẫn Tới Hồi 2</h3>
            <ul>
              <li><strong>Generative vs Discriminative:</strong> Học cách sinh toàn bộ dữ liệu thay vì tập trung trực tiếp vào ranh giới quyết định!</li>
              <li>Giả định các đặc trưng độc lập thường sai trong ảnh và câu phức tạp.</li>
            </ul>
          </div>
        </div>
        <div class="callout" style="display:flex;justify-content:space-between;align-items:center;">
          <span><strong>Chuyển giao mic cho Phan Ngọc Thức:</strong> Không đếm xác suất nữa — hãy vẽ thẳng một đường ranh giới!</span>
          <button class="btn primary" onclick="window.__openQuiz('act1')">🎯 Mở Quiz Hồi 1</button>
        </div>
      `
    },
    // 11
    {
      act: "Hồi 2 • Perceptron & Logistic (Lec 21)",
      title: "Bước Ngoặt Discriminative: Vẽ Ranh Giới Quyết Định",
      subtitle: "Bộ phân loại tuyến tính (Linear Classifier): w · f(x) + b",
      presenter: PRESENTER_THUC,
      notes: "Chào các bạn, mình là Phan Ngọc Thức. Sang Hồi 2 (Lecture 21), ta chuyển từ Generative sang Discriminative: Không cần biết dữ liệu sinh ra thế nào, chỉ cần tìm một siêu phẳng w·f(x) + b = 0 chia không gian thành hai nửa +1 và -1.",
      render: () => `
        <div class="grid-2">
          <div class="card gold">
            <h3>Quy Tắc Quyết Định Nhị Phân (Binary)</h3>
            <div class="formula-box">y = +1  nếu  w · f(x) ≥ 0<br/>y = -1  nếu  w · f(x) &lt; 0</div>
            <ul>
              <li><code>f(x)</code>: vector đặc trưng (thường thêm thành phần bias <code>1</code> để gộp <code>b</code> vào <code>w</code>).</li>
              <li><code>w</code>: vector trọng số pháp tuyến vuông góc với siêu phẳng phân cách.</li>
            </ul>
          </div>
          <div class="card cyan">
            <h3>Ý Nghĩa Hình Học Của Tích Vô Hướng</h3>
            <ul>
              <li>Siêu phẳng phân cách: tập các điểm có <code>w · f(x) = 0</code>.</li>
              <li>Điểm nằm cùng phía với vector pháp tuyến <code>w</code> → góc nhọn → <code>w · f(x) &gt; 0</code> → nhãn <code>+1</code>.</li>
              <li>Điểm nằm phía đối diện → <code>w · f(x) &lt; 0</code> → nhãn <code>-1</code>.</li>
            </ul>
          </div>
        </div>
      `
    },
    // 12
    {
      act: "Hồi 2 • Perceptron & Logistic (Lec 21)",
      title: "Thuật Toán Binary Perceptron: Học Từ Sai Lầm",
      subtitle: "Khởi tạo w = 0, sai đâu sửa đó!",
      presenter: PRESENTER_THUC,
      notes: "Thuật toán Perceptron cực kỳ trực quan: bắt đầu với w = 0. Duyệt từng điểm (x, y*). Nếu đoán đúng (y = y*): không làm gì cả! Nếu đoán sai (y != y*): xoay vector w về phía đúng bằng cách cộng hoặc trừ f(x): w <- w + y* f(x).",
      render: () => `
        <div class="grid-2">
          <div class="card">
            <h3>Vòng Lặp Huấn Luyện (CS188 Lec 21)</h3>
            <ol style="padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:13.8px;color:#dbeafe;">
              <li>Khởi tạo vector trọng số <code>w = 0</code>.</li>
              <li>Với mỗi mẫu huấn luyện <code>(x, y*)</code>:</li>
              <li>Dự đoán <code>y = sign(w · f(x))</code>.</li>
              <li>Nếu <code>y == y*</code>: <strong>Giữ nguyên w!</strong></li>
              <li>Nếu <code>y ≠ y*</code>: Cập nhật trọng số:</li>
            </ol>
            <div class="formula-box" style="margin-top:6px;">w ← w + y* · f(x)</div>
          </div>
          <div class="card gold">
            <h3>Tại Sao Cộng/Trừ f(x) Lại Kéo Đường Thẳng Đúng Hướng?</h3>
            <ul>
              <li>Nếu nhãn thật <code>y* = +1</code> nhưng <code>w · f(x) &lt; 0</code>:</li>
              <li><code>w_new · f(x) = (w + f(x)) · f(x) = w · f(x) + ||f(x)||²</code> → <strong>tăng lên</strong>, kéo điểm đó về phía dương!</li>
              <li>Nếu <code>y* = -1</code>: trừ <code>f(x)</code> làm tích vô hướng <strong>giảm xuống</strong>!</li>
            </ul>
          </div>
        </div>
      `
    },
    // 13
    {
      act: "Hồi 2 • Perceptron & Logistic (Lec 21)",
      title: "Multiclass Perceptron: Cuộc Đua Điểm Số Giữa Các Lớp",
      subtitle: "Mỗi lớp y sở hữu một vector trọng số riêng w_y",
      presenter: PRESENTER_THUC,
      notes: "Khi có K lớp (ví dụ nhận diện chữ số 0..9), mỗi lớp y có một vector w_y riêng. Lớp nào có điểm số w_y · f(x) cao nhất sẽ thắng. Nếu đoán nhầm lớp y thay vì lớp đúng y*, ta hạ điểm lớp nhầm (trừ f(x)) và nâng điểm lớp đúng (cộng f(x)).",
      render: () => `
        <div class="card cyan">
          <h3>Quy Tắc Dự Đoán Đa Lớp (Multiclass Decision Rule)</h3>
          <div class="formula-box">y = argmax_{y'} ( w_{y'} · f(x) )</div>
          <p>Lưu ý trong CS188: Binary Perceptron thực chất là trường hợp đặc biệt của Multiclass khi lớp âm có trọng số bằng 0.</p>
        </div>
        <div class="card gold">
          <h3>Cập Nhật Khi Dự Đoán Sai (y ≠ y*)</h3>
          <div class="formula-box">w_y  ← w_y  - f(x)   (Hạ điểm lớp đoán nhầm)<br/>w_{y*} ← w_{y*} + f(x)   (Tăng điểm lớp đúng)</div>
          <p>Nếu đoán đúng (<code>y = y*</code>), toàn bộ các vector trọng số <code>w_y</code> được giữ nguyên.</p>
        </div>
      `
    },
    // 14 — DEMO 2
    {
      act: "Hồi 2 • DEMO LIVE #2",
      title: "Demo 2: Huấn Luyện Perceptron 2D Từng Bước",
      subtitle: "Click thêm điểm vào mặt phẳng [-5, 5]×[-5, 5], xem siêu phẳng xoay theo từng sai lầm!",
      presenter: PRESENTER_THUC,
      notes: "Slide Demo 2! Hãy thử lần lượt 3 preset: (1) Tách Tuyến Tính (AND/OR) -> chỉ vài bước là hội tụ 100%; (2) Dữ Liệu Nhiễu -> đường thẳng dao động mãi không dừng; (3) Bài Toán XOR -> Bất khả thi cho mọi đường thẳng!",
      render: () => `
        <div class="demo-shell canvas-col" id="demo2Root">
          <div class="demo-panel" style="align-items:center;">
            <canvas class="sim-canvas" id="d2Canvas" width="400" height="400" style="cursor:crosshair;"></canvas>
            <div style="font-size:11.5px;color:var(--text-muted);text-align:center;">
              Click trái để thêm điểm (theo chế độ đang chọn) • Chuột phải thêm điểm ngược dấu
            </div>
          </div>
          <div class="demo-panel">
            <div class="btn-row">
              <button class="btn active" id="d2ModePos">+1 Xanh</button>
              <button class="btn" id="d2ModeNeg">-1 Đỏ</button>
              <button class="btn" id="d2PreSep">Tách Tuyến Tính (AND/OR)</button>
              <button class="btn" id="d2PreNoisy">Dữ Liệu Nhiễu (Không Hội Tụ!)</button>
              <button class="btn danger" id="d2PreXor">Bài Toán XOR (Bất Khả Thi!)</button>
            </div>
            <div class="btn-row">
              <button class="btn primary" id="d2StepBtn">Bước Tiếp (1 Điểm)</button>
              <button class="btn" id="d2AutoBtn">▶ Chạy Tự Động</button>
              <button class="btn" id="d2ResetBtn">↺ Reset w = 0</button>
            </div>
            <div class="stat-row">
              <div class="stat-box"><div class="lbl">Trọng số (w₁, w₂, b)</div><div class="val" id="d2Weights" style="font-size:13px;">(0, 0, 0)</div></div>
              <div class="stat-box"><div class="lbl">Số bước / Lỗi</div><div class="val" id="d2Steps">0 / 0</div></div>
              <div class="stat-box"><div class="lbl">Độ chính xác</div><div class="val" id="d2Acc">--</div></div>
            </div>
            <div class="callout" id="d2Log" style="font-family:monospace;font-size:12.5px;">
              Sẵn sàng: Bấm "Bước Tiếp" để kiểm tra điểm đầu tiên.
            </div>
          </div>
        </div>
      `,
      mount: mountDemo2
    },
    // 15
    {
      act: "Hồi 2 • Perceptron & Logistic (Lec 21)",
      title: "Ba Căn Bệnh Chí Mạng Của Perceptron",
      subtitle: "Tại sao đường thẳng cứng nhắc chưa đủ cho AI thực tế?",
      presenter: PRESENTER_THUC,
      notes: "Như ta vừa chứng kiến ở Demo 2, Perceptron có 3 vấn đề lớn: (1) Dữ liệu không tách tuyến tính (nhiễu) -> không bao giờ hội tụ; (2) Bài toán XOR -> đường thẳng bất lực hoàn toàn; (3) Quá tự tin: chỉ trả về +1 hoặc -1, không cho biết xác suất tin cậy!",
      render: () => `
        <div class="grid-3">
          <div class="card rose">
            <h3>1. Không Hội Tụ Khi Có Nhiễu</h3>
            <p>Nếu dữ liệu không tách tuyến tính hoàn toàn (Non-separable), các trọng số sẽ dao động liên tục qua từng epoch.</p>
          </div>
          <div class="card rose">
            <h3>2. Bất Lực Trước XOR</h3>
            <p>Không tồn tại bất kỳ đường thẳng đơn lẻ nào tách được (0,0), (1,1) khỏi (0,1), (1,0) trên mặt phẳng 2D.</p>
          </div>
          <div class="card gold">
            <h3>3. Thiếu Độ Tin Cậy (Xác Suất)</h3>
            <p>Điểm nằm sát ranh giới hay nằm tít xa đều nhận cùng nhãn <code>+1</code> cứng nhắc. Ta cần xác suất mượt mà!</p>
          </div>
        </div>
        <div class="callout">
          Giải pháp bước đầu cho vấn đề (1) &amp; (3): Thay hàm bước nhảy cứng bằng <strong>Hàm Sigmoid &amp; Softmax (Logistic Regression)</strong>! Còn vấn đề (2) XOR sẽ chờ <strong>Hồi 3 (Neural Nets)</strong> giải quyết!
        </div>
      `
    },
    // 16
    {
      act: "Hồi 2 • Perceptron & Logistic (Lec 21)",
      title: "Cứu Tinh Xác Suất: Sigmoid & Logistic Regression",
      subtitle: "Biến điểm số tuyến tính z = w·f(x) thành xác suất mượt mà ∈ (0, 1)",
      presenter: PRESENTER_THUC,
      notes: "Trong CS188 Lec 21 & 22: thay vì ngưỡng cứng sign(z), ta đưa z = w·f(x) qua hàm Sigmoid σ(z) = 1 / (1 + e^{-z}). Khi z rất dương -> xác suất tiến tới 1; z rất âm -> tiến tới 0; z = 0 -> đúng 0.5!",
      render: () => `
        <div class="grid-2">
          <div class="card gold">
            <h3>Hàm Sigmoid (Logistic Function)</h3>
            <div class="formula-box">P(y = +1 | x) = σ(w · f(x)) = 1 / (1 + e^{-w·f(x)})</div>
            <ul>
              <li><code>z → +∞</code> ⇒ <code>P(y=+1|x) → 1</code></li>
              <li><code>z = 0</code> ⇒ <code>P(y=+1|x) = 0.5</code> (Ranh giới lưỡng lự)</li>
              <li><code>z → -∞</code> ⇒ <code>P(y=+1|x) → 0</code></li>
            </ul>
          </div>
          <div class="card cyan" style="align-items:center;justify-content:center;">
            <h3>Đường Cong Sigmoid Mượt Mà</h3>
            <svg viewBox="0 0 320 170" width="100%" style="max-width:320px;">
              <line x1="20" y1="145" x2="300" y2="145" stroke="#475569" stroke-width="1.5"/>
              <line x1="160" y1="15" x2="160" y2="155" stroke="#475569" stroke-width="1.5"/>
              <line x1="20" y1="25" x2="300" y2="25" stroke="#334155" stroke-dasharray="4"/>
              <line x1="20" y1="85" x2="300" y2="85" stroke="#334155" stroke-dasharray="4"/>
              <path d="M 25 142 C 110 140, 130 85, 160 85 C 190 85, 210 30, 295 28" fill="none" stroke="#fdb515" stroke-width="3.5"/>
              <circle cx="160" cy="85" r="4.5" fill="#38bdf8"/>
              <text x="168" y="80" fill="#38bdf8" font-size="11">0.5</text>
              <text x="168" y="22" fill="#94a3b8" font-size="11">1.0</text>
              <text x="275" y="160" fill="#94a3b8" font-size="11">z = w·f(x)</text>
            </svg>
          </div>
        </div>
      `
    },
    // 17
    {
      act: "Hồi 2 • Perceptron & Logistic (Lec 21–22)",
      title: "Mở Rộng Đa Lớp: Softmax & Maximum Likelihood",
      subtitle: "Multiclass Logistic Regression: Khái quát hóa trực tiếp cho K lớp",
      presenter: PRESENTER_THUC,
      notes: "Để biến điểm số của K lớp thành phân phối xác suất cộng lại bằng 1, ta dùng hàm Softmax: lấy e mũ điểm số rồi chia cho tổng e mũ của mọi lớp. Trọng số w tốt nhất là w tối đa hóa Log-Likelihood (tương đương tối thiểu hóa Cross-Entropy Loss).",
      render: () => `
        <div class="card gold">
          <h3>Hàm Softmax (Từ Điểm Số Sang Xác Suất Đa Lớp)</h3>
          <div class="formula-box">P(y | x; w) = exp(w_y · f(x)) / ∑_{y'} exp(w_{y'} · f(x))</div>
        </div>
        <div class="grid-2">
          <div class="card cyan">
            <h3>Mục Tiêu Maximum Likelihood (MLE)</h3>
            <div class="formula-box" style="font-size:13.5px;">max_w  ℓ(w) = ∑ᵢ log P(y⁽ⁱ⁾ | x⁽ⁱ⁾; w)</div>
            <p>Tương đương tối thiểu hóa <strong>Cross-Entropy Loss</strong>: <code>L(w) = -ℓ(w)</code>.</p>
          </div>
          <div class="card emerald">
            <h3>Ưu Điểm Vượt Trội</h3>
            <ul>
              <li>Hàm mục tiêu trơn, khả vi ở mọi nơi!</li>
              <li>Không bị dừng kẹt hay dao động vô hạn như Perceptron cứng.</li>
            </ul>
          </div>
        </div>
      `
    },
    // 18
    {
      act: "Hồi 2 • Tổng Kết & Chuyển Hồi",
      title: "Từ Đường Thẳng Đến Tối Ưu Hóa Liên Tục",
      subtitle: "Kiểm tra nhanh Hồi 2 trước khi bước vào thế giới Gradient & Neural Nets!",
      presenter: PRESENTER_THUC,
      notes: "Kết thúc Hồi 2: ta đã có hàm xác suất mượt mà Sigmoid/Softmax và hàm mất mát Cross-Entropy. Nhưng câu hỏi lớn nhất còn bỏ ngỏ: Làm sao máy tính tự tìm ra vector w tối ưu hàm L(w) đó? Và làm sao phá vỡ giới hạn đường thẳng XOR? Hãy làm nhanh Quiz Hồi 2 rồi bước vào Hồi 3!",
      render: () => `
        <div class="card">
          <h3>Cầu Nối Sang Hồi 3 (Lecture 22)</h3>
          <ul>
            <li>Với Perceptron: ta có công thức cập nhật rời rạc <code>w ← w + y*·f(x)</code>.</li>
            <li>Với Logistic Regression &amp; Mạng Nơ-ron: ta có hàm mục tiêu liên tục <code>L(w)</code> — cần một la bàn chỉ đường xuống thung lũng cực tiểu!</li>
          </ul>
        </div>
        <div class="callout" style="display:flex;justify-content:space-between;align-items:center;">
          <span><strong>Sẵn sàng vào Hồi 3:</strong> Gradient Descent &amp; Bộ Não Nơ-ron!</span>
          <button class="btn primary" onclick="window.__openQuiz('act2')">🎯 Mở Quiz Hồi 2</button>
        </div>
      `
    },
    // 19
    {
      act: "Hồi 3 • Optimization & Neural Nets (Lec 22)",
      title: "La Bàn Xuống Núi: Gradient Descent",
      subtitle: "Tìm hướng dốc nhất bằng đạo hàm bậc nhất (First-Order Taylor)",
      presenter: PRESENTER_THIEN,
      notes: "Bước sang Hồi 3 (Lecture 22). Để tối ưu hàm mất mát L(w) (hoặc leo đồi tối đa hóa Log-Likelihood như trong slide Lec 22), ta dùng Gradient: vector chỉ hướng tăng nhanh nhất. Đi ngược dấu Gradient (-∇L) là đi xuống thung lũng nhanh nhất!",
      render: () => `
        <div class="grid-2">
          <div class="card gold">
            <h3>Công Thức Cập Nhật Gradient</h3>
            <div class="formula-box">Gradient Descent (Giảm Loss):<br/>w ← w - α · ∇_w L(w)</div>
            <div class="formula-box" style="margin-top:8px;">Gradient Ascent (Tăng Log-Likelihood):<br/>w ← w + α · ∇_w ℓ(w)</div>
          </div>
          <div class="card cyan">
            <h3>Trực Giác Khai Triển Taylor Bậc 1</h3>
            <ul>
              <li><code>L(w + δ) ≈ L(w) + ∇L(w) · δ</code></li>
              <li>Muốn <code>L(w + δ)</code> giảm mạnh nhất với bước đi nhỏ cố định → chọn <code>δ</code> ngược hướng <code>∇L(w)</code>!</li>
              <li><code>α</code> (Learning Rate): độ dài mỗi bước đi.</li>
            </ul>
          </div>
        </div>
      `
    },
    // 20
    {
      act: "Hồi 3 • Optimization & Neural Nets (Lec 22)",
      title: "Nghệ Thuật Chọn Learning Rate (α) & Mini-Batch SGD",
      subtitle: "Quá nhỏ: rùa bò • Quá lớn: nổ phân kỳ! • Mini-batch: cân bằng hoàn hảo",
      presenter: PRESENTER_THIEN,
      notes: "Chọn α sai là thảm họa: nhỏ quá thì chạy mãi không tới đáy; lớn quá thì nhảy vọt qua đáy và phân kỳ lên vô cực. Ngoài ra CS188 Lec 22 phân biệt 3 biến thể: Batch (dùng hết dữ liệu -> chính xác nhưng chậm), Stochastic/SGD (1 mẫu -> nhanh nhưng nhiễu), và Mini-Batch (tập con J mẫu -> chuẩn công nghiệp).",
      render: () => `
        <div class="grid-3">
          <div class="card">
            <h3>Batch Gradient</h3>
            <p>Tính đạo hàm trên toàn bộ <code>N</code> mẫu rồi mới cập nhật 1 bước.</p>
            <p style="color:var(--text-muted);font-size:12.5px;">Chính xác nhưng rất chậm khi N = hàng triệu.</p>
          </div>
          <div class="card cyan">
            <h3>Stochastic (SGD)</h3>
            <p>Chọn ngẫu nhiên 1 mẫu <code>j</code> và cập nhật ngay lập tức.</p>
            <p style="color:var(--text-muted);font-size:12.5px;">Siêu nhanh nhưng đường đi rung lắc mạnh.</p>
          </div>
          <div class="card gold">
            <h3>Mini-Batch (Chuẩn AI)</h3>
            <p>Lấy ngẫu nhiên nhóm nhỏ <code>J</code> mẫu (vd: 32, 64, 256).</p>
            <p style="color:var(--emerald);font-size:12.5px;">Tận dụng GPU song song + hội tụ ổn định!</p>
          </div>
        </div>
        <div class="callout">
          <strong>Quy tắc kinh nghiệm CS188 Lec 22:</strong> Thử nhiều giá trị α; một bước cập nhật tốt thường làm thay đổi trọng số khoảng <code>0.1% – 1%</code>.
        </div>
      `
    },
    // 21 — DEMO 3
    {
      act: "Hồi 3 • DEMO LIVE #3",
      title: "Demo 3: Mô Phỏng Gradient Descent & Learning Rate (α)",
      subtitle: "Chứng kiến bước nhảy quá nhỏ, chuẩn đẹp, và 'Nổ Phân Kỳ' khi α quá lớn!",
      presenter: PRESENTER_THIEN,
      notes: "Slide Demo 3! Hãy chọn lần lượt 3 nút preset learning rate: 'Quá nhỏ (0.02)' -> bò từng milimet; 'Chuẩn đẹp (0.18)' -> trượt êm ái xuống đáy; 'Quá lớn (1.05)' -> bật qua lại và nổ phân kỳ! Cũng có thể chuyển sang địa hình 'Non-Convex Hills' để thấy bẫy cực tiểu địa phương.",
      render: () => `
        <div class="demo-shell two-col" id="demo3Root">
          <div class="demo-panel">
            <canvas class="sim-canvas" id="d3Canvas" width="540" height="320"></canvas>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;color:var(--text-muted);">Lịch sử Loss L(w) qua các bước:</span>
              <canvas class="sim-canvas" id="d3Spark" width="240" height="44" style="width:240px;height:44px;"></canvas>
            </div>
          </div>
          <div class="demo-panel">
            <div class="btn-row">
              <button class="btn active" id="d3SurfConvex">Địa hình: Convex Bowl</button>
              <button class="btn" id="d3SurfHills">Địa hình: Non-Convex Hills</button>
            </div>
            <div>
              <label style="font-size:13px;font-weight:700;">Learning Rate <span style="color:var(--california-gold);">α = <span id="d3AlphaVal">0.18</span></span></label>
              <input type="range" id="d3AlphaSlider" min="0.01" max="1.15" step="0.01" value="0.18" />
            </div>
            <div class="btn-row">
              <button class="btn" id="d3PreSmall">Quá nhỏ (0.02)</button>
              <button class="btn primary" id="d3PreGood">Chuẩn đẹp (0.18)</button>
              <button class="btn danger" id="d3PreBoom">Quá lớn - Nổ phân kỳ! (1.05)</button>
            </div>
            <div class="btn-row">
              <button class="btn primary" id="d3StepBtn">Bước Gradient</button>
              <button class="btn" id="d3AutoBtn">▶ Auto Run</button>
              <button class="btn" id="d3ResetBtn">↺ Reset w</button>
            </div>
            <div class="stat-row">
              <div class="stat-box"><div class="lbl">Vị trí w</div><div class="val" id="d3WVal">--</div></div>
              <div class="stat-box"><div class="lbl">Độ dốc dL/dw</div><div class="val" id="d3GradVal">--</div></div>
              <div class="stat-box"><div class="lbl">Loss L(w)</div><div class="val" id="d3LossVal">--</div></div>
            </div>
          </div>
        </div>
      `,
      mount: mountDemo3
    },
    // 22
    {
      act: "Hồi 3 • Optimization & Neural Nets (Lec 22)",
      title: "Từ Hồi Quy Logistic Đến Mạng Nơ-ron Sâu",
      subtitle: "Deep Neural Network = Không chỉ học trọng số, mà TỰ HỌC LUÔN ĐẶC TRƯNG!",
      presenter: PRESENTER_THUC,
      notes: "Nếu Logistic Regression chỉ là mạng 1 tầng lấy đặc trưng có sẵn f(x), thì Deep Neural Network thêm các tầng ẩn (hidden layers) để tự động học ra các biểu diễn đặc trưng mới h = g(W^(1)x + b^(1))!",
      render: () => `
        <div class="grid-2">
          <div class="card">
            <h3>Logistic Regression (Mạng 1 Tầng)</h3>
            <p>Đặc trưng <code>f(x)</code> phải do con người thiết kế thủ công (hand-crafted features), mô hình chỉ học trọng số kết hợp tuyến tính.</p>
            <div class="formula-box">ŷ = Softmax(W · f(x))</div>
          </div>
          <div class="card gold">
            <h3>Deep Neural Network (Học Đặc Trưng)</h3>
            <p>Các tầng ẩn tự động trích xuất đặc trưng trừu tượng từ dữ liệu thô (pixel → cạnh → bộ phận → vật thể)!</p>
            <div class="formula-box">h = g(W⁽¹⁾x + b⁽¹⁾)<br/>ŷ = Softmax(W⁽²⁾h + b⁽²⁾)</div>
          </div>
        </div>
      `
    },
    // 23
    {
      act: "Hồi 3 • Optimization & Neural Nets (Lec 22)",
      title: "Sức Mạnh Phi Tuyến: Tại Sao Phải Có Activation?",
      subtitle: "Nếu thiếu hàm kích hoạt phi tuyến, 100 tầng vẫn sập thành 1 đường thẳng!",
      presenter: PRESENTER_THUC,
      notes: "Đây là câu hỏi phỏng vấn kinh điển và cũng là ý trọng tâm của CS188: Nếu không có hàm phi tuyến g(z), thì W^(2)(W^(1)x) = (W^(2)W^(1))x = W_tổng · x — mạng sâu 100 tầng cũng chỉ tương đương 1 tầng tuyến tính và mãi mãi thua bài toán XOR!",
      render: () => `
        <div class="grid-3">
          <div class="card gold">
            <h3>ReLU (Phổ Biến Nhất)</h3>
            <div class="formula-box">g(z) = max(0, z)</div>
            <p>Tính cực nhanh, giảm suy biến đạo hàm ở miền dương.</p>
          </div>
          <div class="card cyan">
            <h3>Sigmoid</h3>
            <div class="formula-box">g(z) = 1 / (1 + e^{-z})</div>
            <p>Nén đầu ra về <code>(0, 1)</code>, phù hợp xác suất nhị phân.</p>
          </div>
          <div class="card emerald">
            <h3>Tanh</h3>
            <div class="formula-box">g(z) = (e^z - e^{-z}) / (e^z + e^{-z})</div>
            <p>Cân bằng đối xứng quanh 0 trong khoảng <code>(-1, 1)</code>.</p>
          </div>
        </div>
        <div class="callout" style="border-color:var(--rose);background:rgba(251,113,133,0.12);">
          <strong>Chứng minh nhanh:</strong> Không có Activation ⇒ <code>W₂(W₁x) = (W₂W₁)x = W_mới · x</code> ⇒ Mọi mạng sâu đều sụp đổ về phân loại tuyến tính!
        </div>
      `
    },
    // 24
    {
      act: "Hồi 3 • Optimization & Neural Nets (Lec 22)",
      title: "Định Lý Xấp Xỉ Vạn Năng (Universal Approximation)",
      subtitle: "Cybenko (1989) & Hornik (1991): Mạng 2 tầng đủ rộng xấp xỉ mọi hàm liên tục",
      presenter: PRESENTER_THUC,
      notes: "Định lý được nhắc trong CS188 Lec 22: Một mạng nơ-ron chỉ cần 1 tầng ẩn (2-layer network) với đủ số nơ-ron và hàm kích hoạt phi tuyến có thể xấp xỉ bất kỳ hàm liên tục f(x) nào với độ chính xác tùy ý!",
      render: () => `
        <div class="card gold">
          <h3>Universal Function Approximation Theorem</h3>
          <p style="font-size:15px;"><em>"Với mọi hàm liên tục f(x) trên miền đóng bị chặn, tồn tại một mạng nơ-ron 2 tầng (1 tầng ẩn phi tuyến đủ rộng) có thể xấp xỉ f(x) với sai số nhỏ tùy ý ε &gt; 0."</em></p>
        </div>
        <div class="grid-2">
          <div class="card cyan">
            <h3>Ý Nghĩa Lý Thuyết</h3>
            <p>Không còn giới hạn đường thẳng! Mạng nơ-ron có thể uốn cong không gian để bao quanh mọi hình dạng dữ liệu phức tạp (như XOR, vòng tròn đồng tâm, xoắn ốc).</p>
          </div>
          <div class="card">
            <h3>Lưu Ý Thực Tế</h3>
            <p>Định lý nói mạng 2 tầng <em>làm được</em>, nhưng mạng sâu nhiều tầng (Deep) giúp học biểu diễn phân cấp gọn hơn rất nhiều với ít tham số hơn!</p>
          </div>
        </div>
      `
    },
    // 25 — DEMO 4A
    {
      act: "Hồi 3 • DEMO LIVE #4A",
      title: "Demo 4A: Mạng Nơ-ron 2 Tầng Giải XOR & Phép Bẻ Cong Không Gian",
      subtitle: "Hãy thử đổi Activation sang 'Tuyến tính' để thấy ranh giới XOR sụp đổ ngay lập tức!",
      presenter: PRESENTER_THUC,
      notes: "Slide Demo 4A! Bấm 'Train 50 Epochs' với ReLU hoặc Tanh -> bạn sẽ thấy mạng 2 tầng bẻ cong không gian ẩn (h1, h2) để tách sạch 4 điểm XOR! Sau đó bấm 'Tuyến tính (Không có Activation!)' -> đường biên cong lập tức sụp đổ thành 1 đường thẳng thất bại!",
      render: () => `
        <div class="demo-shell two-col" id="demo4aRoot">
          <div class="demo-panel">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div>
                <div style="font-size:11.5px;color:var(--california-gold);font-weight:700;margin-bottom:4px;">Không gian đầu vào (x₁, x₂)</div>
                <canvas class="sim-canvas" id="d4XorCanvas" width="240" height="240"></canvas>
              </div>
              <div>
                <div style="font-size:11.5px;color:var(--cyan);font-weight:700;margin-bottom:4px;">Không gian ẩn (h₁, h₂)</div>
                <canvas class="sim-canvas" id="d4HidCanvas" width="240" height="240"></canvas>
              </div>
            </div>
          </div>
          <div class="demo-panel">
            <strong style="font-size:13px;color:var(--california-gold);">Chọn Hàm Kích Hoạt (Activation):</strong>
            <div class="btn-row">
              <button class="btn active" data-act="tanh">Tanh</button>
              <button class="btn" data-act="relu">ReLU</button>
              <button class="btn" data-act="sigmoid">Sigmoid</button>
              <button class="btn danger" data-act="linear">Tuyến tính (Không Activation!)</button>
            </div>
            <div class="btn-row">
              <button class="btn primary" id="d4TrainBtn">⚡ Train 50 Epochs</button>
              <button class="btn" id="d4Train200Btn">⚡ Train 250 Epochs</button>
              <button class="btn" id="d4ResetBtn">↺ Reset Mạng</button>
            </div>
            <div class="stat-row">
              <div class="stat-box"><div class="lbl">Epochs</div><div class="val" id="d4Epoch">0</div></div>
              <div class="stat-box"><div class="lbl">Loss (BCE)</div><div class="val" id="d4Loss">--</div></div>
              <div class="stat-box"><div class="lbl">XOR Accuracy</div><div class="val" id="d4Acc">--</div></div>
            </div>
            <div id="d4Hint" class="callout" style="font-size:12.5px;">
              Tầng ẩn (2 nơ-ron) biến đổi (x₁, x₂) thành (h₁, h₂) tách tuyến tính được! Thử chuyển sang <strong>Tuyến tính</strong> để chứng minh vai trò sống còn của phi tuyến.
            </div>
          </div>
        </div>
      `,
      mount: mountDemo4A
    },
    // 26 — DEMO 4B
    {
      act: "Hồi 3 • DEMO LIVE #4B",
      title: "Demo 4B: Đồ Thị Tính Toán & Lan Truyền Ngược (Backprop)",
      subtitle: "Chỉnh (x, w, b, y*) rồi bấm Forward -> (Xanh) và <- Backward Chain Rule (Đỏ)!",
      presenter: PRESENTER_THIEN,
      notes: "Slide Demo 4B! Đây là trực quan hóa của Chain Rule trong CS188 Lec 22: Forward pass tính giá trị từ trái sang phải (sáng xanh lá); Backward pass truyền đạo hàm riêng ∂L/∂· từ phải sang trái bằng Quy tắc dây chuyền (sáng đỏ)!",
      render: () => `
        <div class="demo-panel" id="demo4bRoot" style="height:100%;justify-content:space-between;">
          <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <label style="font-size:12.5px;">x: <input class="num-input" id="bpX" type="number" step="0.5" value="2.0" style="width:66px;"></label>
              <label style="font-size:12.5px;">w: <input class="num-input" id="bpW" type="number" step="0.5" value="0.5" style="width:66px;"></label>
              <label style="font-size:12.5px;">b: <input class="num-input" id="bpB" type="number" step="0.5" value="-0.5" style="width:66px;"></label>
              <label style="font-size:12.5px;">y*: <input class="num-input" id="bpY" type="number" step="1" min="0" max="1" value="1" style="width:58px;"></label>
            </div>
            <div class="btn-row">
              <button class="btn primary" id="bpFwdBtn">Forward →</button>
              <button class="btn danger" id="bpBwdBtn">← Backward (Chain Rule)</button>
              <button class="btn" id="bpStepUpdateBtn">Áp dụng w ← w - 0.5·∂L/∂w</button>
            </div>
          </div>

          <div class="bp-graph" id="bpGraph">
            <div class="bp-node" id="bpNodeIn"><div class="op">Input (x, w, b)</div><div class="fwd" id="bpValIn">--</div><div class="bwd" id="bpGradW">∂L/∂w = ?</div></div>
            <div class="bp-arrow">→</div>
            <div class="bp-node" id="bpNodeMul"><div class="op">u = w · x</div><div class="fwd" id="bpValMul">--</div><div class="bwd" id="bpGradMul">∂L/∂u = ?</div></div>
            <div class="bp-arrow">→</div>
            <div class="bp-node" id="bpNodeAdd"><div class="op">z = u + b</div><div class="fwd" id="bpValAdd">--</div><div class="bwd" id="bpGradAdd">∂L/∂z = ?</div></div>
            <div class="bp-arrow">→</div>
            <div class="bp-node" id="bpNodeSig"><div class="op">ŷ = σ(z)</div><div class="fwd" id="bpValSig">--</div><div class="bwd" id="bpGradSig">∂L/∂ŷ = ?</div></div>
            <div class="bp-arrow">→</div>
            <div class="bp-node" id="bpNodeLoss"><div class="op">L = ½(ŷ - y*)²</div><div class="fwd" id="bpValLoss">--</div><div class="bwd" id="bpGradLoss">∂L/∂L = 1</div></div>
          </div>

          <div class="formula-box" id="bpChainExplain" style="font-size:13px;">
            Bấm <strong>Forward →</strong> để tính giá trị từ trái sang phải, sau đó bấm <strong>← Backward</strong> để tính đạo hàm theo Chain Rule!
          </div>
        </div>
      `,
      mount: mountDemo4B
    },
    // 27
    {
      act: "Hồi 3 • Từ Lý Thuyết Đến Thực Tế (Lec 22)",
      title: "Automatic Differentiation & Cuộc Cách Mạng Deep Learning",
      subtitle: "PyTorch / TensorFlow tự động hóa Chain Rule • Từ HoG thủ công đến AlexNet",
      presenter: PRESENTER_THUC,
      notes: "Trong thực tế, kỹ sư AI không cần đạo hàm bằng tay nữa — các framework như PyTorch, TensorFlow chỉ cần ta viết hàm tiến (forward), hệ thống tự động dựng đồ thị tính toán và chạy Backward! Nhờ đó từ 2012 (AlexNet trên ImageNet), Deep Learning đã vượt xa các đặc trưng thiết kế thủ công như HoG.",
      render: () => `
        <div class="grid-2">
          <div class="card cyan">
            <h3>Automatic Differentiation (Autograd)</h3>
            <ul>
              <li>Bạn chỉ cần lập trình hàm <code>forward(x, w)</code>.</li>
              <li>PyTorch / TensorFlow tự động ghi lại đồ thị tính toán và thực thi Chain Rule ngược để lấy toàn bộ <code>∇_w L</code>.</li>
            </ul>
          </div>
          <div class="card gold">
            <h3>Bước Nhảy Vọt Trong Thị Giác Máy Tính</h3>
            <ul>
              <li><strong>Trước 2012:</strong> Đặc trưng thủ công (HoG, SIFT) + SVM/Linear.</li>
              <li><strong>Từ AlexNet (2012):</strong> Mạng nơ-ron sâu tự học đặc trưng trực tiếp từ pixel, giảm mạnh tỷ lệ lỗi trên ImageNet!</li>
            </ul>
          </div>
        </div>
      `
    },
    // 28
    {
      act: "Tổng Kết Hành Trình",
      title: "Bảng Vàng Tổng Kết 3 Hồi & Hỏi Đáp (Q&A)",
      subtitle: "Từ Nhà Thống Kê Ngây Thơ Đến Bộ Não Nơ-ron",
      presenter: PRESENTER_BOTH,
      notes: "Cảm ơn thầy/cô và các bạn đã theo dõi hành trình 3 hồi của Tống Phúc Thiện (24120141) và Phan Ngọc Thức (24120228). Bảng tổng kết so sánh nhanh cả 3 mô hình trong CS188 Lec 20–22. Mời cả lớp đặt câu hỏi!",
      render: () => `
        <div class="card gold">
          <table class="demo-table" style="font-size:13px;">
            <thead>
              <tr><th>Mô Hình</th><th>Loại Hình</th><th>Cách Học</th><th>Điểm Mạnh</th><th>Giới Hạn</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Naïve Bayes</strong></td><td>Generative</td><td>Đếm tần suất + Laplace (k)</td><td>Siêu nhanh, ít dữ liệu vẫn chạy tốt</td><td>Giả định độc lập có điều kiện</td></tr>
              <tr><td><strong>Perceptron</strong></td><td>Discriminative</td><td>Cập nhật khi sai: w + y*f(x)</td><td>Đơn giản, trực giác hình học rõ</td><td>Không hội tụ khi nhiễu, thua XOR</td></tr>
              <tr><td><strong>Logistic / Softmax</strong></td><td>Discriminative</td><td>Gradient trên Cross-Entropy</td><td>Trả về xác suất mượt mà</td><td>Ranh giới vẫn là tuyến tính</td></tr>
              <tr><td><strong>Neural Networks</strong></td><td>Deep Learning</td><td>Gradient + Backprop (Chain Rule)</td><td>Tự học đặc trưng phi tuyến, giải XOR</td><td>Cần nhiều dữ liệu &amp; chọn α khéo</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout" style="text-align:center;font-size:15px;">
          <strong>Cảm ơn Thầy/Cô và Các Bạn!</strong> • Tống Phúc Thiện (24120141) &amp; Phan Ngọc Thức (24120228) • Q&amp;A
        </div>
      `
    }
  ];

  // ==========================
  // DEMO 1: NAIVE BAYES + LAPLACE
  // ==========================
  const D1_TRAIN_SPAM = {
    free: 12, trúng: 10, thuong: 9, voucher: 8, ngay: 7, chuc: 6, mung: 6,
    freeship: 0, hcmus: 0, deadline: 1, lecture: 0, hoc: 1, bai: 1, tap: 1, thay: 0
  };
  const D1_TRAIN_HAM = {
    free: 1, trúng: 0, thuong: 0, voucher: 1, ngay: 3, chuc: 2, mung: 2,
    freeship: 1, hcmus: 10, deadline: 9, lecture: 8, hoc: 9, bai: 8, tap: 8, thay: 7
  };
  const D1_VOCAB_SIZE = 20;
  const D1_TOTAL_SPAM = Object.values(D1_TRAIN_SPAM).reduce((a, b) => a + b, 0);
  const D1_TOTAL_HAM = Object.values(D1_TRAIN_HAM).reduce((a, b) => a + b, 0);

  function mountDemo1() {
    const input = document.getElementById("d1EmailInput");
    const slider = document.getElementById("d1KSlider");
    const kVal = document.getElementById("d1KVal");
    const pSpamEl = document.getElementById("d1PSpam");
    const pHamEl = document.getElementById("d1PHam");
    const verdictEl = document.getElementById("d1Verdict");
    const alertEl = document.getElementById("d1TrapAlert");
    const tbody = document.getElementById("d1TableBody");

    function update() {
      const k = parseFloat(slider.value);
      kVal.textContent = k.toFixed(1);
      const words = input.value
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .split(/\s+/)
        .filter(Boolean);

      let prodSpam = 0.5;
      let prodHam = 0.5;
      let rows = "";
      let zeroTrapWords = [];

      const uniqueWords = [...new Set(words)].slice(0, 10);
      for (const w of uniqueWords) {
        const cs = D1_TRAIN_SPAM[w] ?? 0;
        const ch = D1_TRAIN_HAM[w] ?? 0;
        const ps = (cs + k) / (D1_TOTAL_SPAM + k * D1_VOCAB_SIZE);
        const ph = (ch + k) / (D1_TOTAL_HAM + k * D1_VOCAB_SIZE);
        prodSpam *= ps;
        prodHam *= ph;
        if (k === 0 && (cs === 0 || ch === 0)) zeroTrapWords.push(w);
        rows += `<tr>
          <td><code>${w}</code></td>
          <td>${cs}</td>
          <td style="color:${ps === 0 ? "var(--rose);font-weight:800" : "#bae6fd"}">${ps.toFixed(4)}</td>
          <td>${ch}</td>
          <td style="color:${ph === 0 ? "var(--rose);font-weight:800" : "#a7f3d0"}">${ph.toFixed(4)}</td>
        </tr>`;
      }
      tbody.innerHTML = rows || `<tr><td colspan="5">Hãy nhập vài từ vào ô email...</td></tr>`;

      const denom = prodSpam + prodHam;
      if (denom === 0) {
        pSpamEl.textContent = "0.0000";
        pHamEl.textContent = "0.0000";
        verdictEl.textContent = "💥 SẬP (0/0)";
        verdictEl.style.color = "var(--rose)";
      } else {
        const postSpam = prodSpam / denom;
        const postHam = prodHam / denom;
        pSpamEl.textContent = (postSpam * 100).toFixed(2) + "%";
        pHamEl.textContent = (postHam * 100).toFixed(2) + "%";
        if (postSpam >= postHam) {
          verdictEl.textContent = "🚨 SPAM";
          verdictEl.style.color = "var(--rose)";
        } else {
          verdictEl.textContent = "✅ HAM";
          verdictEl.style.color = "var(--emerald)";
        }
      }

      if (k === 0 && zeroTrapWords.length > 0) {
        alertEl.style.display = "block";
        alertEl.innerHTML = `⚠️ <strong>Zero-Probability Trap (k = 0)!</strong> Từ <code>${zeroTrapWords.join(", ")}</code> có xác suất 0.0000, kéo tích xác suất về 0! Hãy tăng <code>k ≥ 0.5</code> để giải cứu.`;
      } else {
        alertEl.style.display = "none";
      }
    }

    input.addEventListener("input", update);
    slider.addEventListener("input", update);
    document.getElementById("d1TrapBtn").onclick = () => { slider.value = "0"; update(); };
    document.getElementById("d1PresetSpam").onclick = () => {
      input.value = "Chuc mung ban trung thuong free voucher tai hcmus ngay";
      update();
    };
    document.getElementById("d1PresetHam").onclick = () => {
      input.value = "Thay oi deadline bai tap hcmus hom nay co freeship khong";
      update();
    };
    document.getElementById("d1PresetClean").onclick = () => {
      input.value = "Chuc mung trung thuong free voucher ngay";
      update();
    };
    update();
  }

  // ==========================
  // DEMO 2: 2D PERCEPTRON TRAINER
  // ==========================
  let d2Timer = null;
  function mountDemo2() {
    const canvas = document.getElementById("d2Canvas");
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    let addLabel = 1;
    let points = [];
    let w = [0, 0, 0]; // [w1, w2, b]
    let idx = 0, stepCount = 0, mistakeCount = 0;
    let lastInspected = -1;

    const toPx = (x, y) => [((x + 5) / 10) * W, H - ((y + 5) / 10) * H];
    const toCoord = (px, py) => [(px / W) * 10 - 5, 5 - (py / H) * 10];

    function setPreset(kind) {
      stopAuto();
      w = [0, 0, 0]; idx = 0; stepCount = 0; mistakeCount = 0; lastInspected = -1;
      if (kind === "sep") {
        points = [
          { x: 2.5, y: 2.8, ystar: 1 }, { x: 3.2, y: 1.5, ystar: 1 }, { x: 1.4, y: 3.4, ystar: 1 },
          { x: -2.4, y: -2.2, ystar: -1 }, { x: -3.0, y: 1.0, ystar: -1 }, { x: 0.8, y: -2.8, ystar: -1 }
        ];
      } else if (kind === "noisy") {
        points = [
          { x: 2.4, y: 2.6, ystar: 1 }, { x: 3.1, y: 1.4, ystar: 1 }, { x: -1.8, y: -1.6, ystar: 1 },
          { x: -2.5, y: -2.3, ystar: -1 }, { x: -3.0, y: 1.1, ystar: -1 }, { x: 2.1, y: 1.8, ystar: -1 }
        ];
      } else {
        points = [
          { x: 2.5, y: 2.5, ystar: 1 }, { x: -2.5, y: -2.5, ystar: 1 },
          { x: -2.5, y: 2.5, ystar: -1 }, { x: 2.5, y: -2.5, ystar: -1 }
        ];
      }
      updateUI("Đã nạp dữ liệu mẫu. Bấm Bước Tiếp hoặc Chạy Tự Động.");
    }

    function stepOne() {
      if (points.length === 0) return;
      const p = points[idx % points.length];
      lastInspected = idx % points.length;
      const score = w[0] * p.x + w[1] * p.y + w[2];
      const pred = score >= 0 ? 1 : -1;
      stepCount++;
      let msg = `Điểm #${lastInspected + 1} (${p.x.toFixed(1)}, ${p.y.toFixed(1)}), y*=${p.ystar > 0 ? "+1" : "-1"}: `;
      if (pred === p.ystar) {
        msg += `Đoán ĐÚNG → giữ nguyên w.`;
      } else {
        mistakeCount++;
        w = [w[0] + p.ystar * p.x, w[1] + p.ystar * p.y, w[2] + p.ystar];
        msg += `SAI! Cập nhật w_new = w + (${p.ystar})·x → (${w[0].toFixed(2)}, ${w[1].toFixed(2)}, ${w[2].toFixed(2)})`;
      }
      idx++;
      updateUI(msg);
    }

    function updateUI(msg) {
      document.getElementById("d2Weights").textContent = `(${w[0].toFixed(2)}, ${w[1].toFixed(2)}, ${w[2].toFixed(2)})`;
      document.getElementById("d2Steps").textContent = `${stepCount} / ${mistakeCount}`;
      let ok = 0;
      for (const p of points) {
        const pred = (w[0] * p.x + w[1] * p.y + w[2]) >= 0 ? 1 : -1;
        if (pred === p.ystar) ok++;
      }
      const acc = points.length ? Math.round((ok / points.length) * 100) : 0;
      document.getElementById("d2Acc").textContent = `${acc}%`;
      if (msg) document.getElementById("d2Log").textContent = msg;
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      // Half-space shading if w != 0
      if (Math.abs(w[0]) > 1e-6 || Math.abs(w[1]) > 1e-6) {
        const step = 10;
        for (let px = 0; px < W; px += step) {
          for (let py = 0; py < H; py += step) {
            const [x, y] = toCoord(px + step / 2, py + step / 2);
            const val = w[0] * x + w[1] * y + w[2];
            ctx.fillStyle = val >= 0 ? "rgba(56, 189, 248, 0.13)" : "rgba(251, 113, 133, 0.13)";
            ctx.fillRect(px, py, step, step);
          }
        }
      }
      // Grid
      ctx.strokeStyle = "rgba(148,163,184,0.16)";
      ctx.lineWidth = 1;
      for (let g = -4; g <= 4; g++) {
        const [gx] = toPx(g, 0);
        const [, gy] = toPx(0, g);
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }
      // Axes
      const [ox, oy] = toPx(0, 0);
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.stroke();

      // Hyperplane w1 x + w2 y + b = 0
      if (Math.abs(w[0]) > 1e-6 || Math.abs(w[1]) > 1e-6) {
        ctx.strokeStyle = "#fdb515";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        if (Math.abs(w[1]) > Math.abs(w[0])) {
          const yL = -(w[0] * -5 + w[2]) / w[1];
          const yR = -(w[0] * 5 + w[2]) / w[1];
          const [px1, py1] = toPx(-5, yL);
          const [px2, py2] = toPx(5, yR);
          ctx.moveTo(px1, py1); ctx.lineTo(px2, py2);
        } else {
          const xB = -(w[1] * -5 + w[2]) / w[0];
          const xT = -(w[1] * 5 + w[2]) / w[0];
          const [px1, py1] = toPx(xB, -5);
          const [px2, py2] = toPx(xT, 5);
          ctx.moveTo(px1, py1); ctx.lineTo(px2, py2);
        }
        ctx.stroke();

        // Normal vector w from origin
        const norm = Math.hypot(w[0], w[1]) || 1;
        const [wx, wy] = toPx((w[0] / norm) * 1.6, (w[1] / norm) * 1.6);
        ctx.strokeStyle = "#34d399";
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(wx, wy); ctx.stroke();
        ctx.fillStyle = "#34d399";
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("w", wx + 5, wy - 4);
      }

      // Points
      points.forEach((p, i) => {
        const [px, py] = toPx(p.x, p.y);
        ctx.beginPath();
        ctx.arc(px, py, i === lastInspected ? 9 : 7, 0, Math.PI * 2);
        ctx.fillStyle = p.ystar === 1 ? "#38bdf8" : "#fb7185";
        ctx.fill();
        ctx.lineWidth = i === lastInspected ? 3 : 1.5;
        ctx.strokeStyle = i === lastInspected ? "#fdb515" : "#fff";
        ctx.stroke();
      });
    }

    function stopAuto() {
      if (d2Timer) { clearInterval(d2Timer); d2Timer = null; }
      const btn = document.getElementById("d2AutoBtn");
      if (btn) btn.textContent = "▶ Chạy Tự Động";
    }

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const [x, y] = toCoord(((e.clientX - rect.left) / rect.width) * W, ((e.clientY - rect.top) / rect.height) * H);
      points.push({ x, y, ystar: addLabel });
      updateUI("Đã thêm điểm mới.");
    });
    canvas.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const [x, y] = toCoord(((e.clientX - rect.left) / rect.width) * W, ((e.clientY - rect.top) / rect.height) * H);
      points.push({ x, y, ystar: -addLabel });
      updateUI("Đã thêm điểm ngược dấu.");
    });

    document.getElementById("d2ModePos").onclick = (e) => {
      addLabel = 1;
      e.target.classList.add("active");
      document.getElementById("d2ModeNeg").classList.remove("active");
    };
    document.getElementById("d2ModeNeg").onclick = (e) => {
      addLabel = -1;
      e.target.classList.add("active");
      document.getElementById("d2ModePos").classList.remove("active");
    };
    document.getElementById("d2PreSep").onclick = () => setPreset("sep");
    document.getElementById("d2PreNoisy").onclick = () => setPreset("noisy");
    document.getElementById("d2PreXor").onclick = () => setPreset("xor");
    document.getElementById("d2StepBtn").onclick = stepOne;
    document.getElementById("d2ResetBtn").onclick = () => {
      stopAuto(); w = [0, 0, 0]; idx = 0; stepCount = 0; mistakeCount = 0; lastInspected = -1;
      updateUI("Đã reset w = (0, 0, 0).");
    };
    document.getElementById("d2AutoBtn").onclick = () => {
      if (d2Timer) { stopAuto(); return; }
      document.getElementById("d2AutoBtn").textContent = "⏸ Tạm Dừng";
      d2Timer = setInterval(stepOne, 420);
    };
    setPreset("sep");
  }

  // ==========================
  // DEMO 3: GRADIENT DESCENT
  // ==========================
  let d3Timer = null;
  function mountDemo3() {
    const canvas = document.getElementById("d3Canvas");
    const ctx = canvas.getContext("2d");
    const spark = document.getElementById("d3Spark");
    const sctx = spark.getContext("2d");
    let surface = "convex";
    let w = -3.4;
    let history = [];

    const lossFn = (x) => surface === "convex"
      ? 0.5 * x * x + 0.4
      : 0.14 * x * x + 1.2 * Math.sin(1.4 * x) + 1.8;

    const gradFn = (x) => surface === "convex"
      ? x
      : 0.28 * x + 1.68 * Math.cos(1.4 * x);

    function resetW() {
      if (d3Timer) { clearInterval(d3Timer); d3Timer = null; }
      document.getElementById("d3AutoBtn").textContent = "▶ Auto Run";
      w = surface === "convex" ? -3.4 : -3.6;
      history = [lossFn(w)];
      render();
    }

    function stepGrad() {
      const alpha = parseFloat(document.getElementById("d3AlphaSlider").value);
      const g = gradFn(w);
      w = w - alpha * g;
      if (Math.abs(w) > 12) {
        w = Math.sign(w) * 12;
        if (d3Timer) { clearInterval(d3Timer); d3Timer = null; document.getElementById("d3AutoBtn").textContent = "▶ Auto Run"; }
      }
      history.push(lossFn(w));
      if (history.length > 50) history.shift();
      render();
    }

    function render() {
      const alpha = parseFloat(document.getElementById("d3AlphaSlider").value);
      document.getElementById("d3AlphaVal").textContent = alpha.toFixed(2);
      const g = gradFn(w);
      const L = lossFn(w);
      document.getElementById("d3WVal").textContent = w.toFixed(3);
      document.getElementById("d3GradVal").textContent = g.toFixed(3);
      document.getElementById("d3LossVal").textContent = L.toFixed(3);

      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const xMin = -4.5, xMax = 4.5, yMin = 0, yMax = 10;
      const toPx = (x, y) => [((x - xMin) / (xMax - xMin)) * W, H - ((y - yMin) / (yMax - yMin)) * H];

      // Curve
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const x = xMin + (i / 200) * (xMax - xMin);
        const [px, py] = toPx(x, Math.min(yMax, lossFn(x)));
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Tangent line & step arrow
      const wc = Math.max(xMin, Math.min(xMax, w));
      const [px, py] = toPx(wc, Math.min(yMax, L));
      const [tx1, ty1] = toPx(wc - 0.9, L - 0.9 * g);
      const [tx2, ty2] = toPx(wc + 0.9, L + 0.9 * g);
      ctx.strokeStyle = "#fdb515";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tx1, ty1); ctx.lineTo(tx2, ty2); ctx.stroke();

      const nextW = Math.max(xMin, Math.min(xMax, w - alpha * g));
      const [nx, ny] = toPx(nextW, Math.min(yMax, lossFn(nextW)));
      ctx.strokeStyle = "#fb7185";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, py); ctx.stroke();

      ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#fdb515"; ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();

      // Sparkline
      sctx.clearRect(0, 0, spark.width, spark.height);
      if (history.length > 1) {
        const maxH = Math.max(...history, 1);
        sctx.strokeStyle = "#34d399";
        sctx.lineWidth = 2;
        sctx.beginPath();
        history.forEach((v, i) => {
          const sx = (i / (history.length - 1)) * spark.width;
          const sy = spark.height - (Math.min(v, maxH) / maxH) * (spark.height - 6) - 3;
          if (i === 0) sctx.moveTo(sx, sy); else sctx.lineTo(sx, sy);
        });
        sctx.stroke();
      }
    }

    document.getElementById("d3AlphaSlider").oninput = render;
    document.getElementById("d3PreSmall").onclick = () => { document.getElementById("d3AlphaSlider").value = "0.02"; render(); };
    document.getElementById("d3PreGood").onclick = () => { document.getElementById("d3AlphaSlider").value = "0.18"; render(); };
    document.getElementById("d3PreBoom").onclick = () => { document.getElementById("d3AlphaSlider").value = "1.05"; render(); };
    document.getElementById("d3SurfConvex").onclick = (e) => {
      surface = "convex";
      e.target.classList.add("active");
      document.getElementById("d3SurfHills").classList.remove("active");
      resetW();
    };
    document.getElementById("d3SurfHills").onclick = (e) => {
      surface = "hills";
      e.target.classList.add("active");
      document.getElementById("d3SurfConvex").classList.remove("active");
      resetW();
    };
    document.getElementById("d3StepBtn").onclick = stepGrad;
    document.getElementById("d3ResetBtn").onclick = resetW;
    document.getElementById("d3AutoBtn").onclick = () => {
      if (d3Timer) { clearInterval(d3Timer); d3Timer = null; document.getElementById("d3AutoBtn").textContent = "▶ Auto Run"; return; }
      document.getElementById("d3AutoBtn").textContent = "⏸ Pause";
      d3Timer = setInterval(stepGrad, 260);
    };
    resetW();
  }

  // ==========================
  // DEMO 4A: 2-LAYER MLP XOR
  // ==========================
  function mountDemo4A() {
    const xorCanvas = document.getElementById("d4XorCanvas");
    const hidCanvas = document.getElementById("d4HidCanvas");
    const xctx = xorCanvas.getContext("2d");
    const hctx = hidCanvas.getContext("2d");
    const XOR_DATA = [
      { x: [0, 0], y: 0 }, { x: [1, 1], y: 0 },
      { x: [0, 1], y: 1 }, { x: [1, 0], y: 1 }
    ];
    let act = "tanh";
    let epochs = 0;
    let W1, b1, W2, b2;

    function initNet() {
      epochs = 0;
      W1 = [[1.4, -1.3], [-1.3, 1.4]];
      b1 = [-0.2, -0.2];
      W2 = [1.2, 1.2];
      b2 = -0.3;
      drawAll();
    }

    const actFn = (z) => {
      if (act === "relu") return Math.max(0, z);
      if (act === "sigmoid") return 1 / (1 + Math.exp(-z));
      if (act === "tanh") return Math.tanh(z);
      return z; // linear
    };
    const actDeriv = (z, a) => {
      if (act === "relu") return z > 0 ? 1 : 0;
      if (act === "sigmoid") return a * (1 - a);
      if (act === "tanh") return 1 - a * a;
      return 1;
    };
    const sig = (z) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));

    function forward(x) {
      const z1 = [W1[0][0] * x[0] + W1[0][1] * x[1] + b1[0], W1[1][0] * x[0] + W1[1][1] * x[1] + b1[1]];
      const h = [actFn(z1[0]), actFn(z1[1])];
      const z2 = W2[0] * h[0] + W2[1] * h[1] + b2;
      return { z1, h, yHat: sig(z2) };
    }

    function trainEpochs(n) {
      const lr = act === "relu" ? 0.15 : 0.25;
      for (let e = 0; e < n; e++) {
        for (const pt of XOR_DATA) {
          const { z1, h, yHat } = forward(pt.x);
          const dz2 = yHat - pt.y;
          for (let j = 0; j < 2; j++) {
            const dh = dz2 * W2[j];
            const dz1 = dh * actDeriv(z1[j], h[j]);
            W2[j] -= lr * dz2 * h[j];
            W1[j][0] -= lr * dz1 * pt.x[0];
            W1[j][1] -= lr * dz1 * pt.x[1];
            b1[j] -= lr * dz1;
          }
          b2 -= lr * dz2;
        }
        epochs++;
      }
      drawAll();
    }

    function drawAll() {
      // Loss & Acc
      let loss = 0, ok = 0;
      for (const pt of XOR_DATA) {
        const p = Math.min(1 - 1e-6, Math.max(1e-6, forward(pt.x).yHat));
        loss += -(pt.y * Math.log(p) + (1 - pt.y) * Math.log(1 - p));
        if ((p >= 0.5 ? 1 : 0) === pt.y) ok++;
      }
      document.getElementById("d4Epoch").textContent = epochs;
      document.getElementById("d4Loss").textContent = (loss / 4).toFixed(3);
      document.getElementById("d4Acc").textContent = `${Math.round((ok / 4) * 100)}%`;

      // Input heatmap
      const W = xorCanvas.width, H = xorCanvas.height, cell = 8;
      for (let px = 0; px < W; px += cell) {
        for (let py = 0; py < H; py += cell) {
          const x1 = -0.3 + (px / W) * 1.6;
          const x2 = 1.3 - (py / H) * 1.6;
          const p = forward([x1, x2]).yHat;
          xctx.fillStyle = p >= 0.5
            ? `rgba(56, 189, 248, ${0.15 + 0.55 * (p - 0.5) * 2})`
            : `rgba(251, 113, 133, ${0.15 + 0.55 * (0.5 - p) * 2})`;
          xctx.fillRect(px, py, cell, cell);
        }
      }
      XOR_DATA.forEach((pt) => {
        const px = ((pt.x[0] + 0.3) / 1.6) * W;
        const py = ((1.3 - pt.x[1]) / 1.6) * H;
        xctx.beginPath(); xctx.arc(px, py, 9, 0, Math.PI * 2);
        xctx.fillStyle = pt.y === 1 ? "#38bdf8" : "#fb7185";
        xctx.fill(); xctx.strokeStyle = "#fff"; xctx.lineWidth = 2; xctx.stroke();
      });

      // Hidden space (h1, h2)
      hctx.clearRect(0, 0, hidCanvas.width, hidCanvas.height);
      hctx.strokeStyle = "rgba(148,163,184,0.25)";
      hctx.beginPath(); hctx.moveTo(0, hidCanvas.height / 2); hctx.lineTo(hidCanvas.width, hidCanvas.height / 2); hctx.stroke();
      hctx.beginPath(); hctx.moveTo(hidCanvas.width / 2, 0); hctx.lineTo(hidCanvas.width / 2, hidCanvas.height); hctx.stroke();
      XOR_DATA.forEach((pt) => {
        const { h } = forward(pt.x);
        const hx = Math.max(12, Math.min(hidCanvas.width - 12, ((h[0] + 1.5) / 3) * hidCanvas.width));
        const hy = Math.max(12, Math.min(hidCanvas.height - 12, ((1.5 - h[1]) / 3) * hidCanvas.height));
        hctx.beginPath(); hctx.arc(hx, hy, 8, 0, Math.PI * 2);
        hctx.fillStyle = pt.y === 1 ? "#38bdf8" : "#fb7185";
        hctx.fill(); hctx.strokeStyle = "#fff"; hctx.lineWidth = 2; hctx.stroke();
      });
    }

    document.querySelectorAll("#demo4aRoot [data-act]").forEach((btn) => {
      btn.onclick = () => {
        document.querySelectorAll("#demo4aRoot [data-act]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        act = btn.dataset.act;
        const hint = document.getElementById("d4Hint");
        if (act === "linear") {
          hint.innerHTML = "⚠️ <strong>Đã tắt Activation (Tuyến tính)!</strong> Hai tầng tuyến tính gộp lại vẫn chỉ là 1 đường thẳng — không thể tách XOR!";
        } else {
          hint.innerHTML = `Đang dùng hàm kích hoạt <strong>${act.toUpperCase()}</strong>: bấm Train 50 Epochs để bẻ cong ranh giới giải XOR!`;
        }
        drawAll();
      };
    });
    document.getElementById("d4TrainBtn").onclick = () => trainEpochs(50);
    document.getElementById("d4Train200Btn").onclick = () => trainEpochs(250);
    document.getElementById("d4ResetBtn").onclick = initNet;
    initNet();
  }

  // ==========================
  // DEMO 4B: BACKPROP GRAPH
  // ==========================
  function mountDemo4B() {
    const nodes = ["bpNodeIn", "bpNodeMul", "bpNodeAdd", "bpNodeSig", "bpNodeLoss"];
    function clearLit() {
      nodes.forEach((id) => document.getElementById(id).classList.remove("fwd-lit", "bwd-lit"));
    }
    function compute() {
      const x = parseFloat(document.getElementById("bpX").value) || 0;
      const w = parseFloat(document.getElementById("bpW").value) || 0;
      const b = parseFloat(document.getElementById("bpB").value) || 0;
      const y = parseFloat(document.getElementById("bpY").value) || 0;
      const u = w * x;
      const z = u + b;
      const yHat = 1 / (1 + Math.exp(-z));
      const L = 0.5 * (yHat - y) ** 2;
      const dL_dyHat = yHat - y;
      const dL_dz = dL_dyHat * yHat * (1 - yHat);
      const dL_du = dL_dz * 1;
      const dL_dw = dL_du * x;
      return { x, w, b, y, u, z, yHat, L, dL_dyHat, dL_dz, dL_du, dL_dw };
    }
    document.getElementById("bpFwdBtn").onclick = () => {
      clearLit();
      const v = compute();
      document.getElementById("bpValIn").textContent = `x=${v.x}, w=${v.w}, b=${v.b}`;
      document.getElementById("bpValMul").textContent = `u = ${v.u.toFixed(3)}`;
      document.getElementById("bpValAdd").textContent = `z = ${v.z.toFixed(3)}`;
      document.getElementById("bpValSig").textContent = `ŷ = ${v.yHat.toFixed(4)}`;
      document.getElementById("bpValLoss").textContent = `L = ${v.L.toFixed(4)}`;
      nodes.forEach((id) => document.getElementById(id).classList.add("fwd-lit"));
      document.getElementById("bpChainExplain").textContent =
        `Forward hoàn tất: x(${v.x})·w(${v.w}) + b(${v.b}) = z(${v.z.toFixed(3)}) → σ(z) = ${v.yHat.toFixed(4)} → Loss = ${v.L.toFixed(4)}.`;
    };
    document.getElementById("bpBwdBtn").onclick = () => {
      clearLit();
      const v = compute();
      document.getElementById("bpGradLoss").textContent = `∂L/∂L = 1.000`;
      document.getElementById("bpGradSig").textContent = `∂L/∂ŷ = ${v.dL_dyHat.toFixed(4)}`;
      document.getElementById("bpGradAdd").textContent = `∂L/∂z = ${v.dL_dz.toFixed(4)}`;
      document.getElementById("bpGradMul").textContent = `∂L/∂u = ${v.dL_du.toFixed(4)}`;
      document.getElementById("bpGradW").textContent = `∂L/∂w = ${v.dL_dw.toFixed(4)}`;
      nodes.forEach((id) => document.getElementById(id).classList.add("bwd-lit"));
      document.getElementById("bpChainExplain").textContent =
        `Backward Chain Rule: ∂L/∂w = (ŷ - y*) · ŷ(1 - ŷ) · x = (${v.dL_dyHat.toFixed(3)}) · (${(v.yHat*(1-v.yHat)).toFixed(3)}) · ${v.x} = ${v.dL_dw.toFixed(4)}`;
    };
    document.getElementById("bpStepUpdateBtn").onclick = () => {
      const v = compute();
      const newW = v.w - 0.5 * v.dL_dw;
      document.getElementById("bpW").value = newW.toFixed(3);
      document.getElementById("bpFwdBtn").click();
    };
    document.getElementById("bpFwdBtn").click();
  }

  // ==========================
  // 28-SLIDE PING-PONG & 45-73M PACING
  // ==========================
  const SLIDE_PACING = [
    { p: PRESENTER_BOTH, t45: "00:00–01:30", t73: "00:00–02:00", cue: "👉 Chuyền mic cho Thiện (Slide 2)" },
    { p: PRESENTER_THIEN, t45: "01:30–03:00", t73: "02:00–05:00 (Game 1 If-Else)", cue: "👉 Chuyền mic cho Thức (Slide 3)" },
    { p: PRESENTER_THUC, t45: "03:00–04:30", t73: "05:00–07:00", cue: "👉 Chuyền mic cho Thiện (Slide 4)" },
    { p: PRESENTER_THIEN, t45: "04:30–06:00", t73: "07:00–09:30", cue: "🎤 Thiện giữ mic sang Slide 5" },
    { p: PRESENTER_THIEN, t45: "06:00–07:30", t73: "09:30–12:00", cue: "👉 Chuyền mic cho Thức (Slide 6)" },
    { p: PRESENTER_THUC, t45: "07:30–09:00", t73: "12:00–14:30", cue: "🎤 Thức giữ mic sang Slide 7" },
    { p: PRESENTER_THUC, t45: "09:00–10:30", t73: "14:30–17:30 (Game 2 Bẫy Số 0)", cue: "👉 Chuyền mic cho Thiện (Slide 8)" },
    { p: PRESENTER_THIEN, t45: "10:30–12:00", t73: "17:30–20:00", cue: "👉 Chuyền mic cho Thức (Slide 9 - Demo 1)" },
    { p: PRESENTER_THUC, t45: "12:00–14:00", t73: "20:00–23:00 (Demo 1)", cue: "👉 Cùng dẫn Quiz Hồi 1: Thiện & Thức (Slide 10)" },
    { p: PRESENTER_BOTH, t45: "14:00–15:30", t73: "23:00–25:00 (Quiz Hồi 1)", cue: "👉 Chuyền mic cho Thiện (Slide 11)" },
    { p: PRESENTER_THIEN, t45: "15:30–17:00", t73: "25:00–27:30", cue: "🎤 Thiện giữ mic sang Slide 12" },
    { p: PRESENTER_THIEN, t45: "17:00–18:30", t73: "27:30–30:00", cue: "👉 Chuyền mic cho Thức (Slide 13)" },
    { p: PRESENTER_THUC, t45: "18:30–20:00", t73: "30:00–32:30", cue: "🎤 Thức giữ mic sang Slide 14 (Demo 2)" },
    { p: PRESENTER_THUC, t45: "20:00–22:30", t73: "32:30–37:30 (Demo 2 + Game 3 Dây XOR)", cue: "👉 Chuyền mic cho Thiện (Slide 15)" },
    { p: PRESENTER_THIEN, t45: "22:30–24:00", t73: "37:30–39:30", cue: "🎤 Thiện giữ mic sang Slide 16" },
    { p: PRESENTER_THIEN, t45: "24:00–25:30", t73: "39:30–41:30", cue: "👉 Chuyền mic cho Thức (Slide 17)" },
    { p: PRESENTER_THUC, t45: "25:30–27:00", t73: "41:30–43:30", cue: "👉 Cùng dẫn Quiz Hồi 2: Thiện & Thức (Slide 18)" },
    { p: PRESENTER_BOTH, t45: "27:00–28:30", t73: "43:30–45:30 (Quiz Hồi 2)", cue: "👉 Chuyền mic cho Thiện (Slide 19)" },
    { p: PRESENTER_THIEN, t45: "28:30–30:00", t73: "45:30–48:00", cue: "👉 Chuyền mic cho Thức (Slide 20)" },
    { p: PRESENTER_THUC, t45: "30:00–31:30", t73: "48:00–51:00 (Game 4 Bịt mắt dò α)", cue: "🎤 Thức giữ mic sang Slide 21 (Demo 3)" },
    { p: PRESENTER_THUC, t45: "31:30–33:30", t73: "51:00–54:00 (Demo 3)", cue: "👉 Chuyền mic cho Thiện (Slide 22)" },
    { p: PRESENTER_THIEN, t45: "33:30–35:00", t73: "54:00–56:30", cue: "🎤 Thiện giữ mic sang Slide 23" },
    { p: PRESENTER_THIEN, t45: "35:00–36:30", t73: "56:30–59:00", cue: "👉 Chuyền mic cho Thức (Slide 24)" },
    { p: PRESENTER_THUC, t45: "36:30–38:00", t73: "59:00–61:00", cue: "🎤 Thức giữ mic sang Slide 25 (Demo 4A)" },
    { p: PRESENTER_THUC, t45: "38:00–40:00", t73: "61:00–64:00 (Demo 4A)", cue: "👉 Chuyền mic cho Thiện (Slide 26 - Demo 4B)" },
    { p: PRESENTER_THIEN, t45: "40:00–42:00", t73: "64:00–67:30 (Demo 4B)", cue: "👉 Chuyền mic cho Thức (Slide 27)" },
    { p: PRESENTER_THUC, t45: "42:00–43:30", t73: "67:30–69:30", cue: "👉 Cùng tổng kết & Q&A: Thiện & Thức (Slide 28)" },
    { p: PRESENTER_BOTH, t45: "43:30–45:00", t73: "69:30–73:00 (Q&A)", cue: "🎬 Kết thúc & Mời Q&A!" }
  ];

  SLIDES.forEach((s, i) => {
    const m = SLIDE_PACING[i];
    if (m) {
      s.presenter = m.p;
      s.timing = `⏱ 45p: ${m.t45} | 73p: ${m.t73}`;
      s.t45 = m.t45;
      s.t73 = m.t73;
      s.cue = m.cue;
    }
  });

  // ==========================
  // DECK NAVIGATION & UI
  // ==========================
  let current = 0;
  let paceMode = "45p";
  let timerSec = 0;
  let timerInterval = null;
  const frame = document.getElementById("slideFrame");
  const counter = document.getElementById("slideCounter");
  const fill = document.getElementById("progressFill");
  const notesDrawer = document.getElementById("notesDrawer");
  const notesContent = document.getElementById("notesContent");
  const gridModal = document.getElementById("gridModal");
  const gridThumbs = document.getElementById("gridThumbs");
  const paceToggleBtn = document.getElementById("paceToggleBtn");
  const timerBtn = document.getElementById("timerBtn");

  function fmtTime(sec) {
    const mm = String(Math.floor(sec / 60)).padStart(2, "0");
    const ss = String(sec % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function renderSlide(idx) {
    if (d2Timer) { clearInterval(d2Timer); d2Timer = null; }
    if (d3Timer) { clearInterval(d3Timer); d3Timer = null; }
    current = Math.max(0, Math.min(SLIDES.length - 1, idx));
    const s = SLIDES[current];
    const activeWindow = paceMode === "45p" ? s.t45 : s.t73;
    frame.innerHTML = `
      <div class="slide-header">
        <div>
          <div class="act-pill">${s.act}</div>
          <h2 class="slide-title">${s.title}</h2>
          <div class="slide-subtitle">${s.subtitle}</div>
        </div>
        <div class="presenter-badge">${s.presenter}</div>
      </div>
      <div class="slide-body">${s.render()}</div>
      <div class="slide-footer">
        <span>UC Berkeley CS188 Spring 2025 • Lectures 20–22 (ML 1, 2, 3)</span>
        <span>⏱ ${paceMode}: ${activeWindow} &nbsp;|&nbsp; Slide ${current + 1} / ${SLIDES.length}</span>
      </div>
    `;
    counter.textContent = `${current + 1} / ${SLIDES.length}`;
    fill.style.width = `${((current + 1) / SLIDES.length) * 100}%`;
    notesContent.innerHTML = `<div class="notes-timing">${s.timing}<br/>${s.cue}</div><div style="margin-top:10px;">${s.notes || ""}</div>`;

    document.querySelectorAll(".jump-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.jump) === current);
    });
    if (typeof s.mount === "function") s.mount();
  }

  function buildGrid() {
    gridThumbs.innerHTML = SLIDES.map((s, i) => `
      <div class="thumb-card ${i === current ? "current" : ""}" data-idx="${i}">
        <div class="num">SLIDE ${i + 1} • ${s.act.split("•")[0].trim()}</div>
        <div class="ttl">${s.title}</div>
      </div>
    `).join("");
    gridThumbs.querySelectorAll(".thumb-card").forEach((el) => {
      el.onclick = () => {
        gridModal.classList.remove("open");
        renderSlide(Number(el.dataset.idx));
      };
    });
  }

  window.__openQuiz = (key) => {
    const q = QUIZZES[key];
    if (!q) return;
    document.getElementById("quizQuestion").textContent = q.question;
    const fb = document.getElementById("quizFeedback");
    fb.style.display = "none";
    const optsEl = document.getElementById("quizOptions");
    optsEl.innerHTML = q.options.map((opt, i) => `<button class="quiz-opt" data-opt="${i}">${opt}</button>`).join("");
    optsEl.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.onclick = () => {
        const chosen = Number(btn.dataset.opt);
        optsEl.querySelectorAll(".quiz-opt").forEach((b, j) => {
          b.classList.remove("correct", "wrong");
          if (j === q.correct) b.classList.add("correct");
          else if (j === chosen) b.classList.add("wrong");
        });
        fb.style.display = "block";
        fb.textContent = q.explain;
      };
    });
    document.getElementById("quizModal").classList.add("open");
  };

  paceToggleBtn.onclick = () => {
    paceMode = paceMode === "45p" ? "73p" : "45p";
    paceToggleBtn.textContent = `⏱ ${paceMode}`;
    paceToggleBtn.classList.toggle("active", paceMode === "73p");
    renderSlide(current);
  };
  timerBtn.onclick = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerBtn.classList.remove("running");
    } else {
      timerBtn.classList.add("running");
      timerInterval = setInterval(() => {
        timerSec++;
        timerBtn.textContent = fmtTime(timerSec);
      }, 1000);
    }
  };
  timerBtn.ondblclick = () => {
    timerSec = 0;
    timerBtn.textContent = "00:00";
  };

  document.getElementById("prevBtn").onclick = () => renderSlide(current - 1);
  document.getElementById("nextBtn").onclick = () => renderSlide(current + 1);
  document.getElementById("notesBtn").onclick = () => notesDrawer.classList.toggle("open");
  document.getElementById("closeNotesBtn").onclick = () => notesDrawer.classList.remove("open");
  document.getElementById("gridBtn").onclick = () => { buildGrid(); gridModal.classList.add("open"); };
  document.getElementById("closeGridBtn").onclick = () => gridModal.classList.remove("open");
  document.getElementById("closeQuizBtn").onclick = () => document.getElementById("quizModal").classList.remove("open");
  document.querySelectorAll(".jump-btn").forEach((b) => {
    b.onclick = () => renderSlide(Number(b.dataset.jump));
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "TEXTAREA" || tag === "INPUT") return;
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); renderSlide(current + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); renderSlide(current - 1); }
    else if (e.key.toLowerCase() === "s") { notesDrawer.classList.toggle("open"); }
    else if (e.key.toLowerCase() === "g") { buildGrid(); gridModal.classList.toggle("open"); }
    else if (e.key.toLowerCase() === "r") { timerSec = 0; timerBtn.textContent = "00:00"; }
    else if (e.key === "Escape") {
      gridModal.classList.remove("open");
      document.getElementById("quizModal").classList.remove("open");
    }
  });

  renderSlide(0);
})();
