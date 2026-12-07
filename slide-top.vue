<template>
  <div v-if="$nav.currentPage !== 1" class="pointer-events-none select-none">
    <header
      class="fixed top-2 left-[48px] right-[48px] z-40 flex items-center justify-between pb-1.5 border-b-[1.5px] border-[#1F2BE0] font-mono text-[11px] text-[#5B627D]"
    >
      <span v-if="$frontmatter?.act" class="text-[#161D3F]">
        {{ $frontmatter.act }}
      </span>
      <span class="tabular-nums text-[#161D3F]">
        {{ $nav.currentPage }} / {{ $nav.total }}
      </span>
    </header>

    <div
      class="fixed bottom-[34px] left-[48px] right-[48px] z-30 border-b-[1.5px] border-[#1F2BE0]"
    />
  </div>
</template>
