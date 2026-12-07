<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

type ActivationType = 'tanh' | 'relu' | 'sigmoid' | 'linear'

const SIZE = 195
const XOR_DATA = [
  { x: [0, 0], y: 0 },
  { x: [1, 1], y: 0 },
  { x: [0, 1], y: 1 },
  { x: [1, 0], y: 1 },
]

const xorCanvasRef = ref<HTMLCanvasElement | null>(null)
const hidCanvasRef = ref<HTMLCanvasElement | null>(null)

const act = ref<ActivationType>('tanh')
const epochs = ref(0)
const lossVal = ref('0.000')
const accVal = ref('50%')

let W1: number[][] = [
  [1.4, -1.3],
  [-1.3, 1.4],
]
let b1: number[] = [-0.2, -0.2]
let W2: number[] = [1.2, 1.2]
let b2 = -0.3

const actOptions: { id: ActivationType; label: string; danger?: boolean }[] = [
  { id: 'tanh', label: 'Tanh' },
  { id: 'relu', label: 'ReLU' },
  { id: 'sigmoid', label: 'Sigmoid' },
  { id: 'linear', label: '⚠️ Tuyến tính', danger: true },
]

const hintText = computed(() => {
  if (act.value === 'linear') {
    return '⚠️ Đã tắt Activation (Tuyến tính)! Hai tầng tuyến tính gộp lại vẫn chỉ là 1 đường thẳng — không thể tách XOR!'
  }
  return `Đang dùng hàm kích hoạt ${act.value.toUpperCase()}: bấm Train 50 hoặc 250 Epochs để bẻ cong ranh giới giải XOR!`
})

function actFn(z: number): number {
  if (act.value === 'relu') return Math.max(0, z)
  if (act.value === 'sigmoid') return 1 / (1 + Math.exp(-z))
  if (act.value === 'tanh') return Math.tanh(z)
  return z
}

function actDeriv(z: number, a: number): number {
  if (act.value === 'relu') return z > 0 ? 1 : 0
  if (act.value === 'sigmoid') return a * (1 - a)
  if (act.value === 'tanh') return 1 - a * a
  return 1
}

function sig(z: number): number {
  return 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))))
}

function forward(x: number[]) {
  const z1 = [
    W1[0][0] * x[0] + W1[0][1] * x[1] + b1[0],
    W1[1][0] * x[0] + W1[1][1] * x[1] + b1[1],
  ]
  const h = [actFn(z1[0]), actFn(z1[1])]
  const z2 = W2[0] * h[0] + W2[1] * h[1] + b2
  return { z1, h, yHat: sig(z2) }
}

