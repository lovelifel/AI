# Agent Workspace 学习交接文档

> 给接续对话的技术导师。请先阅读整份文档，核对当前工程，再从第 8、9 节继续。学习者希望先理解概念和数据流，再动手实现，由导师 Review。不要根据原始日历推断学习完成度。

## 阅读说明与证据边界

- 本文根据本对话可见的学习记录、项目根目录的原始 LEARNING.md，以及本次读取的实际源码整理。
- 本次另存为交接文件，原始 LEARNING.md 保留每日流水记录。本文是可独立上传到新 ChatGPT 对话的汇总。
- 最新停点以实际代码为准。原日志部分条目仍停留在当时的“待开始”状态，后续聊天已完成的内容在本文单独更新。
- “运行通过”需要区分学习者反馈与导师实测。“有代码”“静态检查通过”“已经独立掌握”是不同状态。
- 本次交接静态核对执行了 pnpm exec tsc --noEmit --pretty false 和 pnpm run lint，均通过。本次未启动浏览器、调用模型或连接数据库复验。
- 当前本地日期未由环境提供，因此不把本文标记为某个推测日期。已知学习时间节点使用对话或原日志明确记录的日期。
- 本文不含任何真实密钥、密码、Cookie、数据库连接串。新对话需要本地工程访问能力，才能继续读取或修改文件。

## 1. 技术背景与学习目标

### 已有背景

- 前端开发工程师，主要使用 Vue，有传统业务开发经验。
- 做过 Wujie 微前端、SSE、ECharts、高德地图 API 相关项目。
- 具备 Node.js、REST API 和基础数据库知识。
- 实际遇到过请求竞态，曾通过请求携带随机 ID、响应回传后核对 ID 来避免过期结果覆盖。
- 实际写过 fetch 流处理，知道 response.body.getReader()、reader.read()、TextDecoder，以及 AbortController 中断。曾手动拆分模型的正文和推理内容，再由前端解析后端流。
- 同时在开发工作项目，学习曾因工作中断。间隔较久后，需要沿真实文件重新梳理调用链。

### 目标

- 2027 年跳槽涨薪，发展为具备 AI 应用和 Agent 开发能力的全栈前端工程师。
- 用一个可演示的 Agent Workspace 项目掌握前端、服务端、数据库、LLM 调用、工具调用、RAG、Agent 工作流和工程化。
- 能说明设计理由、数据流、权限边界、失败处理与排错证据，形成简历和面试案例。
- 聊天里提到过离职计划，但可见材料没有明确的离职日期、薪资目标或 offer 条件。不要补写。

## 2. 原始学习计划与时间安排

- 开始时间为 2026-10-19，原计划 16 周，每天约 2 小时。
- 学习方式为项目驱动、边学边做。

| 阶段 | 周次 | 原始日期 | 计划重点 |
| --- | --- | --- | --- |
| 第一阶段 | 1–4 | 2026-10-19 至 2026-11-15 | Next.js、React、TypeScript、全栈基础 |
| 第二阶段 | 5–8 | 2026-11-16 至 2026-12-13 | 大模型 API、流式输出、Tool Calling |
| 第三阶段 | 9–12 | 2026-12-14 至 2027-01-10 | RAG、Embedding、Agent 工作流 |
| 第四阶段 | 13–16 | 2027-01-11 至 2027-02-07 | 工程化、部署、测试、简历与面试 |

### 实际节奏

- 学习者认为基础 JSX、业务表单和 CRUD 重复接线过于简单，明确要求这些内容可由导师生成。
- 因而实际已提前进入模型调用、Tool Calling 和初步 RAG。原阶段日期保留为原计划，不能据此声称阶段整体完成。
- Day 编号属于学习单元，原记录中多个 Day 在同一天推进，不能等同于连续出勤天数。
- 2026-12-03 的对话明确表示最近忙于开发项目，较久未学习。恢复时复习了架构、RAG 与认证文件链路。
- 不知道后续实际每天投入时长，不能填补出勤或倒填每周验收。

## 3. 项目架构与技术选型

### 项目与环境

- 项目名为 Agent Workspace，package.json 名称为 agent-workspace。
- 实际根目录为 C:\Users\smartens\Desktop\AI Applicatin，目录名中的 Applicatin 是工程现有拼写。
- Windows、PowerShell，依赖主要通过 pnpm 管理。仓库同时保留 pnpm-lock.yaml 和 package-lock.json，当前没有统一锁文件清理任务。
- 初始由学习者报告的环境为 Node.js v22.22.1、npm 10.9.4、Git 2.51.0.windows.1。本次没有重新验证这些版本。

