import { Link, createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '../components/AppLayout'
import { useStore } from '../lib/store'
import { Eye, Star } from 'lucide-react'

export const Route = createFileRoute('/dashboard')({ component: Dashboard })

function Dashboard() {
  const { user, profile, card, favorites } = useStore()

  const quickActions = [
    { label: '我的名片', desc: card.published ? '查看 / 编辑' : '创建名片', to: '/my-card', color: 'bg-indigo-50 text-indigo-700', border: 'border-indigo-200' },
    { label: '资产绑定', desc: `${profile.skills.length} 项技能已提取`, to: '/assets', color: 'bg-purple-50 text-purple-700', border: 'border-purple-200' },
    { label: '名片广场', desc: '发现全球 OPC', to: '/explore', color: 'bg-blue-50 text-blue-700', border: 'border-blue-200' },
    { label: '人才库', desc: `${favorites.length} 个收藏`, to: '/employer', color: 'bg-amber-50 text-amber-700', border: 'border-amber-200' },
  ]

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Welcome */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">欢迎回来，{user?.nickname}</h1>
          <p className="mt-1 text-sm text-gray-500">你的专业数字名片一览</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-4">
          {quickActions.map(item => (
            <Link key={item.label} to={item.to as any}
              className={`p-5 rounded-2xl border ${item.border} ${item.color} hover:shadow-sm transition-all`}>
              <div className="font-semibold text-base">{item.label}</div>
              <div className="mt-1.5 text-xs opacity-75">{item.desc}</div>
            </Link>
          ))}
        </div>

        {/* Card Status */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">名片状态</h2>
            <Link to="/my-card" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">管理名片 →</Link>
          </div>
          <div className="flex items-center gap-6">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${card.published ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'} text-sm font-medium`}>
              <span className={`w-2 h-2 rounded-full ${card.published ? 'bg-green-500' : 'bg-gray-400'}`}></span>
              {card.published ? '已发布到广场' : '未发布'}
            </div>
            <div className="text-sm text-gray-500 flex items-center gap-1"><Eye size={16} /> <span className="font-semibold text-gray-700">{card.views}</span> 次浏览</div>
            <div className="text-sm text-gray-500 flex items-center gap-1"><Star size={16} /> <span className="font-semibold text-gray-700">{card.favorites}</span> 次收藏</div>
            {profile.lastGenerated && (
              <div className="text-sm text-gray-400">最后更新 {profile.lastGenerated}</div>
            )}
          </div>
        </div>

        {/* Recent Visitors & Profile Progress */}
        <div className="grid grid-cols-2 gap-6">
          {/* Recent visitors */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">最近访客</h2>
            {card.views > 0 ? (
              <div className="space-y-3">
                {[
                  { name: 'TechCorp HR', time: '2 小时前', type: '企业雇主' },
                  { name: '李经理', time: '1 天前', type: '个人雇主' },
                ].map(v => (
                  <div key={v.name} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-600">{v.name[0]}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-700">{v.name}</div>
                        <div className="text-xs text-gray-400">{v.type}</div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{v.time}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400 text-sm">还没有人看过你的名片</div>
            )}
          </div>

          {/* Profile completeness */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">画像概览</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">技能标签</span>
                <span className="font-medium text-gray-700">{profile.skills.length} 个</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">擅长领域</span>
                <span className="font-medium text-gray-700">{profile.domains.length} 个</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">项目经历</span>
                <span className="font-medium text-gray-700">{profile.projects.length} 个</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">绑定平台</span>
                <span className="font-medium text-gray-700">{4} 个</span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <Link to="/profile/edit" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">编辑画像 →</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
