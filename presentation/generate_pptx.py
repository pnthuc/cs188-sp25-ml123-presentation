import pathlib
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

BASE_DIR = pathlib.Path(__file__).resolve().parent
ASSETS_DIR = BASE_DIR / "assets"
ASSETS_DIR.mkdir(parents=True, exist_ok=True)
OUT_PPTX = BASE_DIR / "CS188-Sp25-ML123-Thien-Thuc.pptx"

NAVY_BG = "#081122"
CARD_BG = "#112240"
GOLD = "#FDB515"
CYAN = "#38BDF8"
EMERALD = "#34D399"
ROSE = "#FB7185"
TEXT_LIGHT = "#F1F5F9"


def style_ax(ax):
    ax.set_facecolor(CARD_BG)
    ax.tick_params(colors=TEXT_LIGHT, labelsize=9)
    for spine in ax.spines.values():
        spine.set_color("#475569")
    ax.xaxis.label.set_color(TEXT_LIGHT)
    ax.yaxis.label.set_color(TEXT_LIGHT)
    ax.title.set_color(GOLD)


def generate_diagrams():
    plt.rcParams["figure.facecolor"] = NAVY_BG
    plt.rcParams["axes.facecolor"] = CARD_BG
    plt.rcParams["text.color"] = TEXT_LIGHT

    # 1. CS188 Lec 1-22 Map
    fig, ax = plt.subplots(figsize=(8, 4.2), dpi=220)
    ax.set_facecolor(NAVY_BG)
    ax.axis("off")
    boxes = [
        (0.05, 0.55, 0.25, 0.3, "Lec 1–12\nSearch, CSP, Games\n(Môi trường biết trước)", "#1e3a5f"),
        (0.37, 0.55, 0.25, 0.3, "Lec 13–19\nMDP & Bayes Nets\n(Xác suất & Tiện ích sẵn)", "#1e3a5f"),
        (0.69, 0.55, 0.26, 0.3, "Lec 20–22\nMachine Learning 1–3\n(Học mô hình từ dữ liệu!)", "#78350f"),
        (0.08, 0.12, 0.26, 0.26, "Lec 20: Naïve Bayes\nGenerative + Laplace k", "#0f3460"),
        (0.38, 0.12, 0.26, 0.26, "Lec 21: Perceptron & Logistic\nDiscriminative + Softmax", "#0f3460"),
        (0.68, 0.12, 0.27, 0.26, "Lec 22: Gradient & Neural Nets\nPhi tuyến + Backprop", "#064e3b"),
    ]
    for x, y, w, h, txt, col in boxes:
        rect = plt.Rectangle((x, y), w, h, facecolor=col, edgecolor=GOLD, lw=2)
        ax.add_patch(rect)
        ax.text(x + w / 2, y + h / 2, txt, ha="center", va="center", fontsize=9.5, fontweight="bold", color="#fff")
    ax.annotate("", xy=(0.37, 0.70), xytext=(0.30, 0.70), arrowprops=dict(arrowstyle="->", color=CYAN, lw=2.5))
    ax.annotate("", xy=(0.69, 0.70), xytext=(0.62, 0.70), arrowprops=dict(arrowstyle="->", color=GOLD, lw=2.5))
    ax.annotate("", xy=(0.82, 0.38), xytext=(0.82, 0.55), arrowprops=dict(arrowstyle="->", color=GOLD, lw=2.2))
    ax.set_title("Bản Đồ CS188 Spring 2025: Từ Dùng Mô Hình Có Sẵn Đến Tự Học", color=GOLD, fontsize=12, fontweight="bold")
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "cs188_map.png", dpi=220)
    plt.close(fig)

    # 2. Naive Bayes DAG & Laplace k curve
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 4.0), dpi=220)
    ax1.set_facecolor(CARD_BG)
    ax1.axis("off")
    ax1.set_title("Naïve Bayes DAG: P(Y) Π P(Fᵢ|Y)", fontsize=11, fontweight="bold", color=GOLD)
    ax1.scatter([0.5], [0.8], s=900, color=GOLD, zorder=3)
    ax1.text(0.5, 0.8, "Y", ha="center", va="center", color="#09111e", fontsize=13, fontweight="bold", zorder=4)
    for fx, lbl in [(0.2, "F₁"), (0.5, "F₂"), (0.8, "Fₙ")]:
        ax1.annotate("", xy=(fx, 0.32), xytext=(0.5, 0.72), arrowprops=dict(arrowstyle="->", color=CYAN, lw=2.2))
        ax1.scatter([fx], [0.25], s=700, color="#173158", edgecolors=CYAN, linewidths=2, zorder=3)
        ax1.text(fx, 0.25, lbl, ha="center", va="center", color="#fff", fontsize=11, fontweight="bold", zorder=4)

    style_ax(ax2)
    ks = np.linspace(0, 5, 100)
    p_unseen = (0 + ks) / (20 + ks * 10)
    p_seen = (8 + ks) / (20 + ks * 10)
    ax2.plot(ks, p_unseen, color=ROSE, lw=2.5, label="Từ lạ c(w)=0 (k=0 → 0.000!)")
    ax2.plot(ks, p_seen, color=EMERALD, lw=2.5, label="Từ quen c(w)=8")
    ax2.scatter([0], [0], color=ROSE, s=70, zorder=5)
    ax2.set_title("Ảnh Hưởng Hệ Số Laplace k", fontsize=11, fontweight="bold")
    ax2.set_xlabel("k (độ mạnh Prior)")
    ax2.set_ylabel("P_LAP,k(w | Y)")
    ax2.legend(facecolor=NAVY_BG, edgecolor="#475569", fontsize=8.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "nb_dag_laplace.png", dpi=220)
    plt.close(fig)

    # 3. Perceptron vector update & XOR failure
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 4.0), dpi=220)
    style_ax(ax1)
    ax1.axhline(0, color="#475569", lw=1)
    ax1.axvline(0, color="#475569", lw=1)
    ax1.quiver(0, 0, 1, 0.5, angles="xy", scale_units="xy", scale=1, color=CYAN, width=0.015, label="w cũ")
    ax1.quiver(0, 0, -0.5, 1.5, angles="xy", scale_units="xy", scale=1, color=GOLD, width=0.015, label="x (y*=+1)")
    ax1.quiver(0, 0, 0.5, 2.0, angles="xy", scale_units="xy", scale=1, color=EMERALD, width=0.018, label="w_new = w + x")
    ax1.set_xlim(-1.5, 2.2)
    ax1.set_ylim(-0.5, 2.4)
    ax1.set_title("Cập Nhật Vector: w ← w + y*·x", fontsize=11, fontweight="bold")
    ax1.legend(facecolor=NAVY_BG, edgecolor="#475569", fontsize=8.5)

    style_ax(ax2)
    ax2.scatter([0, 1], [0, 1], color=ROSE, s=130, label="y = -1", zorder=4)
    ax2.scatter([0, 1], [1, 0], color=CYAN, s=130, label="y = +1", zorder=4)
    xs = np.linspace(-0.4, 1.4, 50)
    ax2.plot(xs, 1.1 - xs, "--", color=GOLD, lw=2, label="Đường thẳng bất lực!")
    ax2.set_xlim(-0.35, 1.35)
    ax2.set_ylim(-0.35, 1.35)
    ax2.set_title("Bài Toán XOR (Không Tách Tuyến Tính)", fontsize=11, fontweight="bold")
    ax2.legend(facecolor=NAVY_BG, edgecolor="#475569", fontsize=8.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "perceptron_update_xor.png", dpi=220)
    plt.close(fig)

    # 4. Sigmoid & Softmax
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 3.8), dpi=220)
    style_ax(ax1)
    z = np.linspace(-6, 6, 200)
    sig = 1 / (1 + np.exp(-z))
    ax1.plot(z, sig, color=GOLD, lw=3)
    ax1.axhline(0.5, color="#64748b", ls="--", lw=1)
    ax1.axvline(0, color="#64748b", ls="--", lw=1)
    ax1.set_title("Hàm Sigmoid σ(z) = 1/(1+e⁻ᶻ)", fontsize=11, fontweight="bold")
    ax1.set_xlabel("z = w · f(x)")
    ax1.set_ylabel("P(y=+1 | x)")

    style_ax(ax2)
    classes = ["Lớp A\n(z=2.0)", "Lớp B\n(z=1.0)", "Lớp C\n(z=0.1)"]
    scores = np.array([2.0, 1.0, 0.1])
    probs = np.exp(scores) / np.sum(np.exp(scores))
    bars = ax2.bar(classes, probs, color=[GOLD, CYAN, EMERALD])
    for b, p in zip(bars, probs):
        ax2.text(b.get_x() + b.get_width() / 2, p + 0.02, f"{p:.2f}", ha="center", color="#fff", fontsize=9.5, fontweight="bold")
    ax2.set_ylim(0, 0.8)
    ax2.set_title("Softmax: Biến Điểm Số Thành Xác Suất", fontsize=11, fontweight="bold")
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "sigmoid_softmax.png", dpi=220)
    plt.close(fig)

    # 5. Gradient Descent alpha comparison
    fig, axes = plt.subplots(1, 3, figsize=(9.0, 3.3), dpi=220)
    xs = np.linspace(-4, 4, 200)
    ys = 0.5 * xs ** 2
    configs = [
        ("α = 0.05 (Quá nhỏ)", 0.05, CYAN),
        ("α = 0.35 (Chuẩn đẹp)", 0.35, EMERALD),
        ("α = 1.08 (Nổ phân kỳ!)", 1.08, ROSE),
    ]
    for ax, (ttl, alpha, col) in zip(axes, configs):
        style_ax(ax)
        ax.plot(xs, ys, color="#64748b", lw=2)
        w = -3.2
        ws, ls = [w], [0.5 * w * w]
        for _ in range(7):
            w = w - alpha * w
            if abs(w) > 4.2:
                w = np.sign(w) * 4.0
            ws.append(w)
            ls.append(0.5 * w * w)
        ax.plot(ws, ls, "o-", color=col, lw=2, markersize=5)
        ax.set_title(ttl, fontsize=10, fontweight="bold", color=col)
        ax.set_ylim(0, 8.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "gd_alpha_compare.png", dpi=220)
    plt.close(fig)

    # 6. MLP XOR space warping
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 3.8), dpi=220)
    style_ax(ax1)
    gx, gy = np.meshgrid(np.linspace(-0.3, 1.3, 120), np.linspace(-0.3, 1.3, 120))
    # Approximate XOR contour via 2 hidden units
    h1 = np.tanh(3.5 * (gx + gy - 0.5))
    h2 = np.tanh(3.5 * (gx + gy - 1.5))
    z_out = 4.0 * (h1 - h2 - 0.5)
    ax1.contourf(gx, gy, z_out, levels=[-10, 0, 10], colors=["#3f1d2b", "#0f3a52"], alpha=0.85)
    ax1.scatter([0, 1], [0, 1], color=ROSE, s=110, edgecolors="#fff", zorder=4)
    ax1.scatter([0, 1], [1, 0], color=CYAN, s=110, edgecolors="#fff", zorder=4)
    ax1.set_title("Không Gian Đầu Vào (x₁, x₂) — Biên Phi Tuyến", fontsize=10.5, fontweight="bold")

    style_ax(ax2)
    pts = [(0, 0, ROSE), (1, 1, ROSE), (0, 1, CYAN), (1, 0, CYAN)]
    for x1, x2, col in pts:
        v1 = np.tanh(3.5 * (x1 + x2 - 0.5))
        v2 = np.tanh(3.5 * (x1 + x2 - 1.5))
        ax2.scatter([v1], [v2], color=col, s=120, edgecolors="#fff", zorder=4)
    lx = np.linspace(-1.1, 1.1, 50)
    ax2.plot(lx, lx - 0.3, "--", color=GOLD, lw=2.2, label="Tách tuyến tính được!")
    ax2.set_title("Không Gian Ẩn (h₁, h₂) — Đã Tách Thẳng!", fontsize=10.5, fontweight="bold")
    ax2.legend(facecolor=NAVY_BG, edgecolor="#475569", fontsize=8.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "mlp_xor_warping.png", dpi=220)
    plt.close(fig)

    # 7. Backprop graph
    fig, ax = plt.subplots(figsize=(8.8, 3.4), dpi=220)
    ax.set_facecolor(NAVY_BG)
    ax.axis("off")
    nodes = [
        (0.08, "Input\nx, w, b"),
        (0.28, "u = w·x"),
        (0.48, "z = u + b"),
        (0.68, "ŷ = σ(z)"),
        (0.88, "Loss L"),
    ]
    for i, (nx, lbl) in enumerate(nodes):
        rect = plt.Rectangle((nx - 0.07, 0.35), 0.14, 0.32, facecolor=CARD_BG, edgecolor=GOLD, lw=2)
        ax.add_patch(rect)
        ax.text(nx, 0.51, lbl, ha="center", va="center", fontsize=10, fontweight="bold", color="#fff")
        if i < len(nodes) - 1:
            nx2 = nodes[i + 1][0]
            ax.annotate("", xy=(nx2 - 0.075, 0.57), xytext=(nx + 0.075, 0.57),
                        arrowprops=dict(arrowstyle="->", color=EMERALD, lw=2))
            ax.annotate("", xy=(nx + 0.075, 0.43), xytext=(nx2 - 0.075, 0.43),
                        arrowprops=dict(arrowstyle="->", color=ROSE, lw=2))
    ax.text(0.5, 0.80, "Forward Pass (Tính giá trị từ trái → phải)", ha="center", color=EMERALD, fontsize=10.5, fontweight="bold")
    ax.text(0.5, 0.18, "Backward Pass — Chain Rule: ∂L/∂w = (∂L/∂ŷ)(∂ŷ/∂z)(∂z/∂u)(∂u/∂w)", ha="center", color=ROSE, fontsize=10.5, fontweight="bold")
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "backprop_graph.png", dpi=220)
    plt.close(fig)


