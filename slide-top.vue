<template>
  <header
    v-if="$nav.currentPage !== 1"
    class="fixed top-2 left-4 z-40 flex items-center gap-2 pointer-events-none select-none"
  >
    <span
      v-if="$frontmatter?.act"
      class="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tracking-wide uppercase bg-[#fdb515]/15 text-[#fdb515] border border-[#fdb515]/35"
    >
      {{ $frontmatter.act }}
    </span>
    <span
      v-if="$frontmatter?.presenter"
      class="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border"
      :class="$frontmatter.presenter.includes('Thiện') && $frontmatter.presenter.includes('Thức')
        ? 'bg-[#a78bfa]/15 text-[#c4b5fd] border-[#a78bfa]/40'
        : $frontmatter.presenter.includes('Thiện')
          ? 'bg-[#38bdf8]/15 text-[#7dd3fc] border-[#38bdf8]/40'
          : 'bg-[#34d399]/15 text-[#6ee7b7] border-[#34d399]/40'"
    >
      {{ $frontmatter.presenter }}
    </span>
    <span
      v-if="$frontmatter?.timing"
      class="px-2 py-0.5 rounded-full text-[10px] font-mono tabular-nums bg-slate-900/80 text-slate-300 border border-slate-700/70"
    >
      {{ $frontmatter.timing }}
    </span>
  </header>
</template>
