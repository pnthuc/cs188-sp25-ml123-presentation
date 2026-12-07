<template>
  <div v-if="$nav.currentPage !== 1" class="pointer-events-none select-none">
    <header
      class="fixed top-2 left-[48px] right-[48px] z-40 flex items-center justify-between pb-1.5 border-b-[1.5px] border-[#1F2BE0] font-mono text-[11px] text-[#5B627D]"
    >
      <span v-if="$frontmatter?.act" class="text-[#161D3F]">
        {{ $frontmatter.act }}
      </span>
      <div class="flex items-center gap-4 tabular-nums">
        <span
          v-if="$frontmatter?.presenter"
          :class="$frontmatter.presenter.includes('Thức') && !$frontmatter.presenter.includes('Thiện')
            ? 'text-[#C23B22]'
            : 'text-[#1F2BE0]'"
        >
          {{ $frontmatter.presenter }}
        </span>
        <span v-if="$frontmatter?.timing">{{ $frontmatter.timing }}</span>
        <span class="text-[#161D3F]">Trang {{ $nav.currentPage }} / {{ $nav.total }}</span>
      </div>
    </header>

    <div
      class="fixed bottom-[34px] left-[48px] right-[48px] z-30 border-b-[1.5px] border-[#1F2BE0]"
    />
  </div>
</template>
