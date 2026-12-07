<script setup lang="ts">
import { ref, computed } from 'vue'

const D1_TRAIN_SPAM: Record<string, number> = {
  free: 12,
  trúng: 10,
  thuong: 9,
  voucher: 8,
  ngay: 7,
  chuc: 6,
  mung: 6,
  freeship: 0,
  hcmus: 0,
  deadline: 1,
  lecture: 0,
  hoc: 1,
  bai: 1,
  tap: 1,
  thay: 0,
}

const D1_TRAIN_HAM: Record<string, number> = {
  free: 1,
  trúng: 0,
  thuong: 0,
  voucher: 1,
  ngay: 3,
  chuc: 2,
  mung: 2,
  freeship: 1,
  hcmus: 10,
  deadline: 9,
  lecture: 8,
  hoc: 9,
  bai: 8,
  tap: 8,
  thay: 7,
}

const D1_VOCAB_SIZE = 20
const D1_TOTAL_SPAM = Object.values(D1_TRAIN_SPAM).reduce((a, b) => a + b, 0)
const D1_TOTAL_HAM = Object.values(D1_TRAIN_HAM).reduce((a, b) => a + b, 0)

const emailText = ref('Chuc mung ban trung thuong free voucher tai hcmus ngay')
const k = ref(1.0)

function setPreset(type: 'spam' | 'ham' | 'clean') {
  if (type === 'spam') {
    emailText.value = 'Chuc mung ban trung thuong free voucher tai hcmus ngay'
  } else if (type === 'ham') {
    emailText.value = 'Thay oi deadline bai tap hcmus hom nay co freeship khong'
  } else {
    emailText.value = 'Chuc mung trung thuong free voucher ngay'
  }
}

function setTrapZero() {
  k.value = 0
}

const analysis = computed(() => {
  const words = emailText.value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)

  const uniqueWords = [...new Set(words)].slice(0, 8)
  let prodSpam = 0.5
  let prodHam = 0.5
  const zeroTrapWords: string[] = []

  const rows = uniqueWords.map((w) => {
    const cs = D1_TRAIN_SPAM[w] ?? 0
    const ch = D1_TRAIN_HAM[w] ?? 0
    const ps = (cs + k.value) / (D1_TOTAL_SPAM + k.value * D1_VOCAB_SIZE)
    const ph = (ch + k.value) / (D1_TOTAL_HAM + k.value * D1_VOCAB_SIZE)
    prodSpam *= ps
    prodHam *= ph
    if (k.value === 0 && (cs === 0 || ch === 0)) {
      zeroTrapWords.push(w)
    }
    return { word: w, cs, ps, ch, ph }
  })

  const denom = prodSpam + prodHam
  let pSpamText = '0.0000'
  let pHamText = '0.0000'
  let verdict = '💥 SẬP (0/0)'
  let verdictClass = 'rose'

  if (denom > 0) {
    const postSpam = prodSpam / denom
    const postHam = prodHam / denom
    pSpamText = `${(postSpam * 100).toFixed(2)}%`
    pHamText = `${(postHam * 100).toFixed(2)}%`
    if (postSpam >= postHam) {
      verdict = '🚨 SPAM'
      verdictClass = 'rose'
    } else {
      verdict = '✅ HAM'
      verdictClass = 'emerald'
    }
  }

  return {
    rows,
    zeroTrapWords,
    pSpamText,
    pHamText,
    verdict,
    verdictClass,
    isTrap: k.value === 0 && zeroTrapWords.length > 0,
  }
})
</script>

