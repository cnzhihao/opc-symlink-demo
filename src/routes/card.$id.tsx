import { Link, createFileRoute } from '@tanstack/react-router'
import { useStore } from '../lib/store'
import { Star, ExternalLink, Mail, MessageCircle, Link as LinkIcon, Phone, Package, Award, GitFork, Globe, UserCheck, Search, ChevronRight } from 'lucide-react'

export const Route = createFileRoute('/card/$id')({ component: CardPreview })

const visLabels: Record<string, string> = {
  public: '完全公开', share_only: '仅定向分享可见', favorite_only: '收藏后可见', hidden: '不展示',
}

const platformMeta: Record<string, { label: string; icon: string; bg: string }> = {
  github:   { label: 'GitHub',     icon: '⌂', bg: 'bg-gray-900 text-white' },
  zhihu:    { label: '知乎',       icon: '知', bg: 'bg-blue-500 text-white' },
  linkedin: { label: 'LinkedIn',   icon: 'in', bg: 'bg-blue-700 text-white' },
  juejin:   { label: '掘金',       icon: '掘', bg: 'bg-blue-400 text-white' },
  csdn:     { label: 'CSDN',       icon: 'C', bg: 'bg-red-500 text-white' },
  chatgpt:  { label: 'ChatGPT',    icon: 'G', bg: 'bg-emerald-500 text-white' },
  claude:   { label: 'Claude',     icon: 'C', bg: 'bg-orange-500 text-white' },
  twitter:  { label: 'Twitter',    icon: 'X', bg: 'bg-black text-white' },
}

