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

PAPER = "#F5F2E8"
PAPER_2 = "#EBE6D6"
INK = "#161D3F"
COBALT = "#1F2BE0"
VERMILION = "#C23B22"
MUTED = "#5B627D"


def style_ax(ax):
    ax.set_facecolor(PAPER)
    ax.tick_params(colors=INK, labelsize=9)
    for spine in ax.spines.values():
        spine.set_color(MUTED)
    ax.xaxis.label.set_color(INK)
    ax.yaxis.label.set_color(INK)
    ax.title.set_color(COBALT)


def generate_diagrams():
    plt.rcParams["figure.facecolor"] = PAPER
    plt.rcParams["axes.facecolor"] = PAPER
    plt.rcParams["text.color"] = INK

    # 1. Paradigm Map
    fig, ax = plt.subplots(figsize=(8, 4.0), dpi=220)
    ax.set_facecolor(PAPER)
    ax.axis("off")
    boxes = [
        (0.04, 0.54, 0.27, 0.32, "Giai đoạn đầu\nTìm kiếm và CSP\n(Mô hình cho trước)", PAPER_2),
        (0.36, 0.54, 0.27, 0.32, "Mô hình xác suất\nMDP và Mạng Bayes\n(Bảng CPT và R có sẵn)", PAPER_2),
        (0.68, 0.54, 0.28, 0.32, "Học máy\nƯớc lượng từ dữ liệu\n(Tự học tham số)", PAPER),
        (0.06, 0.10, 0.27, 0.28, "Phần 1: Naïve Bayes\nMô hình sinh + Laplace k", PAPER),
        (0.37, 0.10, 0.27, 0.28, "Phần 2: Perceptron\nTuyến tính + Softmax", PAPER),
        (0.68, 0.10, 0.28, 0.28, "Phần 3: Mạng nơ-ron\nHạ gradient + Lan truyền ngược", PAPER),
    ]
    for x, y, w, h, txt, col in boxes:
        rect = plt.Rectangle((x, y), w, h, facecolor=col, edgecolor=COBALT, lw=1.6)
        ax.add_patch(rect)
        ax.text(x + w / 2, y + h / 2, txt, ha="center", va="center", fontsize=9.5, color=INK)
    ax.annotate("", xy=(0.36, 0.70), xytext=(0.31, 0.70), arrowprops=dict(arrowstyle="->", color=COBALT, lw=1.8))
    ax.annotate("", xy=(0.68, 0.70), xytext=(0.63, 0.70), arrowprops=dict(arrowstyle="->", color=COBALT, lw=1.8))
    ax.annotate("", xy=(0.82, 0.38), xytext=(0.82, 0.54), arrowprops=dict(arrowstyle="->", color=COBALT, lw=1.8))
    ax.set_title("Chuyển dịch phương pháp: Từ mô hình có sẵn đến tự học từ dữ liệu", color=COBALT, fontsize=11.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "cs188_map.png", dpi=220)
    plt.close(fig)

    # 2. Naive Bayes DAG & Laplace k curve
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 3.9), dpi=220)
    ax1.set_facecolor(PAPER)
    ax1.axis("off")
    ax1.set_title("Mạng Bayes dạng sao: P(Y) Π P(Fᵢ|Y)", fontsize=10.5, color=COBALT)
    ax1.scatter([0.5], [0.8], s=850, color=PAPER, edgecolors=COBALT, linewidths=2, zorder=3)
    ax1.text(0.5, 0.8, "Y", ha="center", va="center", color=COBALT, fontsize=13, zorder=4)
    for fx, lbl in [(0.2, "F₁"), (0.5, "F₂"), (0.8, "Fₙ")]:
        ax1.annotate("", xy=(fx, 0.32), xytext=(0.5, 0.72), arrowprops=dict(arrowstyle="->", color=COBALT, lw=1.6))
        ax1.scatter([fx], [0.25], s=650, color=PAPER_2, edgecolors=INK, linewidths=1.5, zorder=3)
        ax1.text(fx, 0.25, lbl, ha="center", va="center", color=INK, fontsize=11, zorder=4)

    style_ax(ax2)
    ks = np.linspace(0, 5, 100)
    p_unseen = (0 + ks) / (20 + ks * 10)
    p_seen = (8 + ks) / (20 + ks * 10)
    ax2.plot(ks, p_unseen, color=VERMILION, lw=2.2, label="Từ lạ c(w)=0 (k=0 cho 0.000)")
    ax2.plot(ks, p_seen, color=COBALT, lw=2.2, label="Từ quen c(w)=8")
    ax2.scatter([0], [0], color=VERMILION, s=60, zorder=5)
    ax2.set_title("Ảnh hưởng của hệ số làm trơn Laplace k", fontsize=10.5)
    ax2.set_xlabel("k (độ mạnh Prior)")
    ax2.set_ylabel("P_LAP,k(w | Y)")
    ax2.legend(facecolor=PAPER, edgecolor=MUTED, fontsize=8.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "nb_dag_laplace.png", dpi=220)
    plt.close(fig)

    # 3. Perceptron vector update & XOR failure
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 3.9), dpi=220)
    style_ax(ax1)
    ax1.axhline(0, color=MUTED, lw=0.8)
    ax1.axvline(0, color=MUTED, lw=0.8)
    ax1.quiver(0, 0, 1, 0.5, angles="xy", scale_units="xy", scale=1, color=MUTED, width=0.015, label="w cũ")
    ax1.quiver(0, 0, -0.5, 1.5, angles="xy", scale_units="xy", scale=1, color=VERMILION, width=0.015, label="x (y*=+1)")
    ax1.quiver(0, 0, 0.5, 2.0, angles="xy", scale_units="xy", scale=1, color=COBALT, width=0.018, label="w_new = w + x")
    ax1.set_xlim(-1.5, 2.2)
    ax1.set_ylim(-0.5, 2.4)
    ax1.set_title("Cập nhật vector: w ← w + y*·x", fontsize=10.5)
    ax1.legend(facecolor=PAPER, edgecolor=MUTED, fontsize=8.5)

    style_ax(ax2)
    ax2.scatter([0, 1], [0, 1], color=VERMILION, s=110, label="y = -1", zorder=4)
    ax2.scatter([0, 1], [1, 0], color=COBALT, s=110, label="y = +1", zorder=4)
    xs = np.linspace(-0.4, 1.4, 50)
    ax2.plot(xs, 1.1 - xs, "--", color=INK, lw=1.8, label="Đường thẳng không tách được")
    ax2.set_xlim(-0.35, 1.35)
    ax2.set_ylim(-0.35, 1.35)
    ax2.set_title("Bài toán XOR (không tách tuyến tính)", fontsize=10.5)
    ax2.legend(facecolor=PAPER, edgecolor=MUTED, fontsize=8.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "perceptron_update_xor.png", dpi=220)
    plt.close(fig)

    # 4. Sigmoid & Softmax
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 3.7), dpi=220)
    style_ax(ax1)
    z = np.linspace(-6, 6, 200)
    sig = 1 / (1 + np.exp(-z))
    ax1.plot(z, sig, color=COBALT, lw=2.5)
    ax1.axhline(0.5, color=MUTED, ls="--", lw=1)
    ax1.axvline(0, color=MUTED, ls="--", lw=1)
    ax1.set_title("Hàm Sigmoid σ(z) = 1/(1+e⁻ᶻ)", fontsize=10.5)
    ax1.set_xlabel("z = w · f(x)")
    ax1.set_ylabel("P(y=+1 | x)")

    style_ax(ax2)
    classes = ["Lớp A\n(z=2.0)", "Lớp B\n(z=1.0)", "Lớp C\n(z=0.1)"]
    scores = np.array([2.0, 1.0, 0.1])
    probs = np.exp(scores) / np.sum(np.exp(scores))
    bars = ax2.bar(classes, probs, color=[COBALT, MUTED, VERMILION])
    for b, p in zip(bars, probs):
        ax2.text(b.get_x() + b.get_width() / 2, p + 0.02, f"{p:.2f}", ha="center", color=INK, fontsize=9.5)
    ax2.set_ylim(0, 0.8)
    ax2.set_title("Softmax: chuẩn hóa điểm số thành xác suất", fontsize=10.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "sigmoid_softmax.png", dpi=220)
    plt.close(fig)

    # 5. Gradient Descent alpha comparison
    fig, axes = plt.subplots(1, 3, figsize=(9.0, 3.2), dpi=220)
    xs = np.linspace(-4, 4, 200)
    ys = 0.5 * xs ** 2
    configs = [
        ("α = 0.05 (Quá nhỏ)", 0.05, MUTED),
        ("α = 0.35 (Hội tụ tốt)", 0.35, COBALT),
        ("α = 1.08 (Phân kỳ)", 1.08, VERMILION),
    ]
    for ax, (ttl, alpha, col) in zip(axes, configs):
        style_ax(ax)
        ax.plot(xs, ys, color=INK, lw=1.4, alpha=0.55)
        w = -3.2
        ws, ls = [w], [0.5 * w * w]
        for _ in range(7):
            w = w - alpha * w
            if abs(w) > 4.2:
                w = np.sign(w) * 4.0
            ws.append(w)
            ls.append(0.5 * w * w)
        ax.plot(ws, ls, "o-", color=col, lw=2, markersize=5)
        ax.set_title(ttl, fontsize=9.5, color=col)
        ax.set_ylim(0, 8.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "gd_alpha_compare.png", dpi=220)
    plt.close(fig)

    # 6. MLP XOR space warping
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 3.7), dpi=220)
    style_ax(ax1)
    gx, gy = np.meshgrid(np.linspace(-0.3, 1.3, 120), np.linspace(-0.3, 1.3, 120))
    h1 = np.tanh(3.5 * (gx + gy - 0.5))
    h2 = np.tanh(3.5 * (gx + gy - 1.5))
    z_out = 4.0 * (h1 - h2 - 0.5)
    ax1.contourf(gx, gy, z_out, levels=[-10, 0, 10], colors=["#F5D5CE", "#D7DCF8"], alpha=0.85)
    ax1.scatter([0, 1], [0, 1], color=VERMILION, s=100, edgecolors=INK, zorder=4)
    ax1.scatter([0, 1], [1, 0], color=COBALT, s=100, edgecolors=INK, zorder=4)
    ax1.set_title("Không gian đầu vào (x₁, x₂) — biên phi tuyến", fontsize=10)

    style_ax(ax2)
    pts = [(0, 0, VERMILION), (1, 1, VERMILION), (0, 1, COBALT), (1, 0, COBALT)]
    for x1, x2, col in pts:
        v1 = np.tanh(3.5 * (x1 + x2 - 0.5))
        v2 = np.tanh(3.5 * (x1 + x2 - 1.5))
        ax2.scatter([v1], [v2], color=col, s=110, edgecolors=INK, zorder=4)
    lx = np.linspace(-1.1, 1.1, 50)
    ax2.plot(lx, lx - 0.3, "--", color=INK, lw=1.8, label="Tách tuyến tính được")
    ax2.set_title("Không gian ẩn (h₁, h₂) — đã tách thẳng", fontsize=10)
    ax2.legend(facecolor=PAPER, edgecolor=MUTED, fontsize=8.5)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "mlp_xor_warping.png", dpi=220)
    plt.close(fig)

    # 7. Backprop graph
    fig, ax = plt.subplots(figsize=(8.8, 3.2), dpi=220)
    ax.set_facecolor(PAPER)
    ax.axis("off")
    nodes = [
        (0.08, "Đầu vào\nx, w, b"),
        (0.28, "u = w·x"),
        (0.48, "z = u + b"),
        (0.68, "ŷ = σ(z)"),
        (0.88, "Mất mát L"),
    ]
    for i, (nx, lbl) in enumerate(nodes):
        rect = plt.Rectangle((nx - 0.07, 0.35), 0.14, 0.32, facecolor=PAPER_2, edgecolor=COBALT, lw=1.6)
        ax.add_patch(rect)
        ax.text(nx, 0.51, lbl, ha="center", va="center", fontsize=10, color=INK)
        if i < len(nodes) - 1:
            nx2 = nodes[i + 1][0]
            ax.annotate("", xy=(nx2 - 0.075, 0.57), xytext=(nx + 0.075, 0.57),
                        arrowprops=dict(arrowstyle="->", color=COBALT, lw=1.8))
            ax.annotate("", xy=(nx + 0.075, 0.43), xytext=(nx2 - 0.075, 0.43),
                        arrowprops=dict(arrowstyle="->", color=VERMILION, lw=1.8))
    ax.text(0.5, 0.80, "Lan truyền xuôi (trái sang phải)", ha="center", color=COBALT, fontsize=10.5)
    ax.text(0.5, 0.18, "Lan truyền ngược — Quy tắc dây chuyền: ∂L/∂w = (∂L/∂ŷ)(∂ŷ/∂z)(∂z/∂u)(∂u/∂w)", ha="center", color=VERMILION, fontsize=10)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "backprop_graph.png", dpi=220)
    plt.close(fig)


