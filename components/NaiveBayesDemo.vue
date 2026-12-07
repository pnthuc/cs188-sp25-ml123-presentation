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
  let verdict = 'Không xác định (0/0)'
  let verdictClass = 'vermilion'

  if (denom > 0) {
    const postSpam = prodSpam / denom
    const postHam = prodHam / denom
    pSpamText = `${(postSpam * 100).toFixed(2)}%`
    pHamText = `${(postHam * 100).toFixed(2)}%`
    if (postSpam >= postHam) {
      verdict = 'Thư rác (Spam)'
      verdictClass = 'vermilion'
    } else {
      verdict = 'Thư thường (Ham)'
      verdictClass = 'cobalt'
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
        <label for="nb-email-input" class="nb-label">1. Nội dung thư kiểm tra</label>
        <div class="nb-btn-row">
          <button type="button" class="nb-btn" @click.stop="setPreset('spam')" @keydown.stop>
            Thư rác + "hcmus"
          </button>
          <button type="button" class="nb-btn" @click.stop="setPreset('ham')" @keydown.stop>
            Thư thường + "freeship"
          </button>
          <button type="button" class="nb-btn" @click.stop="setPreset('clean')" @keydown.stop>
            Thư rác thuần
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
          <label for="nb-k-slider" class="nb-label">
            2. Hệ số làm trơn Laplace k = <span class="mono">{{ k.toFixed(1) }}</span>
          </label>
          <button
            type="button"
            class="nb-btn nb-btn-vermilion"
            aria-label="Đặt k bằng 0 để xem ước lượng MLE thuần túy"
            @click.stop="setTrapZero"
            @keydown.stop
          >
            Đặt k = 0 (MLE)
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
          aria-label="Hệ số làm trơn Laplace k từ 0 đến 5"
          @click.stop
          @keydown.stop
        />
      </div>

      <div class="nb-metrics">
        <div class="nb-metric">
          <span class="nb-metric-lbl">P(spam | email)</span>
          <span class="nb-metric-val mono vermilion">{{ analysis.pSpamText }}</span>
        </div>
        <div class="nb-metric">
          <span class="nb-metric-lbl">P(ham | email)</span>
          <span class="nb-metric-val mono cobalt">{{ analysis.pHamText }}</span>
        </div>
        <div class="nb-metric">
          <span class="nb-metric-lbl">Phân loại</span>
          <span class="nb-metric-val" :class="analysis.verdictClass">{{ analysis.verdict }}</span>
        </div>
      </div>

      <div v-if="analysis.isTrap" class="nb-trap-alert" role="alert">
        Xác suất bằng 0 tại k = 0: từ
        <span class="mono">{{ analysis.zeroTrapWords.join(', ') }}</span> có P = 0.0000, làm toàn bộ tích xác suất triệt tiêu về 0. Hãy tăng k lên 0.5 trở lên.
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
              <th>P(w | Spam)</th>
              <th>c(H)</th>
              <th>P(w | Ham)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="analysis.rows.length === 0">
              <td colspan="5" class="nb-empty">Nhập một vài từ vào ô nội dung thư.</td>
            </tr>
            <tr v-for="row in analysis.rows" :key="row.word">
              <td class="mono">{{ row.word }}</td>
              <td class="mono">{{ row.cs }}</td>
              <td>
                <div class="bar-cell">
                  <span class="mono" :class="row.ps === 0 ? 'vermilion' : 'ink'">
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
              <td class="mono">{{ row.ch }}</td>
              <td>
                <div class="bar-cell">
                  <span class="mono" :class="row.ph === 0 ? 'vermilion' : 'cobalt'">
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
  gap: 14px;
  max-height: 430px;
  overflow: hidden;
  font-size: 13px;
  color: #161d3f;
}

.nb-left,
.nb-right {
  background: #f5f2e8;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 426px;
}

.nb-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.nb-label {
  color: #1f2be0;
  font-weight: 600;
  font-size: 13px;
}

.nb-btn-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.nb-btn {
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.nb-btn:hover {
  border-color: #1f2be0;
  color: #1f2be0;
}

.nb-btn-vermilion {
  border-color: #c23b22;
  color: #c23b22;
}

.nb-textarea {
  width: 100%;
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.28);
  border-radius: 0;
  padding: 7px 9px;
  font-size: 13px;
  line-height: 1.4;
  resize: none;
  font-family: inherit;
}

.nb-slider-box {
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.16);
  border-radius: 0;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nb-slider-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.nb-range {
  width: 100%;
  accent-color: #1f2be0;
  cursor: pointer;
}

.nb-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.nb-metric {
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.16);
  border-radius: 0;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nb-metric-lbl {
  font-size: 12px;
  color: #5b627d;
}

.nb-metric-val {
  font-size: 14px;
  font-weight: 600;
}

.nb-trap-alert {
  background: #ebe6d6;
  border-left: 2px solid #c23b22;
  color: #161d3f;
  border-radius: 0;
  padding: 7px 9px;
  font-size: 12px;
  line-height: 1.4;
}

.nb-table-title {
  color: #1f2be0;
  font-weight: 600;
  font-size: 13px;
}

.nb-table-wrap {
  overflow-y: auto;
  max-height: 360px;
}

.nb-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
}

.nb-table th {
  text-align: left;
  color: #5b627d;
  font-weight: 600;
  padding: 5px 6px;
  border-bottom: 1px solid #1f2be0;
}

.nb-table td {
  padding: 5px 6px;
  border-bottom: 1px solid rgba(31, 43, 224, 0.16);
  vertical-align: middle;
}

.nb-empty {
  text-align: center;
  color: #5b627d;
  padding: 16px;
}

.bar-cell {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bar-track {
  width: 100%;
  height: 4px;
  background: rgba(31, 43, 224, 0.12);
  border-radius: 0;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 0;
}

.spam-fill {
  background: #c23b22;
}

.ham-fill {
  background: #1f2be0;
}

.mono {
  font-family: 'IBM Plex Mono', monospace;
  font-variant-numeric: tabular-nums;
}

.cobalt {
  color: #1f2be0;
}

.vermilion {
  color: #c23b22;
}

.ink {
  color: #161d3f;
}

button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 2px solid #1f2be0;
  outline-offset: 2px;
}
</style>