### 当前 package.json 声明

| 技术 | 当前声明 | 用途 |
| --- | --- | --- |
| Next.js | 16.4.2 | App Router、页面与 Route Handler |
| React / React DOM | 19.3.0 | 客户端交互与组件渲染 |
| TypeScript | ^5 | 静态类型 |
| Tailwind CSS | ^4 | 页面样式 |
| ai | ^7.0.163 | Vercel AI SDK Core、streamText、工具及流处理 |
| @ai-sdk/react | ^4.0.167 | useChat |
| @ai-sdk/openai-compatible | ^3.0.85 | 方舟聊天 API 适配器 |
| PostgreSQL | compose 使用 postgres:17-alpine | 关系数据库 |
| pg | ^8.23.1 | PostgreSQL 驱动及连接池 |
| Drizzle ORM / Kit | ^0.45.4 / ^0.31.11 | 表定义、查询、迁移、Studio |
| Zod | ^4.6.7 | 请求和响应的运行时校验 |
| Better Auth / Drizzle adapter | ^1.7.15 / ^1.7.15 | 邮箱密码认证、会话、认证数据存储 |
| ESLint | ^9 | 静态检查 |

这些是声明版本，不表示本次重新安装后解析出的所有精确版本。

### 两段通信与框架分工

```text
浏览器 React 页面
  useChat（@ai-sdk/react）
  DefaultChatTransport（ai）
        |
        | HTTP POST，提交本轮 { content }
        | AI SDK UI Message Stream，基于 SSE 返回事件
        v
Next.js Route Handler
  withAuth / user.id 权限
  历史查询、RAG、工具执行、落库
  streamText（ai）
        |
        | @ai-sdk/openai-compatible
        | OpenAI 兼容 Chat Completions API
        v
火山方舟模型服务
```

- AI SDK UI 提供 Hook 和聊天状态管理。气泡、按钮和卡片由项目 JSX 实现。
- AI SDK Core 提供服务端模型调用与工具执行编排。
- toUIMessageStreamResponse() 把生成结果转换成 useChat 能消费的流事件。
- AG-UI 只讨论过架构位置，没有接入。它可用于前端与 Agent 后端间的事件协议。
- LangGraph、LangChain、CrewAI、MCP、A2A 等在架构交流中出现过，当前源码没有据此实现这些框架。

### 模型与向量服务

- 聊天已选火山方舟。baseURL 为 https://ark.cn-beijing.volces.com/api/v3，由适配器追加聊天路径。
- 聊天模型取自 ARK_MODEL_ID。不要把过去的示例模型名当作当前实际配置。
- 向量模型在 embedding.ts 中写为 doubao-embedding-vision-251215。
- 向量请求直接 fetch 到 https://ark.cn-beijing.volces.com/api/v3/embeddings/multimodal，读取 data.embedding。
- 聊天与向量使用的接口形式不同，当前向量调用没有套用聊天适配器。
- 曾讨论硅基流动、DeepSeek、免费额度，最终项目接入方舟。聊天模型的选用不能替代向量模型的单独开通。

### 数据流

打开会话时，GET 校验身份和会话归属，读取消息。前端把数据库 content 转为 text part，把 toolCalls 拼回 parts，经 validateUIMessages 后交给 setMessages。

发送时，前端只提交本轮 content。服务端执行以下步骤。

1. withAuth 获取已验证用户。
2. 校验 UUID、JSON 和正文，确认会话属于该用户。
3. 保存 role 为 user 的本轮消息。
4. 按会话查询历史，按 createdAt、id 升序排列。此时已包含本轮消息，无需再追加一次。
5. 对问题向量化，与笔记索引打分，选出相关资料。
6. 把 history 传给 streamText 的 messages，把检索原文补入 instructions。
7. 模型按需提出工具调用，SDK 在服务端执行 execute，并可继续请求模型生成正文。
8. toUIMessageStreamResponse() 把正文、推理和工具事件传给 useChat。
9. onEnd 仅在 completed、未取消、未中断、finishReason 为 stop 且正文非空时，插入助手正文、工具轨迹和来源。

GET 用于页面恢复。POST 中的历史查询用于模型上下文。两次查询用途不同。

### 数据库结构

