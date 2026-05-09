import { Link, createFileRoute } from '@tanstack/react-router'
import { Brain, Shield, Globe, Ban, ClipboardList, Zap } from 'lucide-react'
import { CLIDemo } from '../components/CLIDemo'

export const Route = createFileRoute('/')({ component: Landing })

const features = [
  { icon: Brain, title: 'AI 驱动智能画像', desc: '不靠手动填写，AI 基于你的真实数字资产自动解析、提炼、生成立体能力画像，每个标签都有证据支撑。' },
  { icon: Shield, title: '零敏感数据存储', desc: '平台全程不存储个人实名信息，第三方托管认证体系从根源上规避数据泄露风险。' },
  { icon: Globe, title: '全球化无壁垒', desc: '双核心入口（微信小程序 + Web 官网），多语言适配，不限地域覆盖全球用户。' },
  { icon: Ban, title: '零抽成自主对接', desc: '平台只做展示与检索，不做交易托管、不做站内沟通，对接完全在平台外自主完成。' },
  { icon: ClipboardList, title: '多平台资产统合', desc: '支持 GitHub、知乎、LinkedIn、ChatGPT、掘金、Medium 等海内外主流平台。' },
  { icon: Zap, title: '极致轻量极简', desc: '单人 OPC 运营，无冗余功能，1 分钟完成从注册到名片发布的全部流程。' },
]

function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-indigo-600">OPC</span>
            <span className="text-sm text-gray-400 font-medium">symlink</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-gray-600 hover:text-gray-900 font-medium px-4 py-2">登录</Link>
            <Link to="/register" className="text-sm text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg font-medium transition-colors">免费创建名片</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900 leading-tight max-w-3xl mx-auto">
          你的数字资产，<br/>一张<em className="text-indigo-600 not-italic">AI 名片</em>全部呈现
        </h1>
        <p className="mt-6 text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
          统合你的 GitHub、知乎、AI 对话记录等分散在各平台的数字资产，
          AI 自动生成立体专业画像，封装为可分享、可检索的电子名片，
          让全球雇主发现你的真实能力。
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link to="/register" className="px-8 py-3.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
            免费创建我的名片 →
          </Link>
          <Link to="/login" className="px-8 py-3.5 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            浏览名片广场
          </Link>
        </div>
        <p className="mt-6 text-sm text-gray-400">已助力 <span className="font-semibold text-gray-600">268</span> 名 OPC 展示专业能力</p>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">四步构建你的专业数字身份</h2>
          <div className="grid grid-cols-4 gap-8">
            {[
              { step: '01', title: '绑定平台', desc: '绑定你的 GitHub、知乎、LinkedIn 等账号，导入 AI 对话记录', color: 'bg-indigo-100 text-indigo-600' },
              { step: '02', title: 'AI 生成画像', desc: 'AI 自动解析你的全部数字资产，生成立体专业能力画像', color: 'bg-purple-100 text-purple-600' },
              { step: '03', title: '封装名片', desc: '一键将画像封装为精美电子名片，自定义展示内容与联系方式可见性', color: 'bg-blue-100 text-blue-600' },
              { step: '04', title: '全球对接', desc: '分享名片链接，或发布到全球广场，让雇主精准发现你', color: 'bg-green-100 text-green-600' },
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className={`w-14 h-14 mx-auto rounded-2xl ${item.color} flex items-center justify-center text-lg font-bold mb-4`}>{item.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">为什么选择 OPC symlink？</h2>
          <div className="grid grid-cols-3 gap-8">
              {features.map(item => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all">
                    <div className="mb-4 text-indigo-600"><Icon size={28} /></div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                )
              })}
          </div>
        </div>
      </section>

      {/* CLI Demo */}
      <CLIDemo />

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-sm text-gray-400">
          <span>© 2026 OPC symlink. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-600">隐私政策</a>
            <a href="#" className="hover:text-gray-600">用户协议</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
