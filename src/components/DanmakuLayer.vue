<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  items: { type: Array, default: () => [] },
  playing: { type: Boolean, default: true },
  enabled: { type: Boolean, default: true },
  opacity: { type: Number, default: 0.85 },
  fontSize: { type: Number, default: 16 },
  speed: { type: Number, default: 1 },
  density: { type: String, default: '适中' },
  blockWords: { type: Array, default: () => [] },
})

const TRACKS = 6
const active = ref([])
let seq = 0
let timer = null

function maxOnScreen() {
  if (props.density === '密集') return TRACKS * 3
  if (props.density === '稀疏') return TRACKS
  return TRACKS * 2
}

function pickText() {
  const pool = props.items.length ? props.items : ['弹幕护体', '前排围观']
  const allowed = pool.filter((t) => !props.blockWords.some((w) => t && t.includes(w)))
  const list = allowed.length ? allowed : pool
  return list[Math.floor(Math.random() * list.length)] || ''
}

function addDanmaku(text) {
  if (!props.enabled || !props.playing) return false
  if (!text) return false
  if (active.value.length >= maxOnScreen()) return false
  const id = ++seq
  const track = Math.floor(Math.random() * TRACKS)
  const dur = (7 + Math.random() * 4) / Math.max(0.2, props.speed)
  active.value.push({ id, text, track, left: 100 + Math.random() * 8, dur })
  setTimeout(() => {
    active.value = active.value.filter((x) => x.id !== id)
  }, dur * 1000 + 300)
  return true
}
function spawn() {
  addDanmaku(pickText())
}
// 对外暴露：父组件可发送指定弹幕，随弹幕设置一起生效
function send(text) {
  const t = String(text || '').trim()
  if (!t) return false
  if (props.blockWords.some((w) => t.includes(w))) return false
  return addDanmaku(t)
}
defineExpose({ send })

onMounted(() => {
  timer = setInterval(spawn, 900)
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="pointer-events-none absolute inset-0 z-20 overflow-hidden" :style="{ opacity }">
    <span
      v-for="d in active"
      :key="d.id"
      class="absolute whitespace-nowrap"
      :style="{
        top: (d.track / TRACKS) * 100 + '%',
        left: d.left + '%',
        fontSize: fontSize + 'px',
        animation: 'dm-move ' + d.dur + 's linear forwards',
      }"
    >
      {{ d.text }}
    </span>
  </div>
</template>
