<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import * as api from '../api/client.js'
import { state, addHistory, toggleFollow, isFollowing, toggleFavorite, isFavorited, shouldBlock } from '../store/app.js'
import DanmakuLayer from '../components/DanmakuLayer.vue'

const route = useRoute()
const router = useRouter()
const detail = ref(null)
const danmaku = ref([])
const playing = ref(true)
const progress = ref(0)
const showControls = ref(true)
const liked = ref(false)
const following = ref(false)
const sleepNotice = ref('')
const danmakuRef = ref(null)
const videoRef = ref(null)
const dmText = ref('')
const dmToast = ref('')

const speedOptions = ['0.5x', '1x', '1.25x', '1.5x', '2x']
const currentVideo = computed(() => {
  const d = detail.value
  if (d && d.sources && d.sources[state.clarity]) return d.sources[state.clarity]
  return d?.video || ''
})

async function load() {
  const data = await api.getDetail(route.params.id)
  detail.value = data
  addHistory({ id: data.id, title: data.title, cover: data.cover, author: data.author, date: data.date })
  const d = await api.getDanmaku(data.id)
  danmaku.value = d.items
}

let timer = null
let hideTimer = null

function togglePlay() {
  const v = videoRef.value
  if (!v) { playing.value = !playing.value; flash(); return }
  if (v.paused) { v.play().catch(() => {}) } else { v.pause() }
  flash()
}
function onPlay() { playing.value = true }
function onPause() { playing.value = false }
function onEnded() {
  playing.value = false
  showControls.value = true
  if (state.sleepTimer === '看完本集') sleepNotice.value = '本集播放完毕，定时关闭已生效'
}
function onTimeUpdate(e) {
  const v = e.target
  if (v && v.duration) progress.value = (v.currentTime / v.duration) * 100
}
function onLoadedMetadata(e) {
  const v = e.target
  if (v) v.playbackRate = state.speed
}
watch(() => state.speed, (v) => { if (videoRef.value) videoRef.value.playbackRate = v })
watch(() => state.clarity, () => { progress.value = 0; flash() })
function flash() {
  showControls.value = true
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    if (playing.value) showControls.value = false
  }, 2500)
}
function tick() {
  if (state.sleepTimer === '看完本集' && progress.value >= 100) {
    playing.value = false
    showControls.value = true
    sleepNotice.value = '本集播放完毕，定时关闭已生效'
  }
}
function onPad() {
  showControls.value = !showControls.value
}
function pickSpeed(v) {
  state.speed = parseFloat(v)
  flash()
}
let dmToastTimer = null
function flashDm(msg) {
  dmToast.value = msg
  clearTimeout(dmToastTimer)
  dmToastTimer = setTimeout(() => { dmToast.value = '' }, 1500)
}
function sendDanmaku() {
  const t = dmText.value.trim()
  if (!t) { flashDm('请输入弹幕内容'); return }
  if (shouldBlock(t)) { flashDm('弹幕含屏蔽词，无法发送'); return }
  if (!state.danmaku.enabled) { flashDm('弹幕已关闭，请在设置中开启'); return }
  if (!danmakuRef.value?.send(t)) { flashDm('弹幕发送失败'); return }
  dmText.value = ''
  flashDm('弹幕已发送')
}

function sleepMinutes() {
  const m = /(\d+)/.exec(String(state.sleepTimer || ''))
  return m ? parseInt(m[1], 10) : 0
}
let sleepTimer = null
function setupSleep() {
  if (sleepTimer) { clearTimeout(sleepTimer); sleepTimer = null }
  sleepNotice.value = ''
  const mins = sleepMinutes()
  if (!mins) return
  sleepTimer = setTimeout(() => {
    playing.value = false
    showControls.value = true
    sleepNotice.value = '定时关闭已到，播放已暂停'
  }, mins * 60 * 1000)
}
watch(() => state.sleepTimer, setupSleep)

onMounted(() => {
  load()
  timer = setInterval(tick, 400)
  flash()
  setupSleep()
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
  if (sleepTimer) clearTimeout(sleepTimer)
  clearTimeout(hideTimer)
  clearTimeout(dmToastTimer)
})
</script>

