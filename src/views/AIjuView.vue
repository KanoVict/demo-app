<script setup>
import { ref, onMounted, computed } from 'vue'
import RankCard from '../components/RankCard.vue'
import TagRow from '../components/TagRow.vue'
import * as api from '../api/client.js'
import { state } from '../store/app.js'

const meta = api.getAijuMeta()
const rankTab = ref(meta.rankTabs[0])
const filterTab = ref(meta.filterTabs[0])
const items = ref([])
const source = ref('')
const keyword = ref('')

function rankList() {
  return api.getAijuRank ? null : null
}

async function loadRank() {
  const res = await api.getAijuRank(rankTab.value)
  items.value = res.items
  source.value = res.source
}

function loadFilter() {
  if (filterTab.value === '收藏') {
    items.value = state.favorites.map((f, i) => ({ id: f.id, rank: i + 1, title: f.title, episodes: 0, recommend: '已收藏', hot: false }))
    source.value = 'local'
    return
  }
  if (filterTab.value === '历史') {
    items.value = state.history.map((h, i) => ({ id: h.id, rank: i + 1, title: h.title, episodes: 0, recommend: h.date || '已观看', hot: false }))
    source.value = 'local'
    return
  }
  loadRank()
}

function onRankChange() {
  if (filterTab.value === '收藏' || filterTab.value === '历史') return
  loadRank()
}

function onFilterChange() {
  loadFilter()
}

const filtered = computed(() => {
  if (!keyword.value.trim()) return items.value
  const kw = keyword.value.trim()
  return items.value.filter((it) => it.title.includes(kw))
})

onMounted(loadRank)
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 px-4 pb-2 pt-3 backdrop-blur" style="background: rgba(255,255,255,0.95)">
      <div class="flex items-center justify-between">
        <h1 class="text-lg font-bold">AI剧 <span class="text-sm font-normal text-gray-400">红果漫剧</span></h1>
        <router-link to="/settings" class="text-xl leading-none text-gray-500">⚙️</router-link>
      </div>

      <div class="mt-3 flex items-center rounded-full bg-gray-100 px-4 py-2">
        <span class="mr-2 text-gray-400">🔍</span>
        <input
          v-model="keyword"
          class="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          placeholder="搜索漫剧"
        />
      </div>

      <div class="no-scrollbar mt-3 overflow-x-auto">
        <TagRow :tabs="meta.rankTabs" v-model="rankTab" :color="state.themeColor" @update:model-value="onRankChange" />
      </div>
      <div class="no-scrollbar mt-2 overflow-x-auto">
        <TagRow :tabs="meta.filterTabs" v-model="filterTab" :color="state.themeColor" @update:model-value="onFilterChange" />
      </div>
    </header>

    <main class="p-3">
      <div class="space-y-2.5">
        <RankCard v-for="item in filtered" :key="item.id" :item="item" />
      </div>
      <p v-if="!filtered.length" class="py-12 text-center text-sm text-gray-400">该分类下暂无内容</p>
    </main>
    <p class="px-4 pb-6 text-center text-[11px] text-gray-300">数据来源：{{ source || 'mock' }}</p>
  </div>
</template>
