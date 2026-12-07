<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  quizId: 'act1' | 'act2' | 'act3'
}>()

interface QuizItem {
  badge: string
  question: string
  options: string[]
  correct: number
  explain: string
}

const QUIZZES: Record<'act1' | 'act2' | 'act3', QuizItem> = {
  act1: {
    badge: 'Kiểm tra Phần 1: Naïve Bayes và làm trơn Laplace',
    question:
      "Vì sao Naïve Bayes được gọi là 'Ngây thơ', và k = 0 trong phép làm trơn Laplace gây ra hệ quả gì?",
    options: [
      'A. Giả sử mọi từ hoặc đặc trưng độc lập có điều kiện theo nhãn Y; k = 0 khiến một từ mới làm tích xác suất bằng 0.0000.',
      'B. Giả sử mọi từ đều có xác suất bằng nhau; k = 0 làm mô hình chạy chậm hơn.',
      'C. Chỉ dùng được cho bài toán hồi quy; k = 0 gây tràn số thực.',
    ],
    correct: 0,
    explain:
      'Naïve Bayes giả định các đặc trưng độc lập có điều kiện khi biết nhãn Y: P(F₁..Fₙ | Y) = Π P(Fᵢ | Y). Với k = 0 (MLE thuần túy), chỉ một từ chưa từng xuất hiện có P = 0 sẽ kéo toàn bộ tích xác suất về 0.',
  },
  act2: {
    badge: 'Kiểm tra Phần 2: Perceptron và Softmax',
    question:
      'Trong Binary Perceptron, khi dự đoán đúng (y = y*) trọng số w thay đổi ra sao, và vì sao hồi quy Logistic/Softmax được ưa chuộng hơn?',
    options: [
      'A. Cộng thêm f(x) vào w; Softmax giúp tính toán nhanh hơn trên CPU.',
      'B. Trọng số w giữ nguyên (chỉ cập nhật khi sai); Logistic/Softmax trả về phân phối xác suất mượt mà thay vì nhãn cứng +1/-1.',
      'C. Trừ đi f(x) khỏi w; Softmax giải được bài toán XOR chỉ với một lớp tuyến tính.',
    ],
    correct: 1,
    explain:
      'Perceptron chỉ cập nhật khi dự đoán sai theo quy tắc w = w + y*·f(x). Hồi quy Logistic và Softmax chuyển điểm số tuyến tính thành xác suất P(y | x) liên tục để tối ưu hóa bằng MLE.',
  },
  act3: {
    badge: 'Kiểm tra Phần 3: Tính phi tuyến và Lan truyền ngược',
    question:
      'Điều gì xảy ra nếu xếp 10 tầng mạng nơ-ron mà không dùng hàm kích hoạt phi tuyến (như ReLU hay Tanh), và Lan truyền ngược dựa trên quy tắc nào?',
    options: [
      'A. Mạng vẫn tách được XOR nhưng chậm hơn; Lan truyền ngược dùng định lý Bayes.',
      'B. Toàn bộ 10 tầng gộp lại vẫn chỉ là một phép biến đổi tuyến tính duy nhất (không tách được XOR); Lan truyền ngược dùng quy tắc dây chuyền (Chain Rule).',
      'C. Trọng số tự động bằng 0; Lan truyền ngược chỉ cần chạy lượt truyền xuôi.',
    ],
    correct: 1,
    explain:
      'Tích các phép biến đổi tuyến tính vẫn là một phép biến đổi tuyến tính nên thiếu hàm kích hoạt phi tuyến mạng không thể giải XOR. Lan truyền ngược áp dụng quy tắc dây chuyền để tính ∂L/∂w từ lớp cuối về lớp đầu.',
  },
}

const selected = ref<number | null>(null)
const quiz = computed(() => QUIZZES[props.quizId])

function choose(idx: number) {
  selected.value = idx
}

function resetQuiz() {
  selected.value = null
}
</script>

<template>
  <div class="quiz-card">
    <div class="quiz-top">
      <span class="quiz-badge">{{ quiz.badge }}</span>
      <div class="quiz-top-right">
        <span
          v-if="selected !== null"
          class="quiz-status"
          :class="selected === quiz.correct ? 'ok' : 'bad'"
        >
          {{ selected === quiz.correct ? 'Chính xác' : 'Chưa đúng' }}
        </span>
        <button
          v-if="selected !== null"
          type="button"
          class="quiz-reset"
          @click.stop="resetQuiz"
          @keydown.stop
        >
          Chọn lại
        </button>
      </div>
    </div>

    <div class="quiz-question">{{ quiz.question }}</div>

    <div class="quiz-options">
      <button
        v-for="(opt, idx) in quiz.options"
        :key="idx"
        type="button"
        class="quiz-opt"
        :class="{
          correct: selected !== null && idx === quiz.correct,
          wrong: selected === idx && idx !== quiz.correct,
        }"
        @click.stop="choose(idx)"
        @keydown.stop
      >
        {{ opt }}
      </button>
    </div>

    <div v-if="selected !== null" class="quiz-explain" aria-live="polite">
      {{ quiz.explain }}
    </div>
  </div>
</template>

<style scoped>
.quiz-card {
  background: #f5f2e8;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 430px;
  overflow: hidden;
  color: #161d3f;
}

.quiz-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.quiz-badge {
  color: #1f2be0;
  border-bottom: 1px solid rgba(31, 43, 224, 0.35);
  padding-bottom: 2px;
  font-size: 12.5px;
  font-weight: 600;
}

.quiz-top-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.quiz-status {
  font-size: 12.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 0;
}

.quiz-status.ok {
  background: #1f2be0;
  color: #f5f2e8;
}

.quiz-status.bad {
  background: #c23b22;
  color: #f5f2e8;
}

.quiz-reset {
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
  padding: 3px 8px;
  font-size: 12px;
  cursor: pointer;
}

.quiz-question {
  font-size: 14.5px;
  font-weight: 600;
  color: #161d3f;
  line-height: 1.45;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.quiz-opt {
  text-align: left;
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 9px 12px;
  font-size: 13px;
  line-height: 1.4;
  cursor: pointer;
}

.quiz-opt:hover {
  border-color: #1f2be0;
}

.quiz-opt.correct {
  background: #1f2be0;
  border-color: #1f2be0;
  color: #f5f2e8;
}

.quiz-opt.wrong {
  background: #c23b22;
  border-color: #c23b22;
  color: #f5f2e8;
}

.quiz-explain {
  background: #ebe6d6;
  border-left: 2px solid #1f2be0;
  border-radius: 0;
  padding: 8px 11px;
  font-size: 12.5px;
  color: #161d3f;
  line-height: 1.45;
}

button:focus-visible {
  outline: 2px solid #1f2be0;
  outline-offset: 2px;
}
</style>
