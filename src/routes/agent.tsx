import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { AppLayout } from '../components/AppLayout'
import { CLIDemo, type Line } from '../components/CLIDemo'
import { useStore } from '../lib/store'
import { Bot, Copy, Check, RefreshCw, FileText, Zap, Shield, Cpu, ChevronRight } from 'lucide-react'

export const Route = createFileRoute('/agent')({ component: AgentPage })

const agentSteps: Line[][] = [
  [
    { text: '$ npx opc-symlink init --agent-mode', type: 'command' },
    { text: '  ◇  OPC symlink agent mode initializing...', type: 'system' },
    { text: '  ◇  Installing dependencies...', type: 'system' },
    { text: '  ✓  Agent environment ready — .opcrc configured', type: 'output' },
  ],
  [
    { text: '$ opc login --api-key <key>', type: 'command' },
    { text: '  ◇  Authenticating with OPC network...', type: 'system' },
    { text: '  ✓  Authentication successful — session established', type: 'output' },
  ],
  [
    { text: '$ opc agent evaluate --source openclaw', type: 'command' },
    { text: '  ◇  Scanning conversation history...', type: 'system' },
    { text: '  ◇  Analyzing technical capabilities...', type: 'system' },
    { text: '  ◇  Evaluating product thinking & collaboration...', type: 'system' },
    { text: '  ◇  Identifying domain expertise...', type: 'system' },
    { text: '  ✓  Evaluation complete — 6 skills, 3 domains, 4 ratings', type: 'output' },
  ],
  [
    { text: '$ opc agent submit-profile', type: 'command' },
    { text: '  ◇  Submitting structured profile data...', type: 'system' },
    { text: '  ◇  Uploading skills assessments...', type: 'system' },
    { text: '  ◇  Uploading project experiences...', type: 'system' },
    { text: '  ✓  Profile submitted — ready for card generation', type: 'output' },
  ],
  [
    { text: '$ opc card generate --auto', type: 'command' },
    { text: '  ◇  AI selecting optimal template...', type: 'system' },
    { text: '  ◇  Generating digital business card...', type: 'system' },
    { text: '  ◇  Publishing to OPC global plaza...', type: 'system' },
    { text: '  ✓  Card published successfully!', type: 'output' },
    { text: '  →  https://opc.so/c/agent-user', type: 'output' },
  ],
  [
    { text: '$ opc card stats', type: 'command' },
    { text: '  📊  Card Performance', type: 'system' },
    { text: '     Status:    Published', type: 'output' },
    { text: '     Network:   OPC Global', type: 'output' },
    { text: '     Updated:   Just now', type: 'output' },
  ],
]

function generateApiKey(): string {
  const hex = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
  return `opc_sk_${hex}`
}

