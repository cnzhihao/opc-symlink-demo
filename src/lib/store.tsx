import { createContext, useContext, useCallback, useState, type ReactNode } from 'react'
import type {
  User, PlatformBinding, Profile, Card, Favorite,
} from './types'
import { DEFAULT_VISIBILITY } from './types'

// ===== 默认数据 =====

const DEFAULT_USER: User = {
  id: 'user-1', email: 'xuzhihao@example.com',
  nickname: '徐智昊', avatar: 'ZH',
  title: '资深产品经理 / 全栈开发者', bio: '',
  inviteCode: 'OPC2026', role: 'both', cardPublished: false, createdAt: '2026-05-01',
}

const DEFAULT_BINDINGS: PlatformBinding[] = [
  /* ── 海外平台 ── */
  { platform: 'github',     label: 'GitHub',        icon: '⌂', status: 'connected',     lastSync: '5 分钟前',  summary: '23 仓库 · 856 Contributions',          profileUrl: 'https://github.com/xuzhihao' },
  { platform: 'linkedin',   label: 'LinkedIn',      icon: 'in', status: 'connected',     lastSync: '2 天前',    summary: '500+ 联系人',                        profileUrl: 'https://linkedin.com/in/xuzhihao' },
  { platform: 'twitter',    label: 'X (Twitter)',   icon: 'X',  status: 'connected',     lastSync: '1 天前',    summary: '856 粉丝 · 320 推文',                 profileUrl: 'https://twitter.com/xuzhihao' },
  { platform: 'substack',   label: 'Substack',      icon: 'S',  status: 'connected',     lastSync: '3 天前',    summary: '12 篇文章 · 230 订阅者',              profileUrl: 'https://xuzhihao.substack.com' },
  { platform: 'youtube',    label: 'YouTube',       icon: 'YT', status: 'not_connected', lastSync: null,        summary: '' },
  { platform: 'facebook',   label: 'Facebook',      icon: 'f',  status: 'not_connected', lastSync: null,        summary: '' },
  { platform: 'instagram',  label: 'Instagram',     icon: 'Ig', status: 'not_connected', lastSync: null,        summary: '' },
  { platform: 'tiktok',     label: 'TikTok',        icon: 'Tk', status: 'not_connected', lastSync: null,        summary: '' },
  { platform: 'medium',     label: 'Medium',        icon: 'M',  status: 'not_connected', lastSync: null,        summary: '' },

  /* ── 国内平台 ── */
  { platform: 'zhihu',      label: '知乎',          icon: '知', status: 'connected',     lastSync: '1 小时前',  summary: '12 篇文章 · 3,452 赞',                profileUrl: 'https://zhihu.com/people/xuzhihao' },
  { platform: 'xiaohongshu',label: '小红书',        icon: '红', status: 'connected',     lastSync: '2 小时前',  summary: '28 篇笔记 · 1,200 赞',                profileUrl: 'https://xiaohongshu.com/user/xuzhihao' },
  { platform: 'juejin',     label: '掘金',          icon: '掘', status: 'connected',     lastSync: '1 天前',    summary: '18 篇文章 · 5.2k 赞',                 profileUrl: 'https://juejin.cn/user/xuzhihao' },
  { platform: 'csdn',       label: 'CSDN',          icon: 'C',  status: 'connected',     lastSync: '2 天前',    summary: '32 篇文章 · 180 万阅读',              profileUrl: 'https://blog.csdn.net/xuzhihao' },
  { platform: 'weixinmp',   label: '微信公众号',    icon: '公', status: 'connected',     lastSync: '1 天前',    summary: '56 篇原创 · 3,200 关注者',            profileUrl: 'https://mp.weixin.qq.com/' },
  { platform: 'weibo',      label: '微博',          icon: '博', status: 'connected',     lastSync: '6 小时前',  summary: '1.2 万粉丝 · 2,800 微博',              profileUrl: 'https://weibo.com/u/xuzhihao' },
  { platform: 'maimai',     label: '脉脉',          icon: '脉', status: 'connected',     lastSync: '3 天前',    summary: '856 联系人 · 行业影响力 Lv.4',          profileUrl: 'https://maimai.cn/xuzhihao' },
  { platform: 'jike',       label: '即刻',          icon: '即', status: 'not_connected', lastSync: null,        summary: '' },
  { platform: 'xiaoyuzhou', label: '小宇宙',        icon: '宇', status: 'not_connected', lastSync: null,        summary: '' },
  { platform: 'gitee',      label: 'Gitee',         icon: '码', status: 'not_connected', lastSync: null,        summary: '' },
  { platform: 'bilibili',   label: 'B站',           icon: 'B',  status: 'not_connected', lastSync: null,        summary: '' },

  /* ── AI / 本地评估 ── */
  { platform: 'chatgpt',    label: 'ChatGPT',       icon: 'G',  status: 'imported',      lastSync: '3 天前',    summary: '15 个对话已解析' },
  { platform: 'claude',     label: 'Claude',        icon: 'C',  status: 'imported',      lastSync: '2 天前',    summary: '8 个对话已解析' },
  { platform: 'gemini',     label: 'Gemini',        icon: 'Ge', status: 'imported',      lastSync: '1 天前',    summary: '6 个对话已解析' },
  { platform: 'openclaw',   label: 'OpenClaw',      icon: 'OC', status: 'not_imported',  lastSync: null,        summary: '' },
  { platform: 'hermes',     label: 'Hermes Agent',  icon: 'H',  status: 'not_imported',  lastSync: null,        summary: '' },
]

