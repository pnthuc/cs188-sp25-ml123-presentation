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

const actOptions: { id: ActivationType; label: string; vermilion?: boolean }[] = [
  { id: 'tanh', label: 'Tanh' },
  { id: 'relu', label: 'ReLU' },
  { id: 'sigmoid', label: 'Sigmoid' },
  { id: 'linear', label: 'Tuyến tính (không kích hoạt)', vermilion: true },
]

const hintText = computed(() => {
  if (act.value === 'linear') {
    return 'Đã tắt hàm kích hoạt phi tuyến. Hai tầng tuyến tính gộp lại vẫn chỉ tạo ra một đường thẳng nên không thể tách mẫu XOR.'
  }
  return `Đang dùng hàm kích hoạt ${act.value.toUpperCase()}. Chọn Luyện 50 vòng hoặc 250 vòng để quan sát ranh giới phi tuyến.`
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
      xctx.fillStyle = '#EBE6D6'
      xctx.fillRect(0, 0, SIZE, SIZE)

      const cell = 7
      for (let px = 0; px < SIZE; px += cell) {
        for (let py = 0; py < SIZE; py += cell) {
          const x1 = -0.3 + (px / SIZE) * 1.6
          const x2 = 1.3 - (py / SIZE) * 1.6
          const p = forward([x1, x2]).yHat
          xctx.fillStyle =
            p >= 0.5
              ? `rgba(31, 43, 224, ${0.08 + 0.36 * (p - 0.5) * 2})`
              : `rgba(194, 59, 34, ${0.08 + 0.36 * (0.5 - p) * 2})`
          xctx.fillRect(px, py, cell, cell)
        }
      }

      XOR_DATA.forEach((pt) => {
        const px = ((pt.x[0] + 0.3) / 1.6) * SIZE
        const py = ((1.3 - pt.x[1]) / 1.6) * SIZE
        xctx.beginPath()
        xctx.arc(px, py, 7.5, 0, Math.PI * 2)
        xctx.fillStyle = pt.y === 1 ? '#1F2BE0' : '#C23B22'
        xctx.fill()
        xctx.strokeStyle = '#F5F2E8'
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
      hctx.fillStyle = '#EBE6D6'
      hctx.fillRect(0, 0, SIZE, SIZE)

      hctx.strokeStyle = 'rgba(22, 29, 63, 0.25)'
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
        hctx.arc(hx, hy, 7.5, 0, Math.PI * 2)
        hctx.fillStyle = pt.y === 1 ? '#1F2BE0' : '#C23B22'
        hctx.fill()
        hctx.strokeStyle = '#F5F2E8'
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
        <span class="xor-lbl">Hàm kích hoạt:</span>
        <button
          v-for="opt in actOptions"
          :key="opt.id"
          type="button"
          class="xor-btn"
          :class="{ active: act === opt.id, vermilion: opt.vermilion }"
          @click.stop="selectActivation(opt.id)"
          @keydown.stop
        >
          {{ opt.label }}
        </button>
      </div>
      <div class="xor-group">
        <button type="button" class="xor-btn primary" @click.stop="trainEpochs(50)" @keydown.stop>
          Luyện 50 vòng
        </button>
        <button type="button" class="xor-btn" @click.stop="trainEpochs(250)" @keydown.stop>
          Luyện 250 vòng
        </button>
        <button type="button" class="xor-btn" @click.stop="initNet" @keydown.stop>
          Đặt lại
        </button>
      </div>
    </div>

    <div class="xor-body">
      <div class="xor-canvases">
        <div class="xor-canvas-card">
          <div class="xor-canvas-title">Không gian đầu vào (x₁, x₂)</div>
          <canvas
            ref="xorCanvasRef"
            class="xor-canvas"
            aria-label="Ranh giới quyết định XOR trong không gian đầu vào"
          />
        </div>
        <div class="xor-canvas-card">
          <div class="xor-canvas-title">Không gian ẩn (h₁, h₂)</div>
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
            <span>Vòng lặp</span>
            <span class="mono cobalt val">{{ epochs }}</span>
          </div>
          <div class="xor-badge">
            <span>Mất mát</span>
            <span class="mono vermilion val">{{ lossVal }}</span>
          </div>
          <div class="xor-badge">
            <span>Độ chính xác</span>
            <span class="mono cobalt val">{{ accVal }}</span>
          </div>
        </div>

        <div class="xor-hint" :class="{ warn: act === 'linear' }">
          {{ hintText }}
        </div>

        <div class="xor-note">
          Quan sát không gian ẩn (h₁, h₂): lớp ẩn phi tuyến ánh xạ bốn điểm XOR sang vị trí tách được bằng một đường thẳng.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.xor-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 430px;
  overflow: hidden;
  color: #161d3f;
  font-size: 13px;
}

.xor-top {
  background: #f5f2e8;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 8px 12px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.xor-group {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.xor-lbl {
  color: #1f2be0;
  font-weight: 600;
  font-size: 12.5px;
  margin-right: 2px;
}

.xor-btn {
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
  padding: 5px 9px;
  margin: 0;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.xor-btn:hover {
  border-color: #1f2be0;
}

.xor-btn.active,
.xor-btn.primary {
  background: #1f2be0;
  border-color: #1f2be0;
  color: #f5f2e8;
}

.xor-btn.vermilion.active {
  background: #c23b22;
  border-color: #c23b22;
  color: #f5f2e8;
}

.xor-body {
  display: flex;
  flex-direction: row;
  gap: 12px;
  align-items: stretch;
  width: 100%;
}

.xor-canvases {
  display: flex;
  flex-direction: row;
  flex-shrink: 0;
  gap: 12px;
}

.xor-canvas-card {
  background: #f5f2e8;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 9px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.xor-canvas-title {
  font-size: 12.5px;
  font-weight: 600;
  color: #161d3f;
}

.xor-canvas {
  width: 195px;
  height: 195px;
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
}

.xor-side {
  flex: 1;
  min-width: 0;
  background: #f5f2e8;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 12px;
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
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.16);
  border-radius: 0;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  color: #5b627d;
}

.xor-badge .val {
  font-size: 14px;
  font-weight: 600;
}

.xor-hint {
  background: #ebe6d6;
  border-left: 2px solid #1f2be0;
  border-radius: 0;
  padding: 9px 10px;
  font-size: 12.5px;
  line-height: 1.45;
  color: #161d3f;
}

.xor-hint.warn {
  border-left-color: #c23b22;
}

.xor-note {
  background: #ebe6d6;
  border-left: 2px solid rgba(31, 43, 224, 0.35);
  border-radius: 0;
  padding: 8px 10px;
  font-size: 12px;
  color: #5b627d;
  line-height: 1.45;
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

button:focus-visible {
  outline: 2px solid #1f2be0;
  outline-offset: 2px;
}
</style>