def add_slide_chrome(slide, act, title, presenter_tag, slide_num, total_slides):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(8, 17, 34)

    # Top gold accent bar
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.08))
    bar.fill.solid()
    bar.fill.fore_color.rgb = RGBColor(253, 181, 21)
    bar.line.fill.background()

    # Act pill text
    tb_act = slide.shapes.add_textbox(Inches(0.6), Inches(0.22), Inches(8.5), Inches(0.35))
    p_act = tb_act.text_frame.paragraphs[0]
    p_act.text = act.upper()
    p_act.font.size = Pt(11)
    p_act.font.bold = True
    p_act.font.color.rgb = RGBColor(253, 181, 21)

    # Presenter badge
    tb_pres = slide.shapes.add_textbox(Inches(9.5), Inches(0.20), Inches(3.25), Inches(0.38))
    p_pres = tb_pres.text_frame.paragraphs[0]
    p_pres.text = presenter_tag
    p_pres.alignment = PP_ALIGN.RIGHT
    p_pres.font.size = Pt(11.5)
    p_pres.font.bold = True
    p_pres.font.color.rgb = RGBColor(56, 189, 248)

    # Title
    tb_title = slide.shapes.add_textbox(Inches(0.6), Inches(0.55), Inches(12.1), Inches(0.7))
    p_title = tb_title.text_frame.paragraphs[0]
    p_title.text = title
    p_title.font.size = Pt(26)
    p_title.font.bold = True
    p_title.font.color.rgb = RGBColor(255, 255, 255)

    # Footer
    tb_foot = slide.shapes.add_textbox(Inches(0.6), Inches(7.05), Inches(12.1), Inches(0.32))
    p_foot = tb_foot.text_frame.paragraphs[0]
    p_foot.text = f"UC Berkeley CS188 Spring 2025 (Lec 20–22) • Tống Phúc Thiện & Phan Ngọc Thức    |    Slide {slide_num} / {total_slides}"
    p_foot.font.size = Pt(10)
    p_foot.font.color.rgb = RGBColor(148, 163, 184)


