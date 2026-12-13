<script setup>
import { useRoute } from 'vue-router'
import { state } from '../store/app.js'

const tabs = [
  { name: 'home', label: '首页', icon: '🏠', to: '/home' },
  { name: 'dynamic', label: '动态', icon: '📡', to: '/dynamic' },
  { name: 'search', label: '搜索', icon: '🔍', to: '/search' },
  { name: 'aiju', label: 'AI剧', icon: '🎬', to: '/aiju' },
  { name: 'douyin', label: '抖音', icon: '🎵', to: '/douyin' },
  { name: 'me', label: '我的', icon: '👤', to: '/me' },
]

const route = useRoute()
const active = () => route.meta.tab
const color = (name) => (active() === name ? state.themeColor : undefined)
</script>

<template>
  <nav
    class="fixed bottom-0 left-1/2 z-40 w-[480px] max-w-full -translate-x-1/2 border-t border-black/5 bg-white/95 backdrop-blur"
    style="padding-bottom: var(--safe-bottom)"
  >
    <ul class="flex h-14">
      <li v-for="t in tabs" :key="t.name" class="flex-1">
        <router-link
          :to="t.to"
          class="flex h-full flex-col items-center justify-center gap-0.5 text-xs"
          :style="{ color }"
        >
          <span class="text-lg leading-none">{{ t.icon }}</span>
          <span>{{ t.label }}</span>
        </router-link>
      </li>
    </ul>
  </nav>
</template>