<template>
  <div class="relative h-full w-full bg-black" style="max-width: 480px; margin: 0 auto">
    <div class="absolute inset-0" @click="togglePlay">
      <video
        ref="videoRef"
        :src="currentVideo"
        :poster="detail?.cover"
        controls
        playsinline
        class="h-full w-full object-cover"
        @click.stop
        @play="onPlay"
        @pause="onPause"
        @ended="onEnded"
        @timeupdate="onTimeUpdate"
        @loadedmetadata="onLoadedMetadata"
      />
      <DanmakuLayer
        ref="danmakuRef"
        :items="danmaku"
        :playing="playing"
        :enabled="state.danmaku.enabled"
        :opacity="state.danmaku.opacity"
        :font-size="state.danmaku.fontSize"
        :speed="state.danmaku.speed"
        :density="state.danmaku.density"
        :block-words="state.danmaku.blockWords"
      />
      <div v-if="!playing" class="absolute inset-0 flex items-center justify-center">
        <span class="text-5xl text-white/80">▶</span>
      </div>
    </div>

    <div v-if="dmToast" class="pointer-events-none absolute inset-x-0 top-24 z-30 flex justify-center px-4">
      <div class="rounded-full bg-black/80 px-4 py-2 text-[12px] text-white">{{ dmToast }}</div>
    </div>
    <div v-if="sleepNotice" class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-8">
      <div class="rounded-lg bg-black/80 px-3 py-2 text-center text-[12px] text-white">{{ sleepNotice }}</div>
    </div>

    <!-- 顶部栏 -->
    <div
      class="absolute inset-x-0 top-0 flex items-center gap-3 px-4 pt-4"
      :class="showControls ? 'opacity-100' : 'opacity-0'"
      style="transition: opacity 0.2s"
    >
      <button class="text-white" @click.stop="router.back()">‹</button>
      <h1 class="line-clamp-1 flex-1 text-sm font-medium text-white">{{ detail?.author || '' }}</h1>
      <button class="text-white" @click.stop="toggleFollow(detail.author), following = isFollowing(detail.author)">{{ following ? '已关注' : '关注' }}</button>
    </div>

    <!-- 底部信息与控件 -->
    <div
      class="absolute inset-x-0 bottom-0 px-4 pb-6 pt-20"
      :class="showControls ? 'opacity-100' : 'opacity-0'"
      style="transition: opacity 0.2s"
    >
      <div class="flex items-center gap-3">
        <button class="text-2xl text-white" @click.stop="togglePlay">
          {{ playing ? '❚❚' : '▶' }}
        </button>
        <span class="text-sm text-white">{{ detail?.title }}</span>
      </div>
      <p class="mt-1 text-[11px] text-white/70">{{ detail?.desc }}</p>
      <div class="mt-2 flex gap-2">
        <input v-model="dmText" type="text" maxlength="40" placeholder="说点什么…" class="flex-1 rounded-full bg-white/20 px-3 py-1.5 text-[12px] text-white outline-none placeholder-white/50" @click.stop />
        <button class="rounded-full px-3 py-1.5 text-[12px] text-white" :style="{ background: state.themeColor }" @click.stop="sendDanmaku">发送</button>
      </div>

      <div class="mt-3 h-1 w-full rounded-full bg-white/30">
        <div class="h-full rounded-full" :style="{ width: progress + '%', background: state.themeColor }" />
      </div>

      <div class="mt-3 flex items-center justify-around text-white">
        <button class="flex flex-col items-center text-[11px]" :class="liked ? 'text-rose-500' : ''" @click.stop="liked = !liked">❤</button>
        <button class="flex flex-col items-center text-[11px]" :class="isFavorited(detail.id) ? 'text-amber-500' : ''" @click.stop="toggleFavorite(detail)">⭐</button>
        <button class="flex flex-col items-center text-[11px]" @click.stop="router.push('/detail/' + route.params.id)">💬</button>
        <button
          class="rounded-full px-3 py-1.5 text-[11px]"
          :style="{ background: state.themeColor }"
          @click.stop="showControls = !showControls"
        >
          倍速 {{ state.speed }}x
        </button>
      </div>
    </div>

    <!-- 倍速面板 -->
    <div
      v-if="showControls && speedOptions.length"
      class="absolute right-4 bottom-36 w-28 rounded-2xl bg-black/70 p-2 backdrop-blur"
    >
      <button
        v-for="v in speedOptions"
        :key="v"
        class="block w-full rounded-lg py-1.5 text-left text-[12px] text-white"
        :class="state.speed === parseFloat(v) ? 'font-bold' : 'opacity-70'"
        @click.stop="pickSpeed(v)"
      >
        {{ v }}
      </button>
    </div>
  </div>
</template>