- Better Auth 的 user、session、account、verification 表由认证 schema 定义。
- conversations 保存 UUID id、最长 30 字符的 title、createdAt、text 类型 userId，userId 外键关联 user.id。
- messages 保存 UUID id、content、role、createdAt、conversationId，以及 tool_calls 和 sources。
- role 枚举为 user / assistant。conversationId 外键关联 conversations.id。
- tool_calls、sources 都是 JSONB NOT NULL，默认 []。JSONB 适合保存每条消息数量不同的结构化记录。
- ORM 属性如 toolCalls、conversationId 与 SQL 列名 tool_calls、conversation_id 是两层命名。
- 会话删除通过事务先锁定所属会话，删除子消息，再删除会话。条件包含会话 ID 和可信 user.id。
- 旧 tasks 表与 task_status 枚举已经经迁移删除。历史迁移文件仍保留。

### 关键文件职责

以下路径均相对工程根目录 C:\Users\smartens\Desktop\AI Applicatin。

| 文件 | 职责 |
| --- | --- |
| src/app/page.tsx | 首页介绍 |
| src/app/layout.tsx | 根布局和导航 |
| src/app/chat/page.tsx | 正式聊天页面入口 |
| src/components/ChatWorkspace.tsx | 会话列表、消息面板、useChat、工具和推理展示 |
| src/lib/api/conversations.ts | 前端会话请求封装及响应 Zod schema |
| src/app/api/conversations/route.ts | 已登录用户的会话列表 GET、创建 POST |
| src/app/api/conversations/[id]/route.ts | 按归属删除会话及消息 |
| src/app/api/conversations/[id]/messages/route.ts | 历史 GET、生成 POST、RAG、tools、onEnd 落库 |
| src/lib/server/ark-model.ts | server-only 方舟聊天模型配置 |
| src/lib/server/embedding.ts | embedText，文本转 number[]，校验方舟返回值 |
| src/lib/server/knowledge-index.ts | 读取指定笔记章节、生成并缓存索引 |
| src/lib/server/knowledge-search.ts | 问题向量与索引比较余弦相似度、降序返回 |
| src/lib/db/schema.ts | 会话和消息业务表 |
| src/lib/db/auth-schema.ts | 认证表 |
| src/lib/db/index.ts | PostgreSQL 连接池、Drizzle db |
| src/lib/server/api-auth.ts | withAuth，高阶函数、会话校验及业务异常处理 |
| src/lib/server/session.ts | getCurrentUser，通过请求 headers 查询认证会话 |
| src/app/login/page.tsx、src/components/AuthPanel.tsx | 登录注册退出界面 |
| src/lib/auth-client.ts | createAuthClient 创建前端认证客户端 |
| src/app/api/auth/[...all]/route.ts | 捕获 /api/auth 后续路径，导出 Better Auth 的 GET、POST |
| src/lib/auth.ts、src/lib/auth-options.ts | 认证配置、启用邮箱密码、Drizzle 适配 |

## 4. 已经完成的学习内容

### Next.js、React、TypeScript 基础

- Day 1–7 做过项目初始化检查、page/layout/children、metadata、JSX 表达式、客户端交互边界、计数器、props 类型与默认值。
- 练过多个组件各自独立状态、useState 只读取初始值、列表 map 和 key。
- 用索引 key 的重排实验观察过标题改变但组件 count 沿用的现象。
- 做过受控输入、条件渲染、关键词过滤、提交不刷新、trim、空字符串错误提示及清空错误状态。
- 后续复习状态快照、函数式更新、批处理、派生数据和编辑草稿，与 Vue 3 响应式做过对比。
- 理解 useEffect 的返回函数由 React 在清理时调用，用 AbortController 取消旧 GET。
- 观察开发 Strict Mode 的额外 setup/cleanup/setup，一条 canceled 和一条 200。生产模式不会因这项检查额外执行。
- 解释过 useChat 内部状态更新如何触发 React 渲染，曾查看本地实现中的 useState 和消息订阅。

### 旧任务工作区的全栈练习

- 做过 GET/POST/DELETE/PATCH、JSON body、动态 params Promise、Zod 参数与响应校验。
- 用 Docker Compose 启动 PostgreSQL，学习 Drizzle pgTable、字段类型、默认值、枚举、外键、迁移与实际数据库核对。
- 完成任务创建、列表、删除、状态更新、服务端搜索、分页、状态筛选、越界页处理。
- 学过 Server Component 首屏取数、共享查询函数、客户端刷新、URL 查询参数同步及浏览器前进后退。
- 学过 loading.tsx、error.tsx、重试、服务端渲染错误和客户端接口错误的边界。
- 观察过 RSC Payload，讨论 CSR、SSR、SSG、SPA、浏览器解析 HTML、Next 客户端导航及缓存。
- 做过动态详情、generateMetadata、React cache 请求内复用、Server Action、useActionState、pending 和 revalidatePath。
- 学过事务中 SQL 错误与业务失败值的区别，以及 Promise.all 不提供数据库回滚。
- 以上为已做过的练习，代码和任务表后来按学习者要求删除。不能把它们当成当前仍在线的功能。

