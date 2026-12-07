<script setup lang="ts">
import { ref, computed } from 'vue'

const x = ref(2.0)
const w = ref(0.5)
const b = ref(-0.5)
const yStar = ref(1)

const mode = ref<'fwd' | 'bwd'>('fwd')

const computedVals = computed(() => {
  const xv = Number(x.value) || 0
  const wv = Number(w.value) || 0
  const bv = Number(b.value) || 0
  const yv = Number(yStar.value) || 0

  const u = wv * xv
  const z = u + bv
  const yHat = 1 / (1 + Math.exp(-z))
  const L = 0.5 * (yHat - yv) ** 2

  const dL_dyHat = yHat - yv
  const dL_dz = dL_dyHat * yHat * (1 - yHat)
  const dL_du = dL_dz * 1
  const dL_dw = dL_du * xv

  return { xv, wv, bv, yv, u, z, yHat, L, dL_dyHat, dL_dz, dL_du, dL_dw }
})

const explanation = computed(() => {
  const v = computedVals.value
  if (mode.value === 'fwd') {
    return `Lan truyền xuôi: x(${v.xv}) · w(${v.wv}) + b(${v.bv}) = z(${v.z.toFixed(3)}), σ(z) = ${v.yHat.toFixed(4)}, Loss = ${v.L.toFixed(4)}.`
  }
  return `Quy tắc dây chuyền ngược: dL/dw = (ŷ - y*) · ŷ(1 - ŷ) · x = (${v.dL_dyHat.toFixed(3)}) · (${(
    v.yHat *
    (1 - v.yHat)
  ).toFixed(3)}) · ${v.xv} = ${v.dL_dw.toFixed(4)}.`
})

function runForward() {
  mode.value = 'fwd'
}

function runBackward() {
  mode.value = 'bwd'
}

function applyWeightUpdate() {
  const nextW = computedVals.value.wv - 0.5 * computedVals.value.dL_dw
  w.value = Number(nextW.toFixed(3))
  mode.value = 'fwd'
}
</script>

<template>
  <div class="bp-demo">
    <div class="bp-toolbar">
      <div class="bp-inputs">
        <label class="bp-field">
          <span>x:</span>
          <input
            v-model.number="x"
            type="number"
            step="0.5"
            class="bp-num"
            aria-label="Đầu vào x"
            @click.stop
            @keydown.stop
          />
        </label>
        <label class="bp-field">
          <span>w:</span>
          <input
            v-model.number="w"
            type="number"
            step="0.5"
            class="bp-num"
            aria-label="Trọng số w"
            @click.stop
            @keydown.stop
          />
        </label>
        <label class="bp-field">
          <span>b:</span>
          <input
            v-model.number="b"
            type="number"
            step="0.5"
            class="bp-num"
            aria-label="Hệ số tự do b"
            @click.stop
            @keydown.stop
          />
        </label>
        <label class="bp-field">
          <span>y*:</span>
          <input
            v-model.number="yStar"
            type="number"
            step="1"
            min="0"
            max="1"
            class="bp-num narrow"
            aria-label="Nhãn thật y sao"
            @click.stop
            @keydown.stop
          />
        </label>
      </div>

      <div class="bp-actions">
        <button
          type="button"
          class="bp-btn"
          :class="{ 'fwd-active': mode === 'fwd' }"
          @click.stop="runForward"
          @keydown.stop
        >
          Lan truyền xuôi
        </button>
        <button
          type="button"
          class="bp-btn"
          :class="{ 'bwd-active': mode === 'bwd' }"
          @click.stop="runBackward"
          @keydown.stop
        >
          Lan truyền ngược (Chain Rule)
        </button>
        <button type="button" class="bp-btn" @click.stop="applyWeightUpdate" @keydown.stop>
          Cập nhật w = w - 0.5 · dL/dw
        </button>
      </div>
    </div>

    <div class="bp-graph">
      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">Đầu vào (x, w, b)</div>
        <div class="fwd mono">x={{ computedVals.xv }}, w={{ computedVals.wv }}, b={{ computedVals.bv }}</div>
        <div class="bwd mono">
          {{ mode === 'bwd' ? `∂L/∂w = ${computedVals.dL_dw.toFixed(4)}` : '∂L/∂w = ?' }}
        </div>
      </div>

      <div class="bp-arrow" aria-hidden="true">/</div>

      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">u = w · x</div>
        <div class="fwd mono">u = {{ computedVals.u.toFixed(3) }}</div>
        <div class="bwd mono">
          {{ mode === 'bwd' ? `∂L/∂u = ${computedVals.dL_du.toFixed(4)}` : '∂L/∂u = ?' }}
        </div>
      </div>

      <div class="bp-arrow" aria-hidden="true">/</div>

      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">z = u + b</div>
        <div class="fwd mono">z = {{ computedVals.z.toFixed(3) }}</div>
        <div class="bwd mono">
          {{ mode === 'bwd' ? `∂L/∂z = ${computedVals.dL_dz.toFixed(4)}` : '∂L/∂z = ?' }}
        </div>
      </div>

      <div class="bp-arrow" aria-hidden="true">/</div>

      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">ŷ = σ(z)</div>
        <div class="fwd mono">ŷ = {{ computedVals.yHat.toFixed(4) }}</div>
        <div class="bwd mono">
          {{ mode === 'bwd' ? `∂L/∂ŷ = ${computedVals.dL_dyHat.toFixed(4)}` : '∂L/∂ŷ = ?' }}
        </div>
      </div>

      <div class="bp-arrow" aria-hidden="true">/</div>

      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">L = ½(ŷ - y*)²</div>
        <div class="fwd mono">L = {{ computedVals.L.toFixed(4) }}</div>
        <div class="bwd mono">∂L/∂L = 1.000</div>
      </div>
    </div>

    <div class="bp-chain-bar" :class="mode === 'fwd' ? 'bar-fwd' : 'bar-bwd'" aria-live="polite">
      {{ explanation }}
    </div>
  </div>
