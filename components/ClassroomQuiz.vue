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
    badge: 'Quiz Hồi 1 • Naïve Bayes & Laplace',
    question:
      "Tại sao Naïve Bayes được gọi là 'Ngây Thơ', và k = 0 trong Laplace Smoothing gây ra thảm họa gì?",
    options: [
      'A. Giả sử mọi từ/đặc trưng độc lập có điều kiện theo nhãn Y; k=0 khiến 1 từ lạ làm tích xác suất sập về 0.0000.',
      'B. Giả sử mọi từ đều có xác suất bằng nhau; k=0 làm mô hình chạy chậm hơn.',
      'C. Chỉ dùng được cho bài toán hồi quy; k=0 gây tràn số thực.',
    ],
    correct: 0,
    explain:
      'Naïve Bayes giả định các đặc trưng độc lập có điều kiện khi biết Y: P(F₁..Fₙ|Y) = Π P(Fᵢ|Y), nên với k=0 (MLE) chỉ 1 từ lạ có P=0 sẽ kéo cả tích xác suất về 0!',
  },
  act2: {
    badge: 'Quiz Hồi 2 • Perceptron & Softmax',
    question:
      'Trong Binary Perceptron, khi đoán ĐÚNG (y = y*) trọng số w thay đổi thế nào, và tại sao Softmax/Logistic tốt hơn?',
    options: [
      'A. w cộng thêm f(x); Softmax giúp chạy nhanh hơn trên CPU.',
      'B. w KHÔNG đổi (Mistake-driven); Logistic/Softmax cho ra xác suất tin cậy mượt mà thay vì +1/-1 cứng nhắc.',
      'C. w bị trừ đi f(x); Softmax giải được bài toán XOR chỉ với 1 lớp.',
    ],
    correct: 1,
    explain:
      'Perceptron chỉ cập nhật khi sai (w ← w + y*·f(x)), còn Logistic/Softmax biến điểm số tuyến tính thành phân phối xác suất P(y|x) mượt mà tối ưu bằng MLE!',
  },
  act3: {
    badge: 'Quiz Hồi 3 • Phi Tuyến & Backprop',
    question:
      'Điều gì xảy ra nếu xếp 10 tầng Neural Network mà KHÔNG dùng hàm kích hoạt phi tuyến (ReLU/Tanh), và Backprop dựa vào quy tắc nào?',
    options: [
      'A. Mạng vẫn học được XOR nhưng chậm hơn; Backprop dùng quy tắc Bayes.',
      'B. Cả 10 tầng sụp về 1 phép biến đổi tuyến tính duy nhất (thua XOR); Backprop dùng Chain Rule truyền đạo hàm ngược.',
      'C. Trọng số tự động bằng 0; Backprop chỉ cần chạy Forward pass.',
    ],
    correct: 1,
    explain:
      'Tích các phép biến đổi tuyến tính vẫn là tuyến tính nên thiếu phi tuyến mạng không thể giải XOR; còn Backprop dùng Chain Rule tính ∂L/∂w từ cuối về đầu!',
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
          {{ selected === quiz.correct ? '✅ Chính xác!' : '❌ Chưa đúng' }}
        </span>
        <button
          v-if="selected !== null"
          type="button"
          class="quiz-reset"
          @click.stop="resetQuiz"
          @keydown.stop
        >
          ↺ Chọn lại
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
  background: #0e1b2e;
  border: 1px solid rgba(253, 181, 21, 0.35);
  border-radius: 12px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 390px;
  overflow: hidden;
  color: #e2e8f0;
}

.quiz-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.quiz-badge {
  background: rgba(253, 181, 21, 0.16);
  color: #fdb515;
  border: 1px solid rgba(253, 181, 21, 0.45);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 700;
}

.quiz-top-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.quiz-status {
  font-size: 12.5px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
}

.quiz-status.ok {
  background: rgba(52, 211, 153, 0.2);
  color: #6ee7b7;
}

.quiz-status.bad {
  background: rgba(251, 113, 133, 0.2);
  color: #fda4af;
}

.quiz-reset {
  background: #172a46;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 12px;
  cursor: pointer;
}

.quiz-question {
  font-size: 14.5px;
  font-weight: 700;
  color: #f8fafc;
  line-height: 1.4;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.quiz-opt {
  text-align: left;
  background: #070d19;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.28);
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 13px;
  line-height: 1.35;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}

.quiz-opt:hover {
  border-color: #fdb515;
  background: #11223a;
}

.quiz-opt.correct {
  background: rgba(52, 211, 153, 0.18);
  border-color: #34d399;
  color: #ecfdf5;
}

.quiz-opt.wrong {
  background: rgba(251, 113, 133, 0.18);
  border-color: #fb7185;
  color: #fff1f2;
}

.quiz-explain {
  background: rgba(56, 189, 248, 0.12);
  border-left: 3px solid #38bdf8;
  border-radius: 6px;
  padding: 8px 11px;
  font-size: 12.5px;
  color: #e0f2fe;
  line-height: 1.4;
}

button:focus-visible {
  outline: 2px solid #fdb515;
  outline-offset: 2px;
}
</style>