const DEFAULT_PROFILE: Profile = {
  userId: 'user-1',
  skills: [{ id: 's1', name: 'React' }, { id: 's2', name: 'TypeScript' }, { id: 's3', name: '产品策略' }, { id: 's4', name: 'AI/ML' }, { id: 's5', name: '系统设计' }, { id: 's6', name: '技术领导力' }],
  domains: [{ id: 'd1', name: '前端架构设计与工程化' }, { id: 'd2', name: '产品从 0 到 1 全流程' }, { id: 'd3', name: 'AI 应用开发与集成' }],
  projects: [
    { id: 'p1', name: 'OPC symlink 数字名片平台', techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'], aiSummary: '一个全球化专业数字名片平台，从 0 到 1 独立完成。', source: '个人项目', url: 'https://github.com/xuzhihao/opc-symlink', stars: 128, language: 'TypeScript' },
    { id: 'p2', name: 'AI 驱动的简历分析系统', techStack: ['Python', 'LLM', 'FastAPI', 'React'], aiSummary: '基于大语言模型的简历智能解析与匹配系统。', source: 'GitHub', url: 'https://github.com/xuzhihao/resume-ai', stars: 56, language: 'Python' },
    { id: 'p3', name: '跨平台 UI 组件库', techStack: ['React', 'Storybook', 'Rollup'], aiSummary: '一套适配 Web 与移动端的组件库，支持 30+ 组件，Tree-shaking 优化。', source: 'GitHub', url: 'https://github.com/xuzhihao/ui-kit', stars: 89, language: 'TypeScript' },
    { id: 'p4', name: 'Go 微服务网关', techStack: ['Go', 'gRPC', 'Redis', 'Docker'], aiSummary: '高性能微服务 API 网关，支持限流、熔断、动态路由。', source: 'GitHub', url: 'https://github.com/xuzhihao/api-gateway', stars: 34, language: 'Go' },
  ],
  ratings: [
    { name: '前端开发', level: 'A-', score: 85, label: '资深' },
    { name: '产品设计', level: 'A', score: 90, label: '专家' },
    { name: 'AI/ML', level: 'B+', score: 78, label: '高级' },
    { name: '系统架构', level: 'B+', score: 76, label: '高级' },
  ],
  influences: [
    { label: '掘金优秀作者 · 累计阅读 50万+', source: '掘金数据' },
    { label: 'GitHub 50+ Stars 项目 3 个', source: 'GitHub' },
  ],
  aiPerspectives: [
    {
      source: 'ChatGPT',
      summary: '该用户表现出跨产品与技术的复合型能力，能够从战略层面理解产品需求并落地为技术方案。GitHub 活跃度高，项目类型覆盖前端工程化、AI 应用和系统架构，技术栈广泛。',
      highlights: [
        '产品思维与技术执行力兼备',
        '项目类型多样性突出',
        'AI 应用落地经验',
        '开源社区贡献活跃',
      ],
      generatedAt: '2026-05-07',
    },
    {
      source: 'Claude',
      summary: '一位经验丰富的产品经理兼全栈开发者，擅长从 0 到 1 构建产品。其数字资产显示具备完整的产品设计方法论和扎实的前端工程能力，AI 领域的实践表明其技术视野的前瞻性。',
      highlights: [
        '从 0 到 1 产品构建能力',
        '前端工程化深度',
        '技术文档与知识输出习惯良好',
        '跨团队协作经验丰富',
      ],
      generatedAt: '2026-05-07',
    },
  ],
  bio: '10 年互联网经验，9 年产品经理履历。专注从 0 到 1 打造全球化产品，擅长前端架构、产品策略与 AI 应用集成。',
  language: 'zh', lastGenerated: '2026-05-07 14:30', status: 'generated',
}

const DEFAULT_CARD: Card = {
  id: 'card-1', userId: 'user-1',
  userName: '徐智昊', userTitle: '资深产品经理 / 全栈开发者', userAvatar: 'ZH',
  location: '中国 · 北京', bio: DEFAULT_PROFILE.bio,
  skills: DEFAULT_PROFILE.skills, projects: DEFAULT_PROFILE.projects,
  visibility: DEFAULT_VISIBILITY, template: 'template-a', language: 'zh',
  published: true, views: 128, favorites: 12,
  createdAt: '2026-05-07', updatedAt: '2026-05-08',
}

const EXPLORE_CARDS: Card[] = [
  { id: 'card-2', userId: 'user-2', userName: '张明', userTitle: 'Senior Frontend Engineer', userAvatar: '张', location: '中国 · 上海', bio: '6 年前端开发经验，专注于 React 生态与性能优化。', skills: [{ id: 'e1', name: 'React' }, { id: 'e2', name: 'Next.js' }, { id: 'e3', name: '性能优化' }], projects: [], visibility: DEFAULT_VISIBILITY, template: 'template-a', language: 'en', published: true, views: 89, favorites: 5, createdAt: '2026-05-03', updatedAt: '2026-05-08' },
  { id: 'card-3', userId: 'user-3', userName: 'Li Wei', userTitle: 'Full-stack Developer / AI Engineer', userAvatar: 'LW', location: 'United States · SF', bio: 'Building AI-powered products. 5 years full-stack experience.', skills: [{ id: 'f1', name: 'Python' }, { id: 'f2', name: 'React' }, { id: 'f3', name: 'LLM' }, { id: 'f4', name: 'AWS' }], projects: [], visibility: { ...DEFAULT_VISIBILITY, email: 'public' }, template: 'template-b', language: 'en', published: true, views: 234, favorites: 18, createdAt: '2026-04-28', updatedAt: '2026-05-07' },
  { id: 'card-4', userId: 'user-4', userName: '王芳', userTitle: '产品总监 / Design Leader', userAvatar: '王', location: '中国 · 深圳', bio: '12 年产品经验，擅长 SaaS 产品与增长策略。', skills: [{ id: 'g1', name: '产品策略' }, { id: 'g2', name: '用户增长' }, { id: 'g3', name: '数据驱动' }, { id: 'g4', name: 'Figma' }], projects: [], visibility: DEFAULT_VISIBILITY, template: 'template-c', language: 'zh', published: true, views: 312, favorites: 25, createdAt: '2026-04-20', updatedAt: '2026-05-06' },
  { id: 'card-5', userId: 'user-5', userName: 'Alex Chen', userTitle: 'DevOps / Cloud Architect', userAvatar: 'A', location: 'Canada · Toronto', bio: 'Kubernetes, Terraform, CI/CD.', skills: [{ id: 'h1', name: 'Kubernetes' }, { id: 'h2', name: 'Terraform' }, { id: 'h3', name: 'AWS' }, { id: 'h4', name: 'Docker' }], projects: [], visibility: { ...DEFAULT_VISIBILITY, linkedin: 'public', email: 'share_only' }, template: 'template-a', language: 'en', published: true, views: 67, favorites: 3, createdAt: '2026-05-05', updatedAt: '2026-05-08' },
  { id: 'card-6', userId: 'user-6', userName: '赵磊', userTitle: 'AI 研究员 / NLP 专家', userAvatar: '赵', location: '中国 · 杭州', bio: '专注自然语言处理与多模态 AI。', skills: [{ id: 'i1', name: 'NLP' }, { id: 'i2', name: 'PyTorch' }, { id: 'i3', name: 'RAG' }, { id: 'i4', name: 'LangChain' }], projects: [], visibility: { ...DEFAULT_VISIBILITY, wechat: 'hidden' }, template: 'template-b', language: 'zh', published: true, views: 156, favorites: 11, createdAt: '2026-04-15', updatedAt: '2026-05-07' },
  { id: 'card-7', userId: 'user-7', userName: 'Sarah Kim', userTitle: 'UX Designer / Design Systems', userAvatar: 'S', location: 'South Korea · Seoul', bio: 'Creating intuitive experiences.', skills: [{ id: 'j1', name: 'Figma' }, { id: 'j2', name: 'Design Systems' }, { id: 'j3', name: 'UX Research' }, { id: 'j4', name: 'Prototyping' }], projects: [], visibility: { ...DEFAULT_VISIBILITY, linkedin: 'public' }, template: 'template-c', language: 'en', published: true, views: 45, favorites: 2, createdAt: '2026-05-06', updatedAt: '2026-05-08' },
]

// ===== Context =====

interface AppState {
  user: User | null
  bindings: PlatformBinding[]
  profile: Profile
  card: Card
  exploreCards: Card[]
  favorites: Favorite[]
  language: 'zh' | 'en'
  toast: { message: string; type: 'success' | 'error' | 'info' } | null
  loggedIn: boolean
}

interface AppActions {
  login: (email: string, password: string, inviteCode?: string) => void
  logout: () => void
  setLanguage: (lang: 'zh' | 'en') => void
  bindPlatform: (platform: string) => void
  unbindPlatform: (platform: string) => void
  syncPlatform: (platform: string) => void
  syncAll: () => void
  importAiChat: (platform: string) => void
  generateProfile: () => void
  editProfile: (updates: Partial<Profile>) => void
  addSkill: (name: string) => void
  removeSkill: (id: string) => void
  addDomain: (name: string) => void
  removeDomain: (id: string) => void
  publishCard: () => void
  unpublishCard: () => void
  updateCard: (updates: Partial<Card>) => void
  addFavorite: (cardId: string) => void
  removeFavorite: (favId: string) => void
  updateFavoriteNote: (favId: string, note: string) => void
}

const AppCtx = createContext<(AppState & AppActions) | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user] = useState<User | null>(DEFAULT_USER)
  const [bindings, setBindings] = useState<PlatformBinding[]>(DEFAULT_BINDINGS)
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE)
  const [card, setCard] = useState<Card>(DEFAULT_CARD)
  const [exploreCards] = useState<Card[]>(EXPLORE_CARDS)
  const [favorites, setFavorites] = useState<Favorite[]>([
    { id: 'fav-1', cardId: 'card-3', userId: 'user-1', note: 'AI 方向，可以聊聊合作', createdAt: '2026-05-06' },
    { id: 'fav-2', cardId: 'card-4', userId: 'user-1', note: '产品总监，潜在合作伙伴', createdAt: '2026-05-05' },
  ])
  const [language, setLanguage] = useState<'zh' | 'en'>('zh')
  const [toast, setToast] = useState<AppState['toast']>(null)
  const [loggedIn, setLoggedIn] = useState(true)

  const showToast = useCallback((msg: string, type: 'success' | 'error' | 'info') => {
    setToast({ message: msg, type })
    setTimeout(() => setToast(null), 3000)
  }, [])

  const value: AppState & AppActions = {
    user, bindings, profile, card, exploreCards, favorites, language, toast, loggedIn,

    login: (email, password, inviteCode) => {
      if (!email || !password) { showToast('请填写邮箱和密码', 'error'); return }
      if (inviteCode && inviteCode.length < 4) { showToast('邀请码无效', 'error'); return }
      setLoggedIn(true)
      showToast('登录成功！', 'success')
    },

    logout: () => { setLoggedIn(false); showToast('已退出登录', 'info') },
    setLanguage: (lang) => setLanguage(lang),

    bindPlatform: (platform) => {
      setBindings(prev => prev.map(b => b.platform === platform && b.status === 'not_connected'
        ? { ...b, status: 'connected' as const, lastSync: '刚刚', summary: b.platform === 'juejin' ? '8 篇文章' : b.platform === 'csdn' ? '15 篇文章' : '' }
        : b))
      showToast(`${platform} 绑定成功`, 'success')
    },

    unbindPlatform: (platform) => {
      setBindings(prev => prev.map(b => b.platform === platform
        ? { ...b, status: 'not_connected' as const, lastSync: null, summary: '' }
        : b))
      showToast(`已解除 ${platform} 绑定`, 'info')
    },

    syncPlatform: (platform) => {
      setBindings(prev => prev.map(b => b.platform === platform ? { ...b, status: 'syncing' as const } : b))
      setTimeout(() => {
        setBindings(prev => prev.map(b => b.platform === platform ? { ...b, status: 'connected' as const, lastSync: '刚刚' } : b))
        showToast(`${platform} 同步完成`, 'success')
      }, 1500)
    },

    syncAll: () => {
      const connected = bindings.filter(b => b.status === 'connected' || b.status === 'error')
      if (connected.length === 0) { showToast('没有需要同步的平台', 'info'); return }
      connected.forEach(b => {
        setBindings(prev => prev.map(p => p.platform === b.platform ? { ...p, status: 'syncing' as const } : p))
        setTimeout(() => {
          setBindings(prev => prev.map(p => p.platform === b.platform ? { ...p, status: 'connected' as const, lastSync: '刚刚' } : p))
        }, 1500)
      })
      showToast('全部平台同步完成', 'success')
    },

    importAiChat: (platform) => {
      setBindings(prev => prev.map(b => b.platform === platform && b.status === 'not_imported'
        ? { ...b, status: 'imported' as const, lastSync: '刚刚', summary: '对话数据已导入' }
        : b))
      showToast(`${platform} 对话导入成功`, 'success')
    },

    generateProfile: () => {
      setProfile(prev => ({ ...prev, status: 'generating' }))
      const hasData = bindings.some(b => b.status === 'connected' || b.status === 'imported')
      if (!hasData) {
        setTimeout(() => { setProfile(prev => ({ ...prev, status: 'error' })); showToast('请先绑定至少一个平台', 'error') }, 500)
        return
      }
      setTimeout(() => {
        setProfile(prev => ({ ...prev, status: 'generated', lastGenerated: new Date().toLocaleString('zh-CN') }))
        showToast('AI 画像生成完成！', 'success')
      }, 2000)
    },

    editProfile: (updates) => setProfile(prev => ({ ...prev, ...updates })),
    addSkill: (name) => setProfile(prev => ({ ...prev, skills: [...prev.skills, { id: `s-${Date.now()}`, name }] })),
    removeSkill: (id) => setProfile(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) })),
    addDomain: (name) => setProfile(prev => ({ ...prev, domains: [...prev.domains, { id: `d-${Date.now()}`, name }] })),
    removeDomain: (id) => setProfile(prev => ({ ...prev, domains: prev.domains.filter(d => d.id !== id) })),

    publishCard: () => { setCard(prev => ({ ...prev, published: true })); showToast('名片已发布到全球广场！', 'success') },
    unpublishCard: () => { setCard(prev => ({ ...prev, published: false })); showToast('名片已从广场下架', 'info') },
    updateCard: (updates) => setCard(prev => ({ ...prev, ...updates })),

    addFavorite: (cardId) => {
      const exists = favorites.find(f => f.cardId === cardId)
      if (exists) { showToast('已收藏过此名片', 'info'); return }
      setFavorites(prev => [...prev, { id: `fav-${Date.now()}`, cardId, userId: 'user-1', note: '', createdAt: new Date().toISOString().slice(0, 10) }])
      showToast('已收藏此名片', 'success')
    },

    removeFavorite: (favId) => { setFavorites(prev => prev.filter(f => f.id !== favId)); showToast('已取消收藏', 'info') },
    updateFavoriteNote: (favId, note) => setFavorites(prev => prev.map(f => f.id === favId ? { ...f, note } : f)),
  }

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

export function useStore() {
  const ctx = useContext(AppCtx)
  if (!ctx) throw new Error('useStore must be used within AppProvider')
  return ctx
}
