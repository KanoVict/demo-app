<script setup>
import { state, toggleFollow, isFollowing } from '../store/app.js'

const stats = [
  { label: '收藏', value: state.favorites.length, to: '/favorites' },
  { label: '历史', value: state.history.length, to: '/history' },
  { label: '下载', value: state.downloads.length, to: '/downloads' },
]
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 flex items-center gap-3 bg-white/95 px-4 py-3 backdrop-blur">
      <button class="text-xl text-gray-700" @click="$router.back()">‹</button>
      <h1 class="text-base font-medium">我的</h1>
    </header>

    <main class="p-4">
      <div class="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
        <div class="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-fuchsia-400 text-2xl">📺</div>
        <div>
          <p class="text-base font-medium text-gray-900">Cheers 用户</p>
          <p class="mt-0.5 text-[11px] text-gray-400">本地演示账号 · 数据存于本机</p>
        </div>
      </div>

      <div class="mt-4 grid grid-cols-3 gap-3">
        <router-link
          v-for="s in stats"
          :key="s.label"
          :to="s.to"
          class="rounded-2xl bg-white py-4 text-center shadow-sm"
        >
          <p class="text-lg font-bold text-gray-900">{{ s.value }}</p>
          <p class="mt-0.5 text-[11px] text-gray-400">{{ s.label }}</p>
        </router-link>
      </div>

      <section class="mt-5 rounded-2xl bg-white p-4 shadow-sm">
        <h2 class="mb-2 text-sm font-medium text-gray-700">关注列表</h2>
        <p v-if="!state.follows.length" class="text-[12px] text-gray-400">还没有关注任何账号。</p>
        <ul v-else class="space-y-3">
          <li v-for="name in state.follows" :key="name" class="flex items-center justify-between">
            <span class="text-sm text-gray-700">{{ name }}</span>
            <button class="rounded-full bg-gray-100 px-3 py-1 text-[11px] text-gray-600" @click="toggleFollow(name)">取消关注</button>
          </li>
        </ul>
      </section>

      <section class="mt-5 rounded-2xl bg-white p-4 shadow-sm">
        <h2 class="mb-2 text-sm font-medium text-gray-700">更多</h2>
        <router-link to="/settings" class="block py-3 text-sm text-gray-700">
          设置 <span class="float-right text-gray-300">›</span>
        </router-link>
      </section>
    </main>
  </div>
</template>
