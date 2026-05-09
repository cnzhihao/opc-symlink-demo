import { useEffect, useState, useRef } from 'react'
import { Terminal, ChevronRight } from 'lucide-react'

export interface Line {
  text: string
  type: 'command' | 'output' | 'system'
}

const DEFAULT_STEPS: Line[][] = [
  [
    { text: '$ npx opc-symlink init', type: 'command' },
    { text: '  ◇  Welcome to OPC symlink CLI!', type: 'system' },
    { text: '  ◇  Initializing project...', type: 'system' },
    { text: '  ✓  Config file created at .opcrc', type: 'output' },
  ],
  [
    { text: '$ opc login --email demo@opc.so', type: 'command' },
    { text: '  ◇  Redirecting to browser for authentication...', type: 'system' },
    { text: '  ✓  Login successful — token saved to keychain', type: 'output' },
  ],
  [
    { text: '$ opc bind github', type: 'command' },
    { text: '  ◇  Opening GitHub OAuth authorization...', type: 'system' },
    { text: '  ✓  GitHub bound — syncing 23 repositories', type: 'output' },
  ],
  [
    { text: '$ opc profile generate', type: 'command' },
    { text: '  ◇  AI analyzing your digital assets...', type: 'system' },
    { text: '  ◇  Extracting skills from GitHub repos...', type: 'system' },
    { text: '  ◇  Parsing Zhihu articles for expertise...', type: 'system' },
    { text: '  ✓  Profile generated with 6 skills, 3 domains', type: 'output' },
  ],
  [
    { text: '$ opc card publish', type: 'command' },
    { text: '  ◇  Publishing card to OPC global plaza...', type: 'system' },
    { text: '  ✓  Card published! Share link:', type: 'output' },
    { text: '  →  https://opc.so/c/demo-user', type: 'output' },
  ],
  [
    { text: '$ opc stats', type: 'command' },
    { text: '  📊  Card Stats', type: 'system' },
    { text: '     Views:     128', type: 'output' },
    { text: '     Favorites: 12', type: 'output' },
    { text: '     Clicks:    45', type: 'output' },
  ],
]

export function CLIDemo({ steps: stepsProp, title, description }: {
  steps?: Line[][]
  title?: string
  description?: string
}) {
  const steps = stepsProp ?? DEFAULT_STEPS
  const [visibleSteps, setVisibleSteps] = useState(0)
  const [visibleLines, setVisibleLines] = useState(0)
  const [typing, setTyping] = useState('')
  const [typingIndex, setTypingIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (visibleSteps >= steps.length) return

    const currentLines = steps[visibleSteps]
    const currentLine = currentLines[visibleLines]

    if (!currentLine || currentLine.type !== 'command') {
      const delay = visibleLines < currentLines.length - 1 ? 300 : 1200
      const t = setTimeout(() => {
        if (visibleLines < currentLines.length - 1) {
          setVisibleLines(v => v + 1)
        } else {
          setVisibleSteps(v => v + 1)
          setVisibleLines(0)
        }
      }, delay)
      return () => clearTimeout(t)
    }

    const cmdText = currentLine.text.replace(/^\$ /, '')
    if (typingIndex < cmdText.length) {
      const t = setTimeout(() => {
        setTyping(cmdText.slice(0, typingIndex + 1))
        setTypingIndex(i => i + 1)
      }, 40 + Math.random() * 30)
      return () => clearTimeout(t)
    }

    const t = setTimeout(() => {
      setTyping('')
      setTypingIndex(0)
      if (visibleLines < currentLines.length - 1) {
        setVisibleLines(v => v + 1)
      } else {
        setVisibleSteps(v => v + 1)
        setVisibleLines(0)
      }
    }, 600)
    return () => clearTimeout(t)
  }, [visibleSteps, visibleLines, typingIndex, steps])

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [visibleSteps, visibleLines, typing])

  const reset = () => {
    setVisibleSteps(0)
    setVisibleLines(0)
    setTyping('')
    setTypingIndex(0)
  }

  const progress = Math.min((visibleSteps / steps.length) * 100, 100)

  return (
    <section className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Terminal size={24} className="text-indigo-400" />
            <h2 className="text-2xl font-bold text-white">{title || 'CLI 工作流演示'}</h2>
          </div>
          <p className="text-gray-400 text-sm">{description || 'OPC symlink 提供完整的命令行工具链，无需浏览器即可完成全部操作'}</p>
        </div>

        <div className="max-w-2xl mx-auto bg-gray-900 rounded-2xl border border-gray-800 shadow-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="ml-3 text-xs text-gray-500 font-mono">opc-symlink — bash</span>
          </div>

          <div ref={containerRef} className="p-5 font-mono text-sm leading-relaxed max-h-80 overflow-y-auto space-y-1">
            {steps.slice(0, visibleSteps).map((lines, si) => (
              <div key={si}>
                {lines.map((line, li) => (
                  <div key={li} className={`${line.type === 'output' ? 'text-green-400' : line.type === 'system' ? 'text-gray-400' : 'text-white'}`}>
                    {line.type === 'command' ? (
                      <span className="flex items-center gap-2">
                        <span className="text-indigo-400">$</span>
                        {si === visibleSteps && li === visibleLines ? (
                          <span>{typing}<span className="animate-pulse text-indigo-400">▌</span></span>
                        ) : (
                          <span>{line.text.slice(2)}</span>
                        )}
                      </span>
                    ) : (
                      <span className="pl-4">{line.text}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
            {visibleSteps < steps.length && (
              <div className="flex items-center gap-2 text-white">
                <span className="text-indigo-400">$</span>
                {typing ? <span>{typing}<span className="animate-pulse text-indigo-400">▌</span></span> : <span className="animate-pulse text-indigo-400">▌</span>}
              </div>
            )}
            {visibleSteps >= steps.length && (
              <div className="pt-2 text-indigo-400">
                <span className="flex items-center gap-2"><ChevronRight size={14} /> CLI demo complete — try it yourself with <span className="text-indigo-300">npx opc-symlink</span></span>
              </div>
            )}
          </div>

          <div className="h-1 bg-gray-800">
            <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="flex items-center justify-between px-4 py-2.5 bg-gray-800 border-t border-gray-700">
            <span className="text-xs text-gray-500">{visibleSteps >= steps.length ? '完成' : `步骤 ${visibleSteps + 1} / ${steps.length}`}</span>
            <button onClick={reset}
              className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors font-mono">
              重新播放
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