function drawAll() {
  let loss = 0
  let ok = 0
  for (const pt of XOR_DATA) {
    const p = Math.min(1 - 1e-6, Math.max(1e-6, forward(pt.x).yHat))
    loss += -(pt.y * Math.log(p) + (1 - pt.y) * Math.log(1 - p))
    if ((p >= 0.5 ? 1 : 0) === pt.y) ok++
  }
  lossVal.value = (loss / 4).toFixed(3)
  accVal.value = `${Math.round((ok / 4) * 100)}%`

  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  // Input canvas
  const xc = xorCanvasRef.value
  if (xc) {
    const xctx = xc.getContext('2d')
    if (xctx) {
      if (xc.width !== SIZE * dpr || xc.height !== SIZE * dpr) {
        xc.width = SIZE * dpr
        xc.height = SIZE * dpr
      }
      xctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      xctx.clearRect(0, 0, SIZE, SIZE)

      const cell = 7
      for (let px = 0; px < SIZE; px += cell) {
        for (let py = 0; py < SIZE; py += cell) {
          const x1 = -0.3 + (px / SIZE) * 1.6
          const x2 = 1.3 - (py / SIZE) * 1.6
          const p = forward([x1, x2]).yHat
          xctx.fillStyle =
            p >= 0.5
              ? `rgba(56, 189, 248, ${0.15 + 0.55 * (p - 0.5) * 2})`
              : `rgba(251, 113, 133, ${0.15 + 0.55 * (0.5 - p) * 2})`
          xctx.fillRect(px, py, cell, cell)
        }
      }

      XOR_DATA.forEach((pt) => {
        const px = ((pt.x[0] + 0.3) / 1.6) * SIZE
        const py = ((1.3 - pt.x[1]) / 1.6) * SIZE
        xctx.beginPath()
        xctx.arc(px, py, 8, 0, Math.PI * 2)
        xctx.fillStyle = pt.y === 1 ? '#38bdf8' : '#fb7185'
        xctx.fill()
        xctx.strokeStyle = '#ffffff'
        xctx.lineWidth = 2
        xctx.stroke()
      })
    }
  }

  // Hidden canvas
  const hc = hidCanvasRef.value
  if (hc) {
    const hctx = hc.getContext('2d')
    if (hctx) {
      if (hc.width !== SIZE * dpr || hc.height !== SIZE * dpr) {
        hc.width = SIZE * dpr
        hc.height = SIZE * dpr
      }
      hctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      hctx.clearRect(0, 0, SIZE, SIZE)

      hctx.strokeStyle = 'rgba(148, 163, 184, 0.25)'
      hctx.lineWidth = 1
      hctx.beginPath()
      hctx.moveTo(0, SIZE / 2)
      hctx.lineTo(SIZE, SIZE / 2)
      hctx.stroke()
      hctx.beginPath()
      hctx.moveTo(SIZE / 2, 0)
      hctx.lineTo(SIZE / 2, SIZE)
      hctx.stroke()

      XOR_DATA.forEach((pt) => {
        const { h } = forward(pt.x)
        const hx = Math.max(12, Math.min(SIZE - 12, ((h[0] + 1.5) / 3) * SIZE))
        const hy = Math.max(12, Math.min(SIZE - 12, ((1.5 - h[1]) / 3) * SIZE))
        hctx.beginPath()
        hctx.arc(hx, hy, 8, 0, Math.PI * 2)
        hctx.fillStyle = pt.y === 1 ? '#38bdf8' : '#fb7185'
        hctx.fill()
        hctx.strokeStyle = '#ffffff'
        hctx.lineWidth = 2
        hctx.stroke()
      })
    }
  }
}

function initNet() {
  epochs.value = 0
  W1 = [
    [1.4, -1.3],
    [-1.3, 1.4],
  ]
  b1 = [-0.2, -0.2]
  W2 = [1.2, 1.2]
  b2 = -0.3
  drawAll()
}

function selectActivation(next: ActivationType) {
  act.value = next
  drawAll()
}

function trainEpochs(n: number) {
  const lr = act.value === 'relu' ? 0.15 : 0.25
  for (let e = 0; e < n; e++) {
    for (const pt of XOR_DATA) {
      const { z1, h, yHat } = forward(pt.x)
      const dz2 = yHat - pt.y
      for (let j = 0; j < 2; j++) {
        const dh = dz2 * W2[j]
        const dz1 = dh * actDeriv(z1[j], h[j])
        W2[j] -= lr * dz2 * h[j]
        W1[j][0] -= lr * dz1 * pt.x[0]
        W1[j][1] -= lr * dz1 * pt.x[1]
        b1[j] -= lr * dz1
      }
      b2 -= lr * dz2
    }
    epochs.value++
  }
  drawAll()
}

onMounted(() => {
  initNet()
})
</script>

