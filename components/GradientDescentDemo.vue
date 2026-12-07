<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { onSlideLeave } from '@slidev/client'

const CANVAS_W = 380
const CANVAS_H = 230
const SPARK_W = 180
const SPARK_H = 36

const canvasRef = ref<HTMLCanvasElement | null>(null)
const sparkRef = ref<HTMLCanvasElement | null>(null)

const surface = ref<'convex' | 'hills'>('convex')
const alpha = ref(0.18)
const w = ref(-3.4)
const history = ref<number[]>([])
const isAuto = ref(false)

let timer: ReturnType<typeof setInterval> | null = null

const lossFn = (x: number) =>
  surface.value === 'convex'
    ? 0.5 * x * x + 0.4
    : 0.14 * x * x + 1.2 * Math.sin(1.4 * x) + 1.8

const gradFn = (x: number) =>
  surface.value === 'convex' ? x : 0.28 * x + 1.68 * Math.cos(1.4 * x)

const currentGrad = computed(() => gradFn(w.value))
const currentLoss = computed(() => lossFn(w.value))

function stopAuto() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
  isAuto.value = false
}

function draw() {
  const canvas = canvasRef.value
  const spark = sparkRef.value
  if (canvas) {
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== CANVAS_W * dpr || canvas.height !== CANVAS_H * dpr) {
        canvas.width = CANVAS_W * dpr
        canvas.height = CANVAS_H * dpr
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H)

      const xMin = -4.5
      const xMax = 4.5
      const yMin = 0
      const yMax = 10
      const toPx = (x: number, y: number): [number, number] => [
        ((x - xMin) / (xMax - xMin)) * CANVAS_W,
        CANVAS_H - ((y - yMin) / (yMax - yMin)) * CANVAS_H,
      ]

      // Subtle grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)'
      ctx.lineWidth = 1
      for (let gx = -4; gx <= 4; gx += 2) {
        const [px] = toPx(gx, 0)
        ctx.beginPath()
        ctx.moveTo(px, 0)
        ctx.lineTo(px, CANVAS_H)
        ctx.stroke()
      }
      for (let gy = 2; gy <= 8; gy += 2) {
        const [, py] = toPx(0, gy)
        ctx.beginPath()
        ctx.moveTo(0, py)
        ctx.lineTo(CANVAS_W, py)
        ctx.stroke()
      }

      // Loss curve
      ctx.strokeStyle = '#38bdf8'
      ctx.lineWidth = 3
      ctx.beginPath()
      for (let i = 0; i <= 200; i++) {
        const x = xMin + (i / 200) * (xMax - xMin)
        const [px, py] = toPx(x, Math.min(yMax, lossFn(x)))
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.stroke()

      const g = gradFn(w.value)
      const L = lossFn(w.value)
      const wc = Math.max(xMin, Math.min(xMax, w.value))
      const [px, py] = toPx(wc, Math.min(yMax, L))

      // Tangent line
      const [tx1, ty1] = toPx(wc - 0.9, L - 0.9 * g)
      const [tx2, ty2] = toPx(wc + 0.9, L + 0.9 * g)
      ctx.strokeStyle = '#fdb515'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(tx1, ty1)
      ctx.lineTo(tx2, ty2)
      ctx.stroke()

      // Step arrow
      const nextW = Math.max(xMin, Math.min(xMax, w.value - alpha.value * g))
      const [nx] = toPx(nextW, Math.min(yMax, lossFn(nextW)))
      ctx.strokeStyle = '#fb7185'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(px, py)
      ctx.lineTo(nx, py)
      ctx.stroke()

      // Current ball
      ctx.beginPath()
      ctx.arc(px, py, 7.5, 0, Math.PI * 2)
      ctx.fillStyle = '#fdb515'
      ctx.fill()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.stroke()
    }
  }

  if (spark) {
    const sctx = spark.getContext('2d')
    if (sctx) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (spark.width !== SPARK_W * dpr || spark.height !== SPARK_H * dpr) {
        spark.width = SPARK_W * dpr
        spark.height = SPARK_H * dpr
      }
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sctx.clearRect(0, 0, SPARK_W, SPARK_H)

      if (history.value.length > 1) {
        const maxH = Math.max(...history.value, 1)
        sctx.strokeStyle = '#34d399'
        sctx.lineWidth = 2
        sctx.beginPath()
        history.value.forEach((v, i) => {
          const sx = (i / (history.value.length - 1)) * SPARK_W
          const sy = SPARK_H - (Math.min(v, maxH) / maxH) * (SPARK_H - 6) - 3
          if (i === 0) sctx.moveTo(sx, sy)
          else sctx.lineTo(sx, sy)
        })
        sctx.stroke()
      }
    }
  }
}

function resetW() {
  stopAuto()
  w.value = surface.value === 'convex' ? -3.4 : -3.6
  history.value = [lossFn(w.value)]
  draw()
}

function setSurface(s: 'convex' | 'hills') {
  surface.value = s
  resetW()
}

function setAlpha(val: number) {
  alpha.value = val
  draw()
}

function stepGrad() {
  const g = gradFn(w.value)
  w.value = w.value - alpha.value * g
  if (Math.abs(w.value) > 12) {
    w.value = Math.sign(w.value) * 12
    stopAuto()
  }
  history.value.push(lossFn(w.value))
  if (history.value.length > 50) history.value.shift()
  draw()
}

function toggleAuto() {
  if (isAuto.value) {
    stopAuto()
    return
  }
  isAuto.value = true
  timer = setInterval(stepGrad, 260)
}

