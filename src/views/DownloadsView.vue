<script setup>
import { state, removeDownload, clearDownloads } from '../store/app.js'
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 flex items-center gap-3 bg-white/95 px-4 py-3 backdrop-blur">
      <button class="text-xl text-gray-700" @click="$router.back()">‹</button>
      <h1 class="flex-1 text-base font-medium">下载离线</h1>
      <button v-if="state.downloads.length" class="text-[11px] text-gray-400" @click="clearDownloads">清空</button>
    </header>
    <main class="p-3">
      <p v-if="!state.downloads.length" class="py-16 text-center text-sm text-gray-400">还没有下载内容</p>
      <ul v-else class="space-y-3">
        <li v-for="d in state.downloads" :key="d.id" class="flex gap-3 rounded-2xl bg-white p-3 shadow-sm">
          <img :src="d.cover" :alt="d.title" class="h-16 w-12 shrink-0 rounded-lg object-cover" loading="lazy" />
          <div class="min-w-0 flex-1">
            <p class="line-clamp-1 text-sm text-gray-900">{{ d.title }}</p>
            <p class="mt-1 text-[11px] text-gray-400">{{ d.author }} · {{ d.size }} · {{ d.status }}</p>
            <div class="mt-2 h-1 w-full rounded-full bg-gray-100">
              <div class="h-full rounded-full bg-rose-500" :style="{ width: d.progress + '%' }" />
            </div>
          </div>
          <button class="self-center text-gray-300" @click="removeDownload(d.id)">✕</button>
        </li>
      </ul>
    </main>
  </div>
</template>
