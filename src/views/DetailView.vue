<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import * as api from '../api/client.js'
import { state, toggleFavorite, isFavorited, addHistory, shouldBlock } from '../store/app.js'
import DanmakuLayer from '../components/DanmakuLayer.vue'
import CommentItem from '../components/CommentItem.vue'
import Sheet from '../components/Sheet.vue'

const route = useRoute()
const router = useRouter()
const detail = ref(null)
const source = ref('')
const comments = ref([])
const danmaku = ref([])
const liked = ref(false)
const playing = ref(true)
const progress = ref(0)

const showSheet = ref('')
const commentRef = ref(null)
const toast = ref('')
const danmakuRef = ref(null)
const videoRef = ref(null)
const dmText = ref('')
const speedOptions = ['0.5x', '1x', '1.25x', '1.5x', '2x']
const currentVideo = computed(() => {
  const d = detail.value
  if (d && d.sources && d.sources[state.clarity]) return d.sources[state.clarity]
  return d?.video || ''
})
const clarityOptions = ['高清 1080P', '超清 720P', '流畅 480P']
const sleepOptions = ['关闭', '5 分钟', '10 分钟', '15 分钟', '30 分钟', '看完本集']

async function load() {
  const data = await api.getDetail(route.params.id)
  detail.value = data
  source.value = data.source
  addHistory({ id: data.id, title: data.title, cover: data.cover, author: data.author, date: data.date })
  const c = await api.getComments(data.id)
  comments.value = c.items
  const d = await api.getDanmaku(data.id)
  danmaku.value = d.items
}

function onReply({ to, text }) {
  comments.value.push({ user: '我', text: '@' + to + ' ' + text, time: '刚刚', replies: [] })
}

function togglePlay() {
  const v = videoRef.value
  if (!v) { playing.value = !playing.value; return }
  if (v.paused) { v.play().catch(() => {}) } else { v.pause() }
}
function tick() {
  if (state.sleepTimer === '看完本集' && progress.value >= 100) {
    playing.value = false
  }
}
function onPlay() { playing.value = true }
function onPause() { playing.value = false }
function onEnded() { playing.value = false }
function onTimeUpdate(e) {
  const v = e.target
  if (v && v.duration) progress.value = (v.currentTime / v.duration) * 100
}
function onLoadedMetadata(e) {
  const v = e.target
  if (v) v.playbackRate = state.speed
}
watch(() => state.speed, (v) => { if (videoRef.value) videoRef.value.playbackRate = v })
watch(() => state.clarity, () => {
  progress.value = 0
  flashMsg('已切换清晰度')
})
let timer = null
onMounted(() => {
  load()
  timer = setInterval(tick, 500)
  setupSleep()
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
  if (sleepTimerId) clearTimeout(sleepTimerId)
  if (flashTimer) clearTimeout(flashTimer)
})

function pickSpeed(v) { state.speed = parseFloat(v); showSheet.value = '' }
function pickClarity(v) { state.clarity = v; showSheet.value = '' }
function pickSleep(v) { state.sleepTimer = v === '关闭' ? 0 : v; showSheet.value = '' }
function doDownload() {
  if (!detail.value) return
  api.startDownload(detail.value)
  showSheet.value = ''
}

function scrollComments() {
  commentRef.value?.scrollIntoView({ behavior: 'smooth' })
}
let flashTimer = null
function flashMsg(msg) {
  toast.value = msg
  clearTimeout(flashTimer)
  flashTimer = setTimeout(() => { toast.value = '' }, 1800)
}
function sendDanmaku() {
  const t = dmText.value.trim()
  if (!t) { flashMsg('请输入弹幕内容'); return }
  if (shouldBlock(t)) { flashMsg('弹幕含屏蔽词，无法发送'); return }
  if (!state.danmaku.enabled) { flashMsg('弹幕已关闭，请在设置中开启'); return }
  if (!danmakuRef.value?.send(t)) { flashMsg('弹幕发送失败'); return }
  dmText.value = ''
  flashMsg('弹幕已发送')
}

function doShare() {
  if (!detail.value) return
  const link = 'https://cheers.app/v/' + detail.value.id
  const done = () => {
    toast.value = '分享链接已复制'
    setTimeout(() => { toast.value = '' }, 1800)
  }
  if (navigator.share) {
    navigator.share({ title: detail.value.title, url: link }).catch(done)
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(link).then(done).catch(done)
  } else {
    done()
  }
}