def add_slide_chrome(slide, act, title, slide_num, total_slides):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(245, 242, 232)

    top_line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(0.62), Inches(12.233), Inches(0.02))
    top_line.fill.solid()
    top_line.fill.fore_color.rgb = RGBColor(31, 43, 224)
    top_line.line.fill.background()

    bot_line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(6.95), Inches(12.233), Inches(0.02))
    bot_line.fill.solid()
    bot_line.fill.fore_color.rgb = RGBColor(31, 43, 224)
    bot_line.line.fill.background()

    tb_act = slide.shapes.add_textbox(Inches(0.55), Inches(0.24), Inches(7.5), Inches(0.32))
    p_act = tb_act.text_frame.paragraphs[0]
    p_act.text = act
    p_act.font.name = "IBM Plex Mono"
    p_act.font.size = Pt(10.5)
    p_act.font.color.rgb = RGBColor(22, 29, 63)

    tb_num = slide.shapes.add_textbox(Inches(10.0), Inches(0.24), Inches(2.78), Inches(0.32))
    p_num = tb_num.text_frame.paragraphs[0]
    p_num.text = f"{slide_num} / {total_slides}"
    p_num.alignment = PP_ALIGN.RIGHT
    p_num.font.name = "IBM Plex Mono"
    p_num.font.size = Pt(10.5)
    p_num.font.color.rgb = RGBColor(22, 29, 63)

    tb_title = slide.shapes.add_textbox(Inches(0.55), Inches(0.75), Inches(12.23), Inches(0.65))
    p_title = tb_title.text_frame.paragraphs[0]
    p_title.text = title
    p_title.font.name = "Newsreader"
    p_title.font.size = Pt(24)
    p_title.font.color.rgb = RGBColor(31, 43, 224)