<template>
  <div class="nb-demo">
    <div class="nb-left">
      <div class="nb-header-row">
        <label for="nb-email-input" class="nb-label">1. Nhập hoặc chọn Email mẫu:</label>
        <div class="nb-btn-row">
          <button type="button" class="nb-btn" @click.stop="setPreset('spam')" @keydown.stop>
            Spam + "hcmus"
          </button>
          <button type="button" class="nb-btn" @click.stop="setPreset('ham')" @keydown.stop>
            Ham + "freeship"
          </button>
          <button type="button" class="nb-btn" @click.stop="setPreset('clean')" @keydown.stop>
            Spam thuần
          </button>
        </div>
      </div>

      <textarea
        id="nb-email-input"
        v-model="emailText"
        class="nb-textarea"
        rows="2"
        aria-label="Nội dung email kiểm tra Naive Bayes"
        @click.stop
        @keydown.stop
      />

      <div class="nb-slider-box">
        <div class="nb-slider-head">
          <label for="nb-k-slider" class="nb-label-cyan">
            2. Laplace Smoothing <code>k</code> = <span class="tabular">{{ k.toFixed(1) }}</span>
          </label>
          <button
            type="button"
            class="nb-btn nb-btn-danger"
            aria-label="Đặt k bằng 0 để xem bẫy MLE"
            @click.stop="setTrapZero"
            @keydown.stop
          >
            ⚠️ Đặt k = 0 (Bẫy MLE!)
          </button>
        </div>
        <input
          id="nb-k-slider"
          v-model.number="k"
          type="range"
          min="0"
          max="5"
          step="0.5"
          class="nb-range"
          aria-label="Hệ số làm mượt Laplace k từ 0 đến 5"
          @click.stop
          @keydown.stop
        />
      </div>

      <div class="nb-metrics">
        <div class="nb-metric">
          <span class="nb-metric-lbl">P(spam | email)</span>
          <strong class="nb-metric-val tabular rose">{{ analysis.pSpamText }}</strong>
        </div>
        <div class="nb-metric">
          <span class="nb-metric-lbl">P(ham | email)</span>
          <strong class="nb-metric-val tabular emerald">{{ analysis.pHamText }}</strong>
        </div>
        <div class="nb-metric">
          <span class="nb-metric-lbl">Kết luận</span>
          <strong class="nb-metric-val" :class="analysis.verdictClass">{{ analysis.verdict }}</strong>
        </div>
      </div>

      <div v-if="analysis.isTrap" class="nb-trap-alert" role="alert">
        ⚠️ <strong>Bẫy Xác Suất 0 (k = 0)!</strong> Từ
        <code>{{ analysis.zeroTrapWords.join(', ') }}</code> có P = 0.0000, kéo cả tích về 0! Tăng
        <code>k ≥ 0.5</code> để giải cứu.
      </div>
    </div>

    <div class="nb-right">
      <div class="nb-table-title">Xác suất từng từ: P(w | Y) = (c(w, Y) + k) / (N_Y + k·|V|)</div>
      <div class="nb-table-wrap">
        <table class="nb-table">
          <thead>
            <tr>
              <th>Từ w</th>
              <th>c(S)</th>
              <th>P(w|Spam)</th>
              <th>c(H)</th>
              <th>P(w|Ham)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="analysis.rows.length === 0">
              <td colspan="5" class="nb-empty">Hãy nhập vài từ vào ô email...</td>
            </tr>
            <tr v-for="row in analysis.rows" :key="row.word">
              <td>
                <code>{{ row.word }}</code>
              </td>
              <td class="tabular">{{ row.cs }}</td>
              <td>
                <div class="bar-cell">
                  <span class="tabular" :class="row.ps === 0 ? 'rose bold' : 'cyan-text'">
                    {{ row.ps.toFixed(4) }}
                  </span>
                  <div class="bar-track">
                    <div
                      class="bar-fill spam-fill"
                      :style="{ width: `${Math.min(100, row.ps * 600)}%` }"
                    />
                  </div>
                </div>
              </td>
              <td class="tabular">{{ row.ch }}</td>
              <td>
                <div class="bar-cell">
                  <span class="tabular" :class="row.ph === 0 ? 'rose bold' : 'emerald'">
                    {{ row.ph.toFixed(4) }}
                  </span>
                  <div class="bar-track">
                    <div
                      class="bar-fill ham-fill"
                      :style="{ width: `${Math.min(100, row.ph * 600)}%` }"
                    />
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nb-demo {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 12px;
  max-height: 390px;
  overflow: hidden;
  font-size: 12.5px;
  color: #e2e8f0;
}

.nb-left,
.nb-right {
  background: #0e1b2e;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 10px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 386px;
}

.nb-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.nb-label {
  color: #fdb515;
  font-weight: 700;
  font-size: 12.5px;
}

.nb-label-cyan {
  color: #38bdf8;
  font-weight: 700;
  font-size: 12.5px;
}

.nb-btn-row {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}

.nb-btn {
  background: #172a46;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}

.nb-btn:hover {
  border-color: #fdb515;
  background: #1e375b;
}

.nb-btn-danger {
  background: rgba(251, 113, 133, 0.16);
  border-color: rgba(251, 113, 133, 0.55);
  color: #fda4af;
}

.nb-btn-danger:hover {
  background: rgba(251, 113, 133, 0.28);
  border-color: #fb7185;
}

.nb-textarea {
  width: 100%;
  background: #070d19;
  color: #f8fafc;
  border: 1px solid rgba(56, 189, 248, 0.35);
  border-radius: 7px;
  padding: 6px 8px;
  font-size: 12.5px;
  line-height: 1.35;
  resize: none;
  font-family: inherit;
}

.nb-slider-box {
  background: rgba(7, 13, 25, 0.65);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 8px;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.nb-slider-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.nb-range {
  width: 100%;
  accent-color: #fdb515;
  cursor: pointer;
}

.nb-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.nb-metric {
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nb-metric-lbl {
  font-size: 12px;
  color: #94a3b8;
}

.nb-metric-val {
  font-size: 14px;
}

.nb-trap-alert {
  background: rgba(251, 113, 133, 0.14);
  border: 1px solid rgba(251, 113, 133, 0.5);
  color: #fecdd3;
  border-radius: 7px;
  padding: 6px 8px;
  font-size: 12px;
  line-height: 1.35;
}

.nb-table-title {
  color: #fdb515;
  font-weight: 700;
  font-size: 12.5px;
}

.nb-table-wrap {
  overflow-y: auto;
  max-height: 325px;
}

.nb-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.nb-table th {
  text-align: left;
  color: #94a3b8;
  font-weight: 600;
  padding: 4px 5px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.22);
}

.nb-table td {
  padding: 5px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  vertical-align: middle;
}

.nb-empty {
  text-align: center;
  color: #94a3b8;
  padding: 16px;
}

.bar-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.bar-track {
  width: 100%;
  height: 4px;
  background: rgba(148, 163, 184, 0.18);
  border-radius: 999px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 999px;
}

.spam-fill {
  background: #fb7185;
}

.ham-fill {
  background: #34d399;
}

.tabular {
  font-variant-numeric: tabular-nums;
}

.rose {
  color: #fb7185;
}

.emerald {
  color: #34d399;
}

.cyan-text {
  color: #38bdf8;
}

.bold {
  font-weight: 800;
}

button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 2px solid #fdb515;
  outline-offset: 2px;
}
</style>
