import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { AppLayout } from '../components/AppLayout'
import { useStore } from '../lib/store'

export const Route = createFileRoute('/settings')({ component: SettingsPage })

function SettingsPage() {
  const { user, language, setLanguage, logout } = useStore()
  const navigate = useNavigate()

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-2xl font-bold text-gray-900">设置</h1>

        {/* Account info */}
        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">账号信息</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-500">邮箱</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700">{user?.email}</span>
                <span className="text-xs px-2 py-0.5 bg-green-50 text-green-600 rounded">已验证</span>
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-500">密码</span>
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">修改密码</button>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-500">注册时间</span>
              <span className="text-sm text-gray-700">{user?.createdAt}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-500">邀请码</span>
              <span className="text-sm text-gray-700 font-mono">{user?.inviteCode}</span>
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">偏好设置</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-500">界面语言</span>
              <div className="flex gap-2">
                {(['zh', 'en'] as const).map(lang => (
                  <button key={lang} onClick={() => setLanguage(lang)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      language === lang ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'
                    }`}>
                    {lang === 'zh' ? '中文' : 'English'}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-500">通知</span>
              <div className="space-x-4 text-sm text-gray-600">
                <label className="inline-flex items-center gap-1.5"><input type="checkbox" defaultChecked className="rounded" /> 有人收藏我的名片时通知我</label>
                <label className="inline-flex items-center gap-1.5"><input type="checkbox" defaultChecked className="rounded" /> 收到新需求匹配时通知我</label>
              </div>
            </div>
          </div>
        </section>

        {/* Role */}
        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">身份切换</h2>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-500">当前身份</span>
            <span className="text-sm font-medium text-gray-700">OPC 名片主 + 雇主</span>
          </div>
          <div className="flex gap-2 mt-4">
            <button className="px-4 py-2 text-sm border border-indigo-200 text-indigo-600 rounded-xl hover:bg-indigo-50 font-medium transition-colors">切换至 OPC 名片主</button>
            <button className="px-4 py-2 text-sm border border-amber-200 text-amber-600 rounded-xl hover:bg-amber-50 font-medium transition-colors">切换至雇主</button>
          </div>
        </section>

        {/* Danger zone */}
        <section className="bg-white rounded-2xl border border-red-200 p-6">
          <h2 className="text-sm font-semibold text-red-600 mb-4">账号操作</h2>
          <button onClick={() => { logout(); navigate({ to: '/' })}}
            className="px-6 py-2 text-sm border border-red-200 text-red-600 rounded-xl hover:bg-red-50 font-medium transition-colors">
            退出登录
          </button>
          <button className="ml-3 px-6 py-2 text-sm text-gray-400 hover:text-red-500 font-medium transition-colors">
            注销账号
          </button>
        </section>
      </div>
    </AppLayout>
  )
}
