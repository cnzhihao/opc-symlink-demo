import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { AppLayout } from '../components/AppLayout'
import { useStore } from '../lib/store'
import { Search, Star, Eye } from 'lucide-react'

export const Route = createFileRoute('/explore')({ component: ExplorePage })

const allSkills = ['React', 'TypeScript', 'Python', '产品策略', 'AI/ML', 'Kubernetes', 'NLP', 'Figma', '系统设计', 'Next.js']
const industries = ['全部', '互联网/科技', '金融', '医疗', '教育', '设计/创意']
const locations = ['全部', '中国', '美国', '加拿大', '韩国', '英国', '日本']

function ExplorePage() {
  const { exploreCards, addFavorite, favorites } = useStore()
  const [query, setQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('全部')
  const [showMore, setShowMore] = useState(false)

  const filtered = exploreCards.filter(c => {
    if (query && !c.userName.toLowerCase().includes(query.toLowerCase()) && !c.bio.toLowerCase().includes(query.toLowerCase()) && !c.skills.some(s => s.name.toLowerCase().includes(query.toLowerCase()))) return false
    if (selectedSkill !== '全部' && !c.skills.some(s => s.name === selectedSkill)) return false
    return true
  })

  const isFavorited = (cardId: string) => favorites.some(f => f.cardId === cardId)

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Search */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><Search size={16} /></span>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索技能、关键词、姓名..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <button onClick={() => setShowMore(!showMore)} className="px-4 py-3 text-sm border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 font-medium">
            更多筛选 {showMore ? '▲' : '▼'}
          </button>
        </div>

        {/* Filter chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs text-gray-400 font-medium mr-1">技能:</span>
          {allSkills.map(s => (
            <button key={s} onClick={() => setSelectedSkill(selectedSkill === s ? '全部' : s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedSkill === s ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
              {s}
            </button>
          ))}
        </div>

        {showMore && (
          <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3">
            <div>
              <span className="text-xs text-gray-400 font-medium mr-3">行业:</span>
              <div className="inline-flex gap-2 mt-1">
                {industries.map(i => (
                  <span key={i} className="px-3 py-1 bg-gray-50 rounded-lg text-xs text-gray-500 cursor-pointer hover:bg-gray-100">{i}</span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs text-gray-400 font-medium mr-3">地域:</span>
              <div className="inline-flex gap-2 mt-1">
                {locations.map(l => (
                  <span key={l} className="px-3 py-1 bg-gray-50 rounded-lg text-xs text-gray-500 cursor-pointer hover:bg-gray-100">{l}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results count */}
        <p className="text-sm text-gray-500">共 {filtered.length} 个结果</p>

        {/* Cards grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <div className="mb-4 text-gray-300"><Search size={40} /></div>
            <p className="text-gray-500 mb-2">没有找到匹配的名片</p>
            <p className="text-sm text-gray-400">试试调整搜索条件</p>
            <button onClick={() => { setQuery(''); setSelectedSkill('全部') }} className="mt-4 text-sm text-indigo-600 hover:text-indigo-700 font-medium">清除筛选</button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {filtered.map(card => (
              <div key={card.id} className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-bold">
                      {card.userAvatar}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{card.userName}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{card.userTitle}</div>
                    </div>
                  </div>
                  <button onClick={() => addFavorite(card.id)}
                    className={`text-lg ${isFavorited(card.id) ? 'text-amber-400' : 'text-gray-300 hover:text-amber-400'} transition-colors`}>
                    {isFavorited(card.id) ? <Star size={18} className="fill-amber-400 text-amber-400" /> : <Star size={18} className="text-gray-300" />}
                  </button>
                </div>
                <p className="mt-3 text-xs text-gray-400">{card.location}</p>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">{card.bio}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {card.skills.slice(0, 4).map(s => (
                    <span key={s.id} className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-600">{s.name}</span>
                  ))}
                  {card.skills.length > 4 && <span className="text-xs text-gray-400">+{card.skills.length - 4}</span>}
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div className="text-xs text-gray-400">
                    <span className="mr-3 flex items-center gap-1"><Eye size={14} />{card.views}</span>
                    <span className="flex items-center gap-1"><Star size={14} />{card.favorites}</span>
                  </div>
                  <Link to={`/card/${card.id}`} className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 font-medium">
                    查看名片
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="flex items-center justify-center gap-2 text-sm">
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 disabled:opacity-30" disabled>上一页</button>
            <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-medium">1</button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50">2</button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50">3</button>
            <span className="text-gray-300">...</span>
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50">下一页</button>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
