import { Link, useRouter } from '@tanstack/react-router'
import { useStore } from '../lib/store'
import { LayoutDashboard, Globe2, IdCard, Search, Briefcase, Globe, Bot } from 'lucide-react'
import type { ReactNode } from 'react'

const navItems = [
  { path: '/dashboard', label: '仪表盘', icon: LayoutDashboard },
  { path: '/assets', label: '资产统合', icon: Globe2 },
  { path: '/my-card', label: '我的名片', icon: IdCard },
  { path: '/explore', label: '名片广场', icon: Search },
  { path: '/employer', label: '雇主工作台', icon: Briefcase },
  { path: '/agent', label: 'Agent接入', icon: Bot },
]

export function AppLayout({ children }: { children: ReactNode }) {
  const { user, card, language } = useStore()
  const router = useRouter()

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <Link to="/dashboard" className="flex items-center gap-2">
            <span className="text-xl font-bold text-indigo-600">OPC</span>
            <span className="text-sm text-gray-400 font-medium">symlink</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(item => {
            const isActive = router.state.location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <span className="text-base"><item.icon size={18} /></span>
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <Link to="/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-100 transition-colors">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-semibold">
              {user?.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-700 truncate">{user?.nickname}</div>
              <div className="text-xs text-gray-400 truncate">{user?.email}</div>
            </div>
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 flex-shrink-0 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              {card.published ? '名片已发布' : '名片未发布'}
            </div>
            <div className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-500 rounded-full text-xs font-medium">
              <span><Globe size={14} /></span>
              <button onClick={() => {}} className="hover:text-gray-700">{language === 'zh' ? '中文' : 'English'}</button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${user?.role === 'both' || user?.role === 'opc' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                OPC
              </span>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${user?.role === 'both' || user?.role === 'employer' ? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-500'}`}>
                雇主
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
