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
    return `Forward hoàn tất: x(${v.xv})·w(${v.wv}) + b(${v.bv}) = z(${v.z.toFixed(3)}) → σ(z) = ${v.yHat.toFixed(4)} → Loss = ${v.L.toFixed(4)}.`
  }
  return `Backward Chain Rule: ∂L/∂w = (ŷ - y*) · ŷ(1 - ŷ) · x = (${v.dL_dyHat.toFixed(3)}) · (${(
    v.yHat *
    (1 - v.yHat)
  ).toFixed(3)}) · ${v.xv} = ${v.dL_dw.toFixed(4)}`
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
            aria-label="Bias b"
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
        <button type="button" class="bp-btn fwd-btn" @click.stop="runForward" @keydown.stop>
          Forward →
        </button>
        <button type="button" class="bp-btn bwd-btn" @click.stop="runBackward" @keydown.stop>
          ← Backward (Chain Rule)
        </button>
        <button type="button" class="bp-btn gold-btn" @click.stop="applyWeightUpdate" @keydown.stop>
          Cập nhật w ← w - 0.5·∂L/∂w
        </button>
      </div>
    </div>

    <div class="bp-graph">
      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">Input (x, w, b)</div>
        <div class="fwd tabular">x={{ computedVals.xv }}, w={{ computedVals.wv }}, b={{ computedVals.bv }}</div>
        <div class="bwd tabular">
          {{ mode === 'bwd' ? `∂L/∂w = ${computedVals.dL_dw.toFixed(4)}` : '∂L/∂w = ?' }}
        </div>
      </div>

      <div class="bp-arrow" aria-hidden="true">→</div>

      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">u = w · x</div>
        <div class="fwd tabular">u = {{ computedVals.u.toFixed(3) }}</div>
        <div class="bwd tabular">
          {{ mode === 'bwd' ? `∂L/∂u = ${computedVals.dL_du.toFixed(4)}` : '∂L/∂u = ?' }}
        </div>
      </div>

      <div class="bp-arrow" aria-hidden="true">→</div>

      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">z = u + b</div>
        <div class="fwd tabular">z = {{ computedVals.z.toFixed(3) }}</div>
        <div class="bwd tabular">
          {{ mode === 'bwd' ? `∂L/∂z = ${computedVals.dL_dz.toFixed(4)}` : '∂L/∂z = ?' }}
        </div>
      </div>

      <div class="bp-arrow" aria-hidden="true">→</div>

      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">ŷ = σ(z)</div>
        <div class="fwd tabular">ŷ = {{ computedVals.yHat.toFixed(4) }}</div>
        <div class="bwd tabular">
          {{ mode === 'bwd' ? `∂L/∂ŷ = ${computedVals.dL_dyHat.toFixed(4)}` : '∂L/∂ŷ = ?' }}
        </div>
      </div>

      <div class="bp-arrow" aria-hidden="true">→</div>

      <div class="bp-node" :class="mode === 'fwd' ? 'fwd-lit' : 'bwd-lit'">
        <div class="op">L = ½(ŷ - y*)²</div>
        <div class="fwd tabular">L = {{ computedVals.L.toFixed(4) }}</div>
        <div class="bwd tabular">∂L/∂L = 1.000</div>
      </div>
    </div>

    <div class="bp-chain-bar" :class="mode === 'fwd' ? 'bar-fwd' : 'bar-bwd'" aria-live="polite">
      {{ explanation }}
    </div>
  </div>
</template>

<style scoped>
.bp-demo {
  background: #0e1b2e;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  max-height: 390px;
  overflow: hidden;
  color: #e2e8f0;
  font-size: 12.5px;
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
  font-weight: 700;
  color: #cbd5e1;
}

.bp-num {
  width: 64px;
  background: #070d19;
  color: #f8fafc;
  border: 1px solid rgba(56, 189, 248, 0.4);
  border-radius: 6px;
  padding: 4px 6px;
  font-size: 12.5px;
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
  background: #172a46;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.bp-btn.fwd-btn {
  background: rgba(52, 211, 153, 0.2);
  border-color: #34d399;
  color: #a7f3d0;
}

.bp-btn.bwd-btn {
  background: rgba(251, 113, 133, 0.2);
  border-color: #fb7185;
  color: #fecdd3;
}

.bp-btn.gold-btn {
  background: rgba(253, 181, 21, 0.18);
  border-color: #fdb515;
  color: #fde68a;
}

.bp-graph {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.bp-node {
  flex: 1;
  background: #070d19;
  border: 1.5px solid rgba(148, 163, 184, 0.25);
  border-radius: 9px;
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: center;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.bp-node.fwd-lit {
  border-color: #34d399;
  box-shadow: 0 0 12px rgba(52, 211, 153, 0.22);
}

.bp-node.bwd-lit {
  border-color: #fb7185;
  box-shadow: 0 0 12px rgba(251, 113, 133, 0.24);
}

.bp-node .op {
  font-weight: 700;
  font-size: 12.5px;
  color: #fdb515;
}

.bp-node .fwd {
  font-size: 12.5px;
  color: #34d399;
  font-weight: 600;
}

.bp-node .bwd {
  font-size: 12px;
  color: #fb7185;
  font-weight: 600;
}

.bp-arrow {
  color: #94a3b8;
  font-size: 16px;
  font-weight: 700;
}

.bp-chain-bar {
  background: #070d19;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  border-left: 3px solid #38bdf8;
}

.bp-chain-bar.bar-fwd {
  border-left-color: #34d399;
  color: #d1fae5;
}

.bp-chain-bar.bar-bwd {
  border-left-color: #fb7185;
  color: #ffe4e6;
}

.tabular {
  font-variant-numeric: tabular-nums;
}

button:focus-visible,
input:focus-visible {
  outline: 2px solid #fdb515;
  outline-offset: 2px;
}
</style>
