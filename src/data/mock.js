// 本地示例数据（mock）：文案对齐真实 App 的功能词汇，用于完整体验界面与交互。
// 真实数据由本地聚合网关 hongguo-multi-tv-openapi 提供，可在「设置」切换。

export const homeTabs = ['推荐', '热门', '追更']

export const aijuRankTabs = ['推荐榜', '热播榜', '新剧榜', '预约榜']
export const aijuFilterTabs = ['已预约', '预约已上新', '收藏', '历史']

export const douyinTabs = ['推荐', '关注', '热门']

// 清晰度档位 → 示例视频源（公开可播放 MP4，用于演示清晰度真实切换）
export const CLARITY_SOURCES = {
  '高清 1080P': 'https://media.w3.org/2010/05/sintel/trailer.mp4',
  '超清 720P': 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  '流畅 480P': 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
}

// 弹幕池：播放器按时间随机取用，可被屏蔽词过滤
export const danmakuPool = [
  '前排围观',
  '这也太上头了',
  '已三连',
  '画质绝了',
  '再来一条',
  '哈哈哈笑死',
  '高能预警',
  '这波反转我没想到',
  '催更催更',
  '宝藏UP',
  '心动了',
  '细节拉满',
  '看哭了',
  '上滑看下一集',
  '弹幕护体',
  '这集封神',
  '二刷走起',
  '细节怪',
  '太会拍了',
  '建议反复观看',
]

// 短视频流卡片
export const shortVideos = [
  {
    id: 'v-001',
    platform: 'bilibili',
    cover: 'https://picsum.photos/seed/a1/360/480',
    video: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
    title: 'AI 生成的赛博城市夜景，每一帧都是壁纸级别',
    author: '科技美学社',
    date: '2026-12-09',
    plays: '128.6万',
    duration: '03:21',
    likes: '8.2万',
    comments: '3421',
    tags: ['AI', '赛博', '壁纸'],
  },
  {
    id: 'v-002',
    platform: 'douyin',
    cover: 'https://picsum.photos/seed/a2/360/480',
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    title: '红果漫剧高能片段：三分钟看完一整个反转',
    author: '漫剧研究所',
    date: '2026-12-08',
    plays: '562.3万',
    duration: '02:48',
    likes: '31.5万',
    comments: '1.2万',
    tags: ['漫剧', '反转'],
  },
  {
    id: 'v-003',
    platform: 'bilibili',
    cover: 'https://picsum.photos/seed/a3/360/480',
    video: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    title: '用一台旧电脑跑通本地大模型，全程无卡顿',
    author: '极客老李',
    date: '2026-12-07',
    plays: '67.9万',
    duration: '05:12',
    likes: '4.1万',
    comments: '2189',
    tags: ['本地大模型', '极客'],
  },
  {
    id: 'v-004',
    platform: 'douyin',
    cover: 'https://picsum.photos/seed/a4/360/480',
    video: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
    title: '短剧爽文式叙事：开局即高能，根本停不下来',
    author: '剧荒终结者',
    date: '2026-12-06',
    plays: '931.4万',
    duration: '01:56',
    likes: '52.8万',
    comments: '2.1万',
    tags: ['短剧', '爽文'],
  },
  {
    id: 'v-005',
    platform: 'bilibili',
    cover: 'https://picsum.photos/seed/a5/360/480',
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    title: '把 B 站功能全部聚合进一个 App，实测体验如何',
    author: '数码评测室',
    date: '2026-12-05',
    plays: '33.2万',
    duration: '06:40',
    likes: '2.6万',
    comments: '1765',
    tags: ['聚合', '实测'],
  },
  {
    id: 'v-006',
    platform: 'douyin',
    cover: 'https://picsum.photos/seed/a6/360/480',
    video: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    title: '漫剧制作流程拆解：从分镜到成片全流程',
    author: '动画工坊',
    date: '2026-12-04',
    plays: '148.7万',
    duration: '04:05',
    likes: '9.7万',
    comments: '4820',
    tags: ['漫剧', '制作'],
  },
]