<template>
  <div class="xor-demo">
    <div class="xor-top">
      <div class="xor-group">
        <span class="xor-lbl">Activation:</span>
        <button
          v-for="opt in actOptions"
          :key="opt.id"
          type="button"
          class="xor-btn"
          :class="{ active: act === opt.id, danger: opt.danger }"
          @click.stop="selectActivation(opt.id)"
          @keydown.stop
        >
          {{ opt.label }}
        </button>
      </div>
      <div class="xor-group">
        <button type="button" class="xor-btn primary" @click.stop="trainEpochs(50)" @keydown.stop>
          ⚡ Train 50
        </button>
        <button type="button" class="xor-btn gold-btn" @click.stop="trainEpochs(250)" @keydown.stop>
          ⚡ Train 250
        </button>
        <button type="button" class="xor-btn" @click.stop="initNet" @keydown.stop>
          ↺ Reset
        </button>
      </div>
    </div>

    <div class="xor-body">
      <div class="xor-canvases">
        <div class="xor-canvas-card">
          <div class="xor-canvas-title">Không gian Input (x₁, x₂)</div>
          <canvas
            ref="xorCanvasRef"
            class="xor-canvas"
            aria-label="Ranh giới quyết định XOR trong không gian Input"
          />
        </div>
        <div class="xor-canvas-card">
          <div class="xor-canvas-title">Không gian Ẩn Hidden (h₁, h₂)</div>
          <canvas
            ref="hidCanvasRef"
            class="xor-canvas"
            aria-label="Biểu diễn các điểm XOR sau lớp ẩn"
          />
        </div>
      </div>

      <div class="xor-side">
        <div class="xor-badges">
          <div class="xor-badge">
            <span>Epoch</span>
            <strong class="tabular gold">{{ epochs }}</strong>
          </div>
          <div class="xor-badge">
            <span>Loss</span>
            <strong class="tabular rose">{{ lossVal }}</strong>
          </div>
          <div class="xor-badge">
            <span>Accuracy</span>
            <strong class="tabular emerald">{{ accVal }}</strong>
          </div>
        </div>

        <div class="xor-hint" :class="{ warn: act === 'linear' }">
          {{ hintText }}
        </div>

        <div class="xor-note">
          Quan sát bên <strong>Hidden (h₁, h₂)</strong>: tầng ẩn phi tuyến bẻ cong 4 điểm XOR thành phân tách tuyến tính được!
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.xor-demo {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 390px;
  overflow: hidden;
  color: #e2e8f0;
  font-size: 12.5px;
}

.xor-top {
  background: #0e1b2e;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 10px;
  padding: 8px 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.xor-group {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.xor-lbl {
  color: #fdb515;
  font-weight: 700;
  font-size: 12.5px;
}

.xor-btn {
  background: #172a46;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 6px;
  padding: 5px 9px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.xor-btn:hover {
  border-color: #fdb515;
}

.xor-btn.active {
  background: rgba(56, 189, 248, 0.2);
  border-color: #38bdf8;
  color: #e0f2fe;
}

.xor-btn.danger.active {
  background: rgba(251, 113, 133, 0.22);
  border-color: #fb7185;
  color: #fecdd3;
}

.xor-btn.primary {
  background: rgba(52, 211, 153, 0.2);
  border-color: #34d399;
  color: #a7f3d0;
}

.xor-btn.gold-btn {
  background: rgba(253, 181, 21, 0.18);
  border-color: #fdb515;
  color: #fde68a;
}

.xor-body {
  display: grid;
  grid-template-columns: 446px 1fr;
  gap: 12px;
  align-items: stretch;
}

.xor-canvases {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.xor-canvas-card {
  background: #0e1b2e;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 10px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.xor-canvas-title {
  font-size: 12px;
  font-weight: 700;
  color: #cbd5e1;
}

.xor-canvas {
  width: 195px;
  height: 195px;
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 8px;
}

.xor-side {
  background: #0e1b2e;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 10px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.xor-badges {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.xor-badge {
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  padding: 7px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  color: #94a3b8;
}

.xor-badge strong {
  font-size: 14px;
}

.xor-hint {
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.35);
  border-radius: 8px;
  padding: 9px 10px;
  font-size: 12.5px;
  line-height: 1.4;
}

.xor-hint.warn {
  background: rgba(251, 113, 133, 0.16);
  border-color: rgba(251, 113, 133, 0.55);
  color: #fecdd3;
}

.xor-note {
  background: #070d19;
  border-left: 3px solid #fdb515;
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.4;
}

.tabular {
  font-variant-numeric: tabular-nums;
}

.gold {
  color: #fdb515;
}

.rose {
  color: #fb7185;
}

.emerald {
  color: #34d399;
}

button:focus-visible {
  outline: 2px solid #fdb515;
  outline-offset: 2px;
}
</style>
