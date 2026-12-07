<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { onSlideLeave } from '@slidev/client'

interface Point {
  x: number
  y: number
  ystar: 1 | -1
}

const LOGICAL_SIZE = 270
const canvasRef = ref<HTMLCanvasElement | null>(null)
const addLabel = ref<1 | -1>(1)
const preset = ref<'sep' | 'noisy' | 'xor'>('sep')
const points = ref<Point[]>([])
const w = ref<[number, number, number]>([0, 0, 0])
const idx = ref(0)
const stepCount = ref(0)
const mistakeCount = ref(0)
const lastInspected = ref(-1)
const logMsg = ref('Đã nạp dữ liệu mẫu. Chọn Bước tiếp hoặc Chạy tự động.')
const isAuto = ref(false)

let timer: ReturnType<typeof setInterval> | null = null

const toPx = (x: number, y: number): [number, number] => [
  ((x + 5) / 10) * LOGICAL_SIZE,
  LOGICAL_SIZE - ((y + 5) / 10) * LOGICAL_SIZE,
]

const toCoord = (px: number, py: number): [number, number] => [
  (px / LOGICAL_SIZE) * 10 - 5,
  5 - (py / LOGICAL_SIZE) * 10,
]

const accuracy = computed(() => {
  if (points.value.length === 0) return 0
  let ok = 0
  for (const p of points.value) {
    const pred = w.value[0] * p.x + w.value[1] * p.y + w.value[2] >= 0 ? 1 : -1
    if (pred === p.ystar) ok++
  }
  return Math.round((ok / points.value.length) * 100)
})

const weightText = computed(
  () => `(${w.value[0].toFixed(2)}, ${w.value[1].toFixed(2)}, ${w.value[2].toFixed(2)})`
)

function stopAuto() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
  isAuto.value = false
}

function draw() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const target = LOGICAL_SIZE * dpr
  if (canvas.width !== target || canvas.height !== target) {
    canvas.width = target
    canvas.height = target
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, LOGICAL_SIZE, LOGICAL_SIZE)

  // Paper background
  ctx.fillStyle = '#EBE6D6'
  ctx.fillRect(0, 0, LOGICAL_SIZE, LOGICAL_SIZE)

  const [w0, w1, b] = w.value
  if (Math.abs(w0) > 1e-6 || Math.abs(w1) > 1e-6) {
    const step = 9
    for (let px = 0; px < LOGICAL_SIZE; px += step) {
      for (let py = 0; py < LOGICAL_SIZE; py += step) {
        const [x, y] = toCoord(px + step / 2, py + step / 2)
        const val = w0 * x + w1 * y + b
        ctx.fillStyle = val >= 0 ? 'rgba(31, 43, 224, 0.10)' : 'rgba(194, 59, 34, 0.10)'
        ctx.fillRect(px, py, step, step)
      }
    }
  }

  // Grid
  ctx.strokeStyle = 'rgba(31, 43, 224, 0.12)'
  ctx.lineWidth = 1
  for (let g = -4; g <= 4; g++) {
    const [gx] = toPx(g, 0)
    const [, gy] = toPx(0, g)
    ctx.beginPath()
    ctx.moveTo(gx, 0)
    ctx.lineTo(gx, LOGICAL_SIZE)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, gy)
    ctx.lineTo(LOGICAL_SIZE, gy)
    ctx.stroke()
  }

  // Axes
  const [ox, oy] = toPx(0, 0)
  ctx.strokeStyle = 'rgba(22, 29, 63, 0.45)'
  ctx.beginPath()
  ctx.moveTo(ox, 0)
  ctx.lineTo(ox, LOGICAL_SIZE)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(0, oy)
  ctx.lineTo(LOGICAL_SIZE, oy)
  ctx.stroke()

  // Hyperplane & Normal vector
  if (Math.abs(w0) > 1e-6 || Math.abs(w1) > 1e-6) {
    ctx.strokeStyle = '#161D3F'
    ctx.lineWidth = 2
    ctx.beginPath()
    if (Math.abs(w1) > Math.abs(w0)) {
      const yL = -(w0 * -5 + b) / w1
      const yR = -(w0 * 5 + b) / w1
      const [px1, py1] = toPx(-5, yL)
      const [px2, py2] = toPx(5, yR)
      ctx.moveTo(px1, py1)
      ctx.lineTo(px2, py2)
    } else {
      const xB = -(w1 * -5 + b) / w0
      const xT = -(w1 * 5 + b) / w0
      const [px1, py1] = toPx(xB, -5)
      const [px2, py2] = toPx(xT, 5)
      ctx.moveTo(px1, py1)
      ctx.lineTo(px2, py2)
    }
    ctx.stroke()

    const norm = Math.hypot(w0, w1) || 1
    const [wx, wy] = toPx((w0 / norm) * 1.6, (w1 / norm) * 1.6)
    ctx.strokeStyle = '#1F2BE0'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(ox, oy)
    ctx.lineTo(wx, wy)
    ctx.stroke()
    ctx.fillStyle = '#1F2BE0'
    ctx.font = '600 12px "IBM Plex Mono", monospace'
    ctx.fillText('w', wx + 5, wy - 4)
  }

  // Points
  points.value.forEach((p, i) => {
    const [px, py] = toPx(p.x, p.y)
    ctx.beginPath()
    ctx.arc(px, py, i === lastInspected.value ? 8 : 6, 0, Math.PI * 2)
    ctx.fillStyle = p.ystar === 1 ? '#1F2BE0' : '#C23B22'
    ctx.fill()
    ctx.lineWidth = i === lastInspected.value ? 2.5 : 1.5
    ctx.strokeStyle = i === lastInspected.value ? '#161D3F' : '#F5F2E8'
    ctx.stroke()
  })
}