def add_bullets_card(slide, left, top, width, height, heading, bullets, border_rgb=(56, 189, 248)):
    box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    box.fill.solid()
    box.fill.fore_color.rgb = RGBColor(17, 34, 64)
    box.line.color.rgb = RGBColor(*border_rgb)
    box.line.width = Pt(1.5)

    tf = box.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.22)
    tf.margin_right = Inches(0.22)
    tf.margin_top = Inches(0.16)

    p0 = tf.paragraphs[0]
    p0.text = heading
    p0.font.size = Pt(16)
    p0.font.bold = True
    p0.font.color.rgb = RGBColor(253, 181, 21)
    p0.space_after = Pt(8)

    for b in bullets:
        p = tf.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(13.5)
        p.font.color.rgb = RGBColor(226, 232, 240)
        p.space_after = Pt(6)


def build_pptx():
    generate_diagrams()
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    specs = [
        ("Mở Đầu", "Hành Trình Dạy Máy Biết Học: Từ Nhà Thống Kê Ngây Thơ Đến Bộ Não Nơ-ron", "[Thiện & Thức]",
         [("UC Berkeley CS188 • Spring 2025 • Lectures 20, 21, 22", [
             "Trình bày: Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228)",
             "Cấu trúc 3 hồi kịch tính + 4 Demo tương tác trực tiếp trên Web Deck",
             "Mục tiêu: Hiểu bản chất toán học và trực giác hình học của ML 1, 2, 3"
         ])], None, "Chào mừng thầy/cô và các bạn đến với bài thuyết trình CS188 Spring 2025 Lectures 20–22."),

        ("Mở Đầu • Bức Tranh CS188", "Bước Ngoặt Lịch Sử Trong CS188 (Lec 1–19 → Lec 20–22)", "[Thiện]",
         [("Từ Dùng Mô Hình Sẵn Sang Tự Học", [
             "Lec 1–19 (Search, CSP, MDP, Bayes Nets): con người cung cấp sẵn bản đồ, hàm R, bảng CPT.",
             "Lec 20–22 (Machine Learning): tự động học tham số mô hình từ dữ liệu gán nhãn (x, y*)."
         ])], "cs188_map.png", "Giải thích chuyển dịch từ AI cổ điển dùng luật sẵn sang Machine Learning học từ dữ liệu."),

        ("Mở Đầu • Cốt Truyện 3 Hồi", "Lộ Trình 3 Hồi Kịch Tính", "[Thiện & Thức]",
         [("Hồi 1: Nhà Thống Kê Ngây Thơ (Lec 20)", ["Naïve Bayes: đếm tần suất P(Y, F₁..Fₙ) + Laplace Smoothing."]),
          ("Hồi 2: Đường Thẳng Tàn Nhẫn (Lec 21)", ["Perceptron & Logistic Regression: vẽ ranh giới w·f(x)=0, Sigmoid/Softmax."]),
          ("Hồi 3: Bộ Não Nơ-ron (Lec 22)", ["Gradient Descent, Activation phi tuyến giải XOR & Backpropagation."])],
         None, "Giới thiệu mạch truyện 3 hồi: mỗi hồi giải quyết điểm yếu của hồi trước."),

        ("Hồi 1 • Naïve Bayes", "Bài Toán Phân Loại & Mô Hình Sinh (Generative)", "[Thiện]",
         [("Classification: Input x → Nhãn y", [
             "Email Spam/Ham, nhận dạng chữ số viết tay 0–9, chẩn đoán y tế.",
             "Model-Based: học P(Y, F₁..Fₙ) rồi dùng quy tắc Bayes suy ra P(Y | F₁..Fₙ)."
         ])], "nb_dag_laplace.png", "Phân biệt bài toán Classification và mô hình Bayes Net dạng sao của Naïve Bayes."),

        ("Hồi 1 • Naïve Bayes", "Giả Định 'Ngây Thơ' & Suy Luận 3 Bước", "[Thiện]",
         [("Công Thức Cốt Lõi", [
             "Giả định độc lập có điều kiện: P(Y, F₁..Fₙ) = P(Y) · Πᵢ P(Fᵢ | Y).",
             "Bước 1 (Joint): tính P(y) Π P(fᵢ | y) cho từng nhãn y.",
             "Bước 2 (Evidence): cộng theo y ra P(f₁..fₙ).",
             "Bước 3 (Normalize): chia Bước 1 cho Bước 2."
         ])], None, "Nhấn mạnh giả định ngây thơ giảm số tham số từ hàm mũ xuống tuyến tính."),

        ("Hồi 1 • Naïve Bayes", "Bag-of-Words: Khi Naïve Bayes Đọc Email", "[Thiện]",
         [("Mô Hình Túi Từ", [
             "Mỗi vị trí từ i là một đặc trưng Wᵢ dùng chung bảng P(W | Y).",
             "P(spam | w₁..wₙ) ∝ P(spam) · Πᵢ P(wᵢ | spam).",
             "Xử lý được email độ dài bất kỳ với từ điển |V| cố định."
         ])], None, "Giải thích Bag-of-Words giúp xử lý văn bản có độ dài thay đổi."),

        ("Hồi 1 • Naïve Bayes", "Empirical Risk Minimization & Overfitting", "[Thiện]",
         [("Chia Tập Dữ Liệu Chuẩn Mực", [
             "Training Set: học tham số P(Y), P(W|Y).",
             "Held-Out (Validation) Set: tinh chỉnh siêu tham số k.",
             "Test Set: đo Accuracy = (TP+TN)/(TP+FP+TN+FN) trên dữ liệu mới."
         ]),
          ("Bóng Ma Overfitting (MLE)", [
              "P_MLE(w|y) = c(w,y)/c(y): chỉ 1 từ mới (c=0) làm cả tích sập về 0!"
          ])], None, "Nhắc lại nguyên lý ERM và tại sao MLE thuần túy bị Overfitting."),

        ("Hồi 1 • Naïve Bayes", "Cứu Tinh Laplace Smoothing (k)", "[Thiện]",
         [("Công Thức CS188 Sp25", [
             "P_{LAP,k}(x) = (c(x) + k) / (N + k·|X|).",
             "k = 0: MLE thuần túy (dính bẫy xác suất 0!).",
             "k > 0: giả vờ đã thấy mỗi kết quả thêm k lần — k là độ mạnh của Prior."
         ])], "nb_dag_laplace.png", "Trình bày công thức Laplace Smoothing và đồ thị ảnh hưởng của k."),

        ("Hồi 1 • Demo Live #1", "Demo 1: Bộ Lọc Spam Naïve Bayes & Laplace (k)", "[Thiện]",
         [("Chạy Trực Tiếp Trên Web Deck (Slide 9)", [
             "Nhập email tiếng Việt/Anh chứa từ lạ ('hcmus', 'freeship').",
             "Bấm k = 0 để chứng kiến tích xác suất sập về 0.0000.",
             "Tăng k ≥ 1 để giải cứu dự đoán ngay lập tức!"
         ])], None, "Chuyển sang trình duyệt chạy Demo 1 trực tiếp cho cả lớp xem."),

        ("Hồi 1 • Tổng Kết", "Giới Hạn Của Nhà Thống Kê & Quiz Hồi 1", "[Thiện]",
         [("Tóm Tắt & Chuyển Giao", [
             "Naïve Bayes nhanh nhưng lãng phí công học cả phân phối sinh P(X|Y).",
             "Câu hỏi chuyển hồi: Tại sao không vẽ thẳng đường ranh giới phân tách?"
         ])], None, "Mở Quiz Hồi 1 và chuyển mic cho Phan Ngọc Thức."),

        ("Hồi 2 • Perceptron", "Bước Ngoặt Discriminative: Vẽ Ranh Giới Quyết Định", "[Thức]",
         [("Linear Classifier", [
             "Dự đoán y = +1 nếu w·f(x) ≥ 0, ngược lại y = -1.",
             "w là vector pháp tuyến vuông góc với siêu phẳng w·f(x) = 0."
         ])], None, "Mở đầu Hồi 2: chuyển từ mô hình sinh sang phân biệt trực tiếp."),

        ("Hồi 2 • Perceptron", "Binary Perceptron: Học Từ Sai Lầm", "[Thức]",
         [("Quy Tắc Cập Nhật (CS188 Lec 21)", [
             "Khởi tạo w = 0. Duyệt từng mẫu (x, y*).",
             "Nếu đoán ĐÚNG (y = y*): giữ nguyên w!",
             "Nếu đoán SAI (y ≠ y*): w ← w + y* · f(x)."
         ])], "perceptron_update_xor.png", "Giải thích trực giác hình học khi cộng/trừ vector f(x)."),

        ("Hồi 2 • Perceptron", "Multiclass Perceptron: Cuộc Đua Điểm Số", "[Thức]",
         [("Quy Tắc Đa Lớp", [
             "Mỗi lớp y có vector trọng số riêng w_y; dự đoán y = argmax_{y'} w_{y'}·f(x).",
             "Nếu sai (y ≠ y*): hạ lớp nhầm w_y ← w_y - f(x), tăng lớp đúng w_{y*} ← w_{y*} + f(x)."
         ])], None, "Mở rộng Binary Perceptron lên K lớp."),

        ("Hồi 2 • Demo Live #2", "Demo 2: Huấn Luyện Perceptron 2D Từng Bước", "[Thức]",
         [("Chạy Trực Tiếp Trên Web Deck (Slide 14)", [
             "Thử 3 preset: Tách Tuyến Tính (AND/OR), Dữ Liệu Nhiễu, và Bài Toán XOR.",
             "Quan sát half-space shading, vector pháp tuyến w và bước sửa sai w_new = w + y*x."
         ])], None, "Chuyển sang trình duyệt chạy Demo 2."),

        ("Hồi 2 • Perceptron", "Ba Căn Bệnh Chí Mạng Của Perceptron", "[Thức]",
         [("Hạn Chế Cốt Tử", [
             "1. Không hội tụ khi dữ liệu có nhiễu (non-separable).",
             "2. Bất lực hoàn toàn trước bài toán phi tuyến XOR.",
             "3. Quá tự tin: chỉ trả về +1/-1 cứng nhắc, thiếu xác suất tin cậy."
         ])], "perceptron_update_xor.png", "Tổng hợp 3 hạn chế dẫn tới Logistic Regression và Neural Nets."),

        ("Hồi 2 • Logistic Regression", "Cứu Tinh Xác Suất: Sigmoid & Logistic Regression", "[Thức]",
         [("Hàm Sigmoid", [
             "P(y = +1 | x) = σ(w·f(x)) = 1 / (1 + e^{-w·f(x)}).",
             "Biến điểm số thực (-∞, +∞) thành xác suất mượt mà ∈ (0, 1)."
         ])], "sigmoid_softmax.png", "Giới thiệu hàm Sigmoid trong Lec 21 & 22."),

        ("Hồi 2 • Logistic Regression", "Mở Rộng Đa Lớp: Softmax & Maximum Likelihood", "[Thức]",
         [("Multiclass Logistic Regression", [
             "Softmax: P(y | x; w) = exp(w_y·f(x)) / Σ_{y'} exp(w_{y'}·f(x)).",
             "Tìm w tối ưu bằng MLE: max_w Σ log P(y⁽ⁱ⁾ | x⁽ⁱ⁾; w) (Cross-Entropy Loss)."
         ])], "sigmoid_softmax.png", "Giới thiệu Softmax và hàm mục tiêu Log-Likelihood / Cross-Entropy."),

        ("Hồi 2 • Tổng Kết", "Cầu Nối Sang Hồi 3 & Quiz Hồi 2", "[Thức]",
         [("Làm Sao Tìm w Tối Ưu?", [
             "Logistic Regression cho ta hàm mục tiêu liên tục khả vi L(w).",
             "Hồi 3 sẽ cung cấp la bàn Gradient Descent & bộ não Neural Nets!"
         ])], None, "Mở Quiz Hồi 2 và chuyển sang Hồi 3."),

        ("Hồi 3 • Optimization", "La Bàn Xuống Núi: Gradient Descent", "[Thiện]",
         [("Tối Ưu Hóa Liên Tục (Lec 22)", [
             "Gradient Descent (giảm Loss): w ← w - α · ∇_w L(w).",
             "Gradient Ascent (tăng Log-Likelihood): w ← w + α · ∇_w ℓ(w).",
             "Dựa trên khai triển Taylor bậc 1: hướng ngược Gradient giảm nhanh nhất."
         ])], None, "Giải thích Gradient Descent và mối liên hệ với Gradient Ascent trong Lec 22."),

        ("Hồi 3 • Optimization", "Nghệ Thuật Chọn Learning Rate (α) & Mini-Batch SGD", "[Thiện]",
         [("Ba Biến Thể Gradient", [
             "Batch: dùng toàn bộ N mẫu (chậm nhưng chuẩn).",
             "Stochastic (SGD): 1 mẫu ngẫu nhiên (nhanh nhưng nhiễu).",
             "Mini-Batch: nhóm J mẫu (chuẩn công nghiệp, tối ưu GPU)."
         ])], "gd_alpha_compare.png", "So sánh 3 biến thể Gradient và tác động của learning rate α."),

        ("Hồi 3 • Demo Live #3", "Demo 3: Mô Phỏng Gradient Descent & Learning Rate (α)", "[Thiện]",
         [("Chạy Trực Tiếp Trên Web Deck (Slide 21)", [
             "So sánh α = 0.02 (quá nhỏ), α = 0.18 (chuẩn đẹp), α = 1.05 (nổ phân kỳ!).",
             "Chuyển đổi giữa địa hình Convex Bowl và Non-Convex Hills."
         ])], None, "Chuyển sang trình duyệt chạy Demo 3."),

        ("Hồi 3 • Neural Networks", "Từ Logistic Regression Đến Mạng Nơ-ron Sâu", "[Thức]",
         [("Tự Động Học Đặc Trưng", [
             "Logistic Regression: dùng đặc trưng f(x) viết tay.",
             "Deep Neural Network: tầng ẩn h = g(W⁽¹⁾x + b⁽¹⁾) tự học biểu diễn mới!"
         ])], None, "Giải thích bước nhảy từ 1 tầng sang nhiều tầng ẩn."),

        ("Hồi 3 • Neural Networks", "Sức Mạnh Phi Tuyến: Tại Sao Phải Có Activation?", "[Thức]",
         [("Các Hàm Kích Hoạt Phổ Biến", [
             "ReLU: max(0, z) • Sigmoid: 1/(1+e⁻ᶻ) • Tanh: tanh(z).",
             "Nếu không có Activation: W₂(W₁x) = (W₂W₁)x → mạng sâu sập thành 1 đường thẳng!"
         ])], None, "Chứng minh trực quan tại sao thiếu phi tuyến thì mạng sâu vô dụng."),

        ("Hồi 3 • Neural Networks", "Định Lý Xấp Xỉ Vạn Năng (Universal Approximation)", "[Thức]",
         [("Cybenko (1989) & Hornik (1991)", [
             "Mạng 2 tầng (1 tầng ẩn đủ rộng + Activation phi tuyến) xấp xỉ mọi hàm liên tục với sai số ε nhỏ tùy ý.",
             "Cho phép uốn cong không gian để giải quyết XOR và mọi ranh giới phức tạp."
         ])], "mlp_xor_warping.png", "Trình bày định lý xấp xỉ vạn năng và minh họa bẻ cong không gian XOR."),

        ("Hồi 3 • Demo Live #4A", "Demo 4A: Mạng Nơ-ron 2 Tầng Giải XOR & Đổi Activation", "[Thức]",
         [("Chạy Trực Tiếp Trên Web Deck (Slide 25)", [
             "Train với Tanh/ReLU để thấy không gian ẩn (h₁, h₂) tách thẳng được XOR.",
             "Đổi sang 'Tuyến tính' để thấy đường biên cong sụp đổ thành 1 đường thẳng thất bại!"
         ])], None, "Chuyển sang trình duyệt chạy Demo 4A."),

        ("Hồi 3 • Demo Live #4B", "Demo 4B: Đồ Thị Tính Toán & Lan Truyền Ngược (Backprop)", "[Thiện]",
         [("Chạy Trực Tiếp Trên Web Deck (Slide 26)", [
             "Forward → sáng xanh lá từ trái sang phải.",
             "← Backward (Chain Rule) sáng đỏ đạo hàm ∂L/∂· từ phải sang trái."
         ])], "backprop_graph.png", "Chuyển sang trình duyệt chạy Demo 4B."),

        ("Hồi 3 • Thực Tế", "Automatic Differentiation & Cuộc Cách Mạng Deep Learning", "[Thức]",
         [("Từ Lý Thuyết Ra Công Nghiệp", [
             "PyTorch / TensorFlow tự động hóa Chain Rule qua Autograd.",
             "Từ đặc trưng thủ công (HoG) sang AlexNet (2012) tạo đột phá Thị giác máy tính."
         ])], None, "Kết nối bài học CS188 với PyTorch/TensorFlow và AlexNet."),

        ("Tổng Kết", "Bảng Vàng Tổng Kết 3 Hồi & Hỏi Đáp (Q&A)", "[Thiện & Thức]",
         [("Hành Trình Trọn Vẹn CS188 Lec 20–22", [
             "Naïve Bayes (Generative + Laplace k) → Perceptron & Softmax (Discriminative) → Neural Nets (Gradient + Activation + Backprop).",
             "Cảm ơn Thầy/Cô và Các Bạn! — Tống Phúc Thiện (24120141) & Phan Ngọc Thức (24120228)."
         ])], None, "Tổng kết toàn bộ bài thuyết trình và mời lớp đặt câu hỏi.")
    ]

    PING_PONG_PACING = [
        ("[Thiện & Thức]", "00:00–01:30", "00:00–02:00", "👉 Chuyền mic cho Thiện (Slide 2)"),
        ("[Thiện]", "01:30–03:00", "02:00–05:00 (Game 1 If-Else)", "👉 Chuyền mic cho Thức (Slide 3)"),
        ("[Thức]", "03:00–04:30", "05:00–07:00", "👉 Chuyền mic cho Thiện (Slide 4)"),
        ("[Thiện]", "04:30–06:00", "07:00–09:30", "🎤 Thiện giữ mic sang Slide 5"),
        ("[Thiện]", "06:00–07:30", "09:30–12:00", "👉 Chuyền mic cho Thức (Slide 6)"),
        ("[Thức]", "07:30–09:00", "12:00–14:30", "🎤 Thức giữ mic sang Slide 7"),
        ("[Thức]", "09:00–10:30", "14:30–17:30 (Game 2 Bẫy Số 0)", "👉 Chuyền mic cho Thiện (Slide 8)"),
        ("[Thiện]", "10:30–12:00", "17:30–20:00", "👉 Chuyền mic cho Thức (Slide 9 - Demo 1)"),
        ("[Thức]", "12:00–14:00", "20:00–23:00 (Demo 1)", "👉 Cùng dẫn Quiz Hồi 1: Thiện & Thức (Slide 10)"),
        ("[Thiện & Thức]", "14:00–15:30", "23:00–25:00 (Quiz Hồi 1)", "👉 Chuyền mic cho Thiện (Slide 11)"),
        ("[Thiện]", "15:30–17:00", "25:00–27:30", "🎤 Thiện giữ mic sang Slide 12"),
        ("[Thiện]", "17:00–18:30", "27:30–30:00", "👉 Chuyền mic cho Thức (Slide 13)"),
        ("[Thức]", "18:30–20:00", "30:00–32:30", "🎤 Thức giữ mic sang Slide 14 (Demo 2)"),
        ("[Thức]", "20:00–22:30", "32:30–37:30 (Demo 2 + Game 3 Dây XOR)", "👉 Chuyền mic cho Thiện (Slide 15)"),
        ("[Thiện]", "22:30–24:00", "37:30–39:30", "🎤 Thiện giữ mic sang Slide 16"),
        ("[Thiện]", "24:00–25:30", "39:30–41:30", "👉 Chuyền mic cho Thức (Slide 17)"),
        ("[Thức]", "25:30–27:00", "41:30–43:30", "👉 Cùng dẫn Quiz Hồi 2: Thiện & Thức (Slide 18)"),
        ("[Thiện & Thức]", "27:00–28:30", "43:30–45:30 (Quiz Hồi 2)", "👉 Chuyền mic cho Thiện (Slide 19)"),
        ("[Thiện]", "28:30–30:00", "45:30–48:00", "👉 Chuyền mic cho Thức (Slide 20)"),
        ("[Thức]", "30:00–31:30", "48:00–51:00 (Game 4 Bịt mắt dò α)", "🎤 Thức giữ mic sang Slide 21 (Demo 3)"),
        ("[Thức]", "31:30–33:30", "51:00–54:00 (Demo 3)", "👉 Chuyền mic cho Thiện (Slide 22)"),
        ("[Thiện]", "33:30–35:00", "54:00–56:30", "🎤 Thiện giữ mic sang Slide 23"),
        ("[Thiện]", "35:00–36:30", "56:30–59:00", "👉 Chuyền mic cho Thức (Slide 24)"),
        ("[Thức]", "36:30–38:00", "59:00–61:00", "🎤 Thức giữ mic sang Slide 25 (Demo 4A)"),
        ("[Thức]", "38:00–40:00", "61:00–64:00 (Demo 4A)", "👉 Chuyền mic cho Thiện (Slide 26 - Demo 4B)"),
        ("[Thiện]", "40:00–42:00", "64:00–67:30 (Demo 4B)", "👉 Chuyền mic cho Thức (Slide 27)"),
        ("[Thức]", "42:00–43:30", "67:30–69:30", "👉 Cùng tổng kết & Q&A: Thiện & Thức (Slide 28)"),
        ("[Thiện & Thức]", "43:30–45:00", "69:30–73:00 (Q&A)", "🎬 Kết thúc & Mời Q&A!"),
    ]

    total = len(specs)
    for idx, (act, title, _orig_tag, cards, img_name, note) in enumerate(specs, start=1):
        tag, t45, t73, cue = PING_PONG_PACING[idx - 1]
        slide = prs.slides.add_slide(blank)
        add_slide_chrome(slide, act, title, tag, idx, total)

        if img_name:
            # Left column cards, right column image
            y = 1.45
            card_h = (5.2 - 0.18 * (len(cards) - 1)) / len(cards)
            for heading, bullets in cards:
                add_bullets_card(slide, 0.6, y, 5.7, card_h, heading, bullets)
                y += card_h + 0.18
            slide.shapes.add_picture(str(ASSETS_DIR / img_name), Inches(6.55), Inches(1.45), width=Inches(6.15))
        else:
            if len(cards) == 1:
                add_bullets_card(slide, 0.8, 1.55, 11.7, 5.0, cards[0][0], cards[0][1], border_rgb=(253, 181, 21))
            elif len(cards) == 2:
                add_bullets_card(slide, 0.6, 1.55, 5.9, 5.0, cards[0][0], cards[0][1], border_rgb=(56, 189, 248))
                add_bullets_card(slide, 6.8, 1.55, 5.9, 5.0, cards[1][0], cards[1][1], border_rgb=(253, 181, 21))
            else:
                w = 3.85
                for i, (heading, bullets) in enumerate(cards[:3]):
                    add_bullets_card(slide, 0.6 + i * 4.12, 1.55, w, 5.0, heading, bullets)

        notes_slide = slide.notes_slide
        notes_slide.notes_text_frame.text = f"⏱ 45p: {t45} | 73p: {t73}\n{cue}\n\n{note}"

    prs.save(str(OUT_PPTX))
    print(f"Generated {OUT_PPTX} with {len(prs.slides)} slides and {len(list(ASSETS_DIR.glob('*.png')))} diagrams.")


if __name__ == "__main__":
    build_pptx()
