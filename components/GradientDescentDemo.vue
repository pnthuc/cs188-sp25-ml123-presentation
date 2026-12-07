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

      ctx.fillStyle = '#EBE6D6'
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)

      const xMin = -4.5
      const xMax = 4.5
      const yMin = 0
      const yMax = 10
      const toPx = (x: number, y: number): [number, number] => [
        ((x - xMin) / (xMax - xMin)) * CANVAS_W,
        CANVAS_H - ((y - yMin) / (yMax - yMin)) * CANVAS_H,
      ]

      // Subtle grid
      ctx.strokeStyle = 'rgba(31, 43, 224, 0.12)'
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
      ctx.strokeStyle = '#1F2BE0'
      ctx.lineWidth = 2.5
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
      ctx.strokeStyle = '#161D3F'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(tx1, ty1)
      ctx.lineTo(tx2, ty2)
      ctx.stroke()

      // Step arrow
      const nextW = Math.max(xMin, Math.min(xMax, w.value - alpha.value * g))
      const [nx] = toPx(nextW, Math.min(yMax, lossFn(nextW)))
      ctx.strokeStyle = '#C23B22'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(px, py)
      ctx.lineTo(nx, py)
      ctx.stroke()

      // Current ball
      ctx.beginPath()
      ctx.arc(px, py, 7, 0, Math.PI * 2)
      ctx.fillStyle = '#1F2BE0'
      ctx.fill()
      ctx.strokeStyle = '#F5F2E8'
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
        sctx.strokeStyle = '#1F2BE0'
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
          Mặt lồi (Convex)
        </button>
        <button
          type="button"
          class="gd-btn"
          :class="{ active: surface === 'hills' }"
          @click.stop="setSurface('hills')"
          @keydown.stop
        >
          Mặt nhiều cực tiểu (Non-Convex)
        </button>
      </div>

      <canvas
        ref="canvasRef"
        class="gd-canvas"
        aria-label="Đồ thị hàm mất mát Gradient Descent"
      />

      <div class="gd-legend">
        <span class="cobalt">Đường xanh lam: L(w)</span>
        <span class="ink">Đường đen: tiếp tuyến</span>
        <span class="vermilion">Đoạn đỏ son: bước -α·∇L</span>
      </div>
    </div>

    <div class="gd-right">
      <div class="gd-slider-card">
        <div class="gd-slider-head">
          <label for="gd-alpha" class="gd-lbl">
            Tốc độ học α = <span class="mono">{{ alpha.toFixed(2) }}</span>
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
            Bước nhỏ 0.02
          </button>
          <button type="button" class="gd-btn" @click.stop="setAlpha(0.18)" @keydown.stop>
            Bước vừa 0.18
          </button>
          <button type="button" class="gd-btn vermilion-btn" @click.stop="setAlpha(1.05)" @keydown.stop>
            Bước lớn 1.05
          </button>
        </div>
      </div>

      <div class="gd-actions">
        <button type="button" class="gd-btn primary" @click.stop="stepGrad" @keydown.stop>
          Bước gradient
        </button>
        <button type="button" class="gd-btn" :class="{ active: isAuto }" @click.stop="toggleAuto" @keydown.stop>
          {{ isAuto ? 'Tạm dừng' : 'Chạy tự động' }}
        </button>
        <button type="button" class="gd-btn" @click.stop="resetW" @keydown.stop>
          Đặt lại
        </button>
      </div>

      <div class="gd-metrics">
        <div class="gd-metric">
          <span>w hiện tại</span>
          <span class="mono cobalt val">{{ w.toFixed(3) }}</span>
        </div>
        <div class="gd-metric">
          <span>Đạo hàm ∇L(w)</span>
          <span class="mono ink val">{{ currentGrad.toFixed(3) }}</span>
        </div>
        <div class="gd-metric">
          <span>Mất mát L(w)</span>
          <span class="mono vermilion val">{{ currentLoss.toFixed(3) }}</span>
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
  grid-template-columns: 406px 1fr;
  gap: 14px;
  max-height: 430px;
  overflow: hidden;
  color: #161d3f;
  font-size: 13px;
}

.gd-left,
.gd-right {
  background: #f5f2e8;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.gd-surface-row,
.gd-presets,
.gd-actions {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
}

.gd-canvas {
  width: 380px;
  height: 230px;
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
}

.gd-legend {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: #5b627d;
}

.gd-slider-card {
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.16);
  border-radius: 0;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.gd-lbl {
  font-weight: 600;
  font-size: 13px;
  color: #1f2be0;
}

.gd-range {
  width: 100%;
  accent-color: #1f2be0;
  cursor: pointer;
}

.gd-btn {
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.gd-btn:hover {
  border-color: #1f2be0;
}

.gd-btn.active,
.gd-btn.primary {
  background: #1f2be0;
  border-color: #1f2be0;
  color: #f5f2e8;
}

.gd-btn.vermilion-btn {
  border-color: #c23b22;
  color: #c23b22;
}

.gd-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.gd-metric {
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

.gd-metric .val {
  font-size: 14px;
  font-weight: 600;
}

.gd-spark-box {
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.16);
  border-radius: 0;
  padding: 7px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.gd-spark-lbl {
  font-size: 12px;
  color: #5b627d;
}

.gd-spark {
  width: 180px;
  height: 36px;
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

.vermilion {
  color: #c23b22;
}

button:focus-visible,
input:focus-visible {
  outline: 2px solid #1f2be0;
  outline-offset: 2px;
}
</style>