def add_monograph_panel(slide, left, top, width, height, heading, bullets, recessed=False):
    box = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    box.fill.solid()
    box.fill.fore_color.rgb = RGBColor(235, 230, 214) if recessed else RGBColor(245, 242, 232)
    box.line.color.rgb = RGBColor(31, 43, 224)
    box.line.width = Pt(0.75)

    tf = box.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.20)
    tf.margin_right = Inches(0.20)
    tf.margin_top = Inches(0.14)

    p0 = tf.paragraphs[0]
    p0.text = heading
    p0.font.name = "Plus Jakarta Sans"
    p0.font.size = Pt(14.5)
    p0.font.color.rgb = RGBColor(31, 43, 224)
    p0.space_after = Pt(8)

    for b in bullets:
        p = tf.add_paragraph()
        p.text = b
        p.font.name = "Plus Jakarta Sans"
        p.font.size = Pt(13)
        p.font.color.rgb = RGBColor(22, 29, 63)
        p.space_after = Pt(6)


def build_pptx():
    generate_diagrams()
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    specs = [
        ("Mở đầu", "Từ nhà thống kê ngây thơ đến mạng nơ-ron",
         [("Hành trình chuyển dịch từ mô hình xác suất sinh sang bộ phân loại tuyến tính, tối ưu hóa liên tục và mạng nơ-ron nhiều tầng", [
             "Tống Phúc Thiện — 24120141",
             "Phan Ngọc Thức — 24120228"
         ])], None, "Người nói: Thiện và Thức | 45p 00:00–01:30 | 73p 00:00–02:00\nChuyền mic cho Thiện (Trang 2)\n\nChào mừng thầy, cô và các bạn."),

        ("Mở đầu", "Từ mô hình cho sẵn sang học trực tiếp từ dữ liệu",
         [("So sánh hai cách tiếp cận", [
             "Khi quy luật môi trường đã biết trước: đồ thị trạng thái, hàm phần thưởng R và bảng CPT có sẵn.",
             "Khi tham số được ước lượng từ dữ liệu: dùng tập mẫu gán nhãn (x, y*) để học mô hình tổng quát hóa."
         ])], "cs188_map.png", "Người nói: Thiện | 45p 01:30–03:00 | 73p 02:00–05:00\nChuyền mic cho Thức (Trang 3)\n\nGiải thích bước chuyển sang học từ dữ liệu."),

        ("Mở đầu", "Ba bước phát triển của các mô hình phân loại",
         [("Phần 1: Naïve Bayes", ["Học phân phối sinh P(Y, F) bằng đếm tần suất và làm trơn Laplace."]),
          ("Phần 2: Perceptron và Logistic", ["Học trực tiếp siêu phẳng tuyến tính w·f(x) = 0 và xác suất Sigmoid/Softmax."]),
          ("Phần 3: Hạ gradient và Mạng nơ-ron", ["Tối ưu liên tục bằng đạo hàm và học đặc trưng phi tuyến nhiều tầng."])],
         None, "Người nói: Thức | 45p 03:00–04:30 | 73p 05:00–07:00\nChuyền mic cho Thiện (Trang 4)\n\nGiới thiệu ba phần nối tiếp nhau."),

        ("Phần 1: Mô hình Naïve Bayes", "Phân loại có giám sát và mô hình sinh",
         [("Đặt bài toán phân loại", [
             "Đầu vào x là thư điện tử hoặc lưới điểm ảnh; đầu ra y là nhãn rời rạc.",
             "Mô hình sinh xây dựng phân phối đồng thời P(Y, F₁, ..., Fₙ) rồi áp dụng quy tắc Bayes."
         ])], "nb_dag_laplace.png", "Người nói: Thiện | 45p 04:30–06:00 | 73p 07:00–09:30\nThiện giữ mic sang Trang 5\n\nTrình bày bài toán phân loại và tư duy mô hình sinh."),

        ("Phần 1: Mô hình Naïve Bayes", "Cấu trúc mạng Bayes và độc lập có điều kiện",
         [("Giả định độc lập có điều kiện", [
             "P(Y, F₁, ..., Fₙ) = P(Y) Π P(Fᵢ | Y).",
             "Giảm số lượng tham số từ hàm mũ O(2ⁿ) xuống tuyến tính O(n)."
         ])], "nb_dag_laplace.png", "Người nói: Thiện | 45p 06:00–07:30 | 73p 09:30–12:00\nChuyền mic cho Thức (Trang 6)\n\nGiải thích đồ thị hình sao và ý nghĩa giả định độc lập."),

        ("Phần 1: Mô hình Naïve Bayes", "Quy trình suy luận hậu nghiệm và miền logarit",
         [("Ba bước suy luận hậu nghiệm", [
             "Bước 1 (Joint): tính P(y) Π P(fᵢ | y) cho từng nhãn y.",
             "Bước 2 (Evidence): cộng theo y để ra P(f₁..fₙ).",
             "Bước 3 (Normalize): chia Bước 1 cho Bước 2; dùng tổng logarit để tránh tràn số dưới."
         ])], None, "Người nói: Thức | 45p 07:30–09:00 | 73p 12:00–14:30\nThức giữ mic sang Trang 7\n\nTrình bày 3 bước suy luận và kỹ thuật tính trong miền logarit."),

        ("Phần 1: Mô hình Naïve Bayes", "Mô hình túi từ và đặc trưng điểm ảnh",
         [("Mô hình túi từ (Bag-of-Words)", [
             "Mỗi vị trí từ i dùng chung bảng phân phối P(W | Y) trên từ điển |V|.",
             "P(spam | w₁..wₙ) ∝ P(spam) Π P(wᵢ | spam)."
         ]),
          ("Tỷ lệ cược đặc trưng", [
              "Các từ như free, winner có tỷ lệ P(w|spam)/P(w|ham) rất cao.",
              "Các từ như deadline, lecture nghiêng mạnh về nhãn ham."
          ])], None, "Người nói: Thức | 45p 09:00–10:30 | 73p 14:30–17:00\nChuyền mic cho Thiện (Trang 8)\n\nGiải thích cách Bag-of-Words biểu diễn văn bản có độ dài tùy ý."),

        ("Phần 1: Mô hình Naïve Bayes", "Ước lượng MLE và ba tập dữ liệu",
         [("Ba tập dữ liệu tách biệt", [
             "Tập huấn luyện học tham số P(Y), P(W|Y).",
             "Tập kiểm định (Held-Out) tinh chỉnh siêu tham số k.",
             "Tập kiểm tra (Test) đo độ tổng quát hóa cuối cùng."
         ]),
          ("Ước lượng hợp lý cực đại (MLE)", [
              "P_MLE(x) = c(x) / N là tần suất tương đối trên tập huấn luyện.",
              "Nếu một từ mới có c(w, y) = 0, xác suất MLE bằng 0."
          ])], None, "Người nói: Thiện | 45p 10:30–12:00 | 73p 17:00–19:30\nThiện giữ mic sang Trang 9\n\nNhấn mạnh nguyên tắc tách bạch tập dữ liệu và nhược điểm MLE."),

        ("Phần 1: Mô hình Naïve Bayes", "Quá khớp và phép làm trơn Laplace",
         [("Công thức làm trơn Laplace", [
             "P_{LAP,k}(x) = (c(x) + k) / (N + k·|X|).",
             "Với k = 0 (MLE), một từ chưa thấy kéo tích xác suất về 0.0000.",
             "Với k > 0, giả sử đã quan sát mỗi kết quả thêm k lần."
         ])], "nb_dag_laplace.png", "Người nói: Thiện | 45p 12:00–13:30 | 73p 19:30–22:00\nChuyền mic cho Thức (Trang 10)\n\nPhân tích vai trò của k và chuẩn bị thực nghiệm."),

        ("Phần 1: Mô hình Naïve Bayes", "Thực nghiệm phân loại văn bản với Naïve Bayes",
         [("Nội dung thực nghiệm", [
             "Chọn mẫu thư chứa từ chưa gặp như hcmus hoặc freeship.",
             "Đặt k = 0 để quan sát tích xác suất sập về 0.0000.",
             "Tăng k lên 1.0 để khôi phục dự đoán chính xác."
         ])], None, "Người nói: Thức | 45p 13:30–15:30 | 73p 22:00–25:00\nCùng dẫn Câu hỏi Phần 1: Thiện và Thức (Trang 11)\n\nThực nghiệm phân loại văn bản trực tiếp."),

        ("Phần 1: Mô hình Naïve Bayes", "Đánh giá Naïve Bayes và câu hỏi kiểm tra",
         [("Tổng kết Phần 1", [
             "Độ chính xác Accuracy = (TP + TN) / (TP + FP + TN + FN).",
             "Hạn chế: phải học cả P(X|Y) thay vì tập trung vào ranh giới quyết định."
         ])], None, "Người nói: Thiện và Thức | 45p 15:30–17:00 | 73p 25:00–27:00\nChuyền mic cho Thiện (Trang 12)\n\nThảo luận câu hỏi Phần 1 và chuyển sang Phần 2."),

        ("Phần 2: Perceptron và Hồi quy Logistic", "Bộ phân loại tuyến tính và siêu phẳng",
         [("Quy tắc quyết định nhị phân", [
             "Dự đoán y = +1 nếu w·f(x) ≥ 0, ngược lại y = -1.",
             "Vector trọng số w vuông góc với siêu phẳng phân cách w·f(x) = 0."
         ])], None, "Người nói: Thiện | 45p 17:00–18:30 | 73p 27:00–29:30\nThiện giữ mic sang Trang 13\n\nMở đầu Phần 2 với tư duy phân biệt trực tiếp."),

        ("Phần 2: Perceptron và Hồi quy Logistic", "Thuật toán Binary Perceptron",
         [("Quy trình học dựa trên sai lầm", [
             "Khởi tạo w = 0; duyệt từng mẫu (x, y*).",
             "Nếu đoán đúng (y = y*): giữ nguyên w.",
             "Nếu đoán sai (y ≠ y*): cập nhật w ← w + y*·f(x)."
         ])], "perceptron_update_xor.png", "Người nói: Thiện | 45p 18:30–20:00 | 73p 29:30–32:00\nChuyền mic cho Thức (Trang 14)\n\nGiải thích trực giác hình học của phép cộng trừ vector f(x)."),

        ("Phần 2: Perceptron và Hồi quy Logistic", "Multiclass Perceptron",
         [("Quy tắc đa lớp", [
             "Mỗi lớp y có vector w_y riêng; dự đoán y = argmax_{y'} w_{y'}·f(x).",
             "Khi sai (y ≠ y*): w_y ← w_y - f(x) và w_{y*} ← w_{y*} + f(x)."
         ])], None, "Người nói: Thức | 45p 20:00–21:30 | 73p 32:00–34:30\nThức giữ mic sang Trang 15\n\nMở rộng Binary Perceptron lên nhiều lớp."),

        ("Phần 2: Perceptron và Hồi quy Logistic", "Thực nghiệm cập nhật siêu phẳng Perceptron 2D",
         [("Nội dung thực nghiệm", [
             "Thử nghiệm ba bộ dữ liệu: Tách tuyến tính, Dữ liệu nhiễu và XOR.",
             "Quan sát nửa không gian phân tách, vector pháp tuyến w và bước sửa sai."
         ])], None, "Người nói: Thức | 45p 21:30–23:30 | 73p 34:30–39:00\nChuyền mic cho Thiện (Trang 16)\n\nThực nghiệm Perceptron 2D trực tiếp."),

        ("Phần 2: Perceptron và Hồi quy Logistic", "Định lý hội tụ, ba hạn chế và bài toán XOR",
         [("Tổng kết hạn chế của Perceptron", [
             "Hội tụ trong hữu hạn bước nếu dữ liệu tách tuyến tính được.",
             "Không hội tụ khi có nhiễu, không giải được XOR, và thiếu xác suất tin cậy."
         ])], "perceptron_update_xor.png", "Người nói: Thiện | 45p 23:30–25:00 | 73p 39:00–41:30\nThiện giữ mic sang Trang 17\n\nPhân tích ba hạn chế dẫn tới Hồi quy Logistic."),

        ("Phần 2: Perceptron và Hồi quy Logistic", "Hàm Sigmoid và Hồi quy Logistic nhị phân",
         [("Hàm Sigmoid", [
             "P(y = +1 | x) = σ(w·f(x)) = 1 / (1 + e^{-w·f(x)}).",
             "Ánh xạ điểm số thực về xác suất mượt trong khoảng (0, 1)."
         ])], "sigmoid_softmax.png", "Người nói: Thiện | 45p 25:00–26:30 | 73p 41:30–43:30\nChuyền mic cho Thức (Trang 18)\n\nGiới thiệu Sigmoid như cầu nối sang xác suất khả vi."),

        ("Phần 2: Perceptron và Hồi quy Logistic", "Hàm Softmax đa lớp và mục tiêu MLE",
         [("Softmax và Maximum Likelihood", [
             "P(y | x; w) = exp(w_y·f(x)) / Σ_{y'} exp(w_{y'}·f(x)).",
             "Tìm w bằng cực đại hóa log-likelihood ℓ(w) hoặc tối thiểu hóa Cross-Entropy L(w)."
         ])], "sigmoid_softmax.png", "Người nói: Thức | 45p 26:30–28:00 | 73p 43:30–45:30\nCùng dẫn Câu hỏi Phần 2: Thiện và Thức (Trang 19)\n\nTrình bày Softmax và hàm mục tiêu khả vi."),

        ("Phần 2: Perceptron và Hồi quy Logistic", "Tổng kết Phần 2 và câu hỏi kiểm tra",
         [("Cầu nối sang tối ưu hóa liên tục", [
             "Hồi quy Logistic cung cấp hàm mất mát trơn L(w) nhưng cần thuật toán tìm cực tiểu.",
             "Phần 3 giới thiệu Hạ gradient và Mạng nơ-ron nhiều tầng."
         ])], None, "Người nói: Thiện và Thức | 45p 28:00–29:00 | 73p 45:30–47:30\nChuyền mic cho Thiện (Trang 20)\n\nThảo luận câu hỏi Phần 2 và mở đầu Phần 3."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Tối ưu hóa bằng Hạ gradient",
         [("Hạ gradient và Leo gradient", [
             "Hạ gradient (giảm mất mát): w ← w - α ∇_w L(w).",
             "Leo gradient (tăng likelihood): w ← w + α ∇_w ℓ(w).",
             "Theo khai triển Taylor bậc nhất, hướng ngược gradient giảm hàm nhanh nhất."
         ])], None, "Người nói: Thiện | 45p 29:00–30:30 | 73p 47:30–50:00\nChuyền mic cho Thức (Trang 21)\n\nTrình bày quy tắc cập nhật gradient."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Tốc độ học alpha và Batch / SGD / Mini-Batch",
         [("Ba biến thể tính gradient", [
             "Batch dùng toàn bộ N mẫu; SGD dùng 1 mẫu; Mini-Batch dùng J mẫu.",
             "Kinh nghiệm thực hành: mỗi bước cập nhật làm đổi trọng số khoảng 0.1% đến 1%."
         ])], "gd_alpha_compare.png", "Người nói: Thức | 45p 30:30–32:00 | 73p 50:00–53:00\nThức giữ mic sang Trang 22\n\nSo sánh Batch, SGD, Mini-Batch và tốc độ học alpha."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Thực nghiệm Hạ gradient và tốc độ học",
         [("Nội dung thực nghiệm", [
             "Thử alpha = 0.02 (chậm), 0.18 (hội tụ tốt), 1.05 (phân kỳ).",
             "Chuyển giữa bề mặt lồi và bề mặt không lồi để quan sát cực tiểu địa phương."
         ])], None, "Người nói: Thức | 45p 32:00–34:00 | 73p 53:00–56:00\nChuyền mic cho Thiện (Trang 23)\n\nThực nghiệm Hạ gradient trực tiếp."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Từ đặc trưng thủ công đến mạng nhiều tầng",
         [("Tự động học biểu diễn đặc trưng", [
             "Hồi quy Logistic phụ thuộc đặc trưng thiết kế thủ công f(x).",
             "Mạng nơ-ron dùng tầng ẩn h = g(W⁽¹⁾x + b⁽¹⁾) để tự học đặc trưng từ dữ liệu thô."
         ])], None, "Người nói: Thiện | 45p 34:00–35:30 | 73p 56:00–58:30\nThiện giữ mic sang Trang 24\n\nGiải thích bước chuyển sang mạng nhiều tầng."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Giải XOR bằng mạng hai tầng và tính phi tuyến",
         [("Vai trò bắt buộc của tính phi tuyến", [
             "Tầng ẩn biến đổi (x₁, x₂) sang không gian ẩn (h₁, h₂) tách tuyến tính được.",
             "Nếu thiếu hàm kích hoạt phi tuyến: W⁽²⁾(W⁽¹⁾x) = (W⁽²⁾W⁽¹⁾)x vẫn là tuyến tính."
         ])], "mlp_xor_warping.png", "Người nói: Thiện | 45p 35:30–37:00 | 73p 58:30–61:00\nChuyền mic cho Thức (Trang 25)\n\nChứng minh vì sao phải có kích hoạt phi tuyến."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Hàm kích hoạt và Định lý Xấp xỉ Vạn năng",
         [("Các hàm kích hoạt và Định lý Cybenko/Hornik", [
             "ReLU max(0, z), Sigmoid 1/(1+e⁻ᶻ), và Tanh tanh(z).",
             "Mạng hai tầng đủ rộng với kích hoạt phi tuyến xấp xỉ mọi hàm liên tục với sai số ε tùy ý."
         ])], "mlp_xor_warping.png", "Người nói: Thức | 45p 37:00–38:30 | 73p 61:00–63:00\nThức giữ mic sang Trang 26\n\nTrình bày ba hàm kích hoạt và Định lý Xấp xỉ Vạn năng."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Thực nghiệm mạng hai tầng giải bài toán XOR",
         [("Nội dung thực nghiệm", [
             "Huấn luyện với Tanh hoặc ReLU để tách sạch bốn điểm XOR.",
             "Chuyển sang chế độ Tuyến tính để thấy ranh giới cong sụp đổ thành một đường thẳng."
         ])], None, "Người nói: Thức | 45p 38:30–40:30 | 73p 63:00–66:00\nChuyền mic cho Thiện (Trang 27)\n\nThực nghiệm mạng hai tầng giải XOR."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Đồ thị tính toán, quy tắc dây chuyền và Lan truyền ngược",
         [("Lan truyền xuôi và Lan truyền ngược", [
             "Pha xuôi tính giá trị trung gian từ đầu vào đến hàm mất mát L.",
             "Pha ngược áp dụng quy tắc dây chuyền ∂L/∂w = (∂L/∂ŷ)(∂ŷ/∂z)(∂z/∂u)(∂u/∂w)."
         ])], "backprop_graph.png", "Người nói: Thiện | 45p 40:30–42:00 | 73p 66:00–68:30\nThiện giữ mic sang Trang 28\n\nGiải thích cơ chế đồ thị tính toán và quy tắc dây chuyền."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Thực nghiệm đồ thị tính toán và Lan truyền ngược",
         [("Nội dung thực nghiệm", [
             "Chạy pha xuôi để quan sát giá trị tính từ trái sang phải.",
             "Chạy pha ngược để quan sát gradient truyền từ phải sang trái và cập nhật w."
         ])], None, "Người nói: Thiện | 45p 42:00–43:30 | 73p 68:30–70:30\nChuyền mic cho Thức (Trang 29)\n\nThực nghiệm đồ thị tính toán trực tiếp."),

        ("Phần 3: Tối ưu hóa và Mạng nơ-ron", "Đạo hàm tự động, dừng sớm và học sâu hiện đại",
         [("Từ lý thuyết đến công nghiệp", [
             "PyTorch và TensorFlow tự động hóa Lan truyền ngược qua Automatic Differentiation.",
             "Dừng sớm (Early Stopping) ngăn quá khớp khi lỗi trên tập kiểm định tăng.",
             "AlexNet (2012) đánh dấu bước chuyển từ đặc trưng thủ công HoG sang học đặc trưng sâu."
         ])], None, "Người nói: Thức | 45p 43:30–44:15 | 73p 70:30–71:45\nCùng tổng kết và hỏi đáp: Thiện và Thức (Trang 30)\n\nKết nối với PyTorch và AlexNet."),

        ("Tổng kết", "Tổng hợp so sánh bốn mô hình và câu hỏi cuối buổi",
         [("Tổng kết 30 trang trình chiếu", [
             "Naïve Bayes (Mô hình sinh) -> Perceptron và Logistic (Tuyến tính phân biệt) -> Mạng nơ-ron (Học đặc trưng phi tuyến).",
             "Cảm ơn thầy, cô và các bạn. Tống Phúc Thiện (24120141) và Phan Ngọc Thức (24120228)."
         ])], None, "Người nói: Thiện và Thức | 45p 44:15–45:00 | 73p 71:45–73:00\nKết thúc bài trình bày\n\nMời lớp thảo luận và đặt câu hỏi.")
    ]

    total = len(specs)
    for idx, (act, title, cards, img_name, note) in enumerate(specs, start=1):
        slide = prs.slides.add_slide(blank)
        add_slide_chrome(slide, act, title, idx, total)

        if img_name:
            y = 1.55
            card_h = (5.15 - 0.18 * (len(cards) - 1)) / len(cards)
            for heading, bullets in cards:
                add_monograph_panel(slide, 0.55, y, 5.75, card_h, heading, bullets, recessed=(idx % 2 == 0))
                y += card_h + 0.18
            slide.shapes.add_picture(str(ASSETS_DIR / img_name), Inches(6.55), Inches(1.55), width=Inches(6.20))
        else:
            if len(cards) == 1:
                add_monograph_panel(slide, 0.55, 1.55, 12.23, 5.05, cards[0][0], cards[0][1], recessed=False)
            elif len(cards) == 2:
                add_monograph_panel(slide, 0.55, 1.55, 5.95, 5.05, cards[0][0], cards[0][1], recessed=False)
                add_monograph_panel(slide, 6.80, 1.55, 5.98, 5.05, cards[1][0], cards[1][1], recessed=True)
            else:
                w = 3.90
                for i, (heading, bullets) in enumerate(cards[:3]):
                    add_monograph_panel(slide, 0.55 + i * 4.16, 1.55, w, 5.05, heading, bullets, recessed=(i == 1))

        notes_slide = slide.notes_slide
        notes_slide.notes_text_frame.text = note

    prs.save(str(OUT_PPTX))
    print(f"Generated {OUT_PPTX} ({len(prs.slides)} slides).")


if __name__ == "__main__":
    build_pptx()
