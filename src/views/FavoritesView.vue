<script setup>
import { useRouter } from 'vue-router'
import { state, toggleFavorite } from '../store/app.js'

const router = useRouter()
function open(item) {
  router.push('/detail/' + item.id)
}
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 flex items-center gap-3 bg-white/95 px-4 py-3 backdrop-blur">
      <button class="text-xl text-gray-700" @click="$router.back()">‹</button>
      <h1 class="text-base font-medium">收藏夹</h1>
    </header>
    <main class="p-3">
      <p v-if="!state.favorites.length" class="py-16 text-center text-sm text-gray-400">还没有收藏内容</p>
      <div v-else class="grid grid-cols-2 gap-3">
        <article v-for="f in state.favorites" :key="f.id" class="overflow-hidden rounded-2xl bg-white shadow-sm" @click="open(f)">
          <div class="relative aspect-[3/4] bg-gray-100">
            <img :src="f.cover" :alt="f.title" class="h-full w-full object-cover" loading="lazy" />
          </div>
          <div class="p-2.5">
            <h3 class="line-clamp-2 text-sm text-gray-900">{{ f.title }}</h3>
            <p class="mt-1 text-[11px] text-gray-400">{{ f.author }}</p>
            <button class="mt-1 text-[11px] text-gray-400" @click.stop="toggleFavorite(f)">取消收藏</button>
          </div>
        </article>
      </div>
    </main>
  </div>
</template>
