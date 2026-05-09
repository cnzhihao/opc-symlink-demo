import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { useStore } from '../lib/store'

export const Route = createFileRoute('/register')({ component: RegisterPage })

function RegisterPage() {
  const { login } = useStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [nickname, setNickname] = useState('')
  const [password, setPassword] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) return
    setLoading(true)
    setTimeout(() => {
      login(email, password, inviteCode)
      setLoading(false)
      navigate({ to: '/dashboard' })
    }, 800)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-indigo-600">OPC symlink</Link>
          <p className="mt-2 text-gray-500 text-sm">创建你的 OPC symlink 账号</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">邮箱</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">昵称 / 姓名</label>
            <input type="text" value={nickname} onChange={e => setNickname(e.target.value)} placeholder="你的名字"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">密码</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="至少 8 位"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required minLength={8} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">邀请码 <span className="text-red-500">*</span></label>
            <input type="text" value={inviteCode} onChange={e => setInviteCode(e.target.value)} placeholder="输入邀请码"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
          </div>
          <label className="flex items-start gap-2 text-xs text-gray-500 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5" />
            <span>我已阅读并同意 <a href="#" className="text-indigo-600">用户协议</a> 和 <a href="#" className="text-indigo-600">隐私政策</a></span>
          </label>
          <button type="submit" disabled={loading || !agreed}
            className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors">
            {loading ? '创建中...' : '创 建 账 号'}
          </button>
          <div className="text-center text-sm text-gray-500">
            已有账号? <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-medium">登录</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
