import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { AppLayout } from '../components/AppLayout'
import { useStore } from '../lib/store'
import { Search, Star } from 'lucide-react'

export const Route = createFileRoute('/employer')({ component: EmployerPage })

const tabs = [
  { id: 'favorites', label: '我的收藏' },
  { id: 'post', label: '发布需求' },
]

function EmployerPage() {
  const { favorites, exploreCards, removeFavorite, updateFavoriteNote } = useStore()
  const [activeTab, setActiveTab] = useState('favorites')
  const [editingNote, setEditingNote] = useState<string | null>(null)
  const [noteText, setNoteText] = useState('')

  const favoriteCards = favorites.map(f => ({
    ...f,
    card: exploreCards.find(c => c.id === f.cardId),
  })).filter(f => f.card)

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">雇主工作台</h1>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Favorites tab */}
        {activeTab === 'favorites' && (
          <>
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Search size={16} /></span>
                <input placeholder="搜索收藏..." className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>

            {favoriteCards.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <div className="mb-4 text-gray-300"><Star size={40} /></div>
                <p className="text-gray-500 mb-2">还没有收藏任何名片</p>
                <Link to="/explore" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">去广场发现人才 →</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {favoriteCards.map(f => (
                  <div key={f.id} className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-sm transition-all">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-bold">
                          {f.card!.userAvatar}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{f.card!.userName}</div>
                          <div className="text-xs text-gray-500">{f.card!.userTitle}</div>
                          <div className="text-xs text-gray-400 mt-0.5">
                            {f.card!.skills.slice(0, 3).map(s => s.name).join(' · ')}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-400">收藏于 {f.createdAt}</div>
                    </div>

                    {/* Note */}
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      {editingNote === f.id ? (
                        <div className="flex items-center gap-2">
                          <input value={noteText} onChange={e => setNoteText(e.target.value)}
                            className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            placeholder="添加备注..." />
                          <button onClick={() => { updateFavoriteNote(f.id, noteText); setEditingNote(null) }}
                            className="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">保存</button>
                          <button onClick={() => setEditingNote(null)} className="text-xs text-gray-400 hover:text-gray-600">取消</button>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600" onClick={() => { setEditingNote(f.id); setNoteText(f.note) }}>
                          {f.note || <span className="text-gray-300 italic">点击添加备注</span>}
                        </p>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-end gap-2">
                      <Link to={`/card/${f.cardId}`} className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 font-medium">查看名片</Link>
                      <button onClick={() => removeFavorite(f.id)} className="text-xs px-3 py-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 font-medium">取消收藏</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Post demand tab */}
        {activeTab === 'post' && (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 max-w-2xl">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">发布合作 / 招聘需求</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">需求标题</label>
                <input placeholder="例如：寻找 React 全栈开发者" className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">技能要求</label>
                <input placeholder="React, TypeScript, Node.js" className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">需求描述</label>
                <textarea rows={4} placeholder="详细描述你的项目或招聘需求..." className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">预算范围</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    <option>面议</option><option>¥10k-20k</option><option>¥20k-50k</option><option>$5k-10k</option><option>$10k+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">期望地域</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    <option>不限</option><option>中国</option><option>美国</option><option>欧洲</option><option>东南亚</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-4">
                <button className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors text-sm">
                  发布需求（基础）
                </button>
                <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors text-sm opacity-50 cursor-not-allowed" disabled>
                  高级推送（即将上线）
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
