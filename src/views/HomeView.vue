<script setup>
import { ref, onMounted } from 'vue'
import VideoCard from '../components/VideoCard.vue'
import TagRow from '../components/TagRow.vue'
import * as api from '../api/client.js'
import { state } from '../store/app.js'

const meta = api.getHomeMeta()
const activeTab = ref(meta.tabs[0])
const items = ref([])
const source = ref('')
const refreshing = ref(false)

async function load() {
  const res = await api.getHomeFeed(activeTab.value)
  items.value = res.items
  source.value = res.source
}

async function refresh() {
  refreshing.value = true
  await load()
  refreshing.value = false
}

onMounted(load)
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 px-4 pb-2 pt-3 backdrop-blur" style="background: rgba(255,255,255,0.95)">
      <div class="flex items-center justify-between">
        <h1 class="text-lg font-bold" :style="{ color: state.themeColor }">Cheers</h1>
        <router-link to="/settings" class="text-xl leading-none text-gray-500">⚙️</router-link>
      </div>
      <div class="mt-3">
        <router-link
          to="/search"
          class="block rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-400"
        >
          搜索 B站 / 抖音 / 红果
        </router-link>
      </div>
      <div class="no-scrollbar mt-3 overflow-x-auto">
        <TagRow :tabs="meta.tabs" v-model="activeTab" :color="state.themeColor" @update:model-value="load" />
      </div>
    </header>

    <main class="grid grid-cols-2 gap-3 p-3">
      <VideoCard v-for="item in items" :key="item.id" :item="item" />
    </main>
    <p class="px-4 pb-6 text-center text-[11px] text-gray-300">
      数据来源：{{ source || 'mock' }} · 下拉可刷新
    </p>
    <div
      class="pointer-events-none fixed inset-x-0 bottom-20 z-30 mx-auto w-[480px] max-w-full text-center text-[11px] text-gray-400"
    >
      <span v-if="refreshing">正在刷新…</span>
    </div>
  </div>
</template>