onMounted(() => {
  resetW()
})

onSlideLeave(() => {
  stopAuto()
})

onUnmounted(() => {
  stopAuto()
})
</script>

<template>
  <div class="gd-demo">
    <div class="gd-left">
      <div class="gd-surface-row">
        <button
          type="button"
          class="gd-btn"
          :class="{ active: surface === 'convex' }"
          @click.stop="setSurface('convex')"
          @keydown.stop
        >
          Convex Bowl
        </button>
        <button
          type="button"
          class="gd-btn"
          :class="{ active: surface === 'hills' }"
          @click.stop="setSurface('hills')"
          @keydown.stop
        >
          Non-Convex Hills
        </button>
      </div>

      <canvas
        ref="canvasRef"
        class="gd-canvas"
        aria-label="Đồ thị hàm mất mát Gradient Descent"
      />

      <div class="gd-legend">
        <span class="cyan">● L(w)</span>
        <span class="gold">— Tiếp tuyến</span>
        <span class="rose">→ Bước -α·∇L</span>
      </div>
    </div>

    <div class="gd-right">
      <div class="gd-slider-card">
        <div class="gd-slider-head">
          <label for="gd-alpha" class="gd-lbl">
            Learning Rate <code>α</code> = <span class="tabular gold">{{ alpha.toFixed(2) }}</span>
          </label>
        </div>
        <input
          id="gd-alpha"
          v-model.number="alpha"
          type="range"
          min="0.01"
          max="1.2"
          step="0.01"
          class="gd-range"
          aria-label="Tốc độ học alpha từ 0.01 đến 1.20"
          @input="draw"
          @click.stop
          @keydown.stop
        />
        <div class="gd-presets">
          <button type="button" class="gd-btn" @click.stop="setAlpha(0.02)" @keydown.stop>
            Rùa bò 0.02
          </button>
          <button type="button" class="gd-btn" @click.stop="setAlpha(0.18)" @keydown.stop>
            Chuẩn đẹp 0.18
          </button>
          <button type="button" class="gd-btn danger" @click.stop="setAlpha(1.05)" @keydown.stop>
            💥 Nổ phân kỳ 1.05
          </button>
        </div>
      </div>

      <div class="gd-actions">
        <button type="button" class="gd-btn primary" @click.stop="stepGrad" @keydown.stop>
          Bước Gradient
        </button>
        <button type="button" class="gd-btn gold-btn" @click.stop="toggleAuto" @keydown.stop>
          {{ isAuto ? '⏸ Tạm dừng' : '▶ Auto' }}
        </button>
        <button type="button" class="gd-btn" @click.stop="resetW" @keydown.stop>
          ↺ Reset
        </button>
      </div>

      <div class="gd-metrics">
        <div class="gd-metric">
          <span>w hiện tại</span>
          <strong class="tabular gold">{{ w.toFixed(3) }}</strong>
        </div>
        <div class="gd-metric">
          <span>Đạo hàm ∇L(w)</span>
          <strong class="tabular cyan">{{ currentGrad.toFixed(3) }}</strong>
        </div>
        <div class="gd-metric">
          <span>Loss L(w)</span>
          <strong class="tabular emerald">{{ currentLoss.toFixed(3) }}</strong>
        </div>
      </div>

      <div class="gd-spark-box">
        <span class="gd-spark-lbl">Lịch sử Loss (50 bước gần nhất)</span>
        <canvas
          ref="sparkRef"
          class="gd-spark"
          aria-label="Biểu đồ đường lịch sử Loss"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.gd-demo {
  display: grid;
  grid-template-columns: 404px 1fr;
  gap: 12px;
  max-height: 390px;
  overflow: hidden;
  color: #e2e8f0;
  font-size: 12.5px;
}

.gd-left,
.gd-right {
  background: #0e1b2e;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.gd-surface-row,
.gd-presets,
.gd-actions {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.gd-canvas {
  width: 380px;
  height: 230px;
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 8px;
}

.gd-legend {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: #cbd5e1;
}

.gd-slider-card {
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.gd-lbl {
  font-weight: 700;
  font-size: 12.5px;
  color: #38bdf8;
}

.gd-range {
  width: 100%;
  accent-color: #fdb515;
  cursor: pointer;
}

.gd-btn {
  background: #172a46;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 6px;
  padding: 5px 9px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.gd-btn:hover {
  border-color: #fdb515;
}

.gd-btn.active {
  background: rgba(56, 189, 248, 0.2);
  border-color: #38bdf8;
  color: #e0f2fe;
}

.gd-btn.primary {
  background: rgba(52, 211, 153, 0.2);
  border-color: #34d399;
  color: #a7f3d0;
}

.gd-btn.gold-btn {
  background: rgba(253, 181, 21, 0.18);
  border-color: #fdb515;
  color: #fde68a;
}

.gd-btn.danger {
  background: rgba(251, 113, 133, 0.16);
  border-color: rgba(251, 113, 133, 0.55);
  color: #fda4af;
}

.gd-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.gd-metric {
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  color: #94a3b8;
}

.gd-metric strong {
  font-size: 13.5px;
}

.gd-spark-box {
  background: #070d19;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 8px;
  padding: 6px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.gd-spark-lbl {
  font-size: 12px;
  color: #94a3b8;
}

.gd-spark {
  width: 180px;
  height: 36px;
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

.rose {
  color: #fb7185;
}

button:focus-visible,
input:focus-visible {
  outline: 2px solid #fdb515;
  outline-offset: 2px;
}
</style>