### 认证与授权

- 接入 Better Auth、Drizzle adapter、邮箱密码登录注册退出和 useSession。
- 学习者理解认证库确定“你是谁”，业务代码决定“你能操作哪些数据”。
- 实现并复习 withAuth 的函数入参、闭包捕获 fn、Next.js 传 request/context、return await 捕获异步失败。
- 历史任务练习做过双账号列表和写操作隔离验证。标题 Action 跨账号场景曾留有未运行验收记录。
- 恢复学习时按文件重新梳理登录链路。AuthPanel.submit 调用 authClient，POST 到捕获路由，toNextJsHandler 把请求交给 auth，适配器连接数据库，Cookie 保存会话，再 refetch 更新页面。
- 认证 POST 的具体实现来自 Better Auth，我们提供 Next.js 入口与配置。

### AI 对话与 Tool Calling

- 实际接入方舟、streamText、useChat、DefaultChatTransport，区分供应商适配器、Core、UI 和协议。
- 临时 /chat/demo 与 /api/chat/demo 曾用于验证 curl 流、页面增量和 stop，后来已删除。
- 正式聊天已接入，多轮上下文、完整回复刷新保留、停止后半截助手回复不入库，均获学习者反馈通过。
- 展示模型返回的 reasoning part，useChat 自动拼接正文和推理增量。当前数据库不保存推理文本。
- 学过 useChat 的 ready、submitted、streaming、error，void 不会捕获 Promise 拒绝。
- 实现 getBeijingTime、convertMinutes、countMyConversations、listMyRecentConversations 四个工具。
- 时间与分钟换算运行验收通过。最近会话工具由学习者实现，经 Review 修正 limit 的整数和 1–10 范围校验，跨账号运行验证未在该轮补齐。
- 工具 inputSchema 顶层需对象。分钟换算曾错写 z.number() 和换算公式，后修正。
- 默认一个模型步骤曾导致有工具日志但无最终正文。已通过 stepCountIs 允许工具执行后的后续模型调用，当前上限为 3。
- stepNumber 从 0 开始，stepCountIs 表示模型步骤上限，同一步可以有多个工具调用。
- description 不能保证调用，toolChoice 和 prepareStep 做过强制调用方案讲解。临时强制配置已不在当前接口。
- 用户看过 tool-input-available、tool-output-available，核对同一 toolCallId。模型正文声称调用不能当执行证据。
- 临时模拟 convertMinutes(135) 抛错已验收，模拟分支已移除。前端已加通用 output-error 提示。
- 工具 part 持久化到 tool_calls，GET 返回后恢复到 parts，时间卡片刷新后保持原返回值已由学习者验收。

### RAG、Embedding 与索引缓存

- RAG 已按“检索资料后再生成回答”讲解。先做单文档关键词匹配，再加同义问法和双文档规则。
- 学习者确认关键词版复合问题同时命中闭包和 Promise，无关问题不匹配。
- 方舟 Embedding 曾返回 404 ModelNotOpen，开通模型后成功拿到数字向量。
- 通过实际调用验证同一个问题与闭包约 0.548、与 Promise 约 0.265 的排序，理解 score 是代码计算的相似度，不是概率。
- embedText 和初始索引函数由导师生成。searchKnowledge 由学习者实现，Review 修正了 Promise.all 的 await、数组解构、item 遍历与返回排序。
- 索引包含 fileName、heading、content、embedding。当前只索引闭包第 1 节和 Promise 第 4 节。
- getKnowledgeIndex 缓存构建中的 Promise，多个请求共用构建和已完成结果，失败清缓存便于重试。导师做过模拟并发和重试验证。
- 索引缓存在服务端模块内，Markdown 修改不会主动重算，进程重启或模块重新加载可能清缓存。
- 聊天已切换向量检索。相关问题最高分约 0.548、0.640，无关晚饭问题最高约 0.142。
- 当前 minimumScore 为 0.4，筛选后最多取前 2 条。复合问题两条约 0.545、0.493，双段均传入已获反馈通过。
- sources 已通过迁移加入消息表，保存 fileName、heading、score。学习者确认入库数据和历史 GET 响应正确。

## 5. 当前项目开发进度与验收状态

