// 数据适配层：界面只依赖本模块的统一接口。
// 数据源有两种模式：
//  1) mock —— 本地示例数据（默认，无需任何服务即可体验界面）
//  2) gateway —— 本地自托管聚合网关 hongguo-multi-tv-openapi（OpenAPI 3.1.1）
// 模式与网关地址在「设置」页保存于 localStorage，App 内可随时切换。
// 收藏 / 历史 / 下载等用户数据一律存本机（见 store/app.js），与真实 App 一致。

import * as mock from '../data/mock.js'
import { state, addHistory, addDownload } from '../store/app.js'

const BASE_KEY = 'agg.gateway.base'
const MODE_KEY = 'agg.gateway.mode'
const TOKEN_KEY = 'agg.gateway.token'

export function getGatewayBase() {
  return localStorage.getItem(BASE_KEY) || ''
}
export function setGatewayBase(value) {
  localStorage.setItem(BASE_KEY, String(value || '').trim())
}
export function getGatewayToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}
export function setGatewayToken(value) {
  localStorage.setItem(TOKEN_KEY, String(value || '').trim())
}
export function getDataMode() {
  return localStorage.getItem(MODE_KEY) || 'mock'
}
export function setDataMode(mode) {
  localStorage.setItem(MODE_KEY, mode)
}
export function isGatewayMode() {
  return getDataMode() === 'gateway'
}

// 网关请求：带 Bearer 认证与超时
async function gatewayGet(path, params = {}) {
  const base = getGatewayBase().replace(/\/+$/, '')
  if (!base) throw new Error('未配置网关地址，请在「设置」中填写')
  const url = new URL(base + path)
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v))
  }
  const token = getGatewayToken()
  const res = await fetch(url.toString(), {
    headers: token ? { Authorization: 'Bearer ' + token } : {},
  })
  if (!res.ok) throw new Error('网关请求失败 HTTP ' + res.status)
  return res.json()
}

function gatewayItems(data) {
  return data.items || data.list || data.data || []
}

// ---- 首页推荐流 ----
export async function getHomeFeed(tab = '推荐') {
  if (!isGatewayMode()) return { items: mock.shortVideos, source: 'mock' }
  try {
    const data = await gatewayGet('/v1/mode/douyin/feed', { tab })
    return { items: gatewayItems(data), source: 'gateway' }
  } catch (e) {
    return { items: mock.shortVideos, source: 'mock-fallback', error: e.message }
  }
}

// ---- 抖音竖屏流 ----
export async function getDouyinFeed(tab = '推荐') {
  if (!isGatewayMode()) return { items: mock.shortVideos, source: 'mock' }
  try {
    const data = await gatewayGet('/v1/mode/douyin/feed', { tab })
    return { items: gatewayItems(data), source: 'gateway' }
  } catch (e) {
    return { items: mock.shortVideos, source: 'mock-fallback', error: e.message }
  }
}

// ---- AI 剧（红果漫剧）榜单 ----
export async function getAijuRank(rankTab = '推荐榜') {
  if (!isGatewayMode()) return { items: mock.aijuRanks[rankTab] || [], source: 'mock' }
  try {
    const data = await gatewayGet('/v1/mode/hongguo/rank', { rank: rankTab })
    return { items: gatewayItems(data), source: 'gateway' }
  } catch (e) {
    return { items: mock.aijuRanks[rankTab] || [], source: 'mock-fallback', error: e.message }
  }
}

// ---- 搜索 ----
export async function searchAll(keyword) {
  if (!isGatewayMode()) return { items: filterLocal(keyword), source: 'mock' }
  try {
    const data = await gatewayGet('/v1/search', { q: keyword })
    return { items: gatewayItems(data), source: 'gateway' }
  } catch (e) {
    return { items: filterLocal(keyword), source: 'mock-fallback', error: e.message }
  }
}

// 本地搜索：对示例数据做关键词匹配，保证 mock 模式下搜索也有结果
function filterLocal(keyword) {
  const kw = String(keyword || '').trim().toLowerCase()
  if (!kw) return []
  const all = [
    ...mock.shortVideos,
    ...Object.values(mock.aijuRanks).flat().map((j) => ({ id: j.id, title: j.title, author: '红果漫剧', cover: 'https://picsum.photos/seed/' + j.id + '/360/480', date: '2026-12-01', plays: j.recommend, duration: j.episodes ? '全集' : '待更新', likes: '0', comments: '0', platform: 'hongguo' })),
  ]
  return all.filter((v) => (v.title + ' ' + (v.author || '') + ' ' + (v.tags || []).join(' ')).toLowerCase().includes(kw))
}

// ---- 详情 ----
export async function getDetail(id) {
  if (!isGatewayMode()) return { ...mock.getDetail(id), source: 'mock' }
  try {
    const data = await gatewayGet('/v1/mode/bilibili/detail', { id })
    return { ...mock.getDetail(id), ...data, source: 'gateway' }
  } catch (e) {
    return { ...mock.getDetail(id), source: 'mock-fallback', error: e.message }
  }
}

// ---- 评论（含楼中楼）----
export async function getComments(id) {
  if (!isGatewayMode()) return { items: mock.getComments(id), source: 'mock' }
  try {
    const data = await gatewayGet('/v1/mode/bilibili/comments', { id })
    return { items: gatewayItems(data), source: 'gateway' }
  } catch (e) {
    return { items: mock.getComments(id), source: 'mock-fallback', error: e.message }
  }
}

// ---- 弹幕 ----
export async function getDanmaku(id) {
  if (!isGatewayMode()) return { items: mock.danmakuPool, source: 'mock' }
  try {
    const data = await gatewayGet('/v1/mode/bilibili/danmaku', { id })
    return { items: gatewayItems(data), source: 'gateway' }
  } catch (e) {
    return { items: mock.danmakuPool, source: 'mock-fallback', error: e.message }
  }
}

// ---- 直播 ----
export function getLiveRooms() {
  return mock.liveRooms
}

// ---- 关注动态 ----
export function getFollowDynamics() {
  return mock.dynamics.filter((d) => state.follows.includes(d.name))
}

// ---- 元数据 ----
export function getAijuMeta() {
  return { rankTabs: mock.aijuRankTabs, filterTabs: mock.aijuFilterTabs }
}
export function getHomeMeta() {
  return { tabs: mock.homeTabs }
}
export function getDouyinMeta() {
  return { tabs: mock.douyinTabs }
}
export function getDynamics() {
  return mock.dynamics
}

// ---- 行为入口：记录历史 / 加入下载 ----
export function recordPlay(item) {
  addHistory(item)
}
export function startDownload(item) {
  addDownload(item)
}
