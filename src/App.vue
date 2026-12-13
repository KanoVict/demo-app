<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppNav from './components/AppNav.vue'

const route = useRoute()
// 播放器等沉浸式页面不显示底部导航
const showNav = computed(() => Boolean(route.meta.tab) && route.name !== 'player')
</script>

<template>
  <router-view v-slot="{ Component }">
    <component :is="Component" />
  </router-view>
  <AppNav v-if="showNav" />
</template>