| 功能 | 当前实现 | 证据与边界 |
| --- | --- | --- |
| 首页、导航、登录页 | 有 | 当前源码确认 |
| 登录注册退出 | 有 | 历史运行验收；本次未重新登录 |
| 会话创建、列表、切换、删除 | 有 | 历史创建/读取测试及删除越权测试；菜单视觉并非每次都由导师实测 |
| 聊天流、停止、上下文与落库 | 有 | 学习者反馈多项验收通过 |
| 推理展示 | 有 | 仅供应商返回推理时出现；刷新后不恢复推理 |
| 时间工具成功卡片 | 有 | 学习者反馈通过 |
| 工具失败提示 | 有 | 代码与静态检查；提示 JSX 后没有独立浏览器复验记录 |
| 四个工具 | 有 | 不等同四个工具所有异常与越权场景都已完整测试 |
| 工具轨迹存储、历史恢复 | 有 | 学习者反馈刷新验收通过 |
| 双段向量 RAG、阈值和最多两条 | 有 | 学习者提供分数并反馈通过；样本规模很小 |
| sources 数据库保存、GET 返回、Zod 校验 | 有 | 学习者反馈数据和响应通过；本次源码确认 |
| 历史 sources 进入 UIMessage.metadata | 尚未实现 | 本次读取 historyMessages 仍只组装 id、role、parts |
| 参考资料卡片 | 尚未实现 | ChatWorkspace 没有该 JSX |
| 实时来源流事件或消息 metadata | 尚未实现 | toUIMessageStreamResponse 当前仅配置 onEnd |
| 持久化向量库、上传与全目录索引 | 尚未实现 | 仅两段本地 Markdown，内存索引 |
| 独立 Agent 任务系统与完整执行轨迹面板 | 尚未实现 | 仅基础工具多步调用和局部卡片 |
| 部署、生产构建、系统测试体系、简历成稿 | 未确认完成 | 本次只执行类型和 lint，不能推出生产可部署 |

### 当前约束与后续排错依据

- 每次发送都会先尝试向量检索，再调用聊天模型。向量服务失败目前会使该次生成失败，用户消息可能已经写入；降级策略未完成。
- 停止、失败、长度截断时助手正文不入库；该轮半截推理、工具和来源也不会由当前 onEnd 单独持久化。
- 下一轮 history 只读 role、content。原工具 part 不会自动作为工具消息重放给模型，来源也不会自动注入下一轮。
- 用户消息先落库、助手失败时可能出现连续 user 消息。这是当前保存策略的结果，不能伪造助手消息补齐角色。
- withAuth 的 try/catch 负责请求处理阶段。流发出后的模型或落库失败还需要区分流错误和后台日志，不能一概声称全部由它捕获。
- toolCalls 的前端 Zod 是 unknown[]，不等于每项 payload 都已经严格校验。validateUIMessages 的校验能力要依据当前 SDK 配置核对。
- 检索阈值 0.4、最多两段是当前小样本实验设置，尚无完整检索评估。
- 缓存是单个服务端模块的内存 Promise。多进程、重新部署、开发热更新均可能产生新缓存。没有文件变更检测和持久化索引。
- 创建空会话时，历史 [] 合法。代码已绕开 validateUIMessages 的非空限制，直接 setMessages([])，用户反馈该 bug 后导师修复并做过本地输入验证。

## 6. 已有理解与仍需巩固的知识

“能复述”“提示后实现”“导师实现”“独立运行验收”需要分别记录。以下是对话证据能支持的判断。

### 已能解释或通过练习验证

- page/layout 分工、客户端交互需要 use client、props、初始化状态与组件独立状态。
- 通过 ID 更新列表、服务端分页总数与筛选条件一致、用户归属条件必须来自可信会话。
- 工具由模型提出请求、后端 execute 执行，同一轮生成可能有多次模型请求，但浏览器只发一个 POST。
- tools 输入、输出通过 toolCallId 关联，stepCount 与步骤编号的区别。
- RAG 检索原文后交给 LLM；向量模型生成向量，代码计算相似度并选择资料。
- getKnowledgeIndex 返回相同缓存，针对不同问题的排序结果可以不同。
- Strict Mode 的额外 Effect 检查及清理时取消 GET；用 canceled/200 对照观察过。
- Zod schema 做运行时校验，z.infer 得到静态类型，类型定义可以没有显式消费者但 schema 仍参与校验。
- 时间升序最旧在前、降序最新在前，以及最近会话查询为什么用 desc 和 limit。

