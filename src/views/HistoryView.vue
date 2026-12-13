<script setup>
import { state, removeHistory, clearHistory } from '../store/app.js'
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 flex items-center gap-3 bg-white/95 px-4 py-3 backdrop-blur">
      <button class="text-xl text-gray-700" @click="$router.back()">‹</button>
      <h1 class="flex-1 text-base font-medium">观看历史</h1>
      <button v-if="state.history.length" class="text-[11px] text-gray-400" @click="clearHistory">清空</button>
    </header>
    <main class="p-3">
      <p v-if="!state.history.length" class="py-16 text-center text-sm text-gray-400">还没有观看记录</p>
      <ul v-else class="space-y-3">
        <li v-for="h in state.history" :key="h.id" class="flex gap-3 rounded-2xl bg-white p-2 shadow-sm">
          <img :src="h.cover" :alt="h.title" class="h-16 w-12 shrink-0 rounded-lg object-cover" loading="lazy" />
          <div class="min-w-0 flex-1">
            <p class="line-clamp-2 text-sm text-gray-900">{{ h.title }}</p>
            <p class="mt-1 text-[11px] text-gray-400">{{ h.author }} · {{ h.date }}</p>
          </div>
          <button class="self-center text-gray-300" @click="removeHistory(h.id)">✕</button>
        </li>
      </ul>
    </main>
  </div>
</template>