function setPreset(kind: 'sep' | 'noisy' | 'xor') {
  stopAuto()
  preset.value = kind
  w.value = [0, 0, 0]
  idx.value = 0
  stepCount.value = 0
  mistakeCount.value = 0
  lastInspected.value = -1

  if (kind === 'sep') {
    points.value = [
      { x: 2.5, y: 2.8, ystar: 1 },
      { x: 3.2, y: 1.5, ystar: 1 },
      { x: 1.4, y: 3.4, ystar: 1 },
      { x: -2.4, y: -2.2, ystar: -1 },
      { x: -3.0, y: 1.0, ystar: -1 },
      { x: 0.8, y: -2.8, ystar: -1 },
    ]
  } else if (kind === 'noisy') {
    points.value = [
      { x: 2.4, y: 2.6, ystar: 1 },
      { x: 3.1, y: 1.4, ystar: 1 },
      { x: -1.8, y: -1.6, ystar: 1 },
      { x: -2.5, y: -2.3, ystar: -1 },
      { x: -3.0, y: 1.1, ystar: -1 },
      { x: 2.1, y: 1.8, ystar: -1 },
    ]
  } else {
    points.value = [
      { x: 2.5, y: 2.5, ystar: 1 },
      { x: -2.5, y: -2.5, ystar: 1 },
      { x: -2.5, y: 2.5, ystar: -1 },
      { x: 2.5, y: -2.5, ystar: -1 },
    ]
  }

  logMsg.value = 'Đã nạp dữ liệu mẫu. Chọn Bước tiếp hoặc Chạy tự động.'
  draw()
}

function stepOne() {
  if (points.value.length === 0) return
  const i = idx.value % points.value.length
  const p = points.value[i]
  lastInspected.value = i
  const score = w.value[0] * p.x + w.value[1] * p.y + w.value[2]
  const pred = score >= 0 ? 1 : -1
  stepCount.value++

  let msg = `Điểm #${i + 1} (${p.x.toFixed(1)}, ${p.y.toFixed(1)}), y*=${p.ystar > 0 ? '+1' : '-1'}: `
  if (pred === p.ystar) {
    msg += 'Dự đoán đúng, giữ nguyên w.'
  } else {
    mistakeCount.value++
    w.value = [w.value[0] + p.ystar * p.x, w.value[1] + p.ystar * p.y, w.value[2] + p.ystar]
    msg += `Dự đoán sai, cập nhật w = w + (${p.ystar})·x = (${w.value[0].toFixed(2)}, ${w.value[1].toFixed(2)}, ${w.value[2].toFixed(2)})`
  }
  idx.value++
  logMsg.value = msg
  draw()
}

function resetWeights() {
  stopAuto()
  w.value = [0, 0, 0]
  idx.value = 0
  stepCount.value = 0
  mistakeCount.value = 0
  lastInspected.value = -1
  logMsg.value = 'Đã đặt lại w = (0, 0, 0).'
  draw()
}

function toggleAuto() {
  if (isAuto.value) {
    stopAuto()
    return
  }
  isAuto.value = true
  timer = setInterval(stepOne, 420)
}

function onCanvasClick(e: MouseEvent, opposite = false) {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  const [x, y] = toCoord(
    ((e.clientX - rect.left) / rect.width) * LOGICAL_SIZE,
    ((e.clientY - rect.top) / rect.height) * LOGICAL_SIZE
  )
  const label = opposite ? (-addLabel.value as 1 | -1) : addLabel.value
  points.value.push({ x, y, ystar: label })
  logMsg.value = opposite ? 'Đã thêm điểm ngược dấu.' : 'Đã thêm điểm mới.'
  draw()
}

onMounted(() => {
  setPreset('sep')
})

onSlideLeave(() => {
  stopAuto()
})

