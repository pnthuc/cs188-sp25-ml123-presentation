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
const logMsg = ref('Đã nạp dữ liệu mẫu. Bấm Bước Tiếp hoặc Tự Động.')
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

  const [w0, w1, b] = w.value
  if (Math.abs(w0) > 1e-6 || Math.abs(w1) > 1e-6) {
    const step = 9
    for (let px = 0; px < LOGICAL_SIZE; px += step) {
      for (let py = 0; py < LOGICAL_SIZE; py += step) {
        const [x, y] = toCoord(px + step / 2, py + step / 2)
        const val = w0 * x + w1 * y + b
        ctx.fillStyle = val >= 0 ? 'rgba(56, 189, 248, 0.14)' : 'rgba(251, 113, 133, 0.14)'
        ctx.fillRect(px, py, step, step)
      }
    }
  }

  // Grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)'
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
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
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
    ctx.strokeStyle = '#fdb515'
    ctx.lineWidth = 2.5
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
    ctx.strokeStyle = '#34d399'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(ox, oy)
    ctx.lineTo(wx, wy)
    ctx.stroke()
    ctx.fillStyle = '#34d399'
    ctx.font = 'bold 12px sans-serif'
    ctx.fillText('w', wx + 5, wy - 4)
  }

  // Points
  points.value.forEach((p, i) => {
    const [px, py] = toPx(p.x, p.y)
    ctx.beginPath()
    ctx.arc(px, py, i === lastInspected.value ? 8.5 : 6.5, 0, Math.PI * 2)
    ctx.fillStyle = p.ystar === 1 ? '#38bdf8' : '#fb7185'
    ctx.fill()
    ctx.lineWidth = i === lastInspected.value ? 3 : 1.5
    ctx.strokeStyle = i === lastInspected.value ? '#fdb515' : '#ffffff'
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

  logMsg.value = 'Đã nạp dữ liệu mẫu. Bấm Bước Tiếp hoặc Tự Động.'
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
    msg += 'Đoán ĐÚNG → giữ nguyên w.'
  } else {
    mistakeCount.value++
    w.value = [w.value[0] + p.ystar * p.x, w.value[1] + p.ystar * p.y, w.value[2] + p.ystar]
    msg += `SAI! w_new = w + (${p.ystar})·x → (${w.value[0].toFixed(2)}, ${w.value[1].toFixed(2)}, ${w.value[2].toFixed(2)})`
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
  logMsg.value = 'Đã reset w = (0, 0, 0).'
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
        aria-label="Mặt phẳng Perceptron 2D: click trái để thêm điểm, chuột phải để thêm điểm ngược dấu"
        @click.stop="onCanvasClick($event, false)"
        @contextmenu.prevent.stop="onCanvasClick($event, true)"
      />
      <div class="perc-hint">Click trái: thêm điểm • Chuột phải: thêm điểm ngược dấu</div>
    </div>

    <div class="perc-controls">
      <div class="perc-row">
        <span class="perc-lbl">Nhãn khi click:</span>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: addLabel === 1 }"
          @click.stop="addLabel = 1"
          @keydown.stop
        >
          +1 Xanh
        </button>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: addLabel === -1 }"
          @click.stop="addLabel = -1"
          @keydown.stop
        >
          -1 Đỏ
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
          AND/OR Hội Tụ
        </button>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: preset === 'noisy' }"
          @click.stop="setPreset('noisy')"
          @keydown.stop
        >
          Nhiễu Không Hội Tụ
        </button>
        <button
          type="button"
          class="perc-btn"
          :class="{ active: preset === 'xor' }"
          @click.stop="setPreset('xor')"
          @keydown.stop
        >
          XOR Bất Khả Thi
        </button>
      </div>

      <div class="perc-row">
        <button
          type="button"
          class="perc-btn primary"
          @click.stop="stepOne"
          @keydown.stop
        >
          Bước Tiếp
        </button>
        <button
          type="button"
          class="perc-btn gold-btn"
          @click.stop="toggleAuto"
          @keydown.stop
        >
          {{ isAuto ? '⏸ Tạm Dừng' : '▶ Tự Động' }}
        </button>
        <button
          type="button"
          class="perc-btn"
          @click.stop="resetWeights"
          @keydown.stop
        >
          ↺ Reset w=0
        </button>
      </div>

      <div class="perc-stats">
        <div class="perc-stat">
          <span class="stat-k">Trọng số w = (w₁, w₂, b)</span>
          <strong class="stat-v tabular gold">{{ weightText }}</strong>
        </div>
        <div class="perc-stat">
          <span class="stat-k">Bước / Sai</span>
          <strong class="stat-v tabular cyan">{{ stepCount }} / {{ mistakeCount }}</strong>
        </div>
        <div class="perc-stat">
          <span class="stat-k">Độ chính xác</span>
          <strong class="stat-v tabular emerald">{{ accuracy }}%</strong>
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
  grid-template-columns: 294px 1fr;
  gap: 12px;
  max-height: 390px;
  overflow: hidden;
  color: #e2e8f0;
  font-size: 12.5px;
}

.perc-canvas-card,
.perc-controls {
  background: #0e1b2e;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.perc-canvas-card {
  align-items: center;
  justify-content: center;
}

.perc-canvas {
  width: 270px;
  height: 270px;
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 8px;
  cursor: crosshair;
}

.perc-hint {
  font-size: 12px;
  color: #94a3b8;
  text-align: center;
}

.perc-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.perc-lbl {
  color: #fdb515;
  font-weight: 700;
  font-size: 12px;
  margin-right: 2px;
}

.perc-btn {
  background: #172a46;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 6px;
  padding: 5px 9px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.perc-btn:hover {
  border-color: #fdb515;
}

.perc-btn.active {
  background: rgba(56, 189, 248, 0.2);
  border-color: #38bdf8;
  color: #e0f2fe;
}

.perc-btn.primary {
  background: rgba(52, 211, 153, 0.2);
  border-color: #34d399;
  color: #a7f3d0;
}

.perc-btn.gold-btn {
  background: rgba(253, 181, 21, 0.18);
  border-color: #fdb515;
  color: #fde68a;
}

.perc-stats {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 0.8fr;
  gap: 8px;
}

.perc-stat {
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-k {
  font-size: 12px;
  color: #94a3b8;
}

.stat-v {
  font-size: 13.5px;
}

.perc-log {
  background: #070d19;
  border-left: 3px solid #fdb515;
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 12.5px;
  color: #f8fafc;
  font-variant-numeric: tabular-nums;
}

.tabular {
  font-variant-numeric: tabular-nums;
}

.gold {
  color: #fdb515;
}

.cyan {
  color: #38bdf8;
}

.emerald {
  color: #34d399;
}

button:focus-visible {
  outline: 2px solid #fdb515;
  outline-offset: 2px;
}
</style>
