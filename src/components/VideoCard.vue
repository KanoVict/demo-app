<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  item: { type: Object, required: true },
})

const router = useRouter()
const go = () => router.push('/detail/' + props.item.id)
const platformLabel = (p) => ({ bilibili: 'B站', douyin: '抖音', hongguo: '红果' }[p] || '聚合')
const platformClass = (p) => (p === 'bilibili' ? 'bg-sky-500/90' : p === 'douyin' ? 'bg-fuchsia-500/90' : 'bg-rose-500/90')
</script>

<template>
  <article class="overflow-hidden rounded-2xl bg-white shadow-sm" @click="go">
    <div class="relative aspect-[3/4] w-full bg-gray-100">
      <img :src="item.cover" :alt="item.title" class="h-full w-full object-cover" loading="lazy" />
      <span
        class="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[11px] text-white"
      >
        {{ item.duration }}
      </span>
      <span
        class="absolute left-2 top-2 rounded px-1.5 py-0.5 text-[11px] text-white"
        :class="platformClass(item.platform)"
      >
        {{ platformLabel(item.platform) }}
      </span>
    </div>
    <div class="p-2.5">
      <h3 class="line-clamp-2 text-sm leading-snug text-gray-900">{{ item.title }}</h3>
      <div class="mt-2 flex items-center justify-between text-[11px] text-gray-400">
        <span class="line-clamp-1">{{ item.author }} · {{ item.date }}</span>
        <span>▶ {{ item.plays }}</span>
      </div>
      <div class="mt-1.5 flex items-center gap-3 text-[11px] text-gray-400">
        <span>❤ {{ item.likes }}</span>
        <span>💬 {{ item.comments }}</span>
      </div>
      <div v-if="item.tags?.length" class="no-scrollbar mt-1.5 flex gap-1.5 overflow-x-auto">
        <span
          v-for="tag in item.tags"
          :key="tag"
          class="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500"
        >
          #{{ tag }}
        </span>
      </div>
    </div>
  </article>
</template>
