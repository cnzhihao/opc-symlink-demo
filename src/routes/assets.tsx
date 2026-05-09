import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { AppLayout } from '../components/AppLayout'
import { useStore } from '../lib/store'
import { Package, X, RefreshCw, Plus, ExternalLink, Trash2 } from 'lucide-react'
import type { PlatformBinding } from '../lib/types'

export const Route = createFileRoute('/assets')({ component: AssetsPage })

const platformMeta: Record<string, { label: string; icon: string; bg: string }> = {
  /* Overseas */
  github:      { label: 'GitHub',        icon: '⌂', bg: 'bg-gray-900 text-white' },
  linkedin:    { label: 'LinkedIn',      icon: 'in', bg: 'bg-blue-700 text-white' },
  twitter:     { label: 'X',             icon: 'X',  bg: 'bg-black text-white' },
  substack:    { label: 'Substack',      icon: 'S',  bg: 'bg-orange-500 text-white' },
  youtube:     { label: 'YouTube',       icon: 'YT', bg: 'bg-red-600 text-white' },
  facebook:    { label: 'Facebook',      icon: 'f',  bg: 'bg-blue-600 text-white' },
  instagram:   { label: 'Instagram',     icon: 'Ig', bg: 'bg-gradient-to-br from-purple-500 to-pink-500 text-white' },
  tiktok:      { label: 'TikTok',        icon: 'Tk', bg: 'bg-black text-white' },
  medium:      { label: 'Medium',        icon: 'M',  bg: 'bg-gray-700 text-white' },
  /* Domestic */
  zhihu:       { label: '知乎',          icon: '知', bg: 'bg-blue-500 text-white' },
  xiaohongshu: { label: '小红书',        icon: '红', bg: 'bg-red-400 text-white' },
  juejin:      { label: '掘金',          icon: '掘', bg: 'bg-blue-400 text-white' },
  csdn:        { label: 'CSDN',          icon: 'C',  bg: 'bg-red-500 text-white' },
  weixinmp:    { label: '公众号',        icon: '公', bg: 'bg-green-600 text-white' },
  weibo:       { label: '微博',          icon: '博', bg: 'bg-red-500 text-white' },
  maimai:      { label: '脉脉',          icon: '脉', bg: 'bg-blue-500 text-white' },
  jike:        { label: '即刻',          icon: '即', bg: 'bg-yellow-500 text-white' },
  xiaoyuzhou:  { label: '小宇宙',        icon: '宇', bg: 'bg-green-500 text-white' },
  gitee:       { label: 'Gitee',         icon: '码', bg: 'bg-red-600 text-white' },
  bilibili:    { label: 'B站',           icon: 'B',  bg: 'bg-pink-500 text-white' },
  /* AI */
  chatgpt:     { label: 'ChatGPT',       icon: 'G',  bg: 'bg-emerald-500 text-white' },
  claude:      { label: 'Claude',        icon: 'C',  bg: 'bg-orange-500 text-white' },
  gemini:      { label: 'Gemini',        icon: 'Ge', bg: 'bg-blue-500 text-white' },
  openclaw:    { label: 'OpenClaw',      icon: 'OC', bg: 'bg-purple-600 text-white' },
  hermes:      { label: 'Hermes Agent',  icon: 'H',  bg: 'bg-indigo-600 text-white' },
}

type PlatformCategory = { id: string; label: string; platforms: string[] }

const CATEGORIES: PlatformCategory[] = [
  {
    id: 'overseas', label: '海外平台',
    platforms: ['github', 'linkedin', 'twitter', 'substack', 'youtube', 'facebook', 'instagram', 'tiktok', 'medium'],
  },
  {
    id: 'domestic', label: '国内平台',
    platforms: ['zhihu', 'xiaohongshu', 'juejin', 'csdn', 'weixinmp', 'weibo', 'maimai', 'jike', 'xiaoyuzhou', 'gitee', 'bilibili'],
  },
  {
    id: 'ai', label: 'AI 对话 / 本地评估',
    platforms: ['chatgpt', 'claude', 'gemini', 'openclaw', 'hermes'],
  },
]