onUnmounted(() => {
  stopAuto()
})
</script>

<template>
  <div class="perc-demo">
    <div class="perc-canvas-card">
      <canvas
        ref="canvasRef"
        class="perc-canvas"
        aria-label="Mặt phẳng Perceptron 2D: nhấp chuột trái để thêm điểm, chuột phải để thêm điểm ngược dấu"
        @click.stop="onCanvasClick($event, false)"
        @contextmenu.prevent.stop="onCanvasClick($event, true)"
      />
      <div class="perc-hint">Nhấp chuột trái để thêm điểm; chuột phải để thêm điểm ngược dấu</div>
    </div>

    <div class="perc-controls">
      <div class="perc-row">
        <span class="perc-lbl">Nhãn khi thêm:</span>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: addLabel === 1 }"
          @click.stop="addLabel = 1"
          @keydown.stop
        >
          +1 (Xanh lam)
        </button>
        <button
          type="button"
          class="perc-btn"
          :class="{ 'active-vermilion': addLabel === -1 }"
          @click.stop="addLabel = -1"
          @keydown.stop
        >
          -1 (Đỏ son)
        </button>
      </div>

      <div class="perc-row">
        <span class="perc-lbl">Dữ liệu mẫu:</span>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: preset === 'sep' }"
          @click.stop="setPreset('sep')"
          @keydown.stop
        >
          Tách được tuyến tính
        </button>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: preset === 'noisy' }"
          @click.stop="setPreset('noisy')"
          @keydown.stop
        >
          Có nhiễu
        </button>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: preset === 'xor' }"
          @click.stop="setPreset('xor')"
          @keydown.stop
        >
          Mẫu XOR
        </button>
      </div>

      <div class="perc-row">
        <button
          type="button"
          class="perc-btn primary"
          @click.stop="stepOne"
          @keydown.stop
        >
          Bước tiếp
        </button>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: isAuto }"
          @click.stop="toggleAuto"
          @keydown.stop
        >
          {{ isAuto ? 'Tạm dừng' : 'Chạy tự động' }}
        </button>
        <button
          type="button"
          class="perc-btn"
          @click.stop="resetWeights"
          @keydown.stop
        >
          Đặt lại w = 0
        </button>
      </div>

      <div class="perc-stats">
        <div class="perc-stat">
          <span class="stat-k">Trọng số w = (w₁, w₂, b)</span>
          <span class="stat-v mono cobalt">{{ weightText }}</span>
        </div>
        <div class="perc-stat">
          <span class="stat-k">Bước / Sai</span>
          <span class="stat-v mono ink">{{ stepCount }} / {{ mistakeCount }}</span>
        </div>
        <div class="perc-stat">
          <span class="stat-k">Độ chính xác</span>
          <span class="stat-v mono cobalt">{{ accuracy }}%</span>
        </div>
      </div>

      <div class="perc-log" aria-live="polite">
        {{ logMsg }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.perc-demo {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 14px;
  max-height: 430px;
  overflow: hidden;
  color: #161d3f;
  font-size: 13px;
}

.perc-canvas-card,
.perc-controls {
  background: #f5f2e8;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.perc-canvas-card {
  align-items: center;
  justify-content: center;
}

.perc-canvas {
  width: 270px;
  height: 270px;
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
  cursor: crosshair;
}

.perc-hint {
  font-size: 12px;
  color: #5b627d;
  text-align: center;
}

.perc-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}

.perc-lbl {
  color: #1f2be0;
  font-weight: 600;
  font-size: 12.5px;
  margin-right: 2px;
}

.perc-btn {
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.perc-btn:hover {
  border-color: #1f2be0;
}

.perc-btn.active,
.perc-btn.primary {
  background: #1f2be0;
  border-color: #1f2be0;
  color: #f5f2e8;
}

.perc-btn.active-vermilion {
  background: #c23b22;
  border-color: #c23b22;
  color: #f5f2e8;
}

.perc-stats {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 0.8fr;
  gap: 8px;
}

.perc-stat {
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.16);
  border-radius: 0;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-k {
  font-size: 12px;
  color: #5b627d;
}

.stat-v {
  font-size: 13.5px;
  font-weight: 600;
}

.perc-log {
  background: #ebe6d6;
  border-left: 2px solid #1f2be0;
  border-radius: 0;
  padding: 8px 10px;
  font-size: 12.5px;
  color: #161d3f;
  font-family: 'IBM Plex Mono', monospace;
  font-variant-numeric: tabular-nums;
}

.mono {
  font-family: 'IBM Plex Mono', monospace;
  font-variant-numeric: tabular-nums;
}

.cobalt {
  color: #1f2be0;
}

.ink {
  color: #161d3f;
}

button:focus-visible {
  outline: 2px solid #1f2be0;
  outline-offset: 2px;
}
</style>
