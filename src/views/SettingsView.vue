<script setup>
import { ref } from 'vue'
import {
  getGatewayBase, setGatewayBase, getGatewayToken, setGatewayToken,
  getDataMode, setDataMode,
} from '../api/client.js'
import {
  state, THEMES, setTheme, addBlockWord, removeBlockWord,
  clearHistory, clearDownloads, clearSearchHistory,
} from '../store/app.js'
import SettingRow from '../components/SettingRow.vue'

const base = ref(getGatewayBase())
const token = ref(getGatewayToken())
const mode = ref(getDataMode())
const status = ref('')
const testing = ref(false)
const newBlock = ref('')

const densityOptions = ['密集', '适中', '稀疏']
const clarityOptions = ['高清 1080P', '超清 720P', '流畅 480P']
const areaOptions = ['全屏', '顶部', '底部']

function save() {
  setGatewayBase(base.value)
  setGatewayToken(token.value)
  setDataMode(mode.value)
  status.value = '已保存，重新进入页面即生效。'
}

async function test() {
  if (!base.value) {
    status.value = '请先填写网关地址。'
    return
  }
  testing.value = true
  status.value = '测试中…'
  try {
    const res = await fetch(base.value.replace(/\/+$/, '') + '/v1/search/suggests?q=a', {
      headers: token.value ? { Authorization: 'Bearer ' + token.value } : {},
    })
    status.value = res.ok ? '连接成功（HTTP ' + res.status + '），可切到「网关模式」。' : '连接失败 HTTP ' + res.status
  } catch (e) {
    status.value = '无法连接：' + e.message
  } finally {
    testing.value = false
  }
}

function addWord() {
  if (!newBlock.value.trim()) return
  addBlockWord(newBlock.value)
  newBlock.value = ''
}
</script>

<template>
  <div class="page">
    <header class="sticky top-0 z-10 flex items-center gap-3 bg-white/95 px-4 py-3 backdrop-blur">
      <button class="text-xl text-gray-700" @click="$router.back()">‹</button>
      <h1 class="text-base font-medium">设置</h1>
    </header>

    <main class="space-y-6 p-4">
      <!-- 外观与布局 -->
      <section class="rounded-2xl bg-white p-4 shadow-sm">
        <h2 class="mb-1 text-sm font-medium text-gray-700">外观与布局</h2>
        <SettingRow label="主题色" desc="选择界面主色，可跟随封面配色">
          <div class="flex gap-2">
            <button
              v-for="t in THEMES"
              :key="t.key"
              class="h-6 w-6 rounded-full"
              :style="{ background: t.color, outline: state.theme === t.key ? '2px solid #333' : 'none' }"
              :title="t.name"
              @click="setTheme(t.key)"
            />
          </div>
        </SettingRow>
        <SettingRow label="液态玻璃" desc="导航与弹层使用毛玻璃效果">
          <input v-model="state.liquidGlass" type="checkbox" class="h-4 w-4 accent-rose-500" />
        </SettingRow>
      </section>

      <!-- 播放器与弹幕 -->
      <section class="rounded-2xl bg-white p-4 shadow-sm">
        <h2 class="mb-1 text-sm font-medium text-gray-700">播放器与弹幕</h2>
<SettingRow label="默认清晰度" :desc="state.clarity">
  <div class="flex gap-2">
    <button
      v-for="c in clarityOptions"
      :key="c"
      class="rounded-full px-3 py-1 text-[11px]"
      :style="state.clarity === c ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
      @click="state.clarity = c"
    >
      {{ c }}
    </button>
  </div>
