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
  { label: '1', page: 10, title: 'Mô phỏng 1: Naïve Bayes và Laplace' },
  { label: '2', page: 15, title: 'Mô phỏng 2: Perceptron 2D' },
  { label: '3', page: 22, title: 'Mô phỏng 3: Hạ gradient' },
  { label: '4A', page: 26, title: 'Mô phỏng 4A: Mạng nơ-ron XOR' },
  { label: '4B', page: 28, title: 'Mô phỏng 4B: Lan truyền ngược' },
]

onUnmounted(() => {
  if (timerId) clearInterval(timerId)
})
</script>

<template>
  <div class="fixed bottom-[4px] right-[48px] z-50 flex items-center gap-3 pointer-events-none select-none font-mono text-[11px]">
    <div class="flex items-center gap-1 bg-[#F5F2E8] border border-[#1F2BE0]/30 px-2 py-0.5 pointer-events-auto">
      <span class="text-[#5B627D] mr-1">Mô phỏng:</span>
      <button
        v-for="d in demos"
        :key="d.page"
        type="button"
        :title="d.title"
        class="px-1.5 py-0.5 border cursor-pointer transition-none"
        :class="$nav.currentPage === d.page
          ? 'bg-[#1F2BE0] text-[#F5F2E8] border-[#1F2BE0]'
          : 'bg-[#F5F2E8] text-[#1F2BE0] border-[#1F2BE0]/30 hover:border-[#1F2BE0]'"
        @click.stop="$nav.go(d.page)"
        @keydown.stop
      >
        {{ d.label }}
      </button>
    </div>

    <div class="flex items-center gap-1 bg-[#F5F2E8] border border-[#1F2BE0]/30 px-2 py-0.5 pointer-events-auto">
      <button
        type="button"
        title="Đổi chế độ thời lượng 45p / 73p"
        class="px-1.5 py-0.5 border cursor-pointer"
        :class="paceMode === '73p'
          ? 'bg-[#1F2BE0] text-[#F5F2E8] border-[#1F2BE0]'
          : 'bg-[#EBE6D6] text-[#161D3F] border-[#1F2BE0]/30'"
        @click.stop="togglePace"
        @keydown.stop
      >
        {{ paceMode }}
      </button>
      <button
        type="button"
        title="Nhấn để chạy hoặc tạm dừng, nhấn đúp để đặt lại"
        class="px-1.5 py-0.5 border tabular-nums cursor-pointer"
        :class="running
          ? 'bg-[#1F2BE0] text-[#F5F2E8] border-[#1F2BE0]'
          : 'bg-[#EBE6D6] text-[#161D3F] border-[#1F2BE0]/30'"
        @click.stop="toggleTimer"
        @dblclick.stop="resetTimer"
        @keydown.stop
      >
        {{ fmt(seconds) }}
      </button>
    </div>
  </div>
</template>
