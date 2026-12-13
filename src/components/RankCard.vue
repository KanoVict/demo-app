<script setup>
defineProps({
  item: { type: Object, required: true },
})
</script>

<template>
  <div class="flex gap-3 rounded-2xl bg-white p-3 shadow-sm">
    <div
      class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold"
      :class="item.rank <= 3 ? 'bg-gradient-to-br from-rose-500 to-orange-400 text-white' : 'bg-gray-100 text-gray-500'"
    >
      {{ item.rank }}
    </div>
    <div class="min-w-0 flex-1">
      <div class="flex items-center gap-2">
        <h3 class="line-clamp-1 text-sm font-medium text-gray-900">{{ item.title }}</h3>
        <span v-if="item.hot" class="shrink-0 rounded bg-rose-50 px-1.5 py-0.5 text-[10px] text-rose-500">热</span>
        <span v-if="item.reserved" class="shrink-0 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-500">已预约</span>
      </div>
      <div class="mt-1.5 flex items-center gap-3 text-[11px] text-gray-400">
        <span>{{ item.episodes > 0 ? item.episodes + '集' : '待更新' }}</span>
        <span>推荐 {{ item.recommend }}</span>
      </div>
    </div>
  </div>
</template>
