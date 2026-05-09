import { Link, createFileRoute } from '@tanstack/react-router'
import { useStore } from '../lib/store'
import { AppLayout } from '../components/AppLayout'
import { Mail, MessageCircle, Link as LinkIcon, Clipboard, Twitter, Star, ExternalLink, GitFork, Globe, Github, UserCheck, Award, Share2, QrCode, ChevronRight, Check } from 'lucide-react'
import { useState } from 'react'
import type { VisibilitySettings } from '../lib/types'

export const Route = createFileRoute('/my-card')({ component: MyCardPage })

const visibilityOptions: { key: keyof VisibilitySettings; label: string }[] = [
  { key: 'email', label: '邮箱' },
  { key: 'wechat', label: '微信' },
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'phone', label: '电话' },
]

const visLabels: Record<string, string> = {
  public: '完全公开', share_only: '定向分享可见', favorite_only: '仅收藏者可见', hidden: '不展示',
}

const platformMeta: Record<string, { label: string; icon: string; bg: string; url: string }> = {
  github:   { label: 'GitHub',     icon: '⌂', bg: 'bg-gray-900 text-white',       url: 'https://github.com/' },
  zhihu:    { label: '知乎',       icon: '知', bg: 'bg-blue-500 text-white',       url: 'https://zhihu.com/people/' },
  linkedin: { label: 'LinkedIn',   icon: 'in', bg: 'bg-blue-700 text-white',       url: 'https://linkedin.com/in/' },
  juejin:   { label: '掘金',       icon: '掘', bg: 'bg-blue-400 text-white',       url: 'https://juejin.cn/user/' },
  csdn:     { label: 'CSDN',       icon: 'C', bg: 'bg-red-500 text-white',         url: 'https://blog.csdn.net/' },
  chatgpt:  { label: 'ChatGPT',    icon: 'G', bg: 'bg-emerald-500 text-white',     url: '' },
  claude:   { label: 'Claude',     icon: 'C', bg: 'bg-orange-500 text-white',      url: '' },
  twitter:  { label: 'Twitter',    icon: 'X', bg: 'bg-black text-white',           url: 'https://twitter.com/' },
  medium:   { label: 'Medium',     icon: 'M', bg: 'bg-gray-700 text-white',        url: 'https://medium.com/@' },
  gitee:    { label: 'Gitee',      icon: '码', bg: 'bg-red-600 text-white',        url: 'https://gitee.com/' },
  bilibili: { label: 'B站',        icon: 'B', bg: 'bg-pink-500 text-white',        url: 'https://space.bilibili.com/' },
  xiaohongshu: { label: '小红书', icon: '红', bg: 'bg-red-400 text-white',         url: 'https://xiaohongshu.com/user/' },
}