### 学过但反复需要解释，后续继续复习

- Promise.all 的并发发起、await、数组解构、拒绝时的结果和 Promise 缓存生命周期。
- useChat 的自动状态更新、React 渲染、useEffect 依赖里的函数引用，与 Vue 3 ref/reactive 的区别。
- useState 初始值和 props 后续更新、useCallback 及聊天实例切换的细节。
- TypeScript 类型与 schema 实例的区别、unknown 数据经过校验后缩小类型。
- Drizzle select 返回数组、对象键与数据库列的区别、insert.returning 与重新查历史的区别。
- 外键、text/uuid/varchar 类型选择、JSONB、迁移生成与实际应用。
- Better Auth 的客户端方法为何会发请求，文件路由如何接入库提供的 GET/POST，配置模块何时初始化。
- `sources`、`toolCalls`、UIMessage.parts、metadata 的数据层次及实时流与历史恢复两条通路。
- 闭包、词法环境和垃圾回收。可访问的闭包保留所需变量，不代表永久内存泄漏。

### 尚无充分独立掌握证据

- 完整 Agent 工作流、RAG 评估、文档更新与索引一致性、多租户知识权限。
- 生产运维、自动化测试体系、性能压测、部署发布、成本与可观测性。
- Vue 3 依赖追踪、调度、nextTick 等已要求穿插，但没有全部主题逐项独立验收记录。
- 定期每周验收没有连续完成证据。原日志明确第一周正式独立验收未完成，不可改写为全程通过。

### 需要保留的易错点纠正

- revalidatePath 是使相关缓存失效，不等于路由跳转。路由导航也不保证客户端 state 重新初始化。
- React cache 曾用于同请求内查询复用，不等于跨浏览器刷新永久缓存；当前知识 Promise 缓存是另外一种机制。
- reader.read 读字节块，TextDecoder 转文字；一个块不保证刚好是一条 SSE 事件。
- void Promise 只忽略表达式返回值，不负责异常捕获。
- 模型输出中曾声称自己调用了工具，也曾声称 Go/Rust 没有闭包。后者已纠正；不能把模型自述当作工具执行或事实证据。
- 连续 user 是否被某个供应商接受应查对应协议，不把“必须严格 user/assistant 交替”当通用定律。
- Sources 列保存的是本次检索选中的片段来源。它不证明模型每一句话都严格依据资料。

## 7. 教学方式与学习规则

1. 导师先讲概念是什么、解决什么问题、位于架构哪一层，再说明在哪个文件写什么，最后验收。
2. 学习者曾明确指出讲 RAG/向量太跳跃。不能从一个新术语直接跳到长命令或 API 配置。
3. 优先让学习者实现核心数据流、权限、查询、检索和排错。先提示，Review 时解释具体问题。
4. 基础 JSX、样式、重复表单/请求接线以及学习者明确说“直接生成”的部分可直接代写。
5. 学习者也曾担心所有代码由导师生成无法真正掌握。要区分代写和独立实现，不能把“已生成”当“已学会”。
6. 每次改代码前说明目的和影响；完成后指出关键修改点和文件位置。不要让学习者逐行猜改了什么。
7. 用户喜欢完整可执行命令，不喜欢要求自己在长脚本中找位置补代码或填不必要的占位值。
8. 原则上每天安排理论、实践、复盘。每天约 2 小时，但中断后从实际停点恢复，不按日历赶课。
9. 每周两次前端原理复习，各约 20–30 分钟，覆盖 JS、React、Vue 3。每周一次约 60–90 分钟独立实现、讲解与失败排查验收。
10. 使用短的、问题驱动的官方文档阅读，约 5–10 分钟后立即项目验证。不要布置顺序通读整本英文文档。
11. 用户英语文档阅读有困难，需要导师用中文拆解 API，再提供最小示例。
12. 面对用户“完事了”要读取实际代码 Review，不能直接推定正确。用户只说“理解了”也不等同独立实现通过。
13. 记录异常复现、因果、方案、验证范围，整理为面试工程经验。
14. 不随意跳阶段。遇到希望提前了解的架构问题，可以先讲全貌，再回到当前练习。
15. 遵循 AGENTS.md。当前 Next.js 版本可能有破坏性变化，写代码前读 node_modules/next/dist/docs/ 对应指南。
16. 保留已有工作区变更，不擅自还原、提交、清库或重建工程。迁移先检查 SQL 和待应用项。
17. pnpm 为当前常用依赖工具。曾遇 EPERM 导致依赖装好、锁文件更新但 package.json 没写入，排错要检查三者一致性。
18. PowerShell 管道曾把中文变成问号。完整 Node 实验脚本用 ASCII 输出或 Unicode 转义避开编码问题。
19. 编辑器为 Antigravity，装了 Prettier 插件，项目有 .prettierrc 和 .vscode/settings.json。Tab 插入错位曾建议关闭 Tab to Jump、改 Slow、Reload Window，未有最终确认修好记录。