</template>

<style scoped>
.bp-demo {
  background: #f5f2e8;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  max-height: 430px;
  overflow: hidden;
  color: #161d3f;
  font-size: 13px;
}

.bp-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.bp-inputs {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.bp-field {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 600;
  color: #161d3f;
}

.bp-num {
  width: 64px;
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.28);
  border-radius: 0;
  padding: 4px 6px;
  font-size: 12.5px;
  font-family: 'IBM Plex Mono', monospace;
  font-variant-numeric: tabular-nums;
}

.bp-num.narrow {
  width: 52px;
}

.bp-actions {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
}

.bp-btn {
  background: #ebe6d6;
  color: #161d3f;
  border: 1px solid rgba(31, 43, 224, 0.25);
  border-radius: 0;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.bp-btn:hover {
  border-color: #1f2be0;
}

.bp-btn.fwd-active {
  background: #1f2be0;
  border-color: #1f2be0;
  color: #f5f2e8;
}

.bp-btn.bwd-active {
  background: #c23b22;
  border-color: #c23b22;
  color: #f5f2e8;
}

.bp-graph {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.bp-node {
  flex: 1;
  background: #ebe6d6;
  border: 1px solid rgba(31, 43, 224, 0.22);
  border-radius: 0;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  text-align: center;
}

.bp-node.fwd-lit {
  border-color: #1f2be0;
}

.bp-node.bwd-lit {
  border-color: #c23b22;
}

.bp-node .op {
  font-weight: 600;
  font-size: 12.5px;
  color: #161d3f;
}

.bp-node .fwd {
  font-size: 12.5px;
  color: #1f2be0;
  font-weight: 600;
}

.bp-node .bwd {
  font-size: 12px;
  color: #c23b22;
  font-weight: 600;
}

.bp-arrow {
  color: #5b627d;
  font-size: 14px;
  font-family: 'IBM Plex Mono', monospace;
}

.bp-chain-bar {
  background: #ebe6d6;
  border-radius: 0;
  padding: 10px 12px;
  font-size: 12.5px;
  font-family: 'IBM Plex Mono', monospace;
  font-variant-numeric: tabular-nums;
  border-left: 2px solid #1f2be0;
  color: #161d3f;
}

.bp-chain-bar.bar-bwd {
  border-left-color: #c23b22;
}

.mono {
  font-family: 'IBM Plex Mono', monospace;
  font-variant-numeric: tabular-nums;
}

button:focus-visible,
input:focus-visible {
  outline: 2px solid #1f2be0;
  outline-offset: 2px;
}
</style>
