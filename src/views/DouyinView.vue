<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import * as api from '../api/client.js'
import { state } from '../store/app.js'

const router = useRouter()
const meta = api.getDouyinMeta()
const activeTab = ref(meta.tabs[0])
const items = ref([])
const source = ref('')

async function load() {
  const res = await api.getDouyinFeed(activeTab.value)
  items.value = res.items
  source.value = res.source
}

onMounted(load)
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 px-4 pb-2 pt-3 backdrop-blur" style="background: rgba(255,255,255,0.95)">
      <div class="flex items-center justify-between">
        <h1 class="text-lg font-bold">抖音</h1>
        <router-link to="/settings" class="text-xl leading-none text-gray-500">⚙️</router-link>
      </div>
      <div class="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
        <button
          v-for="t in meta.tabs"
          :key="t"
          class="shrink-0 rounded-full px-3.5 py-1.5 text-[13px]"
          :style="activeTab === t ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
          @click="(activeTab = t), load()"
        >
          {{ t }}
        </button>
      </div>
    </header>

    <main class="space-y-3 p-3">
      <article
        v-for="item in items"
        :key="item.id"
        class="overflow-hidden rounded-2xl bg-white shadow-sm"
        @click="router.push('/player/' + item.id)"
      >
        <div class="relative aspect-[9/16] w-full max-w-[260px] bg-gray-100">
          <img :src="item.cover" :alt="item.title" class="h-full w-full object-cover" loading="lazy" />
          <span
            class="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[11px] text-white"
          >
            {{ item.duration }}
          </span>
        </div>
        <div class="p-3">
          <h3 class="line-clamp-2 text-sm leading-snug text-gray-900">{{ item.title }}</h3>
          <div class="mt-2 flex items-center justify-between text-[11px] text-gray-400">
            <span class="line-clamp-1">{{ item.author }}</span>
            <span>❤ {{ item.likes }}</span>
          </div>
          <p class="mt-1 text-[11px] text-gray-300">▶ {{ item.plays }} · {{ item.date }}</p>
        </div>
      </article>
    </main>
    <p class="px-4 pb-6 text-center text-[11px] text-gray-300">数据来源：{{ source || 'mock' }} · 点击进入竖屏播放</p>
  </div>
</template>
