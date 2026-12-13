import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', name: 'home', component: () => import('../views/HomeView.vue'), meta: { tab: 'home' } },
  { path: '/dynamic', name: 'dynamic', component: () => import('../views/DynamicView.vue'), meta: { tab: 'dynamic' } },
  { path: '/search', name: 'search', component: () => import('../views/SearchView.vue'), meta: { tab: 'search' } },
  { path: '/aiju', name: 'aiju', component: () => import('../views/AIjuView.vue'), meta: { tab: 'aiju' } },
  { path: '/douyin', name: 'douyin', component: () => import('../views/DouyinView.vue'), meta: { tab: 'douyin' } },
  { path: '/me', name: 'me', component: () => import('../views/MeView.vue'), meta: { tab: 'me' } },
  { path: '/detail/:id', name: 'detail', component: () => import('../views/DetailView.vue') },
  { path: '/player/:id', name: 'player', component: () => import('../views/PlayerView.vue') },
  { path: '/history', name: 'history', component: () => import('../views/HistoryView.vue') },
  { path: '/favorites', name: 'favorites', component: () => import('../views/FavoritesView.vue') },
  { path: '/downloads', name: 'downloads', component: () => import('../views/DownloadsView.vue') },
  { path: '/settings', name: 'settings', component: () => import('../views/SettingsView.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