</SettingRow>
        <SettingRow label="弹幕开关" desc="开启后视频上方滚动弹幕">
          <input v-model="state.danmaku.enabled" type="checkbox" class="h-4 w-4 accent-rose-500" />
        </SettingRow>
        <SettingRow label="弹幕不透明度" :desc="String(Math.round(state.danmaku.opacity * 100)) + '%'">
          <input v-model.number="state.danmaku.opacity" type="range" min="0.1" max="1" step="0.05" class="w-24 accent-rose-500" />
        </SettingRow>
        <SettingRow label="弹幕字号" :desc="state.danmaku.fontSize + ' px'">
          <input v-model.number="state.danmaku.fontSize" type="range" min="12" max="28" step="1" class="w-24 accent-rose-500" />
        </SettingRow>
        <SettingRow label="弹幕速度" :desc="state.danmaku.speed + ' 倍'">
          <input v-model.number="state.danmaku.speed" type="range" min="0.5" max="2" step="0.1" class="w-24 accent-rose-500" />
        </SettingRow>
        <SettingRow label="同屏密度">
          <div class="flex gap-2">
            <button
              v-for="d in densityOptions"
              :key="d"
              class="rounded-full px-3 py-1 text-[11px]"
              :style="state.danmaku.density === d ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
              @click="state.danmaku.density = d"
            >
              {{ d }}
            </button>
          </div>
        </SettingRow>
        <SettingRow label="显示区域">
          <div class="flex gap-2">
            <button
              v-for="a in areaOptions"
              :key="a"
              class="rounded-full px-3 py-1 text-[11px]"
              :style="state.danmaku.area === a ? { background: state.themeColor, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
              @click="state.danmaku.area = a"
            >
              {{ a }}
            </button>
          </div>
        </SettingRow>
        <SettingRow label="弹幕屏蔽词" desc="包含这些词的弹幕将被过滤">
          <input
            v-model="newBlock"
            class="w-24 rounded-lg border border-gray-200 px-2 py-1 text-[11px] outline-none focus:border-rose-400"
            placeholder="添加"
            @keyup.enter="addWord"
          />
        </SettingRow>
        <div v-if="state.danmaku.blockWords.length" class="flex flex-wrap gap-2 pb-2">
          <span
            v-for="w in state.danmaku.blockWords"
            :key="w"
            class="flex items-center gap-1 rounded bg-gray-100 px-2 py-0.5 text-[11px] text-gray-600"
          >
            {{ w }}
            <button class="text-gray-400" @click="removeBlockWord(w)">✕</button>
          </span>
        </div>
      </section>

      <!-- 数据源与网络 -->
      <section class="rounded-2xl bg-white p-4 shadow-sm">
        <h2 class="mb-1 text-sm font-medium text-gray-700">数据源与网络</h2>
        <SettingRow label="数据源模式">
          <div class="flex gap-3">
            <label class="cursor-pointer text-[12px]" :class="mode === 'mock' ? 'text-rose-500' : 'text-gray-500'">
              <input v-model="mode" type="radio" value="mock" class="mr-1 accent-rose-500" @change="save" />
              本地示例
            </label>
            <label class="cursor-pointer text-[12px]" :class="mode === 'gateway' ? 'text-rose-500' : 'text-gray-500'">
              <input v-model="mode" type="radio" value="gateway" class="mr-1 accent-rose-500" @change="save" />
              聚合网关
            </label>
          </div>
        </SettingRow>
        <div class="py-3">
          <p class="mb-2 text-sm text-gray-900">网关地址（hongguo-multi-tv-openapi）</p>
          <input
            v-model="base"
            class="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-rose-400"
            placeholder="http://192.168.x.x:18871"
          />
        </div>
        <div class="pb-3">
          <p class="mb-2 text-sm text-gray-900">Bearer Token</p>
          <input
            v-model="token"
            class="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-rose-400"
            placeholder="可选，网关生成的访问密钥"
          />
        </div>
        <div class="flex gap-3">
          <button class="flex-1 rounded-full bg-rose-500 py-2.5 text-sm text-white disabled:opacity-50" :disabled="testing" @click="test">
            {{ testing ? '测试中…' : '测试连接' }}
          </button>
          <button class="flex-1 rounded-full bg-gray-900 py-2.5 text-sm text-white" @click="save">保存</button>
        </div>
        <p v-if="status" class="mt-3 rounded-xl bg-gray-50 p-3 text-[11px] leading-relaxed text-gray-600">{{ status }}</p>
      </section>

      <!-- 数据与存储 -->
      <section class="rounded-2xl bg-white p-4 shadow-sm">
        <h2 class="mb-1 text-sm font-medium text-gray-700">数据与存储</h2>
        <router-link to="/history" class="block py-3">
          <SettingRow label="观看历史" :desc="state.history.length + ' 条'">
            <span class="text-gray-300">›</span>
          </SettingRow>
        </router-link>
        <router-link to="/favorites" class="block py-3">
          <SettingRow label="收藏夹" :desc="state.favorites.length + ' 条'">
            <span class="text-gray-300">›</span>
          </SettingRow>
        </router-link>
        <router-link to="/downloads" class="block py-3">
          <SettingRow label="下载离线" :desc="state.downloads.length + ' 个'">
            <span class="text-gray-300">›</span>
          </SettingRow>
        </router-link>
        <div class="mt-2 flex flex-wrap gap-3">
          <button class="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] text-gray-600" @click="clearHistory">清空历史</button>
          <button class="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] text-gray-600" @click="clearDownloads">清空下载</button>
          <button class="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] text-gray-600" @click="clearSearchHistory">清空搜索历史</button>
        </div>
      </section>

      <p class="text-[11px] leading-relaxed text-gray-400">
        Cheers 复刻版：聚合 B 站 / 抖音 / 红果 的界面与交互演示，默认本地示例数据，完全免费，不包含打赏、解锁与白名单。
      </p>
    </main>
  </div>
</template>
