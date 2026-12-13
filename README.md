# 聚合 App（复刻 · Cheers）

复刻第三方聚合应用 **Cheers**：把 **B 站 / 抖音 / 红果（AI 剧、漫剧）** 聚合到一个移动端 App 里。
首页信息流、动态、搜索、AI 剧榜单、抖音竖屏流、视频详情、竖屏播放器、我的、历史 / 收藏 / 下载等页面全部实现，
前端壳 + 数据适配层，默认使用本地示例数据即可完整体验，接入免费开源聚合网关后可切换为真实数据。
播放器支持弹幕展示与发送（受弹幕开关与屏蔽词约束）、倍速 / 清晰度 / 定时关闭等播放设置。

## 技术栈

| 项 | 选型 | 说明 |
| --- | --- | --- |
| 构建 | Vite 6.4.6 | 与 Vue 3.6 Vapor 兼容的稳定组合 |
| 框架 | Vue 3.6.0-rc.19 | 3.6 引入 Vapor 编译器，渲染更轻量 |
| 样式 | Tailwind CSS 4.3.5 | Vite 插件，零配置文件 |
| 路由 | Vue Router 4 | hash 路由，适配 WebView |
| 打包 | Capacitor 9 | 复用 Web 产物生成 Android APK |
| 构建管线 | GitHub Actions | 云端编译 APK，无需本机 Android SDK |

> 说明：npm 上 Vue 3.6 目前只有 alpha/beta/rc，正式版 latest 仍是 3.5.x，这里取 `3.6.0-rc.19` 以使用 Vapor。

## 目录结构

````
聚合App复刻/
├─ index.html              # 移动端入口
├─ vite.config.js          # Vite + Tailwind + Vue 配置
├─ capacitor.config.ts     # Capacitor 配置（appId / appName / webDir）
├─ package.json
├─ pnpm-lock.yaml
├─ pnpm-workspace.yaml     # Vue 3.6 rc 的 minimumReleaseAgeExclude 白名单
├─ .github/workflows/android-apk.yml   # 云端构建 APK 的 CI
├─ scripts/
│  ├─ verify-sfc.mjs       # 离线校验脚本：解析/编译全部 .vue 与 JS 语法
│  └─ build-apk.sh         # 本机构建 APK（需 Android SDK + JDK）
└─ src/
   ├─ main.js  App.vue  style.css
   ├─ router/index.js      # 路由表（懒加载）
   ├─ api/client.js        # 数据适配层（mock / 网关双模式）
   ├─ data/mock.js         # 本地示例数据
   ├─ store/app.js         # 全局状态（主题 / 播放器 / 弹幕 / 收藏 / 历史 / 下载）
   ├─ components/          # AppNav / VideoCard / RankCard / TagRow / DanmakuLayer / CommentItem / Sheet / SettingRow
   └─ views/               # 12 个页面视图
````

## 本地开发

需要 Node.js 20+（推荐 22）。

````bash
pnpm install
pnpm run dev        # 浏览器预览，按手机宽度查看
pnpm run build      # 产出 dist/
````

## 接入真实数据（免费、开源、自托管）

App 默认使用本地示例数据，无需任何后端即可运行。要接入真实数据，推荐开源聚合网关
**`mariotong/hongguo-multi-tv-openapi`**（Go / Apache-2.0，Docker 一键部署，本地生成 Bearer 密钥，
免费）。它提供统一 OpenAPI，覆盖红果短剧、抖音、B 站等平台的发现流、聚合搜索、详情、弹幕、评论等接口。

1. 按仓库说明用 Docker 部署网关，记下手机可访问的局域网地址（网关与手机需在同一 Wi-Fi）。
2. 在 App 内 **设置 → 网关地址** 填入该地址（如 `http://192.168.x.x:18871`）。
3. 如网关开启了鉴权，把生成的 Bearer Key 填入 **设置 → Bearer Token**。
4. 把 **数据源模式** 切到「聚合网关」，点「测试连接」确认后重新进入页面。
5. 网关不可用时 App 会自动回退到本地示例数据并在页脚标注数据来源，不会白屏。

> 说明：本项目只作为前端壳消费上述开源自托管网关的公开 OpenAPI，不包含任何破解、绕过平台限制的行为。

## 打包 Android APK

### 方式一：云端构建（推荐，无需本机 Android 环境）

把本工程推送到 GitHub 仓库后，`.github/workflows/android-apk.yml` 会在 push 到 `main`、
打 `v*` 标签或手动触发时，自动安装依赖 → 构建前端 → 初始化 Android 平台 → Gradle 编译 Debug APK，
并把 `app-debug.apk` 作为构建产物上传，可直接在 Actions 页面下载。

### 方式二：本机构建

需要 JDK 17 与 Android SDK（通过 Android Studio 的 SDK Manager 安装，并配置 `ANDROID_HOME`）。

````bash
pnpm install
bash scripts/build-apk.sh
````

产物：`android/app/build/outputs/apk/debug/app-debug.apk`。

## 离线校验

在无法运行 Vite 构建的环境里，可用下面的脚本校验全部 Vue 单文件组件与 JS 语法（不依赖子进程）：

````bash
pnpm exec node scripts/verify-sfc.mjs
````

## 页面对应关系

| 页面 | 路由 | 视图 |
| --- | --- | --- |
| 首页 / 短视频推荐流 | `/home` | `HomeView.vue` |
| 动态 | `/dynamic` | `DynamicView.vue` |
| 搜索 | `/search` | `SearchView.vue` |
| AI 剧（红果漫剧榜单） | `/aiju` | `AIjuView.vue` |
| 抖音竖屏信息流 | `/douyin` | `DouyinView.vue` |
| 视频详情（横屏播放器） | `/detail/:id` | `DetailView.vue` |
| 竖屏沉浸式播放器 | `/player/:id` | `PlayerView.vue` |
| 我的 | `/me` | `MeView.vue` |
| 观看历史 | `/history` | `HistoryView.vue` |
| 收藏夹 | `/favorites` | `FavoritesView.vue` |
| 下载离线 | `/downloads` | `DownloadsView.vue` |
| 设置 | `/settings` | `SettingsView.vue` |

底部导航为 6 项：首页 / 动态 / 搜索 / AI 剧 / 抖音 / 我的；`/detail`、`/player`、`/history`、`/favorites`、`/downloads`、`/settings` 为全屏子页。

## 许可与免责

仅用于技术学习与自用。内容版权归各平台所有，数据通过自托管的开源网关获取；请勿用于商业用途或侵权传播。