function AgentPage() {
  const { user } = useStore()
  const [apiKey, setApiKey] = useState<string | null>(null)
  const [generated, setGenerated] = useState(false)
  const [copiedPrompt, setCopiedPrompt] = useState(false)

  const handleGenerate = () => {
    setApiKey(generateApiKey())
    setGenerated(true)
  }

  const handleReset = () => {
    setApiKey(null)
    setGenerated(false)
    setCopiedPrompt(false)
  }

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    await navigator.clipboard.writeText(text)
    setter(true)
    setTimeout(() => setter(false), 2000)
  }

  const promptText = apiKey ? buildPrompt(user?.nickname || '用户', apiKey) : ''

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        {!generated ? (
          /* ── Before Generate ── */
          <>
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-100 flex items-center justify-center mb-6">
                <Bot size={36} className="text-indigo-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">接入 Personal Agent</h1>
              <p className="mt-3 text-gray-500 max-w-xl mx-auto leading-relaxed">
                生成一段完整的 Agent 接入指令，发送给你的 Personal Agent（如 OpenClaw、Hermes Agent），
                Agent 将自动完成 CLI 安装、能力评估、资产统合和名片发布全流程。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Zap, title: '一键接入', desc: '生成完整的 CLI 指令集，复制后直接发送给 Agent，无需手动操作。' },
                { icon: Cpu, title: 'AI 自动评估', desc: 'Agent 基于对话历史自动分析你的技术能力、产品思维和沟通协作水平。' },
                { icon: Shield, title: '自动发布名片', desc: '从评估到发卡全程自动化，Agent 完成操作后将名片链接返回给你。' },
              ].map(item => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
                      <Icon size={24} className="text-indigo-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                )
              })}
            </div>

            <div className="text-center pb-8">
              <button onClick={handleGenerate}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 text-base">
                <Zap size={20} /> 生成 Agent 接入指令
              </button>
            </div>
          </>
        ) : (
          /* ── After Generate ── */
          <>
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Agent 接入指令已生成</h1>
                <p className="text-sm text-gray-500 mt-1">将下方 Prompt 提供给 Personal Agent，API Key 已嵌入其中</p>
              </div>
              <button onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2 text-sm border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-50 font-medium transition-colors">
                <RefreshCw size={15} /> 重新生成
              </button>
            </div>

            {/* Agent Prompt */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-1">
                <FileText size={18} className="text-indigo-500" />
                <h2 className="text-sm font-semibold text-gray-900">Agent Prompt</h2>
              </div>
              <p className="text-xs text-gray-400 mb-3">将以下提示词完整发送给你的 Personal Agent（如 OpenClaw、Hermes Agent）</p>
              <div className="relative">
                <div className="max-h-96 overflow-y-auto bg-gray-50 rounded-xl border border-gray-200 p-5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-gray-700">
                  {promptText}
                </div>
                <button onClick={() => copyText(promptText, setCopiedPrompt)}
                  className="absolute top-3 right-3 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors flex items-center gap-1 shadow-sm">
                  {copiedPrompt ? <><Check size={14} className="text-green-500" /> 已复制</> : <><Copy size={14} /> 复制</>}
                </button>
              </div>
            </div>

            {/* CLI Demo */}
            <CLIDemo
              steps={agentSteps}
              title="Agent CLI 工作流"
              description="Personal Agent 收到指令后将自动执行以下 CLI 操作"
            />

            {/* Instructions */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Shield size={18} className="text-indigo-500" /> 使用说明
              </h2>
              <div className="space-y-4">
                {[
                  { step: '1', title: '复制 Prompt', desc: '点击上方复制按钮，将完整的 Agent Prompt 复制到剪贴板' },
                  { step: '2', title: '发送给 Agent', desc: '将 Prompt 粘贴给你的 Personal Agent（如 OpenClaw、Hermes Agent、Claude 等）' },
                  { step: '3', title: '等待执行', desc: 'Agent 将自动执行 CLI 安装、能力评估、资产统合和名片生成' },
                  { step: '4', title: '获得名片', desc: 'Agent 完成操作后会将名片链接返回给你，点击即可查看和分享' },
                ].map(item => (
                  <div key={item.step} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{item.title}</div>
                      <div className="text-sm text-gray-500 mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  )
}

function buildPrompt(nickname: string, apiKey: string): string {
  return `你是一个 Personal Agent 接入助手，正在代表用户「${nickname}」接入 OPC Symlink 全球专业身份网络。

---

## 关于 OPC Symlink

OPC Symlink 是一个全球化专业数字身份平台。它允许专业人士创建结构化数字名片，展示技能、项目经验和专业评价。平台通过 CLI 工具和 API 提供完整的身份管理能力。

---

## 你的任务

请严格按照以下步骤，帮助用户完成 OPC Symlink 的接入和名片发布流程。

---

### 步骤 1：安装 CLI 工具

执行以下命令安装 OPC Symlink 命令行工具：

\`\`\`bash
npx opc-symlink init --agent-mode
\`\`\`

> 预期输出：CLI 初始化成功，生成配置文件 .opcrc
> 错误处理：如果安装失败，检查 Node.js 版本 (>=18) 并重试
> 依赖说明：需要 npm 或 yarn 包管理器

---

### 步骤 2：身份认证

使用以下 API 密钥完成身份认证：

\`\`\`bash
opc login --api-key ${apiKey}
\`\`\`

> 预期输出：认证成功，令牌已安全存储
> ⚠️ 此 API 密钥唯一标识用户身份，请勿泄露
> 注意事项：如果认证失败，检查 API Key 是否完整复制

---

### 步骤 3：AI 驱动能力评估

执行评估命令：

\`\`\`bash
opc agent evaluate --source openclaw
\`\`\`

评估维度如下，请逐个认真处理：

#### [技术能力评估]
- 分析用户对话中展示的编程语言掌握程度（如 TypeScript、Python、Go、Rust 等）
- 评估框架和工具的使用深度（如 React、Next.js、FastAPI、Docker、Kubernetes）
- 判断代码质量意识、架构设计能力和工程化水平
- 为每个技术领域打出 0-100 的评分

#### [产品思维评估]
- 分析用户对产品设计、用户体验、商业逻辑的理解深度
- 评估用户是否具备从 0 到 1 构建产品的能力
- 判断用户的需求分析、问题拆解和数据驱动决策能力
- 产品综合评分 0-100

#### [沟通与协作评估]
- 分析用户的表达清晰度、逻辑严谨性和知识输出习惯
- 评估团队协作倾向和领导潜力
- 知识分享和技术文档写作能力
- 沟通协作评分 0-100

#### [专业领域识别]
- 识别用户最擅长的 3-5 个专业领域（如前端架构、AI 应用开发、系统设计等）
- 每个领域给出等级评定（A/B/C）和简要理由
- 评级标准：A = 专家级, B = 高级, C = 中级

#### [项目经验梳理]
- 梳理用户曾参与或深入讨论过的项目
- 每个项目提取：项目名称、技术栈（至少 2-4 项技术）、项目概述
- 至少输出 3-5 个代表性项目

---

### 步骤 4：提交结构化画像

执行命令：

\`\`\`bash
opc agent submit-profile
\`\`\`

提交的数据格式如下，请严格按照此结构填充：

\`\`\`json
{
  "skills": [
    { "name": "React", "proficiency": "expert", "years": 5, "evidence": "在对话中展示了深入的前端工程化知识和实战经验" }
  ],
  "ratings": [
    { "dimension": "前端开发", "level": "A", "score": 88, "label": "资深" }
  ],
  "bio": "一段 150-200 字的专业简介，概括用户的核心竞争力和职业定位",
  "projects": [
    {
      "name": "项目名称",
      "techStack": ["React", "TypeScript", "Node.js"],
      "summary": "项目简要描述和你的贡献，包含技术细节"
    }
  ],
  "domains": [
    { "name": "前端架构设计与工程化" }
  ],
  "influences": [
    { "label": "技术博客作者·累计阅读 50 万+", "source": "掘金" }
  ]
}
\`\`\`

> 数据质量要求：
> - 所有评估必须基于用户对话中的实际证据，不得编造
> - 评分应分布合理，避免全部集中在高分区间
> - 项目描述要具体，包含技术细节和你的具体贡献
> - 如果没有足够信息完成某项评估，请明确说明信息缺口

---

### 步骤 5：生成并发布数字名片

执行命令：

\`\`\`bash
opc card generate --auto
\`\`\`

> --auto 标志让 CLI 自动选择最佳模板和配置
> 系统将基于步骤 4 提交的画像数据生成专业名片
> 名片将自动发布到 OPC 全球名片广场

---

### 步骤 6：返回结果

名片发布成功后，将以下信息返回给用户：

\`\`\`
===== 接入完成 =====
用户：${nickname}
状态：✓ 名片已发布
链接：https://opc.so/c/agent-user
=====================
\`\`\`

同时告知用户：
1. 名片已自动发布到 OPC 全球广场，可通过分享链接展示给他人
2. 可使用 \`opc card stats\` 查看名片浏览和收藏数据
3. 可使用 \`opc card edit\` 手动编辑名片内容
4. 可使用 \`opc agent resubmit\` 重新生成评估（当有新对话数据时）

---

## 重要提醒

1. 每个步骤完成后请等待命令返回成功状态再进入下一步
2. 如果遇到错误，请根据错误提示进行修复并重试
3. 所有评估数据必须基于真实对话证据
4. 不要跳过任何步骤
5. 最终必须将名片链接返回给用户

===== 流程开始 =====`
}