function CardPreview() {
  const { id } = Route.useParams()
  const { exploreCards, card: myCard, addFavorite, bindings } = useStore()

  const card = id === 'card-1' ? myCard : exploreCards.find(c => c.id === id)
  const profileCard = id === 'card-1' ? useStore().profile : null

  if (!card) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mb-4 text-gray-300"><Search size={40} className="mx-auto" /></div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">名片未找到</h1>
          <p className="text-gray-500 text-sm mb-6">该名片不存在或已下架</p>
          <Link to="/" className="text-indigo-600 hover:text-indigo-700 font-medium">返回首页</Link>
        </div>
      </div>
    )
  }

  const connectedBindings = bindings.filter(b => b.status === 'connected' || b.status === 'imported')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold text-indigo-600">OPC symlink</Link>
          <Link to="/register" className="text-sm px-4 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            免费创建我的名片
          </Link>
        </div>
      </header>

      {/* Card content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Profile Header */}
          <div className="p-8 pb-6 border-b border-gray-100">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 text-white flex items-center justify-center text-3xl font-bold shadow-md flex-shrink-0">
                {card.userAvatar}
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-gray-900">{card.userName}</h1>
                <p className="mt-1 text-gray-500">{card.userTitle}</p>
                <p className="mt-0.5 text-sm text-gray-400">{card.location}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {card.skills.slice(0, 8).map(s => (
                    <span key={s.id} className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium">{s.name}</span>
                  ))}
                </div>
              </div>
              <button onClick={() => addFavorite(card.id)}
                className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors text-sm whitespace-nowrap">
                <Star size={16} /> 收藏此名片
              </button>
            </div>
          </div>

          <div className="grid grid-cols-5 divide-x divide-gray-100">
            {/* ===== Left: Profile Details ===== */}
            <div className="col-span-3 p-6 space-y-6">

              {/* Bio */}
              <div>
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">个人简介</h2>
                <p className="text-gray-700 leading-relaxed">{card.bio}</p>
              </div>

              {/* AI Perspectives */}
              {profileCard && profileCard.aiPerspectives.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Award size={16} className="text-indigo-500" />
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">AI 综合评价</h2>
                  </div>
                  <div className="space-y-3">
                    {profileCard.aiPerspectives.map((ap, i) => (
                      <div key={i} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className={`px-2 py-0.5 rounded text-xs font-bold text-white ${ap.source === 'ChatGPT' ? 'bg-emerald-500' : 'bg-orange-500'}`}>
                            {ap.source}
                          </div>
                          <span className="text-xs text-gray-400">{ap.generatedAt}</span>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{ap.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Ratings */}
              {profileCard && profileCard.ratings.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BarChart3Icon size={16} className="text-indigo-500" />
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">专业能力评级</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {profileCard.ratings.map(r => (
                      <div key={r.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div>
                          <div className="text-sm font-medium text-gray-700">{r.name}</div>
                          <div className="text-xs text-gray-400">{r.label}</div>
                        </div>
                        <div className="text-lg font-bold text-indigo-600">{r.level}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {card.projects.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <GitFork size={16} className="text-indigo-500" />
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">项目经历</h2>
                  </div>
                  <div className="space-y-3">
                    {card.projects.map(p => (
                      <div key={p.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900 text-sm">{p.name}</span>
                              {p.url && (
                                <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-indigo-600">
                                  <ExternalLink size={13} />
                                </a>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-400">
                              {p.source && <span>{p.source}</span>}
                              {p.stars !== undefined && <span className="flex items-center gap-0.5"><Star size={11} /> {p.stars}</span>}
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
              )}

              {/* Influences */}
              {profileCard && profileCard.influences.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <UserCheck size={16} className="text-indigo-500" />
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">行业影响力</h2>
                  </div>
                  <ul className="space-y-1.5">
                    {profileCard.influences.map((inf, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0"></span>
                        {inf.label}
                        <span className="text-xs text-gray-400">(来自 {inf.source})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Domains */}
              {profileCard && profileCard.domains.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Globe size={16} className="text-indigo-500" />
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">擅长领域</h2>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {profileCard.domains.map(d => (
                      <span key={d.id} className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium">{d.name}</span>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* ===== Right: Contact & Platform ===== */}
            <div className="col-span-2 p-6 space-y-6">

              {/* Connected Platforms */}
              <div>
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">已绑定平台</h2>
                <div className="space-y-2">
                  {connectedBindings.slice(0, 5).map(b => (
                    <div key={b.platform} className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-md ${platformMeta[b.platform]?.bg || 'bg-gray-200'} flex items-center justify-center text-[10px] font-bold`}>
                          {platformMeta[b.platform]?.icon || b.icon}
                        </div>
                        <div>
                          <div className="text-sm text-gray-700">{b.label}</div>
                          <div className="text-xs text-gray-400">{b.summary}</div>
                        </div>
                      </div>
                      {b.profileUrl ? (
                        <a href={b.profileUrl} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-indigo-600 p-1">
                          <ExternalLink size={15} />
                        </a>
                      ) : (
                        <span className="text-xs text-gray-300">已导入</span>
                      )}
                    </div>
                  ))}
                  {connectedBindings.length > 5 && (
                    <div className="text-center text-xs text-indigo-600 font-medium pt-1">
                      还有 {connectedBindings.length - 5} 个平台 <ChevronRight size={12} className="inline" />
                    </div>
                  )}
                </div>
              </div>

              {/* Contact */}
              <div>
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">联系方式</h2>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-gray-500 flex items-center gap-1.5"><Mail size={15} /> 邮箱</span>
                    <span className="text-gray-400 text-xs">{visLabels[card.visibility.email]}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-gray-500 flex items-center gap-1.5"><MessageCircle size={15} /> 微信</span>
                    <span className="text-gray-400 text-xs">{visLabels[card.visibility.wechat]}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-gray-500 flex items-center gap-1.5"><LinkIcon size={15} /> LinkedIn</span>
                    <span className="text-gray-400 text-xs">{visLabels[card.visibility.linkedin]}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-gray-500 flex items-center gap-1.5"><Phone size={15} /> 电话</span>
                    <span className="text-gray-400 text-xs">{visLabels[card.visibility.phone]}</span>
                  </div>
                </div>
              </div>

              {/* Data Sources */}
              <div>
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">数据来源</h2>
                <div className="flex flex-wrap gap-1.5">
                  {connectedBindings.slice(0, 6).map(b => (
                    <span key={b.platform} className={`px-2 py-0.5 rounded text-xs font-medium ${platformMeta[b.platform]?.bg || 'bg-gray-200 text-gray-600'}`}>
                      {b.label}
                    </span>
                  ))}
                  {connectedBindings.length > 6 && (
                    <span className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-500">+{connectedBindings.length - 6}</span>
                  )}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4 border-t border-gray-100">
                <Link to="/register"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors text-sm">
                  免费创建我的名片 <ChevronRight size={16} />
                </Link>
                <p className="text-center text-xs text-gray-400 mt-2">
                  <Package size={12} className="inline mr-1" />
                  数据来源: {connectedBindings.map(b => b.label).join(' · ')}
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function BarChart3Icon(props: { size?: number; className?: string }) {
  return (
    <svg width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="M3 20V10" /><path d="M21 20V4" /><path d="M12 20v-6" />
    </svg>
  )
}
