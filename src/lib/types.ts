// ===== 用户 =====
export interface User {
  id: string
  email: string
  nickname: string
  avatar: string
  title: string
  bio: string
  inviteCode: string
  role: 'opc' | 'employer' | 'both'
  cardPublished: boolean
  createdAt: string
}

// ===== 平台账号绑定 =====
export type PlatformType =
  /* Overseas */
  | 'github' | 'linkedin' | 'twitter' | 'substack' | 'youtube'
  | 'facebook' | 'instagram' | 'tiktok' | 'medium'
  /* Domestic */
  | 'zhihu' | 'juejin' | 'csdn' | 'xiaohongshu' | 'weixinmp'
  | 'maimai' | 'weibo' | 'wechat' | 'jike' | 'xiaoyuzhou'
  | 'gitee' | 'bilibili'
  /* AI / Local */
  | 'chatgpt' | 'claude' | 'gemini' | 'openclaw' | 'hermes'

export interface PlatformBinding {
  platform: PlatformType
  label: string
  icon: string
  status: 'connected' | 'syncing' | 'error' | 'not_connected' | 'imported' | 'not_imported'
  lastSync: string | null
  summary: string
  profileUrl?: string
}

// ===== 数字资产概要 =====
export interface PlatformData {
  platform: PlatformType
  items: string[]
  stats: Record<string, number>
}

// ===== AI 画像 =====
export interface SkillTag {
  id: string
  name: string
}

export interface Domain {
  id: string
  name: string
}

export interface Project {
  id: string
  name: string
  techStack: string[]
  aiSummary: string
  source: string
  url?: string
  stars?: number
  language?: string
}

export interface AIPerspective {
  source: string
  summary: string
  highlights: string[]
  generatedAt: string
}

export interface Rating {
  name: string
  level: string
  score: number // 0-100
  label: string
}

export interface Influence {
  label: string
  source: string
}

export interface Profile {
  userId: string
  skills: SkillTag[]
  domains: Domain[]
  projects: Project[]
  ratings: Rating[]
  influences: Influence[]
  aiPerspectives: AIPerspective[]
  bio: string
  language: 'zh' | 'en'
  lastGenerated: string | null
  status: 'not_generated' | 'generating' | 'generated' | 'error'
}

// ===== 名片 =====
export interface VisibilitySettings {
  email: 'public' | 'share_only' | 'favorite_only' | 'hidden'
  wechat: 'public' | 'share_only' | 'favorite_only' | 'hidden'
  linkedin: 'public' | 'share_only' | 'favorite_only' | 'hidden'
  phone: 'public' | 'share_only' | 'favorite_only' | 'hidden'
}

export interface Card {
  id: string
  userId: string
  userName: string
  userTitle: string
  userAvatar: string
  location: string
  bio: string
  skills: SkillTag[]
  projects: Project[]
  visibility: VisibilitySettings
  template: string
  language: 'zh' | 'en'
  published: boolean
  views: number
  favorites: number
  createdAt: string
  updatedAt: string
}

// ===== 收藏 =====
export interface Favorite {
  id: string
  cardId: string
  userId: string
  note: string
  createdAt: string
}

// ===== 默认值 =====
export const DEFAULT_VISIBILITY: VisibilitySettings = {
  email: 'share_only',
  wechat: 'favorite_only',
  linkedin: 'public',
  phone: 'hidden',
}
