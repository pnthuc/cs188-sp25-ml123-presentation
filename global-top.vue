<script setup>
import { ref, onUnmounted } from 'vue'

const paceMode = ref('45p')
const seconds = ref(0)
const running = ref(false)
let timerId = null

function fmt(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0')
  const s = String(sec % 60).padStart(2, '0')
  return `${m}:${s}`
}

function toggleTimer() {
  if (running.value) {
    clearInterval(timerId)
    timerId = null
    running.value = false
  } else {
    running.value = true
    timerId = setInterval(() => {
      seconds.value += 1
    }, 1000)
  }
}

function resetTimer() {
  seconds.value = 0
}

function togglePace() {
  paceMode.value = paceMode.value === '45p' ? '73p' : '45p'
}

const demos = [
  { label: 'NB', page: 9, title: 'Demo 1: Naive Bayes & Laplace' },
  { label: 'Perc', page: 14, title: 'Demo 2: Perceptron 2D' },
  { label: 'GD', page: 21, title: 'Demo 3: Gradient Descent' },
  { label: 'XOR', page: 25, title: 'Demo 4A: Neural Net XOR' },
  { label: 'BP', page: 26, title: 'Demo 4B: Backprop Graph' },
]

onUnmounted(() => {
  if (timerId) clearInterval(timerId)
})
</script>

<template>
  <div class="fixed top-2 right-3 z-50 flex items-center gap-1.5 pointer-events-none select-none">
    <div class="flex items-center gap-1 bg-[#0b1526]/90 border border-slate-700/70 rounded-lg px-1.5 py-1 backdrop-blur pointer-events-auto shadow-lg">
      <span class="text-[10px] font-bold text-slate-400 px-1">Demos:</span>
      <button
        v-for="d in demos"
        :key="d.page"
        type="button"
        :title="d.title"
        class="px-1.5 py-0.5 rounded text-[10.5px] font-bold transition cursor-pointer"
        :class="$nav.currentPage === d.page
          ? 'bg-[#38bdf8] text-[#070d19]'
          : 'bg-[#38bdf8]/15 text-[#38bdf8] hover:bg-[#38bdf8]/30'"
        @click.stop="$nav.go(d.page)"
        @keydown.stop
      >
        {{ d.label }}
      </button>
    </div>

    <div class="flex items-center gap-1 bg-[#0b1526]/90 border border-slate-700/70 rounded-lg px-1.5 py-1 backdrop-blur pointer-events-auto shadow-lg">
      <button
        type="button"
        title="Đổi chế độ thời lượng 45p / 73p"
        class="px-1.5 py-0.5 rounded text-[10.5px] font-bold cursor-pointer transition"
        :class="paceMode === '73p'
          ? 'bg-[#fdb515] text-[#070d19]'
          : 'bg-[#fdb515]/15 text-[#fdb515] hover:bg-[#fdb515]/30'"
        @click.stop="togglePace"
        @keydown.stop
      >
        ⏱ {{ paceMode }}
      </button>
      <button
        type="button"
        title="Click: Chạy/Tạm dừng • Double-click: Reset"
        class="px-1.5 py-0.5 rounded text-[10.5px] font-mono tabular-nums font-bold cursor-pointer transition"
        :class="running
          ? 'bg-[#34d399]/20 text-[#34d399] border border-[#34d399]/50'
          : 'bg-slate-800 text-slate-200 hover:bg-slate-700'"
        @click.stop="toggleTimer"
        @dblclick.stop="resetTimer"
        @keydown.stop
      >
        {{ fmt(seconds) }}
      </button>
    </div>
  </div>
</template>