## 8. 上一次结束的准确停点

### 已经完成的来源链路

1. POST 从 relevantMatches 生成 sources 数组，元素为 fileName、heading、score。
2. onEnd 保存助手消息时写入 sources。
3. messageFields 包含 sources，历史 GET 返回该字段。
4. 前端 messageSchema 已声明 sources 数组及三个字段，默认 []。

### 尚未完成的前端部分

本次读取 ChatWorkspace 时，历史转换仍是以下结构。

```ts
const historyMessages = result.map(({ id, role, content, toolCalls }) => ({
  id,
  role,
  parts: [...toolCalls, { type: "text", text: content }],
}));
```

没有解构 sources，没有 metadata，没有来源卡片 JSX。useChat 也未设置项目自定义 metadata 类型。因此“来源展示已完成”是错误的交接结论。

### 最近恢复学习的内容

- 学习者解释了 RAG 和向量流程，导师补充向量模型只生成数字数组，相似度由代码计算。
- 再次确认前端 useChat / AI SDK 消息流与后端 streamText / 方舟 API 的两段通信。
- 针对认证文件重新解释 createAuthClient、signIn.email、捕获路由、toNextJsHandler、auth 配置、Drizzle 和 Cookie。
- 学习者表示认证链路“大致捋清楚了”。随后提出本次迁移对话需求，期间没有继续完成来源卡片。

## 9. 下一次学习的任务与验收

### 本次小目标

完成历史参考资料卡片。用户刷新后能看到该条助手回复实际选中的笔记文件和章节。

### 建议按以下小步骤推进

1. 用 5–10 分钟复述 sources 与 parts 的区别。parts 承载正文、推理、工具；metadata 承载消息的附加信息。
2. 在 historyMessages 转换中解构 sources，加入 metadata: { sources }。
3. 为来源数据和消息 metadata 定义可复用的类型/校验。尽量复用现有 Zod 字段定义，避免 any 或未经核对的类型断言。
4. 依据当前安装 SDK 的类型定义，让 useChat 和 validateUIMessages 使用一致的 metadata 结构。
5. 在助手正文下渲染“参考资料”卡片，展示文件名和章节。分数可作为调试信息解释，不把它显示成可信概率。
6. 为 sources: [] 的普通回复兼容空状态，为历史数据缺字段保留默认空数组。
7. 运行类型和 lint，分别验收有来源、无来源、双来源、切换会话、刷新恢复。

### 可直接使用的验收问题

- 单来源。函数能看到哪些外层变量？
- 单来源。怎样拿到每个 Promise 的成功或失败结果？
- 双来源。函数为什么能访问外层变量？另外，怎样拿到多个 Promise 各自成功或失败的结果？
- 无关对照。晚饭想吃清淡一点，有什么建议？

阈值只是实验设置，若某问题没有命中，应先看实际分数和 relevantMatches，不要为通过测试伪造来源。

### 随后的小目标

让新生成的助手消息在刷新之前也能显示来源。可以评估 AI SDK 的消息 metadata 回调或自定义数据事件，选一种与历史 metadata 一致的表示，再接前后端。当前两种方案都没有实现，接续导师需读安装版本的 API 后决定。

## 10. 后续尚未完成的学习路线

以下是原始路线的未完成主题，以及对话明确提出的后续事项。优先级需要根据当前完成情况安排，没有既定的新日历。

### RAG 完善

- 来源卡片的历史与实时展示、统一数据契约。
- 增加资料与检索样本，评估阈值、最多片段数及漏检、误检。现阶段只有两个固定章节。
- Markdown 修改后的索引失效和重建。当前只讲清缓存生命周期，还没有实现更新机制。
- 文档分块、向量持久化、知识库导入与权限。没有选定上传方案、向量数据库或 pgvector 的既定实施记录。
- 向量服务失败的降级、超时、取消信号以及索引构建失败的运行排错。

### Agent 工作流

- 在现有 Tool Calling 上设计有明确输入、状态、停止条件的任务执行流程。
- 多步执行、失败恢复、人工确认以及执行轨迹可视化仍属待学。当前工具步数限制不等同完整任务系统。
- AG-UI、LangGraph 等是否引入需要解释收益再决策，不能当作已选定的依赖。