// AI 剧榜单（红果漫剧）
export const aijuRanks = {
  推荐榜: [
    { id: 'j-1', rank: 1, title: '逆天改命：从赘婿到首富', episodes: 80, recommend: '98.2万', hot: true },
    { id: 'j-2', rank: 2, title: '重生之都市修仙', episodes: 96, recommend: '95.7万', hot: true },
    { id: 'j-3', rank: 3, title: '穿越后我成了反派', episodes: 64, recommend: '92.1万', hot: false },
    { id: 'j-4', rank: 4, title: '万界独尊第二季', episodes: 72, recommend: '88.4万', hot: false },
    { id: 'j-5', rank: 5, title: '神医狂妃倾天下', episodes: 88, recommend: '85.9万', hot: false },
    { id: 'j-6', rank: 6, title: '末世：我的农场有亿点强', episodes: 56, recommend: '82.3万', hot: false },
  ],
  热播榜: [
    { id: 'j-7', rank: 1, title: '重生之都市修仙', episodes: 96, recommend: '95.7万', hot: true },
    { id: 'j-8', rank: 2, title: '神医狂妃倾天下', episodes: 88, recommend: '85.9万', hot: false },
    { id: 'j-9', rank: 3, title: '赘婿的逆袭之路', episodes: 70, recommend: '80.1万', hot: false },
    { id: 'j-10', rank: 4, title: '剑域：一剑破万法', episodes: 84, recommend: '77.6万', hot: false },
    { id: 'j-11', rank: 5, title: '重生八零致富记', episodes: 60, recommend: '74.2万', hot: false },
    { id: 'j-12', rank: 6, title: '仙门杂役的逆袭', episodes: 68, recommend: '71.8万', hot: false },
  ],
  新剧榜: [
    { id: 'j-13', rank: 1, title: 'AI 漫剧：星辰大海', episodes: 32, recommend: '66.5万', hot: true },
    { id: 'j-14', rank: 2, title: '开局一座山·续', episodes: 40, recommend: '62.9万', hot: false },
    { id: 'j-15', rank: 3, title: '我在异界开客栈', episodes: 36, recommend: '59.4万', hot: false },
    { id: 'j-16', rank: 4, title: '龙王归来第三季', episodes: 48, recommend: '56.8万', hot: false },
    { id: 'j-17', rank: 5, title: '女帝的贴身高手', episodes: 44, recommend: '53.1万', hot: false },
    { id: 'j-18', rank: 6, title: '天机：命运之书', episodes: 52, recommend: '50.7万', hot: false },
  ],
  预约榜: [
    { id: 'j-19', rank: 1, title: '万界独尊第三季', episodes: 0, recommend: '45.2万', hot: true, reserved: true },
    { id: 'j-20', rank: 2, title: '星辰大海·完结篇', episodes: 0, recommend: '42.8万', hot: false, reserved: true },
    { id: 'j-21', rank: 3, title: '仙途：从练气开始', episodes: 0, recommend: '40.1万', hot: false, reserved: true },
    { id: 'j-22', rank: 4, title: '都市之最强狂兵', episodes: 0, recommend: '37.9万', hot: false, reserved: true },
    { id: 'j-23', rank: 5, title: '重生之商海风云', episodes: 0, recommend: '35.4万', hot: false, reserved: true },
    { id: 'j-24', rank: 6, title: '剑影江湖', episodes: 0, recommend: '33.2万', hot: false, reserved: true },
  ],
}

// 评论（含楼中楼回复）
export const commentMap = {
  'v-001': [
    { user: '夜航星', text: '这画质也太顶了，已三连。', time: '2天前', replies: [
      { user: 'UP主', text: '感谢支持，下期出调色参数。', time: '2天前' },
    ] },
    { user: '像素猎人', text: '求提示词，想自己试一下。', time: '2天前', replies: [] },
    { user: '阿白', text: '封面党表示很满足。', time: '3天前', replies: [] },
  ],
  'v-002': [
    { user: '追剧不眠', text: '一口气刷了 30 集，太上头了。', time: '1天前', replies: [] },
    { user: '看剧老饕', text: '剧情节奏很爽，适合下饭。', time: '2天前', replies: [
      { user: '路人甲', text: '同款，已经二刷了。', time: '2天前' },
    ] },
  ],
}

