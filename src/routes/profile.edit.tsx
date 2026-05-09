import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { AppLayout } from '../components/AppLayout'
import { useStore } from '../lib/store'
import { Loader, X } from 'lucide-react'

export const Route = createFileRoute('/profile/edit')({ component: ProfileEditPage })

function ProfileEditPage() {
  const { profile, generateProfile, editProfile, addSkill, removeSkill, addDomain, removeDomain } = useStore()
  const [newSkill, setNewSkill] = useState('')
  const [newDomain, setNewDomain] = useState('')
  const [unsaved, setUnsaved] = useState(false)
  const [bio, setBio] = useState(profile.bio)

  const saveChanges = () => {
    editProfile({ bio })
    setUnsaved(false)
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">AI 个人画像</h1>
            <p className="text-sm text-gray-500 mt-1">
              {profile.status === 'generated'
                ? `最后生成: ${profile.lastGenerated}`
                : profile.status === 'generating'
                  ? 'AI 正在分析你的数字资产...'
                  : profile.status === 'error'
                    ? '生成失败，请重试'
                    : '尚未生成画像'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {unsaved && (
              <span className="text-xs text-amber-600 font-medium bg-amber-50 px-3 py-1.5 rounded-lg">* 有未保存的修改</span>
            )}
            <button onClick={saveChanges}
              className={`px-4 py-2 text-sm rounded-xl font-medium transition-colors ${unsaved ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border border-gray-200 text-gray-400 cursor-not-allowed'}`}
              disabled={!unsaved}>
              保存修改
            </button>
            <button onClick={generateProfile}
              className="px-4 py-2 text-sm border border-indigo-200 text-indigo-600 rounded-xl hover:bg-indigo-50 font-medium transition-colors">
              {profile.status === 'generating' ? '生成中...' : '重新生成画像'}
            </button>
          </div>
        </div>

        {/* Status alert */}
        {profile.status === 'generating' && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700 flex items-center gap-2">
            <Loader size={16} className="animate-spin" /> AI 正在分析你的数字资产...
          </div>
        )}
        {profile.status === 'error' && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700 flex items-center justify-between">
            <span>画像生成失败: 资产数据不足，请绑定更多平台</span>
            <button onClick={generateProfile} className="px-3 py-1 bg-red-100 rounded-lg hover:bg-red-200 font-medium text-xs">重试</button>
          </div>
        )}
        {profile.status === 'not_generated' && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
            <p className="text-amber-700 font-medium mb-3">还没有生成画像</p>
            <button onClick={generateProfile}
              className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors text-sm">
              去绑定资产生成画像
            </button>
          </div>
        )}

        {/* Bio */}
        {profile.status === 'generated' && (
          <>
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">个人简介</h2>
              <textarea value={bio} onChange={e => { setBio(e.target.value); setUnsaved(true) }}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={3} />
            </section>

            {/* Skills */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-900">核心技能标签</h2>
                <span className="text-xs text-gray-400">来自 AI 从你的资产中提取</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {profile.skills.map(s => (
                  <span key={s.id} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm">
                    {s.name}
                    <button onClick={() => { removeSkill(s.id); setUnsaved(true) }} className="text-indigo-400 hover:text-indigo-600"><X size={14} /></button>
                  </span>
                ))}
                <form onSubmit={e => { e.preventDefault(); if (newSkill.trim()) { addSkill(newSkill.trim()); setNewSkill(''); setUnsaved(true) }}} className="inline-flex items-center gap-1">
                  <input value={newSkill} onChange={e => setNewSkill(e.target.value)} placeholder="+ 添加标签" className="px-2 py-1.5 border border-gray-200 rounded-lg text-sm w-24 focus:outline-none focus:ring-1 focus:ring-indigo-500" />
                </form>
              </div>
            </section>

            {/* Domains */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">擅长领域</h2>
              <div className="space-y-3">
                {profile.domains.map(d => (
                  <div key={d.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-700">{d.name}</span>
                    <button onClick={() => { removeDomain(d.id); setUnsaved(true) }} className="text-xs text-gray-400 hover:text-red-500">删除</button>
                  </div>
                ))}
                <form onSubmit={e => { e.preventDefault(); if (newDomain.trim()) { addDomain(newDomain.trim()); setNewDomain(''); setUnsaved(true) }}} className="flex items-center gap-2">
                  <input value={newDomain} onChange={e => setNewDomain(e.target.value)} placeholder="+ 添加领域" className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500" />
                </form>
              </div>
            </section>

            {/* Projects */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">项目经历</h2>
              <div className="space-y-4">
                {profile.projects.map(p => (
                  <div key={p.id} className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{p.name}</div>
                        <div className="text-xs text-gray-400 mt-0.5">来源: {p.source}</div>
                      </div>
                      <span className="text-xs text-gray-400">{p.techStack.slice(0, 3).join(', ')}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed">{p.aiSummary}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Ratings */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">专业能力评级</h2>
              <div className="grid grid-cols-2 gap-4">
                {profile.ratings.map(r => (
                  <div key={r.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <div className="text-sm font-medium text-gray-700">{r.name}</div>
                      <div className="text-xs text-gray-400">{r.label}</div>
                    </div>
                    <div className="text-lg font-bold text-indigo-600">{r.level}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Influences */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">行业影响力</h2>
              <ul className="space-y-2">
                {profile.influences.map((inf, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-indigo-400">●</span>
                    {inf.label}
                    <span className="text-xs text-gray-400">(来自 {inf.source})</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </div>
    </AppLayout>
  )
}
