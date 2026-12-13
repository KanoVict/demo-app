<script setup>
import { ref } from 'vue'
import VideoCard from '../components/VideoCard.vue'
import * as api from '../api/client.js'
import { state, addSearchHistory, clearSearchHistory } from '../store/app.js'

const keyword = ref('')
const hotWords = ['AI漫剧', '重生', '赘婿', '赛博城市', '本地大模型', '短剧']
const results = ref([])
const searched = ref(false)
const loading = ref(false)

async function doSearch() {
  const kw = keyword.value.trim()
  if (!kw) return
  if (!state.noTrace) addSearchHistory(kw)
  searched.value = true
  loading.value = true
  const res = await api.searchAll(kw)
  results.value = res.items
  loading.value = false
}

function pickHot(w) {
  keyword.value = w
  doSearch()
}

function clearHistory() {
  clearSearchHistory()
}
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 px-4 pb-3 pt-3 backdrop-blur" style="background: rgba(255,255,255,0.95)">
      <h1 class="mb-3 text-lg font-bold">搜索</h1>
      <div class="flex items-center rounded-full bg-gray-100 px-4 py-2">
        <span class="mr-2 text-gray-400">🔍</span>
        <input
          v-model="keyword"
          class="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          placeholder="搜索 B站 / 抖音 / 红果"
          @keyup.enter="doSearch"
        />
      </div>
    </header>

    <main class="p-3">
      <section v-if="!searched">
        <div class="mb-4 flex items-center justify-between">
          <h2 class="text-sm font-medium text-gray-700">搜索历史</h2>
          <button
            v-if="!state.noTrace && state.searchHistory.length"
            class="text-[11px] text-gray-400"
            @click="clearHistory"
          >
            清空
          </button>
        </div>
        <div v-if="!state.noTrace && state.searchHistory.length" class="mb-5 flex flex-wrap gap-2">
          <button
            v-for="w in state.searchHistory"
            :key="w"
            class="rounded-full bg-gray-100 px-3.5 py-1.5 text-[13px] text-gray-600"
            @click="(keyword = w), doSearch()"
          >
            {{ w }}
          </button>
        </div>

        <div class="mb-2 flex items-center justify-between">
          <h2 class="text-sm font-medium text-gray-700">热门搜索</h2>
          <label class="flex items-center gap-1 text-[11px] text-gray-400">
            <input v-model="state.noTrace" type="checkbox" class="accent-rose-500" />
            无痕
          </label>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="w in hotWords"
            :key="w"
            class="rounded-full bg-gray-100 px-3.5 py-1.5 text-[13px] text-gray-600"
            @click="pickHot(w)"
          >
            {{ w }}
          </button>
        </div>
      </section>

      <section v-else>
        <p class="mb-3 text-xs text-gray-400">
          「{{ keyword }}」的搜索结果<span v-if="loading"> · 搜索中…</span>
        </p>
        <div v-if="results.length" class="grid grid-cols-2 gap-3">
          <VideoCard v-for="item in results" :key="item.id" :item="item" />
        </div>
        <p v-else class="py-12 text-center text-sm text-gray-400">
          暂无结果，请换个关键词或在设置中开启网关
        </p>
      </section>
    </main>
  </div>
</template>