export function getComments(id) {
  return commentMap[id] || [
    { user: '匿名用户', text: '这条视频还没有评论，来抢沙发。', time: '刚刚', replies: [] },
  ]
}

// 详情数据
export const detailMap = {
  'v-001': {
    id: 'v-001',
    platform: 'bilibili',
    title: 'AI 生成的赛博城市夜景，每一帧都是壁纸级别',
    cover: 'https://picsum.photos/seed/a1/720/960',
    video: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
    sources: CLARITY_SOURCES,
    author: '科技美学社',
    date: '2026-12-09',
    plays: '128.6万',
    duration: '03:21',
    desc: '本期用 AI 生成工具打造赛博朋克城市夜景，从提示词到后期调色完整演示，每一帧都可以直接当壁纸使用。',
    likes: '8.2万',
    favorites: '3.4万',
    coins: '1.1万',
  },
  'v-002': {
    id: 'v-002',
    platform: 'douyin',
    title: '红果漫剧高能片段：三分钟看完一整个反转',
    cover: 'https://picsum.photos/seed/a2/720/960',
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    sources: CLARITY_SOURCES,
    author: '漫剧研究所',
    date: '2026-12-08',
    plays: '562.3万',
    duration: '02:48',
    desc: '红果漫剧的高能片段合集，三分钟带你看完一整个反转，全程无尿点。',
    likes: '31.5万',
    favorites: '12.7万',
    coins: '0',
  },
  'j-1': {
    id: 'j-1',
    platform: 'hongguo',
    title: '逆天改命：从赘婿到首富',
    cover: 'https://picsum.photos/seed/j1/720/960',
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    sources: CLARITY_SOURCES,
    author: '红果漫剧',
    date: '2026-12-01',
    episodes: 80,
    recommend: '98.2万',
    desc: '一个被所有人看不起的赘婿，凭借过人胆识与机缘，一步步逆天改命，从赘婿逆袭成首富。全集高能不断，爽点密集。',
    likes: '128.6万',
    favorites: '64.2万',
    coins: '0',
  },
}

export function getDetail(id) {
  return detailMap[id] || {
    id,
    platform: 'bilibili',
    title: '视频详情',
    cover: 'https://picsum.photos/seed/' + id + '/720/960',
    video: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
    sources: CLARITY_SOURCES,
    author: '聚合 App',
    date: '2026-12-11',
    plays: '0',
    duration: '00:00',
    desc: '暂无简介。',
    likes: '0',
    favorites: '0',
    coins: '0',
  }
}

// 动态页
export const dynamics = [
  { id: 'd-1', name: '科技美学社', avatar: 'https://picsum.photos/seed/u1/80/80', text: '新一期 AI 漫剧实测已发布，欢迎围观～', time: '12 分钟前', platform: 'bilibili' },
  { id: 'd-2', name: '漫剧研究所', avatar: 'https://picsum.photos/seed/u2/80/80', text: '红果漫剧预约榜更新，好剧扎堆，先约先得。', time: '1 小时前', platform: '红果' },
  { id: 'd-3', name: '剧荒终结者', avatar: 'https://picsum.photos/seed/u3/80/80', text: '今晚更新两集，别错过反转。', time: '3 小时前', platform: '抖音' },
  { id: 'd-4', name: '极客老李', avatar: 'https://picsum.photos/seed/u4/80/80', text: '聚合 App 体验报告整理完毕，B 站功能基本都有。', time: '昨天', platform: 'bilibili' },
]

// 直播（简化）
export const liveRooms = [
  { id: 'live-1', name: '深夜电台', host: '夜航星', cover: 'https://picsum.photos/seed/l1/360/480', viewers: '1.2万' },
  { id: 'live-2', name: '漫剧连播', host: '漫剧研究所', cover: 'https://picsum.photos/seed/l2/360/480', viewers: '8643' },
]
