// 本地状态仓：收藏、观看历史、下载、弹幕设置、主题等，全部存本机 localStorage。
// 真实 App 的对应数据（收藏夹、历史、下载）也是「只存在本机」，与该设计一致。
import { reactive, watch } from 'vue'

const KEY = 'cheers.state.v1'

export const THEMES = [
  { key: 'rose', name: '玫瑰', color: '#ff4d6d' },
  { key: 'violet', name: '紫罗兰', color: '#7c5cff' },
  { key: 'blue', name: '天青', color: '#3b82f6' },
  { key: 'green', name: '青柠', color: '#10b981' },
  { key: 'amber', name: '琥珀', color: '#f59e0b' },
  { key: 'warm', name: '护眼暖色', color: '#e08a4b' },
]

const defaults = {
  theme: 'rose',
  themeColor: THEMES[0].color,
  useCoverColor: false,
  liquidGlass: true,
  danmaku: {
    enabled: true,
    opacity: 0.85,
    fontSize: 16,
    speed: 1,
    density: '适中',
    area: '全屏',
    blockWords: [],
  },
  speed: 1,
  clarity: '高清 1080P',
  sleepTimer: 0,
  favorites: [],
  history: [],
  downloads: [],
  searchHistory: [],
  noTrace: false,
  follows: [],
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return clone(defaults)
    return { ...clone(defaults), ...JSON.parse(raw) }
  } catch (e) {
    return clone(defaults)
  }
}

export const state = reactive(load())

watch(
  state,
  (val) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(val))
    } catch (e) {
      /* 存储失败时忽略，不影响界面 */
    }
  },
  { deep: true },
)

export function setTheme(key) {
  const theme = THEMES.find((t) => t.key === key)
  if (theme) {
    state.theme = key
    state.themeColor = theme.color
  }
}

export function setThemeColor(color) {
  state.themeColor = color
}

// ---- 收藏 ----
export function isFavorited(id) {
  return state.favorites.some((f) => f.id === id)
}
export function toggleFavorite(item) {
  const i = state.favorites.findIndex((f) => f.id === item.id)
  if (i >= 0) state.favorites.splice(i, 1)
  else state.favorites.unshift({ id: item.id, title: item.title, cover: item.cover, author: item.author, date: item.date || '' })
  return i < 0
}

// ---- 观看历史 ----
export function addHistory(item) {
  if (!item || !item.id) return
  const i = state.history.findIndex((h) => h.id === item.id)
  if (i >= 0) state.history.splice(i, 1)
  state.history.unshift({ id: item.id, title: item.title, cover: item.cover, author: item.author || '', date: item.date || '', at: Date.now() })
  if (state.history.length > 100) state.history.length = 100
}
export function removeHistory(id) {
  const i = state.history.findIndex((h) => h.id === id)
  if (i >= 0) state.history.splice(i, 1)
}
export function clearHistory() {
  state.history = []
}

// ---- 下载 / 离线缓存 ----
export function addDownload(item) {
  if (!item || !item.id) return
  if (state.downloads.some((d) => d.id === item.id)) return
  state.downloads.unshift({ id: item.id, title: item.title, cover: item.cover, author: item.author || '', size: '12.4MB', progress: 0, status: '下载中' })
}
export function setDownloadProgress(id, progress) {
  const d = state.downloads.find((x) => x.id === id)
  if (d) {
    d.progress = progress
    if (progress >= 100) {
      d.progress = 100
      d.status = '下载完成'
    }
  }
}
export function removeDownload(id) {
  const i = state.downloads.findIndex((d) => d.id === id)
  if (i >= 0) state.downloads.splice(i, 1)
}
export function clearDownloads() {
  state.downloads = []
}

// ---- 搜索历史 ----
export function addSearchHistory(kw) {
  kw = String(kw || '').trim()
  if (!kw) return
  const i = state.searchHistory.indexOf(kw)
  if (i >= 0) state.searchHistory.splice(i, 1)
  state.searchHistory.unshift(kw)
  if (state.searchHistory.length > 20) state.searchHistory.length = 20
}
export function clearSearchHistory() {
  state.searchHistory = []
}

// ---- 关注 ----
export function isFollowing(name) {
  return state.follows.includes(name)
}
export function toggleFollow(name) {
  const i = state.follows.indexOf(name)
  if (i >= 0) state.follows.splice(i, 1)
  else state.follows.push(name)
  return i < 0
}

// ---- 弹幕设置 ----
export function addBlockWord(w) {
  w = String(w || '').trim()
  if (!w) return
  if (!state.danmaku.blockWords.includes(w)) state.danmaku.blockWords.push(w)
}
export function removeBlockWord(w) {
  const i = state.danmaku.blockWords.indexOf(w)
  if (i >= 0) state.danmaku.blockWords.splice(i, 1)
}
export function shouldBlock(text) {
  return state.danmaku.blockWords.some((w) => text && text.includes(w))
}
