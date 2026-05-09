# OPC symlink

> **⚠️ 声明**
>
> 本项目为纯前端 Demo，仅用于比赛展示目的，核心业务代码不会开源。
> 所有数据均为前端模拟，无后端服务支持。页面中使用的所有账号、密码均为假数据，不具备实际登录功能，请勿使用真实账号信息。
> 平台绑定的各类第三方平台（GitHub、知乎、LinkedIn 等）均为前端模拟示意，不涉及真实 OAuth 认证。
> **产品正式发布时间：2026年5月20日左右，敬请期待。**

**你的数字资产，一张 AI 名片全部呈现。**

OPC symlink 是一个全球化的轻量级专业数字名片平台。通过统合你在 GitHub、知乎、LinkedIn、ChatGPT 等海内外平台的数字资产，AI 自动生成立体专业画像，封装为可分享、可检索的电子名片，让全球雇主发现你的真实能力。

---

## 核心业务逻辑

```
绑定平台 → AI 解析资产生成画像 → 封装名片 → 发布到全球广场 → 雇主发现 → 线下对接
```

### 三层产品架构

| 层级 | 说明 |
|------|------|
| **接入层** | Web / 微信小程序 / CLI 三种接入方式 |
| **核心业务层** | 数字身份、资产统合、AI 画像、名片管理、发现检索 |
| **AI 数据层** | 多平台资产解析、专业能力评级、智能画像生成 |

### 核心差异化

1. **多平台资产统合** — 不是手动填简历，而是自动导入你在 GitHub、知乎、LinkedIn、掘金、CSDN、X(Twitter)、Substack 等平台的真实数字资产
2. **AI 自动生成画像** — AI 基于你的真实数字资产自动解析、提炼、生成立体能力画像，每个标签都有证据支撑
3. **零敏感数据存储** — 平台全程不存储个人实名信息，第三方托管认证体系从根源上规避数据泄露风险
4. **零抽成自主对接** — 平台只做展示与检索，不做交易托管、不做站内沟通，对接完全在平台外自主完成

---

## 技术栈

- **框架**: React 19 + TypeScript
- **路由**: TanStack Router (文件路由)
- **样式**: Tailwind CSS v4
- **图标**: Lucide React
- **构建**: Vite
- **状态管理**: React Context

---

## 快速开始

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`

---

## 项目结构

```
src/
├── components/         # 通用组件
│   ├── AppLayout.tsx   # 侧边栏布局
│   └── CLIDemo.tsx     # CLI 终端动画演示
├── lib/
│   ├── types.ts        # 类型定义
│   └── store.tsx       # 状态管理
├── routes/             # 页面路由（文件路由）
│   ├── __root.tsx      # 根布局
│   ├── index.tsx       # 着陆页
│   ├── login.tsx       # 登录
│   ├── register.tsx    # 注册
│   ├── dashboard.tsx   # 仪表盘
│   ├── assets.tsx      # 资产统合（25+平台绑定）
│   ├── profile.edit.tsx# AI 画像编辑
│   ├── my-card.tsx     # 名片管理
│   ├── explore.tsx     # 名片广场
│   ├── employer.tsx    # 雇主工作台
│   ├── agent.tsx       # Personal Agent 接入
│   ├── card.$id.tsx    # 公共名片预览
│   └── settings.tsx    # 设置
└── styles.css
```

---

## 页面功能一览

| 路由 | 功能 |
|------|------|
| `/` | 着陆页 + CLI 演示 |
| `/dashboard` | 仪表盘：快捷入口、名片状态、访客记录、画像概览 |
| `/assets` | 资产统合：25+ 平台绑定/同步/解除，3大分类 |
| `/profile/edit` | AI 画像：技能/领域/项目/评级编辑，重新生成 |
| `/my-card` | 名片管理：模板、语言、联系方式可见性、AI评价、评级、项目 |
| `/explore` | 名片广场：搜索、技能筛选、收藏 |
| `/employer` | 雇主工作台：收藏管理、发布需求 |
| `/agent` | Agent 接入：生成指令让 Personal Agent 自动接入 |
| `/card/$id` | 公共名片预览及分享 |
| `/settings` | 账号设置、偏好、身份切换 |

---

## CLI 工作流（演示）

OPC symlink 提供完整的命令行工具链，个人 Agent 也可自动执行：

```bash
npx opc-symlink init          # 初始化项目
opc login --email demo@opc.so  # 登录认证
opc bind github               # 绑定平台资产
opc profile generate           # AI 生成画像
opc card publish               # 发布名片
opc stats                      # 查看数据
```

