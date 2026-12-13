<script setup>
import { ref, onMounted } from 'vue'
import * as api from '../api/client.js'
import { state, isFollowing, toggleFollow } from '../store/app.js'

const tabs = ['全部', '关注']
const active = ref('全部')
const list = ref([])
const live = ref([])

function load() {
  const all = api.getDynamics()
  list.value = active.value === '关注' ? all.filter((d) => state.follows.includes(d.name)) : all
}

onMounted(() => {
  load()
  live.value = api.getLiveRooms()
})
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 px-4 pb-3 pt-3 backdrop-blur" style="background: rgba(255,255,255,0.95)">
      <h1 class="text-lg font-bold">动态</h1>
      <div class="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
        <button
          v-for="t in tabs"
          :key="t"
          class="shrink-0 rounded-full px-3.5 py-1.5 text-[13px]"
          :style="active === t ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
          @click="(active = t), load()"
        >
          {{ t }}
        </button>
      </div>
    </header>

    <main class="p-3">
      <section v-if="active === '全部' && live.length" class="mb-4">
        <h2 class="mb-2 text-sm font-medium text-gray-700">正在直播</h2>
        <div class="no-scrollbar flex gap-3 overflow-x-auto">
          <div
            v-for="room in live"
            :key="room.id"
            class="w-28 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            <div class="relative aspect-[3/4]">
              <img :src="room.cover" :alt="room.name" class="h-full w-full object-cover" loading="lazy" />
              <span class="absolute left-1 top-1 rounded bg-red-500 px-1.5 py-0.5 text-[10px] text-white">直播</span>
            </div>
            <p class="line-clamp-1 p-2 text-[12px] text-gray-900">{{ room.name }}</p>
            <p class="px-2 pb-2 text-[10px] text-gray-400">{{ room.host }} · {{ room.viewers }}人在看</p>
          </div>
        </div>
      </section>

      <article
        v-for="d in list"
        :key="d.id"
        class="mb-3 flex gap-3 rounded-2xl bg-white p-3 shadow-sm"
      >
        <img :src="d.avatar" :alt="d.name" class="h-11 w-11 shrink-0 rounded-full object-cover" />
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-sm font-medium text-gray-900">{{ d.name }}</span>
              <span class="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500">{{ d.platform }}</span>
            </div>
            <button
              class="rounded-full px-2.5 py-1 text-[11px]"
              :style="isFollowing(d.name) ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
              @click="toggleFollow(d.name), load()"
            >
              {{ isFollowing(d.name) ? '已关注' : '关注' }}
            </button>
          </div>
          <p class="mt-1 text-sm leading-snug text-gray-700">{{ d.text }}</p>
          <p class="mt-1 text-[11px] text-gray-400">{{ d.time }}</p>
        </div>
      </article>

      <p v-if="!list.length" class="py-12 text-center text-sm text-gray-400">
        还没有关注动态，去「全部」里关注几个账号试试。
      </p>
    </main>
  </div>
</template>