function MyCardPage() {
  const { card, profile, bindings, user, updateCard, publishCard, unpublishCard } = useStore()
  const [copied, setCopied] = useState(false)
  const connectedBindings = bindings.filter(b => b.status === 'connected' || b.status === 'imported')

  const updateVis = (key: keyof VisibilitySettings, value: string) => {
    updateCard({ visibility: { ...card.visibility, [key]: value as any } })
  }

  const copyLink = () => {
    navigator.clipboard.writeText(`https://opc.so/c/${card.id}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* ===== Header ===== */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">我的名片</h1>
            <p className="text-sm text-gray-500 mt-1">
              基于 {connectedBindings.length} 个绑定平台 + AI 画像自动生成
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/card/card-1" target="_blank" className="px-4 py-2 text-sm border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 font-medium transition-colors flex items-center gap-1.5">
              <ExternalLink size={15} /> 预览名片
            </Link>
            {card.published ? (
              <button onClick={unpublishCard} className="px-4 py-2 text-sm border border-red-200 text-red-600 rounded-xl hover:bg-red-50 font-medium transition-colors">
                下架名片
              </button>
            ) : (
              <button onClick={publishCard} className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-medium transition-colors">
                发布名片
              </button>
            )}
          </div>
        </div>

        {/* ===== Share Bar ===== */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Share2 size={18} className="text-gray-400" />
            <div className="flex items-center gap-2">
              <div className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-500 font-mono">
                https://opc.so/c/{card.id}
              </div>
              <button onClick={copyLink}
                className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-1.5">
                {copied ? <><Check size={15} /> 已复制</> : <><Clipboard size={15} /> 复制链接</>}
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-500 hover:text-indigo-600 rounded-lg hover:bg-gray-50 transition-colors">
              <QrCode size={16} /> 二维码
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-500 hover:text-blue-600 rounded-lg hover:bg-gray-50 transition-colors">
              <Twitter size={16} /> Twitter
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-500 hover:text-blue-700 rounded-lg hover:bg-gray-50 transition-colors">
              <MessageCircle size={16} /> 微信
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-6">
          {/* ===== Left Column ===== */}
          <div className="col-span-2 space-y-6">

            {/* Profile Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 text-white flex items-center justify-center text-2xl font-bold shadow-md">
                  {card.userAvatar}
                </div>
                <h2 className="mt-4 text-xl font-bold text-gray-900">{card.userName}</h2>
                <p className="text-sm text-gray-500 mt-0.5">{card.userTitle}</p>
                <p className="text-xs text-gray-400 mt-1">{card.location}</p>
              </div>

              {card.published && (
                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Eye size={13} /> {card.views} 次浏览</span>
                  <span className="flex items-center gap-1"><Star size={13} /> {card.favorites} 次收藏</span>
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-600 leading-relaxed">{card.bio}</p>
              </div>

              {/* Skills */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">核心技能</h3>
                <div className="flex flex-wrap gap-1.5">
                  {card.skills.map(s => (
                    <span key={s.id} className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium">{s.name}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">已绑定平台</h3>
              <div className="space-y-2">
                {connectedBindings.map(b => (
                  <div key={b.platform} className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${platformMeta[b.platform]?.bg || 'bg-gray-200'} flex items-center justify-center text-xs font-bold`}>
                        {platformMeta[b.platform]?.icon || b.icon}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700">{b.label}</div>
                        <div className="text-xs text-gray-400">{b.summary}</div>
                      </div>
                    </div>
                    {b.profileUrl ? (
                      <a href={b.profileUrl} target="_blank" rel="noopener noreferrer"
                        className="text-gray-300 hover:text-indigo-600 transition-colors p-1">
                        <ExternalLink size={16} />
                      </a>
                    ) : (
                      <span className="text-xs text-gray-300">已导入</span>
                    )}
                  </div>
                ))}
              </div>
              {bindings.filter(b => b.status === 'not_connected' || b.status === 'not_imported').length > 0 && (
                <Link to="/assets" className="mt-3 flex items-center justify-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-medium pt-3 border-t border-gray-100">
                  绑定更多平台 <ChevronRight size={14} />
                </Link>
              )}
            </div>

            {/* Contact Visibility */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">联系方式可见性</h3>
              <div className="space-y-3">
                {visibilityOptions.map(vo => {
                  const current = card.visibility[vo.key]
                  return (
                    <div key={vo.key}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm text-gray-700">{vo.label}</span>
                      </div>
                      <div className="flex gap-1.5">
                        {(['public', 'share_only', 'favorite_only', 'hidden'] as const).map(opt => (
                          <button key={opt} onClick={() => updateVis(vo.key, opt)}
                            className={`flex-1 px-2 py-1 text-xs rounded-lg border transition-all ${
                              current === opt ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-medium' : 'border-gray-200 text-gray-400 hover:border-gray-300'
                            }`}>
                            {opt === 'public' ? '公开' : opt === 'share_only' ? '分享' : opt === 'favorite_only' ? '收藏' : '隐藏'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Template & Language */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
              <div>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">展示模板</h3>
                <div className="flex gap-2">
                  {[
                    { id: 'template-a', name: '经典', color: 'bg-white border-gray-300' },
                    { id: 'template-b', name: '现代', color: 'bg-gradient-to-br from-indigo-50 to-white border-indigo-300' },
                    { id: 'template-c', name: '简约', color: 'bg-gray-50 border-gray-300' },
                  ].map(t => (
                    <button key={t.id} onClick={() => updateCard({ template: t.id })}
                      className={`flex-1 p-3 rounded-xl border text-center transition-all text-sm ${
                        card.template === t.id ? 'border-indigo-500 ring-2 ring-indigo-200 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                      <div className={`w-full h-10 rounded-lg mb-2 border ${t.color}`}></div>
                      <div className="font-medium text-gray-700 text-xs">{t.name}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">名片语言</h3>
                <div className="flex gap-2">
                  {['zh', 'en'].map(lang => (
                    <button key={lang} onClick={() => updateCard({ language: lang as any })}
                      className={`px-6 py-2 rounded-xl border text-sm font-medium transition-all ${
                        card.language === lang ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}>
                      {lang === 'zh' ? '中文' : 'English'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* ===== Right Column ===== */}
          <div className="col-span-3 space-y-6">

            {/* AI Perspectives */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award size={18} className="text-indigo-500" />
                <h2 className="text-sm font-semibold text-gray-900">AI 综合评价</h2>
              </div>
              <div className="space-y-4">
                {profile.aiPerspectives.map((ap, i) => (
                  <div key={i} className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-100">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`px-2 py-0.5 rounded text-xs font-bold text-white ${ap.source === 'ChatGPT' ? 'bg-emerald-500' : 'bg-orange-500'}`}>
                        {ap.source}
                      </div>
                      <span className="text-xs text-gray-400">{ap.generatedAt}</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{ap.summary}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {ap.highlights.map(h => (
                        <span key={h} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-xs">{h}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Ratings */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 size={18} className="text-indigo-500" />
                <h2 className="text-sm font-semibold text-gray-900">专业能力评级</h2>
              </div>
              <div className="space-y-3">
                {profile.ratings.map(r => (
                  <div key={r.name} className="flex items-center gap-4">
                    <div className="w-24 text-sm text-gray-600">{r.name}</div>
                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full transition-all" style={{ width: `${r.score}%` }}></div>
                    </div>
                    <div className="w-16 text-right">
                      <span className="text-sm font-bold text-indigo-600">{r.level}</span>
                      <span className="text-xs text-gray-400 ml-1">{r.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects & Open Source */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <GitFork size={18} className="text-indigo-500" />
                <h2 className="text-sm font-semibold text-gray-900">项目经历</h2>
              </div>
              <div className="space-y-3">
                {profile.projects.map(p => (
                  <div key={p.id} className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-gray-200 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
                          {p.language === 'TypeScript' ? 'TS' : p.language === 'Python' ? 'Py' : p.language === 'Go' ? 'Go' : '📦'}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-900 text-sm">{p.name}</span>
                            {p.url && (
                              <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-indigo-600">
                                <ExternalLink size={14} />
                              </a>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            {p.language && <span className="text-xs text-gray-400">{p.language}</span>}
                            {p.stars !== undefined && (
                              <span className="text-xs text-gray-400 flex items-center gap-0.5">
                                <Star size={11} /> {p.stars}
                              </span>
                            )}
                            <span className="text-xs text-gray-400">{p.source}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{p.aiSummary}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {p.techStack.map(t => (
                        <span key={t} className="px-2 py-0.5 bg-white rounded text-xs text-gray-500 border border-gray-100">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Domains */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe size={18} className="text-indigo-500" />
                <h2 className="text-sm font-semibold text-gray-900">擅长领域</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.domains.map(d => (
                  <span key={d.id} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium">{d.name}</span>
                ))}
              </div>
            </div>

            {/* Influences */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <UserCheck size={18} className="text-indigo-500" />
                <h2 className="text-sm font-semibold text-gray-900">行业影响力</h2>
              </div>
              <ul className="space-y-2">
                {profile.influences.map((inf, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0"></span>
                    {inf.label}
                    <span className="text-xs text-gray-400">(来自 {inf.source})</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </AppLayout>
  )
}

function Eye(props: { size?: number; className?: string }) {
  return (
    <svg width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />
    </svg>
  )
}
function BarChart3(props: { size?: number; className?: string }) {
  return (
    <svg width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="M3 20V10" /><path d="M21 20V4" /><path d="M12 20v-6" />
    </svg>
  )
}