function BindModal({ onClose, onBind }: { onClose: () => void; onBind: (p: string) => void }) {
  const { bindings } = useStore()

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-xl max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">绑定新平台</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>

        <div className="space-y-6">
          {CATEGORIES.map(cat => {
            const available = bindings.filter(b =>
              cat.platforms.includes(b.platform) &&
              (b.status === 'not_connected' || b.status === 'not_imported')
            )
            if (available.length === 0) return null
            return (
              <div key={cat.id}>
                <p className="text-xs font-medium text-gray-400 mb-2.5">{cat.label}</p>
                <div className="flex flex-wrap gap-2">
                  {available.map(b => {
                    const meta = platformMeta[b.platform] || { icon: '?', bg: 'bg-gray-200 text-gray-600' }
                    return (
                      <button key={b.platform} onClick={() => onBind(b.platform)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all text-sm">
                        <span className={`w-7 h-7 rounded-md ${meta.bg} flex items-center justify-center text-[10px] font-bold`}>
                          {meta.icon}
                        </span>
                        {b.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}

          {bindings.filter(b => b.status === 'not_connected' || b.status === 'not_imported').length === 0 && (
            <p className="text-gray-400 text-sm text-center py-8">所有平台已绑定或导入</p>
          )}
        </div>
      </div>
    </div>
  )
}

function AssetsPage() {
  const { bindings, bindPlatform, unbindPlatform, syncPlatform, syncAll, importAiChat } = useStore()
  const [showBind, setShowBind] = useState(false)
  const [confirmUnbind, setConfirmUnbind] = useState<string | null>(null)
  const connected = bindings.filter(b => b.status === 'connected' || b.status === 'imported' || b.status === 'syncing' || b.status === 'error').length

  const handleBind = (platform: string) => {
    const b = bindings.find(x => x.platform === platform)
    if (b?.status === 'not_imported') importAiChat(platform)
    else bindPlatform(platform)
    setShowBind(false)
  }

  const grouped = CATEGORIES.map(cat => ({
    ...cat,
    items: bindings.filter(b => cat.platforms.includes(b.platform)),
  }))

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">资产统合</h1>
            <p className="text-sm text-gray-500 mt-1">已绑定 {connected}/{bindings.length} 个平台</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={syncAll}
              className="px-4 py-2 text-sm border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 font-medium transition-colors flex items-center gap-1.5">
              <RefreshCw size={15} /> 全部同步
            </button>
            <button onClick={() => setShowBind(true)}
              className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-medium transition-colors flex items-center gap-1.5">
              <Plus size={16} /> 绑定新平台
            </button>
          </div>
        </div>

        {/* Platform cards grouped by category */}
        {bindings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <div className="mb-4 text-gray-300"><Package size={40} className="mx-auto" /></div>
            <p className="text-gray-500 mb-4">还没有绑定任何平台</p>
            <button onClick={() => setShowBind(true)}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors">
              开始绑定
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {grouped.map(group => (
              <section key={group.id}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-semibold text-gray-700">{group.label}</span>
                  <span className="text-xs text-gray-400">
                    ({group.items.filter(b => b.status === 'connected' || b.status === 'imported').length}/{group.items.length})
                  </span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {group.items.map(b => (
                    <PlatformCard
                      key={b.platform}
                      binding={b}
                      meta={platformMeta[b.platform]}
                      onSync={() => syncPlatform(b.platform)}
                      onUnbind={() => setConfirmUnbind(b.platform)}
                      onImport={() => importAiChat(b.platform)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* Bind Modal */}
      {showBind && <BindModal onClose={() => setShowBind(false)} onBind={handleBind} />}

      {/* Confirm Unbind */}
      {confirmUnbind && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center" onClick={() => setConfirmUnbind(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">解除绑定</h3>
            <p className="text-sm text-gray-500 mb-6">确定解除「{confirmUnbind}」绑定？解除后将删除已采集的数据。</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setConfirmUnbind(null)} className="px-4 py-2 text-sm border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50">取消</button>
              <button onClick={() => { unbindPlatform(confirmUnbind); setConfirmUnbind(null) }} className="px-4 py-2 text-sm bg-red-500 text-white rounded-xl hover:bg-red-600">确认解除</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  )
}

function PlatformCard({ binding, meta, onSync, onUnbind, onImport }: {
  binding: PlatformBinding
  meta?: { label: string; icon: string; bg: string }
  onSync: () => void
  onUnbind: () => void
  onImport: () => void
}) {
  const isAiChat = ['chatgpt', 'claude', 'gemini', 'openclaw', 'hermes'].includes(binding.platform)

  const statusConfig: Record<string, { dot: string; color: string; label: string }> = {
    connected:     { dot: 'bg-green-500', color: 'text-green-700 bg-green-50',      label: '已连接' },
    syncing:       { dot: 'bg-blue-500 animate-pulse', color: 'text-blue-700 bg-blue-50', label: '同步中...' },
    error:         { dot: 'bg-red-500',   color: 'text-red-700 bg-red-50',          label: '同步失败' },
    not_connected: { dot: 'bg-gray-300',  color: 'text-gray-500 bg-gray-100',       label: '未绑定' },
    imported:      { dot: 'bg-green-500', color: 'text-green-700 bg-green-50',      label: '已导入' },
    not_imported:  { dot: 'bg-gray-300',  color: 'text-gray-500 bg-gray-100',       label: '未导入' },
  }

  const sc = statusConfig[binding.status] || statusConfig.not_connected

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-sm transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl ${meta?.bg || 'bg-gray-200'} flex items-center justify-center text-sm font-bold`}>
            {meta?.icon || binding.icon}
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">{binding.label}</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`}></span>
              <span className={`text-[11px] px-1.5 py-0.5 rounded ${sc.color}`}>{sc.label}</span>
            </div>
          </div>
        </div>
        {isAiChat && (
          <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center text-xs font-bold text-orange-600">
            AI
          </div>
        )}
      </div>

      {binding.summary && (
        <div className="text-xs text-gray-500 mb-3 bg-gray-50 rounded-lg px-3 py-2 leading-relaxed">
          {binding.summary}
        </div>
      )}

      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
        {binding.status === 'connected' && (
          <>
            <button onClick={onSync} className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 font-medium flex items-center gap-1">
              <RefreshCw size={12} /> 同步
            </button>
            <button onClick={onUnbind} className="text-xs px-3 py-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 font-medium flex items-center gap-1">
              <Trash2 size={12} /> 解除
            </button>
            {binding.profileUrl && (
              <a href={binding.profileUrl} target="_blank" rel="noopener noreferrer"
                className="text-xs px-3 py-1.5 text-gray-400 hover:text-indigo-600 rounded-lg hover:bg-gray-50 font-medium flex items-center gap-1 ml-auto">
                <ExternalLink size={12} /> 打开
              </a>
            )}
            {binding.lastSync && <span className="text-xs text-gray-400 ml-auto">{binding.lastSync}</span>}
          </>
        )}
        {binding.status === 'syncing' && (
          <span className="text-xs text-blue-500 font-medium animate-pulse flex items-center gap-1">
            <RefreshCw size={12} className="animate-spin" /> 同步中...
          </span>
        )}
        {binding.status === 'imported' && (
          <>
            <button onClick={onImport} className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 font-medium">重新上传</button>
            <button onClick={onUnbind} className="text-xs px-3 py-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 font-medium flex items-center gap-1">
              <Trash2 size={12} /> 删除
            </button>
            {binding.lastSync && <span className="text-xs text-gray-400 ml-auto">{binding.lastSync}</span>}
          </>
        )}
        {(binding.status === 'not_connected' || binding.status === 'not_imported') && (
          <button onClick={onImport || onSync} className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 font-medium flex items-center gap-1">
            <Plus size={12} /> {isAiChat ? '上传对话文件' : '绑定'}
          </button>
        )}
        {binding.status === 'error' && (
          <>
            <button onClick={onSync} className="text-xs px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-medium flex items-center gap-1">
              <RefreshCw size={12} /> 重试
            </button>
            <button onClick={onUnbind} className="text-xs px-3 py-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 font-medium flex items-center gap-1">
              <Trash2 size={12} /> 解除
            </button>
          </>
        )}
      </div>
    </div>
  )
}