### 工程化与交付

- 合理拆分越来越大的消息 Route Handler，保持实际调用契约和行为。
- 针对真实回归风险补自动化测试，完善权限、模型/数据库失败、重试和并发场景验收。
- 日志、错误定位、模型费用与延迟观察、必要的限流及生产配置。
- 构建、部署、环境变量和数据库迁移流程。没有已完成生产部署证据。
- 项目演示、简历和面试材料，按具体案例说明方案取舍和验证边界。

### 前端原理持续复习

- JavaScript 闭包、Promise、事件循环和请求竞态。
- React 状态快照、Effect 清理、函数引用、列表 key、派生状态。
- Vue 3 ref/reactive、依赖追踪、computed、watch/watchEffect、nextTick、组件与组合式函数。
- 浏览器渲染、CSR/SSR/SSG、Next.js 路由/缓存/服务端边界。
- 周验收中至少包含一个 Vue 3 场景，并保留独立实现、提示后完成与导师代写的差别。

## 附录 A. 本地运行与排错入口

所有命令在工程根目录执行，先检查是否已有开发服务，避免重复启动。

```powershell
pnpm dev
pnpm exec tsc --noEmit --pretty false
pnpm run lint
pnpm exec drizzle-kit generate --name meaningful_migration_name
pnpm exec drizzle-kit migrate
pnpm exec drizzle-kit studio --host 127.0.0.1
docker compose --env-file .env.local up -d --wait db
```

- 本地网页通常为 http://localhost:3000/chat，认证页为 /login。端口以当前启动日志为准。
- Compose 将 PostgreSQL 绑定到 127.0.0.1:5433，容器内为 5432，使用持久化卷。
- .env.local 涉及 DATABASE_URL、POSTGRES_PASSWORD、BETTER_AUTH_SECRET、BETTER_AUTH_URL、ARK_API_KEY、ARK_MODEL_ID。只列变量名，不要求用户向聊天粘贴值。
- drizzle.config.ts 读取 .env.local。生成迁移不代表数据库已应用，要核对实际列和 drizzle.__drizzle_migrations。
- 迁移按 0000 至 0007 保留历史。0004 新增会话消息，0005 删除 tasks，0006 增加 tool_calls，0007 增加 sources。
- 模型 HTTP 200 后仍可能在流内部出现 error，优先看 Network 事件和开发终端。
- 历史 GET 两次中一条 canceled，常见于开发 Strict Mode；要与真实死循环和生产重复提交区分。
- pnpm 安装 EPERM、Docker 未启动、server-only 被 CLI 直接加载等都出现过，不凭报错尾行推断业务逻辑错误。
- 当前本次交接 git status 没有报告既存改动。之后新增的交接文件是本轮产物，不代表历史所有变更的提交过程已经审计。

## 附录 B. 已有学习资料

工程根目录的原始 LEARNING.md 是每日日志，KNOWLEDGE_REVIEW.md 是知识回顾入口，以下条目位于 docs/knowledge。

- 01-web-rendering-routing-and-next-basics.md
- 02-derived-data-and-editing-drafts.md
- 03-server-pagination-and-query-contracts.md
- 04-authentication-sessions-and-authorization.md
- 05-javascript-closures.md
- 06-javascript-promises.md
- TEMPLATE.md

目录曾提及 ARCHITECTURE.md，但本次未读取其文件内容，不以目录条目推断架构图、图片文件或格式已最终验收。曾有“资料库里不是图片”的反馈，不能把当时图片归档需求默认标记完成。

## 附录 C. 可复制到新对话的开场指令

```text
请阅读我上传的 LEARNING.md 学习交接文档。你是我的技术导师和代码 Review 助手。
先核对工程当前代码，不要重做已完成的功能，也不要把未来计划当成完成记录。
当前停点是 RAG 参考资料展示。sources 已落库并由 GET 返回，前端 Zod 已声明，但历史消息还没把它写入 useChat 的 metadata，参考资料卡片与实时来源展示尚未实现。
请先讲清 metadata 的用途和数据流，再按小步骤指导我实现。基础 JSX 可由你代写，核心逻辑让我先写，最后 Review 并给出明确验收问题。
保留每周 JS、React、Vue 3 复习与一次独立实现加讲解验收。更新学习日志时区分独立完成、提示后完成、导师实现和运行验证。
如果你无法访问本地工程，先告诉我需要哪些文件，我可以提供。不要声称已经读取本机文件。
```