function sleepMinutes() {
  const m = /(\d+)/.exec(String(state.sleepTimer || ''))
  return m ? parseInt(m[1], 10) : 0
}
let sleepTimerId = null
function setupSleep() {
  if (sleepTimerId) { clearTimeout(sleepTimerId); sleepTimerId = null }
  if (!sleepMinutes()) return
  sleepTimerId = setTimeout(() => {
    playing.value = false
  }, sleepMinutes() * 60 * 1000)
}
watch(() => state.sleepTimer, setupSleep)
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 flex items-center gap-3 bg-white/95 px-4 py-3 backdrop-blur">
      <button class="text-xl text-gray-700" @click="router.back()">‹</button>
      <h1 class="line-clamp-1 flex-1 text-base font-medium">{{ detail?.title || '详情' }}</h1>
      <button class="text-xl text-gray-500">⋯</button>
    </header>

    <main v-if="detail">
      <!-- 播放器区 -->
      <div class="relative aspect-video w-full bg-black" @click="togglePlay">
        <video
          ref="videoRef"
          :src="currentVideo"
          :poster="detail.cover"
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
        <div class="absolute inset-0 flex items-center justify-center">
          <button class="flex h-14 w-14 items-center justify-center rounded-full bg-white/30 text-2xl text-white backdrop-blur">
            {{ playing ? '❚❚' : '▶' }}
          </button>
        </div>
        <div class="absolute inset-x-0 bottom-0 h-1 bg-black/40">
          <div class="h-full" :style="{ width: progress + '%', background: state.themeColor }" />
        </div>
      </div>

      <div class="flex gap-2 border-b border-gray-100 px-4 py-2">
        <input v-model="dmText" type="text" maxlength="40" placeholder="说点什么…" class="flex-1 rounded-full bg-gray-100 px-3 py-1.5 text-[12px] outline-none" @keyup.enter="sendDanmaku" />
        <button class="rounded-full px-3 py-1.5 text-[12px] text-white" :style="{ background: state.themeColor }" @click="sendDanmaku">发送</button>
      </div>
      <div class="p-4">
        <h2 class="text-base font-semibold leading-snug text-gray-900">{{ detail.title }}</h2>
        <div class="mt-2 flex flex-wrap gap-3 text-[11px] text-gray-400">
          <span>{{ detail.author }}</span>
          <span>{{ detail.date }}</span>
          <span v-if="detail.plays">▶ {{ detail.plays }}</span>
          <span v-if="detail.episodes">共 {{ detail.episodes }} 集</span>
        </div>
        <p class="mt-3 text-sm leading-relaxed text-gray-600">{{ detail.desc }}</p>

        <!-- 操作栏 -->
        <div class="mt-4 flex items-center justify-around border-y border-gray-100 py-3">
          <button class="flex flex-col items-center text-[11px]" @click="liked = !liked">
            <span class="text-xl" :class="liked ? 'text-rose-500' : 'text-gray-600'">❤</span>
            <span class="mt-0.5" :class="liked ? 'text-rose-500' : 'text-gray-400'">{{ detail.likes }}</span>
          </button>
          <button class="flex flex-col items-center text-[11px]" @click="toggleFavorite(detail)">
            <span class="text-xl" :class="isFavorited(detail.id) ? 'text-amber-500' : 'text-gray-600'">⭐</span>
            <span class="mt-0.5" :class="isFavorited(detail.id) ? 'text-amber-500' : 'text-gray-400'">{{ detail.favorites }}</span>
          </button>
          <button class="flex flex-col items-center text-[11px]" @click="doDownload">
            <span class="text-xl text-gray-600">⬇</span>
            <span class="mt-0.5 text-gray-400">下载</span>
          </button>
          <button class="flex flex-col items-center text-[11px]" @click="scrollComments">
            <span class="text-xl text-gray-600">💬</span>
            <span class="mt-0.5 text-gray-400">{{ detail.comments || 0 }}</span>
          </button>
          <button class="flex flex-col items-center text-[11px]" @click="doShare">
            <span class="text-xl text-gray-600">↗</span>
            <span class="mt-0.5 text-gray-400">分享</span>
          </button>
        </div>

        <!-- 播放器设置入口 -->
        <div class="mt-4 flex flex-wrap gap-2">
          <button class="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] text-gray-600" @click="showSheet = 'speed'">倍速 {{ state.speed }}x</button>
          <button class="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] text-gray-600" @click="showSheet = 'clarity'">{{ state.clarity }}</button>
          <button class="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] text-gray-600" @click="showSheet = 'sleep'">
            定时 {{ state.sleepTimer ? state.sleepTimer : '关闭' }}
          </button>
        </div>

        <h3 ref="commentRef" class="mt-5 mb-2 text-sm font-medium text-gray-700">评论</h3>
        <ul class="space-y-3">
          <CommentItem
            v-for="(c, i) in comments"
            :key="i"
            :comment="c"
            @reply="onReply"
          />
        </ul>
      </div>
    </main>
    <p v-else class="py-20 text-center text-sm text-gray-400">加载中…</p>

    <Sheet :show="showSheet === 'speed'" title="播放倍速" @close="showSheet = ''">
      <div class="grid grid-cols-3 gap-3">
        <button
          v-for="v in speedOptions"
          :key="v"
          class="rounded-xl py-3 text-sm"
          :style="state.speed === parseFloat(v) ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
          @click="pickSpeed(v)"
        >
          {{ v }}
        </button>
      </div>
    </Sheet>

    <Sheet :show="showSheet === 'clarity'" title="清晰度" @close="showSheet = ''">
      <div class="grid grid-cols-3 gap-3">
        <button
          v-for="v in clarityOptions"
          :key="v"
          class="rounded-xl py-3 text-sm"
          :style="state.clarity === v ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
          @click="pickClarity(v)"
        >
          {{ v }}
        </button>
      </div>
    </Sheet>

    <Sheet :show="showSheet === 'sleep'" title="定时关闭" @close="showSheet = ''">
      <div class="grid grid-cols-3 gap-3">
        <button
          v-for="v in sleepOptions"
          :key="v"
          class="rounded-xl py-3 text-sm"
          :style="state.sleepTimer === v ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
          @click="pickSleep(v)"
        >
          {{ v }}
        </button>
      </div>
    </Sheet>
  </div>

    <div v-if="toast" class="pointer-events-none fixed inset-x-0 bottom-24 z-30 flex justify-center">
      <div class="rounded-full bg-black/80 px-4 py-2 text-[12px] text-white">{{ toast }}</div>
    </div>
</template>
