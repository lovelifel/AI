# Agent Workspace 学习记录

## 学习背景与目标

- 背景：Vue 前端工程师，有 Wujie 微前端、SSE、ECharts、高德地图 API 项目经验；具备 Node.js、REST API 和基础数据库知识。
- 目标：2027 年跳槽涨薪，成长为具备 AI 应用与 Agent 开发能力的全栈前端工程师。
- 周期：2026-10-19 开始，共 16 周，每天约 2 小时，以项目驱动学习。
- 主线项目：Agent Workspace。
- 目标技术栈：Next.js、TypeScript、Tailwind CSS、Node.js、Vercel AI SDK、PostgreSQL、Drizzle、Zod。
- 最终能力：AI 对话、流式响应、工具调用、知识库检索、Agent 任务执行与执行轨迹可视化。

## 协作约定

1. 导师先解释目标与必要知识，再布置任务，由学习者实现，最后进行代码 Review。
2. 优先提示和追问，不直接提供完整实现；修改项目代码前说明目的与影响。
3. 每天包含理论、实践、复盘，不随意跳跃阶段；每周进行一次掌握情况验收。
4. 记录工程问题、验证过程与结论，逐步转化为可用于面试的经验。
5. 区分待完成、已完成和已验证；未经验证的结果不能标记通过。
6. 写 Next.js 代码前，阅读当前安装版本的 node_modules/next/dist/docs/ 中相关指南。
7. 保留工作区原有变更，不擅自清理、还原或提交。

## 16 周路线

| 阶段 | 周次 | 日期 | 学习重点 | 阶段验收方向 |
| --- | --- | --- | --- | --- |
| 第一阶段 | 1–4 | 2026-10-19 至 2026-11-15 | Next.js、React、TypeScript、全栈基础 | 能解释页面、组件、路由和基础服务端交互，并独立实现基础功能 |
| 第二阶段 | 5–8 | 2026-11-16 至 2026-12-13 | 大模型 API、流式输出、Tool Calling | 完成对话、流式展示和工具调用，说明错误处理与密钥边界 |
| 第三阶段 | 9–12 | 2026-12-14 至 2027-01-10 | RAG、Embedding、Agent 工作流 | 完成知识检索与任务工作流，并解释执行过程 |
| 第四阶段 | 13–16 | 2027-01-11 至 2027-02-07 | 工程化、部署、测试、简历与面试 | 项目可演示、可部署，能够说明设计取舍和验证证据 |

具体每日任务根据实际掌握情况细化，不将未来阶段功能提前堆入项目。

## 当前工程基线

检查日期：2026-10-19。

| 检查项 | 结果 | 验证说明 |
| --- | --- | --- |
| 工程位置 | 当前仓库根目录 | C:\Users\smartens\Desktop\AI Applicatin |
| 项目名称 | agent-workspace | package.json 的 name |
| 框架依赖 | Next.js 16.4.2、React / React DOM 19.3.0 | package.json；此前已核对安装的 Next.js 版本 |
| 基础工具 | TypeScript、Tailwind CSS 4、ESLint 9 | 已声明依赖，node_modules 存在 |
| TypeScript 配置 | strict 开启；@/* 指向 ./src/* | tsconfig.json |
| 应用入口 | src/app/page.tsx、src/app/layout.tsx | 已完成静态介绍页、项目 metadata 与中文语言设置 |
| 启动命令 | npm run dev | 脚本存在；实际启动与浏览器显示待验证 |
| 静态检查 | npm run lint 通过 | 本次对话此前执行，退出码 0；后续修改需重新检查 |
| 生产构建 | 待验证 | 尚未运行 npm run build |
| AI、数据库依赖 | 当前 package.json 尚未声明 | 留到对应阶段引入 |
| Git 状态 | 有既存修改、删除、暂存及未跟踪文件 | 旧 app、components、hooks、lib 存在删除；src 未跟踪，需保留现场 |
| 同名子目录 | agent-workspace 子目录为空 | 此前目录检查；当前应用在根目录，无需重复初始化 |

Node.js v22.22.1、npm 10.9.4、Git 2.51.0.windows.1 为学习者提供的已检查环境版本，本轮未重新测量。

## Day 1 — 2026-10-19

状态：核心实践与概念验收通过；学习者书面复盘、文案润色及部分过程记录待补充。

### 今日目标

确认现有工程能够启动，理解 App Router 的页面与根布局，亲手完成最小静态项目介绍页。今天不接入模型、数据库或 Agent。

### 理论（约 25 分钟）

- page.tsx 定义路由页面，src/app/page.tsx 对应 /。
- layout.tsx 定义共享布局，通过 children 接收页面；根布局包含 html 和 body。
- React 组件是返回 JSX 的函数；JSX 使用 className 设置样式类，使用花括号插入 JavaScript 表达式。
- 页面和布局默认为 Server Components；静态介绍页无需添加 "use client"。
- 了解 metadata 的标题、描述与 html 的 lang 分别影响什么。
- 参考本地指南：node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md 和 05-server-and-client-components.md，导师已阅读。

### 实践（约 65 分钟）

- [x] 导师检查工程目录、入口、依赖与 Git 状态。
- [x] 创建 LEARNING.md，记录路线、任务与验证状态。
- [x] 学习者确认浏览器首页可见（口头反馈）；具体启动命令未单独核实。
- [x] 学习者修改 src/app/page.tsx，展示项目名称、介绍、AI 对话 / 知识库检索 / Agent 任务三个能力条目。
- [x] 用一个字符串变量保存项目名，并在 JSX 中引用。
- [x] 移除不再使用的默认模板 import。
- [x] 修改 src/app/layout.tsx 的 metadata 标题、描述和页面语言，保留字体及其他配置。
- [ ] 运行 npm run lint，记录结果。
- [x] 向导师提交首次 Review 请求，由导师读取实际改动。

### 验收与复盘（约 30 分钟）

- [x] 学习者确认页面内容正常显示；热更新过程未单独核实。
- [x] 学习者确认标签页标题正常；导师执行静态检查通过。
- [x] 能解释 page.tsx 与 layout.tsx 的分工；children 的页面插入作用已讲解。
- [ ] 能解释 JSX 与 Vue template 至少两个差异。
- [x] 经提示后能说明静态页面无需客户端交互，计数按钮需要客户端组件。
- [x] 完成代码 Review，并记录问题、修改理由和复验结果。

### 今日问题记录

| 问题 | 当前证据 / 理解 | 后续动作 |
| --- | --- | --- |
| 是否需要重新初始化项目？ | 根目录已有依赖、配置和默认页面 | 直接在现有工程学习 |
| 为什么 Git 显示旧文件删除和 src 未跟踪？ | 仓库有旧聊天应用提交，当前工作区与该提交存在较大差异；原因尚未确认 | 保留变更，提交前单独核查，不执行 git add . 或还原 |
| 静态首页为何不需要 use client？ | 本地指南说明页面默认是 Server Component；具体理解待学习者复述 | Review 时检查理解 |
| 开发服务能否正常启动？ | 尚无运行证据 | 学习者启动并记录地址、结果或完整错误 |

### 学习者复盘（完成后填写）

- 今天我实现了：学习者复盘“实现了 Next 框架搭建，认识了 page、layout 作用”；实际检查确认现有工程已初始化，学习者完成静态首页修改。
- 我能独立解释的概念：待填写。
- 最卡住的问题及解决过程：待填写。
- 验证命令与结果：待填写。
- 明天需要巩固的内容：待填写。

### 代码 Review

首次小练习 Review（2026-10-19）：

- 已核对 page.tsx 的 h1 内容为 Agent Workspace。
- 已核对 layout.tsx 的 metadata.title 为 Agent Workspace · 学习项目。
- 导师重新执行 npm run lint，退出码 0，通过。
- 本次两项修改符合任务要求，未发现需要修正的问题；默认模板其余内容仍保留，属于后续练习。
- 学习者已能指出 children 的位置和 metadata 配置标题；已讲解字体导入与页面文字来源的区别。
- 浏览器实际显示、热更新及标签页标题尚未独立验证，待学习者明确反馈。
- 下一步：用变量与 JSX 表达式显示项目名称，再替换默认介绍内容。

第二次小练习 Review（2026-10-19）：

- projectName 使用 const 声明于 Home 函数内，并通过 {projectName} 正确显示，代码检查通过。
- 默认英文介绍已替换为“一个小强的故事”；语法正确，但尚未说明项目用途，需要补充项目定位。
- 导师重新执行 npm run lint，退出码 0，通过。
- 学习者反馈“可以了”，视为本轮练习完成反馈；未单独明确浏览器标题与热更新结果，不标记独立验证。
- 下一步：完善项目介绍、添加三个静态能力条目、清理默认 Logo 与外链，并更新 description 和 lang。

第三次小练习 Review（2026-10-19）：

- 静态页面结构符合任务要求：项目名变量、项目介绍、ul/li 三个能力条目均已完成。
- 默认 Logo、外链及 Image import 已清理；metadata.description 与 lang="zh-CN" 已更新。
- 导师执行 npm run lint，通过，退出码 0；学习者是否自行执行尚未确认。
- 无阻塞代码问题。介绍及 description 有“开发得”“目的之”等文字问题，建议学习者润色；不是语法错误，lint 不会检出。
- 浏览器实际效果仍待明确反馈；Day 1 保持进行中，等待理论复盘与最终验收。

首次理论复盘反馈（2026-10-19）：

- 学习者正确区分页面内容与布局容器；补充：根布局包裹整个应用，嵌套布局只作用于对应路由子树。
- 学习者正确理解 JSX 文本位置的 projectName 是字面文本，{projectName} 则求值并展示变量内容。
- 学习者确认首页、中文介绍、标签页标题显示正常。
- 待纠正：不使用 use client 的原因不是“没有用到 React 语法”。当前函数组件和 JSX 已属于 React；页面默认是 Server Component，本次没有需要客户端状态或事件处理的交互。
- 最终验收暂缓一项：请学习者解释为按钮添加 onClick 和 useState 计数时需要怎样设置组件边界，并说明理由。

Day 1 核心验收结果（2026-10-19）：

- 学习者正确回答计数交互组件需要 "use client"，理由是需要客户端交互能力，例如点击。
- 静态页面实践与核心概念验收通过；未替学习者实现业务代码。
- 后续补充：学习者书面复盘、介绍文案润色、JSX 与 Vue template 第二个差异，以及自行运行 lint 和热更新的过程记录。
- 下一次学习建议：先复述服务端与客户端组件的区别，再由学习者实现一个独立计数组件，练习 useState、事件处理及组件导入。

## Day 2 — 组件拆分与状态交互

状态：已验收，代码 Review、理论复盘与学习者运行确认均已完成。计划日期为 2026-10-20；实际在 2026-10-19 提前开始，Day 表示学习单元序号。

### 目标与理论（约 30 分钟）

- 理解普通变量与 React 状态的区别：普通变量赋值不会通知 React 更新界面；通过状态更新函数请求重新渲染。
- 认识 useState 返回的当前状态与更新函数；Hook 在组件顶层调用。
- 认识 onClick 接收事件处理函数，不能在渲染时直接调用处理函数。
- 独立客户端组件承载交互，首页保持 Server Component 并导入该组件。
- 当前版本的 Server and Client Components 本地指南已核对。

### 实践（约 60 分钟）

- [x] 在 src/components/StudyCounter.tsx 创建默认导出的 StudyCounter 组件，在文件顶部声明 "use client"。
- [x] 从 react 导入 useState，初始化计数为 0；当前文案为“当前的数字”。
- [x] 添加加一按钮，使用函数式更新 setCount(prev => prev + 1)，处理函数在点击时执行。
- [x] 在 src/app/page.tsx 导入并渲染 StudyCounter，保留静态页面内容。
- [x] 学习者提前补充重置按钮，使用 setCount(0)，代码 Review 通过。
- [ ] 运行 npm run lint，记录结果并请求代码 Review。

### 验收与复盘（约 30 分钟）

- [x] 学习者确认初始为 0，连续点击三次后为 3；重置后为 0。
- [x] 学习者确认再次加一后刷新恢复为 0；已讲解当前没有持久化。
- [x] 经术语纠正后理解普通表达式不会请求状态更新，应使用状态更新函数。
- [x] 能解释 onClick 传函数与调用函数的区别。
- [x] 结合 Day 1 回答与 Day 2 实践，理解交互组件的客户端边界，父页面保留服务端组件。
- [ ] 记录遇到的问题、原因、解决过程及 lint 结果。

首次代码 Review（2026-10-19）：

- 客户端边界、Hook 顶层调用、事件回调、函数式递增与重置写法正确，无阻塞代码问题。
- 父页面未添加 use client，通过 @/components/StudyCounter 导入组件，符合任务目标。
- 导师运行 npm run lint，退出码 0；学习者自行执行情况及浏览器点击、重置、刷新结果尚待明确反馈。
- 小改进：计数文案可改为“已完成练习”，按钮改为“完成一次练习”，使界面更贴合项目场景；属于文案建议。
- 待复盘：prev 的含义、函数式更新的原因、onClick 回调的执行时机、刷新后计数为何归零。

理论复盘（2026-10-19）：

- 学习者理解需要通过 setCount 更新状态；术语补充：useState 是 Hook，setCount 是它返回的状态更新函数。单独计算 count + 1 不会保存结果或请求重新渲染。
- 学习者将 prev 理解为上次快照 / 当前值；已澄清为 React 处理状态更新队列时传入的前一个状态，可能包含同批次中排在前面的更新结果。
- 学习者正确指出 onClick={setCount(0)} 会在渲染时执行，而不是等待点击。
- 学习者理解刷新后从 0 开始；补充：整页刷新导致应用重新初始化和组件重新挂载，普通重新渲染会保留状态。当前未做持久化。
- 理论复盘基本通过；浏览器连续点击、重置与刷新三项结果未逐项明确反馈，运行验收仍待确认。

今日不添加持久化或 AI 功能。

最终运行确认（2026-10-19）：学习者明确反馈连续点击、重置和刷新三项均正常。Day 2 已验收；依据为导师静态代码检查、lint 通过和学习者浏览器运行反馈，导师未独立操作浏览器。

可复述的技术经验：将有状态交互拆成独立 Client Component，由 Server Component 页面组合；通过状态更新函数驱动重新渲染，区分重新渲染与重新挂载。后续继续巩固更新队列与 prev 的含义。

下一学习单元建议：Day 3 学习 props 与 TypeScript，为计数组件传入标题和初始值；先讲解再由学习者实现。

## Day 3 — props 与 TypeScript（2026-10-20）

状态：两轮代码 Review、类型检查与默认值复盘通过；学习者确认实例独立变化，重置运行结果及错误类型体验待单独确认。

### 理论（约 30 分钟）

- props 是父组件传给子组件的输入，只读；state 是组件维护的状态。
- 使用 TypeScript 对象类型描述 props，区分必填字段、可选字段与默认值。
- 字符串属性可用引号，数字通过 JSX 花括号传入。
- 服务端页面可以向客户端组件传递字符串和数字；跨边界 props 需可被 React 序列化。
- useState(initialCount) 使用初次挂载时的初始值；后续 props 改变不会自动重置已有状态。

### 实践（约 60 分钟）

- [x] 第一轮：为 StudyCounter 定义 props 类型，title 为必填 string，initialCount 为必填 number。
- [x] 从函数参数接收 props，展示 title，并用 initialCount 初始化状态。
- [x] 重置按钮恢复为传入的 initialCount。
- [x] 首页渲染两个计数器，分别传入不同标题与初始值 0、5，保持首页为 Server Component。
- [ ] 点击一个实例时另一个不变；重置分别回到 0、5。
- [x] 将 initialCount 改为可选，解构时默认 0；第一个实例省略参数，第二个保留 5，静态代码验证通过，浏览器结果待明确确认。
- [ ] 有意将 initialCount 传为字符串，观察 TypeScript 类型提示后恢复正确代码。
- [ ] 执行 npm run lint 与 npm exec -- tsc --noEmit，记录结果。

### Review 与复盘（约 30 分钟）

- [ ] 能解释 props 与 state 的区别、数字与字符串传参的区别。
- [x] 理解两个相同组件实例各自维护状态，学习者确认运行时独立变化。
- [x] 能解释默认值与初始状态的作用，并知道 props 改变不自动重置 state。
- [ ] 记录问题、修正与验证结果；代码 Review 待实现后进行。

### 第一轮 Review — 2026-10-21

- 类型、参数解构、状态初始化、重置及两个实例的传参均正确。
- 导师运行 npm run lint 与 npm exec -- tsc --noEmit，命令正常完成，无 lint 或类型错误；学习者自行运行情况未单独确认。
- 学习者正确指出每个实例有自己的状态；补充：状态由 React 根据组件在渲染树中的位置维护，闭包不是实例状态独立的完整解释。
- 改进建议：组件标题使用 h2，保持项目标题 h1、计数器标题 h2 的层级。
- 下一步：可选 initialCount 与默认值；观察错误字符串参数的类型提示后恢复，再确认两个实例独立计数及重置的运行结果。

### 第二轮 Review — 2026-10-21

- initialCount?: number 与参数解构 initialCount = 0 写法正确；两个实例传参及 h2 标题层级已调整。
- 导师再次运行 lint 与 TypeScript 检查，无错误；未修改业务代码。
- 待巩固：学习者认为可选 number 属性只能是数字。实际读取可选属性时类型为 number | undefined；解构默认值将 undefined 替换为 0，因此组件函数内的 initialCount 为 number。
- 使用小写 number 表示数字原始类型，避免使用 Number 包装对象类型。
- 下一步复盘：省略、传入 0、传入 undefined 时默认值的行为；浏览器运行与临时错误字符串的观察过程待明确反馈。

第二轮复盘补充（2026-10-21）：

- 学习者正确回答省略 initialCount、传入 5、传入 0 分别得到 0、5、0。
- 已讲解默认值仅在缺失或 undefined 时生效；传入 0 不会触发默认值替换。
- 学习者明确确认两个计数器独立变化；重置分别回到 0、5 的运行结果未单独确认，不据此标记完整运行验收。
- 核心实现与本轮默认值理解通过。后续复盘仍需区分 props 与 state，并回顾 props 改变不会自动重置已有 state。

Day 3 后续复盘：学习者正确回答 props 改变不会自动覆盖已有状态，因为 useState 的参数用于初始化；已补充重置事件会使用最新 props。核心概念复盘通过。

## Day 4 — 数组渲染与 key（2026-10-21）

状态：核心实践已验收；最终代码 Review、静态检查、索引 key 错位实验与稳定 id 修复的运行反馈均已完成。Day 为学习单元序号。

### 理论（约 25 分钟）

- 使用对象数组描述数据，使用 map 将每项转换为 JSX；类比 Vue 的 v-for。
- 为能力定义 Feature 类型，包含 id、title、description 三个 string 字段，数组使用 Feature[]。
- map 直接返回的最外层元素需要稳定 key；同级列表内唯一即可，优先使用数据 id。
- key 用于 React 匹配列表项身份；索引在增删或排序后可能关联到不同数据，随机值会导致身份不稳定。
- 数组渲染本身不需要客户端状态，首页继续保留 Server Component。

### 实践（约 65 分钟）

- [x] 定义 Feature 类型及 features 数组，包含三个能力的稳定数字 id、标题与描述；数字 id 同样有效，无需为符合最初示例改成字符串。
- [x] 使用 features.map 替换手写的三个 li，在直接返回的 li 上设置 key={feature.id}。
- [ ] 每项显示标题与描述，明确能力尚在规划中，保留现有计数组件。
- [ ] 只添加第四条数组数据，确认无需修改列表 JSX 即可展示新条目；随后可保留或删除该条。
- [ ] 运行 lint 和 TypeScript 检查，提交第一轮 Review。
- [x] 已将单项展示拆为 FeatureItem 组件，props 与 key 位置正确；客户端边界待修正。

### 验收与复盘（约 30 分钟）

- [x] 学习者正确回答 map 回调使用花括号函数体需要显式 return。
- [x] 已通过代码与实验理解 key 的位置和稳定性，并讲解同级唯一性。
- [ ] 能说明为什么渲染数组不需要 use client。
- [ ] 记录实现问题与验证结果，完成代码 Review。

### 第一轮 Review — 2026-10-21

- features 数组位于组件外，Feature[] 类型、map 隐式返回、li 的稳定 key 均正确，两个计数组件保留。
- 导师分别执行 npm run lint 和 npm exec -- tsc --noEmit，均退出码 0。
- 学习者正确回答删除第一项后索引 0 对应原来的第二条；已解释索引不能稳定表示数据身份。
- 改进：当前能力标题为 h3，但没有对应 h2 父级标题；可直接改为 h2，或添加 h2“规划能力”后保留 h3。
- 描述尚未明确这些能力处于规划阶段；建议添加“规划能力”等说明，避免读者误认为已实现。
- 第四条数据的浏览器验证尚未单独确认；待复盘 map 回调使用花括号时的 return，以及静态数组渲染为何无需 use client。

### 第二轮 Review — 2026-10-21

- FeatureItem 的 title / description props、默认导出、li 结构及 h2 层级正确；首页 map 直接返回组件，并设置稳定 key。
- 导师运行 lint 与 TypeScript 检查，均退出码 0。
- 待修正：FeatureItem 顶部添加了不必要的 use client。组件仅展示 props，无状态、事件或浏览器 API，应由学习者删除该声明，保留为 Server Component。
- 已讲解 key 不仅影响性能，也用于匹配列表项身份和保留正确状态；key 不作为普通 props 传入。
- 学习者确认增加数组项会渲染、花括号函数体需要 return；第四条临时数据实际运行过程未单独核实。
- 规划阶段文案仍未补充，作为页面内容建议保留。

### key 实验复盘与收尾 — 2026-10-21

- 学习者实际观察到反转数组后 title 改变、count 保留，已理解：索引 key 使 React 复用原位置的组件状态，props 更新不意味着 state 重新初始化。
- 当前实验放在 page.tsx，页面因此添加 use client；FeatureItem 文件已删除该声明，但当前被客户端页面导入，仍进入客户端模块图。
- 下一步保留实验并整理边界：学习者将计数器数组状态、反转按钮、列表渲染移到独立 CounterListDemo 客户端组件，首页恢复服务端组件。
- 实验最终版本使用稳定 id 作为 key，并确认反转后计数跟随标题移动。
- 当前计数器列表的 ul 下由 StudyCounter 返回 div，需增加 li 包裹每项；key 放到 map 直接返回的 li 上。
- 不直接修改学习者业务代码，待完成后检查和运行 lint / TypeScript。

### 最终代码 Review — 2026-10-21

- CounterListDemo 独立承载数组状态与反转交互，page.tsx 已移除 use client 与 useState；FeatureItem 保持服务端组件。
- 计数器列表使用 ul/li，稳定 key 放在 map 直接返回的 li 上，组件状态可跟随数据身份移动。
- toReversed 返回新数组，不直接修改现有状态数组，当前反转实现正确。
- 导师分别运行 npm run lint 和 npm exec -- tsc --noEmit，均退出码 0，无阻塞代码问题；未代改业务代码。
- 学习者反馈整理完成；稳定 id 下反转后计数跟随标题的具体浏览器结果待明确确认。
- 可用于面试的经验：用有状态列表复现索引 key 导致的状态错位，通过稳定 id 修复；将实验交互移入客户端子组件，保持静态首页的服务端边界。

最终运行确认：学习者明确反馈稳定 id 下反转后计数跟随标题移动。Day 4 核心实践验收通过，依据为导师代码 Review、lint / TypeScript 通过及学习者浏览器反馈。规划文案润色等非阻塞建议继续保留，未将其标记完成。

下一学习单元：Day 5，条件渲染与受控输入，先讲解再由学习者实现能力列表搜索，暂不接入 AI 或数据库。

## Day 5 — 受控输入与条件渲染（2026-10-21 开始）

状态：最终代码 Review、静态检查与派生数据复盘通过；学习者反馈完成清空练习，完整搜索用例的浏览器结果待明确确认。学习单元序号不等于日历天数。

### 理论（约 30 分钟）

- 受控输入：value 来源于状态，onChange 将输入值写回状态；类比 Vue v-model，但显式描述数据流。
- 仅保存 keyword 状态，筛选结果由 features 与 keyword 计算，不另存 state，不需要 useEffect。
- filter 选择数据，map 生成 JSX；三元表达式用于切换列表与空结果提示。
- FeatureSearch 作为客户端入口接收首页的可序列化 features 数组，首页继续保留服务端组件。
- FeatureItem 若由 FeatureSearch 导入，会进入客户端模块图，即使自身没有 use client；静态组件不必重复声明该指令。

### 第一轮实践（约 45 分钟）

- [ ] 将 Feature 类型放入 src/types/feature.ts 导出，页面与搜索组件使用 import type 共享。
- [ ] 新建 FeatureSearch 客户端组件，接收 features: Feature[]，keyword 初始为空字符串。
- [ ] 为输入框添加关联 label、value 与 onChange，输入标题关键字实时筛选。
- [ ] 使用 trim 和 toLowerCase 归一化查询及标题，支持忽略首尾空格与英文大小写；空查询显示全部。
- [ ] 在组件内派生 filteredFeatures，使用 FeatureItem 和稳定 id 渲染；列表外显示结果数量。
- [ ] 没有匹配时显示“没有匹配的能力”，使用明确布尔判断或三元表达式，避免渲染多余的 0。
- [ ] 首页传入原始 features，保留计数实验，不在首页添加 use client。
- [ ] 执行 lint 与 TypeScript 检查，提交 Review。

### 第二轮与验收（约 45 分钟）

- [ ] 第一轮通过后由学习者添加清空按钮，清空输入并恢复所有结果。
- [ ] 验证空输入显示 3 条、“知识”显示 1 条、无匹配显示提示、“ agent ”匹配 Agent；清空后恢复全部。
- [ ] 解释受控输入数据流、派生数据无需重复 state，以及客户端导入边界。
- [ ] 记录问题、Review 与复盘。暂不添加防抖、API、持久化或额外依赖。

### Day 5 第一轮 Review — 2026-10-21

- 受控输入 value/onChange、类型抽取、父组件传参、稳定 key 与空结果三元渲染已实现。
- 导师运行 lint 与 TypeScript 检查，均退出码 0。
- 待修正：filteredFeatures 作为重复 state 保存，并在输入事件中更新；改为依据 features 和 keyword 在渲染时计算，输入事件只更新 keyword，避免 props 变化或清空时结果失步。
- 待修正：当前 includes 区分大小写，应对标题和查询均调用 toLowerCase，并对查询 trim。
- 待补充：关联 label、结果数量；两个文件的 Feature 类型导入改为 import type。
- 本轮业务代码未代改，等待学习者完成上述修正后复验；清空按钮仍留到下一轮。

### Day 5 第二轮 Review — 2026-10-21

- filteredFeatures 已改为渲染时计算，onChange 只更新 keyword；标题和关键词均转小写，查询 trim，写法正确。
- 关联 label/id、两处 import type 已补充；导师执行 lint 与 TypeScript 检查均退出码 0。
- 尚未显示结果数量。下一步补充列表外的数量文字，并添加 type="button" 的清空按钮，仅调用 setKeyword("")。
- 可选整理：查询归一化提到 filter 外，避免对每条数据重复处理相同关键词；当前小列表无阻塞性能问题。
- 待学习者确认四种搜索与清空行为，并解释派生结果为何会随清空更新；未代改业务代码。

### Day 5 第三轮 Review — 2026-10-21

- 已显示 filteredFeatures.length，当前放在 label 内；建议标签保留固定名称，动态结果数量放独立段落。
- 学习者正确解释更新 keyword 后组件重新执行，filteredFeatures 重新计算；补充这是新一次渲染创建的新局部绑定，并非修改原 const。
- 当前磁盘中的 FeatureSearch.tsx 尚无清空按钮，不能标记该任务完成；请学习者补充或保存编辑器内容。
- 导师执行 lint 与 TypeScript 检查均退出码 0；浏览器搜索与清空完整验收待确认。

### Day 5 最终代码 Review — 2026-10-21

- 已确认清空按钮保存，type="button"，仅调用 setKeyword("")；结果数量移至独立 p，label 保持固定名称。
- 受控输入、派生筛选、大小写与空格处理、结果数量、空态、清空逻辑均符合任务要求。
- 导师运行 npm run lint 和 npm exec -- tsc --noEmit，均退出码 0，无阻塞代码问题，业务代码由学习者完成。
- 学习者正确解释状态更新触发组件重新执行及筛选结果重新计算；理论复盘通过。
- 待最终运行反馈：空查询 3 条、“知识”1 条、“ agent ”1 条、无匹配提示、清空恢复 3 条。未由导师独立操作浏览器，不将静态检查当作运行验收。

## Day 6 — 表单提交与输入校验（2026-10-21 开始）

状态：已验收；代码 Review、静态检查及核心提交交互的学习者运行反馈通过。标题归一化与错误状态由导师按请求示范，后续独立练习需巩固。Day 5 的完整浏览器用例仍未逐项明确确认。

### 理论（约 30 分钟）

- form 的 onSubmit 统一处理按钮提交与输入框 Enter 提交；preventDefault 阻止本次浏览器默认提交导航。
- 校验先于状态写入，trim 后拒绝空标题；错误信息通过状态展示。
- useState<Task[]>([]) 为对象数组定义类型，新增时创建新数组，不直接 push 原状态。
- 稳定 id 在创建任务的事件处理中生成，不在渲染时生成；本轮使用 crypto.randomUUID()。

### 第一轮实践（约 60 分钟）

- [ ] 新建 TaskDraft 客户端组件，定义 Task 类型（id: string、title: string）。
- [ ] 维护 title、tasks 与 error 三种状态，tasks 初始为空数组。
- [ ] 创建有 label 的受控输入和 type="submit" 按钮，通过 form onSubmit 处理添加。
- [ ] preventDefault 后对 title.trim() 校验，空白时显示错误并直接 return，不添加任务。
- [ ] 合法时先创建带稳定 id 的新任务，再通过函数式更新创建新数组；不要在更新函数内部生成随机 id。
- [ ] 成功后清空输入与错误，使用稳定 id 展示任务列表；无任务时显示“暂无任务”。
- [ ] 首页导入 TaskDraft，保持 Server Component；说明任务仅存在于内存，未执行 Agent。
- [ ] 运行 lint / TypeScript 检查，提交 Review。

### 验收与复盘（约 30 分钟）

- [ ] 点击按钮和 Enter 都可添加合法任务，无整页刷新。
- [ ] 空字符串和纯空格均被拒绝；合法提交后旧错误消失，输入清空，任务首尾空格已去除。
- [ ] 连续添加两项，列表均保留，稳定 key 正确；整页刷新后数据清空，符合本轮无持久化约定。
- [ ] 能解释 onSubmit、preventDefault、不可变数组更新及 id 生成时机。
- [ ] 完成 Review、问题记录和复盘；本单元不接 API、数据库或模型。

### Day 6 第一轮 Review — 2026-10-21

- 已实现受控输入、Task[] 列表状态、事件中生成稳定 UUID、添加后清空输入及空列表提示；首页保持 Server Component。
- 导师执行 lint 与 TypeScript 检查，均退出码 0；这不代表功能验收全部通过。
- 待修正：当前仅按钮 onClick 添加，没有 form/onSubmit，因此缺少本轮要求的统一提交处理；需增加 preventDefault。
- 待修正：空内容和纯空格可被添加，缺少 trim、error 状态、错误提示与提前 return。
- 待调整：新增任务先在事件内创建，再使用 setTasks(prev => [...prev, newTask])；增加关联 label 与 submit 按钮类型。
- 首页旧搜索和计数练习被学习者注释隐藏，作为临时练习布局记录，暂不代为还原。
- 业务代码未代改，下一轮先聚焦表单提交与校验，再验证 Enter、错误恢复和连续添加。

### Day 6 第二轮 Review — 2026-10-21

- form/onSubmit、preventDefault、submit 按钮和 trim 空白判断已补齐；使用函数式数组更新，lint / TypeScript 均通过。
- 待修正：UUID 目前在状态更新函数内部生成，应先在事件处理函数中创建 newTask，再把它交给纯更新函数；开发 Strict Mode 可能重复调用更新函数来检查纯度。
- 待修正：校验使用 trim 但保存的仍是原 value，应保存 trim 后的标题。
- 当前使用 alert，不符合本轮练习 error 状态和页面内错误提示的目标；补充 error 状态，成功后清空错误。
- label 尚未通过 htmlFor/id 关联。输入框 required 会对空字符串先触发原生校验，若希望空串与纯空格统一走自定义错误，可移除 required，保留提交处理中的校验。
- 下一轮验证按钮 / Enter、空白拒绝、合法提交清除旧错误、输入清空与连续添加。

### Day 6 第三轮 Review — 2026-10-21

- UUID 已移到更新函数外，函数式数组更新正确；label htmlFor="task" 与 input id="task" 已关联，required 已移除。
- 导师执行 lint 与 TypeScript 检查均退出码 0。
- 剩余两项：保存时仍使用原 value，需统一使用 trim 后标题；仍使用 alert，需完成 error 状态、页面提示和成功后清空错误。
- 本轮不增加新要求，等待学习者完成这两项再做运行验收。

### Day 6 导师示范 — 2026-10-21

- 学习者明确请求协助实现未理解的两项；导师仅修改 TaskDraft 的标题归一化和页面错误状态。
- const title = value.trim() 用于校验和保存；trim 返回新字符串，不修改原 value。
- 新增 error 状态，空白提交时设置错误并 return；页面条件显示 role="alert" 的提示；成功添加后清空输入与错误。
- 修改后导师运行 lint 与 TypeScript 检查，均退出码 0；浏览器行为待学习者验证。
- 待练习：先提交纯空格，再提交带首尾空格的合法标题，确认错误恢复、输入清空及任务保存为去空格后的标题，并复述 trim 返回值和 error 状态作用。

### 深色主题输入框可见性修复

- 学习者反馈黑色主题下输入框难以辨认；导师为任务与搜索输入框显式设置浅/深色背景、文字、占位文字、边框和键盘聚焦轮廓。
- 原因：任务输入框缺少明确样式，搜索输入框深色背景与页面同为黑色，边界不明显。
- 仅调整显示样式，保留交互逻辑；lint 通过，视觉效果待浏览器确认。

### Day 6 最终验收

- 学习者确认纯空格提交显示“请输入任务名称”，Enter 可提交且不刷新。
- 学习者确认出错后提交合法任务会新增任务、清空输入并清除错误提示。
- 复盘：学习者理解成功后需清空错误；trim 返回新字符串、不修改原 value 的规则经导师补充解释，下一次独立练习继续巩固。
- 最终代码此前通过 lint 与 TypeScript 检查；后续输入框样式修改通过 lint，未重复做无关逻辑修改。
- 核心提交功能验收通过；连续两项保留及整页刷新清空未单独明确反馈，保留为综合验收检查项。
- 下一单元 Day 7：第一次综合验收，以独立任务检查组件、props/state、key、受控输入、条件渲染和表单校验，不直接提供完整实现。

## Day 7 — 第一次综合验收（2026-10-21）

状态：第一轮 Review 未通过，等待学习者修正；不引入新技术。

### 独立练习要求

- [ ] trim 后拒绝空标题，拒绝长度大于 30 的标题，分别显示错误；成功后清空输入和错误。
- [ ] 独立搜索状态，按标题忽略大小写与查询首尾空格筛选；结果派生计算，不另存 state。
- [ ] 清空搜索只清空查询，不删除任务。
- [ ] 显示总数与匹配数；区分“暂无任务”和“没有匹配的任务”，使用稳定 ID。
- [ ] 自行验证空白、30 / 31 字符边界、连续添加、搜索、清空和 Enter 提交，记录结果。
- [ ] lint、类型检查与代码 Review；说明独立完成及参考旧代码的部分。

### 第一轮 Review

- 学习者反馈全部实现，但当前保存的 TaskDraft 未见任务搜索、清空搜索、数量及区分空态的实现；可能存在未保存编辑，不能认定已完成。
- 关键问题：if (!title && title.length == 30) 永远不会成立；空字符串长度是 0，无法同时为空且长度等于 30，导致空白与超长输入都未被拒绝。
- 提示学习者分开处理空标题与 title.length > 30，30 字符允许，31 字符拒绝；不直接代改业务代码。
- 导师执行 npm run lint 与 npm exec -- tsc --noEmit 均退出码 0，说明规则检查通过不等于业务逻辑正确。

### Day 7 第二轮 Review

- 新增 title.length > 30 分支正确；但原空白条件 !title && title.length == 30 仍保留，空任务仍可添加，需简化为空值判断。
- 通过 FeatureSearch 复用搜索、清空和派生过滤逻辑，方向合理；但任务文案仍为“能力”，缺少总数和两种空态的区分。
- 为适配任务，Feature 和 FeatureItem 的 description 已移除、Feature.id 改为 string；不应仅为复用组件改变能力业务模型。建议搜索任务使用 Task 类型，保留能力模型原有字段，或另行明确设计通用组件。
- lint 与 TypeScript 检查均通过；当前类型结构相同所以 Task[] 可传入 Feature[]，不等于业务语义一致。
- 继续由学习者修正，不代改实现，未验收。

### Day 7 授权直接实现与节奏调整

- 学习者认为基础练习过于简单，明确授权导师直接补齐并进入下一学习单元。后续减少基础语法拆解，以具体功能与工程设计为主，按需解释。
- 已核对当前空标题校验已被学习者修正；导师补齐任务搜索、清空、总数 / 匹配数、两种空态、内存存储说明。
- 恢复 Feature 的数字 ID 和 description 及 FeatureItem 描述展示，任务搜索独立使用 Task 数据。
- lint 与 TypeScript 检查通过；浏览器完整用例未由导师独立验证。代码由导师补齐，不作为学习者独立综合验收通过的证据。
- 核心概念已复盘，未验证的独立能力在后续项目任务中继续检查；不阻塞进入第一阶段的全栈基础。

## Day 8 — Route Handler 与请求边界

状态：开始讲解与布置；仍处于原路线第一阶段，不提前接入大模型。

- 目标：建立第一个 Next.js 服务端接口，理解 TypeScript 类型检查不能代替运行时输入校验。
- 已阅读当前安装版本本地 Route Handlers 指南。
- [ ] 学习者创建 src/app/api/tasks/route.ts，导出 POST，接收 JSON 的 title。
- [ ] 对无效 JSON 返回 400；对非字符串、trim 后为空或长度超过 30 返回 400 和明确错误。
- [ ] 合法请求生成任务 ID，返回 { task } 与 201；本轮仅回显新任务，不做跨请求内存存储或数据库。
- [ ] 用浏览器请求工具或终端验证成功、空白、超长、数字 title 和非法 JSON。
- [ ] 接口 Review 后再将 TaskDraft 接到接口，处理 pending、成功和失败；不在接口尚未完成时提前改客户端。
- [ ] 执行 lint / TypeScript 检查，并解释客户端校验与服务端校验各自的作用。

### Day 8 异步提交 Review

- POST Route Handler 的解析、运行时校验和 201 返回结构正确；路由已位于 src/app/api/tasks/route.ts。
- 客户端已接入 POST，使用 response.ok、服务端返回任务、函数式追加、禁用输入 / 按钮及 finally 恢复状态；lint / TypeScript 均通过。
- 阻塞问题：setIsSubmitting(true) 在本地校验之前，空白或超长校验 return 发生在 try/finally 外，导致按钮与输入框永久禁用；需将开始提交移到校验通过之后。
- 错误处理改进：catch 需为非 Error 的异常提供兜底；请求开始时清除旧错误。
- 后续响应契约改进：response.json 结果需校验 task 的 id/title，避免异常成功响应污染列表；非 JSON 错误响应应展示清晰兜底。
- 下一轮验证空白 / 超长提交后仍可编辑、成功添加、Offline 保留输入、恢复网络重试与慢网禁用状态。尚未运行验收，不代改业务代码。

### Day 8 异步提交复验

- setIsSubmitting(true) 已移到所有本地校验之后，修复提前 return 导致表单永久禁用的问题；catch 已补非 Error 兜底。
- 导师重新执行 lint 与 TypeScript 检查均通过。
- 非阻塞待补：开始请求时清空旧 error，避免重试期间显示上一次失败；目前仅成功后清空。
- 响应结构校验与错误 JSON 处理保留为下一轮工程改进；Offline / 恢复网络 / 慢网运行结果待反馈。

### Day 8 Zod 校验整理

- 学习者明确请求直接生成 Zod 实现并讲解。已安装直接依赖 zod@4.6.7，更新 package.json 与锁文件。
- 新增 src/lib/schemas/task.ts：标题 trim/min/max、创建请求、任务、成功响应、错误响应 schema；Task 通过 z.infer 派生，原 types/task.ts 保留类型转导出兼容。
- 客户端与服务端复用请求 schema；客户端用 safeParse 校验成功与失败响应，非 JSON 返回使用兜底处理。格式异常时不追加、不清空输入，finally 恢复提交状态。
- lint、TypeScript 与直接执行真实 schema 的边界断言通过：trim、空白、30/31 长度、非字符串、无效任务结构、合法响应与错误响应。
- 浏览器交互与实际 HTTP 请求未在本轮独立验证；不以 schema 断言代替完整端到端验收。
- 用法重点：schema 定义规则；safeParse 返回 success/data 或 error.issues；parse 校验失败抛异常；z.infer 从 schema 推导静态类型。

### 2026-10-22 — 请求层拆分

- 学习者已逐段理解 schema、对象组合、z.infer 与 safeParse 的分工，下一步在现有功能基础上整理职责，不提前接模型或数据库。
- [ ] 创建 src/lib/api/tasks.ts，导出 createTask(input: { title: string }): Promise<Task>。
- [ ] 将 POST fetch、JSON 解析、错误响应校验和成功响应校验移入请求函数；成功返回已验证 Task，失败抛 Error，不调用 React setter。
- [ ] TaskDraft 保留本地输入校验、pending/error、列表及清空状态；通过 await createTask(input.data) 获取任务。
- [ ] 保留非 JSON 错误兜底、响应结构检查、失败保留输入和 finally 恢复提交。
- [ ] lint / TypeScript 检查，验证正常添加、失败保留输入和响应异常，再做 Review。
- 导师本轮只读业务代码并更新学习记录，拆分由学习者实现。

### 2026-10-26 — 恢复学习

- 日历进入第 2 周，学习仍接续未完成内容，不因日期跳跃阶段。
- 实际检查：src/lib/api/tasks.ts 尚未创建，fetch 与响应校验仍在 TaskDraft，今天先完成请求层拆分。
- 安排：理论回顾约 15 分钟，拆分与运行验证约 70 分钟，Review 与周复盘约 35 分钟。
- 第 1 周正式独立验收未完成，不标记通过；今天结合重构后的错误路径与本人解释补充验收证据。
- 本轮只更新记录，业务实现由学习者完成；完成后检查成功、HTTP 错误、非 JSON 和网络失败路径。

### 2026-10-26 — 请求层拆分 Review

- 已创建 src/lib/api/tasks.ts：成功返回校验后的 Task，HTTP 失败和成功响应格式异常抛 Error，非 JSON 响应有兜底，无 React setter。
- TaskDraft 已调用 createTask，保留本地校验、成功追加、失败保留输入与 finally 恢复状态；职责拆分正确，无阻塞问题。
- 导师运行 lint 与 TypeScript 检查均退出码 0。浏览器正常添加 / Offline 结果尚未单独反馈，不标记运行验证完成。
- 非阻塞命名建议：组件内 const response = await createTask(...) 改名 task；返回的是业务对象，而非原始 HTTP Response。
- 业务代码未代改；本轮代码 Review 通过。后续继续第一阶段全栈基础，按功能推进。

## Day 9 — 页面路由与共享导航（2026-10-26 开始）

状态：已布置任务；已核对当前版本的 Layouts and Pages、Linking and Navigating 本地指南。

- [ ] 新建 src/app/tasks/page.tsx，默认导出服务端页面，包含任务页 h1 和 TaskDraft；定义任务页 metadata 标题。
- [ ] 首页保留项目介绍，移除 TaskDraft，使用 next/link 链接进入 /tasks。
- [ ] 根 layout 在 children 之前添加共享 nav，Link 指向 / 和 /tasks；保留 html/body、字体及 metadata。
- [ ] 两个页面保持服务端组件，仅 TaskDraft 管理交互；页面各自使用 main，避免嵌套 main。
- [ ] 验证直接访问和刷新 /tasks、Link 双向导航，以及 /api/tasks POST 仍可用。
- [ ] 运行 lint 与 TypeScript 检查并 Review。任务仍未持久化，页面切换的内存状态不承诺保留，后续引入存储后再解决。

### Day 9 第一轮 Review — 2026-10-26

- /tasks/page.tsx 已正确创建并导入 TaskDraft；首页已移除任务组件，共享 nav 在根布局 children 前，两个 Link 路径正确。
- 页面和根布局保持 Server Component；/api/tasks 的 POST 实现保留。
- 导师执行 lint 与 TypeScript 检查均退出码 0；未独立验证浏览器导航或 HTTP。
- 待补：任务页面缺少 h1、main 语义区域与独立 metadata.title。
- 首页未放单独入口链接，共享导航已提供访问路径，不作为阻塞项；首页 maxs-w-xs 为拼写错误，应改为 max-w-xs。
- 等待学习者补齐页面信息与运行反馈，业务代码未代改。

### Day 9 运行反馈与复查 — 2026-10-26

- 学习者对直接访问 / 刷新任务页、导航切换及任务提交反馈“没问题”，记录为学习者运行确认，非导师浏览器独立验证。
- 已核对任务页独立 metadata 标题及首页 max-w-xs 修正。
- 任务页当前仍用 div 包裹 TaskDraft，尚未添加 main 和页面 h1；属于待补的语义结构，不阻塞已确认的路由功能。
- 路由与导航核心目标通过，保留语义结构收尾项。

## Day 10 — PostgreSQL 持久化准备（2026-10-26）

状态：检查环境，等待数据库服务可用；仍在第一阶段全栈基础。

- 当前 POST 仅创建并返回任务，React 内存保存列表，刷新后丢失；目标改为 POST 写数据库、GET 读取数据库。
- 已检查：Docker CLI 存在，当前无法连接 Docker Desktop Linux 引擎；提权重查后仍提示对应命名管道不存在，服务尚不可用。未发现 PATH 中 psql，未发现项目数据库配置或环境文件。
- 下一步学习者启动 Docker Desktop，等待引擎就绪；之后创建项目专用 PostgreSQL 容器与持久卷，再接入 Drizzle 和环境变量。
- 数据库连接仅用于服务端，使用不带 NEXT_PUBLIC_ 前缀的 DATABASE_URL；不将密码写入提交记录。
- 后续顺序：数据库环境、表和迁移、POST 入库、GET 查询、客户端首次加载与错误状态，每步完成后 Review。
- 本轮未安装软件、启动容器或修改业务代码。

### Day 10 数据库环境就绪 — 2026-10-26

- Docker 引擎 28.5.2 已就绪，已有 Dify PostgreSQL 占用本机 5432，因此项目使用 127.0.0.1:5433，容器内部 5432。
- 新增 compose.yaml，项目名 agent-workspace，镜像 postgres:17-alpine，独立 postgres_data 命名卷，healthcheck 使用 pg_isready。
- 新建被 Git 忽略的 .env.local，随机本地密码与 DATABASE_URL；未输出密码，无 NEXT_PUBLIC_ 前缀。Compose 显式通过 --env-file .env.local 读取，Next.js 自动读取该文件。
- 已启动容器 agent-workspace-db-1，状态 Healthy；执行只读 SQL SELECT current_database(), current_user() 等价检查（实际使用 current_user 关键字）确认库和用户均为 agent_workspace。
- 常用启动：docker compose --env-file .env.local up -d --wait db；停止：docker compose --env-file .env.local stop db。
- 数据卷保留数据库文件；后续不使用 down -v，以免删除学习数据。本轮尚未创建任务表或连接 Drizzle，应用仍未持久化。
- 下一步定义任务表 id、title、createdAt，生成并执行 Drizzle 迁移，再接入 POST / GET。

### Day 10 Drizzle 表结构练习

- 已核对 Drizzle 官方 PostgreSQL 指南；项目尚未安装 drizzle-orm、pg、drizzle-kit、dotenv、@types/pg。
- 下一步学习者安装运行依赖 drizzle-orm / pg，开发依赖 drizzle-kit / dotenv / @types/pg。
- 定义 src/lib/db/schema.ts 的 tasks 表：uuid 主键 id 默认随机 UUID，varchar(30) 非空 title，带时区非空 createdAt 默认当前时间。
- 区分 Zod schema（输入输出校验）和 Drizzle schema（数据库表及约束）。写 TS 表定义不会自动建表，后续 generate 生成 SQL、migrate 执行。
- 本轮只布置安装与表定义，迁移配置和数据库改动留到 Review 后；暂不改变接口响应或 Zod 模型。

### Day 10 表定义检查与迁移任务

- 已核对依赖安装完成：drizzle-orm 0.45.4、pg 8.23.1、drizzle-kit 0.31.11、dotenv 18.0.9 及 pg 类型。
- src/lib/db/schema.ts 三字段定义正确，drizzle.config.ts 尚未创建。
- 下一步学习者创建配置：显式加载 .env.local、检查 DATABASE_URL、指定 postgresql、schema 路径与 drizzle 输出目录。
- 先执行 drizzle-kit generate --name=init_tasks 并阅读 SQL；generate 不连接数据库建表。Review SQL 后再执行 migrate，避免将生成和执行混为一步。
- 迁移 SQL 与快照应纳入版本管理，本地 .env.local 保持忽略；本轮没有执行数据库改动。

### Day 10 初始迁移 Review

- 已检查 drizzle.config.ts、0000_init_tasks.sql 及迁移 journal，均与表定义一致；TypeScript 检查通过。
- SQL 仅创建 tasks 表，uuid 主键默认 gen_random_uuid()、varchar(30) 非空 title、带时区 created_at 默认 now()，无删除或覆盖操作。
- 下一步学习者执行 npx drizzle-kit migrate，将待执行迁移应用到本地数据库；之后导师检查实际表和迁移记录。
- 尚未确认迁移执行，不能标记数据库表已存在；应用 API 仍待接入数据库。

### Day 10 迁移执行验证

- 学习者提供配置加载与 pg 驱动日志；导师执行只读数据库查询确认 public.tasks 已存在，三字段类型、非空约束、默认值和主键与迁移一致。
- drizzle.__drizzle_migrations 中已有 1 条迁移记录，初始迁移已成功应用。单凭配置加载日志不能判断成功，本轮以实际数据库状态为证据。
- 下一步建立仅服务端使用的数据库连接模块，并将 POST 改为 insert ... returning；尚未接入，不标记任务已持久化。

### Day 10 POST 入库任务

- 已核对当前 route.ts 仍只生成内存对象；任务表与数据库已就绪。
- 学习者下一步创建仅服务端的 src/lib/db/index.ts：pg Pool + drizzle，读取 DATABASE_URL，开发环境在 globalThis 复用连接池，设置连接超时。
- POST 校验通过后执行 db.insert(tasks).values({ title }).returning({ id, title })，UUID 和创建时间交给数据库默认值，保留原响应契约。
- 数据库异常返回 500 与稳定中文错误，避免将底层异常直接返回客户端；不在每次请求里 pool.end()。
- 本轮仅布置写入，不实现 GET 或改变客户端首次加载；刷新后 UI 暂时为空不代表数据库丢数据。
- 代码完成后 Review、lint、类型检查，并通过真实表查询验证新增记录。

### Day 10 POST 入库验收 — 2026-10-26

- 已核对 server-only 数据库连接、开发连接池复用、连接超时和 POST 的 insert/returning 实现正确；失败返回稳定 500 JSON。
- TypeScript 检查通过，lint 检查结果见本轮执行输出。
- 导师只读查询 public.tasks，确认已保存 1 条任务“学习 React”，具有数据库生成的 UUID 和 created_at，持久化写入目标通过。
- 未代写测试数据；读取的是学习者提交后已有记录。
- 下一步 GET 查询及客户端首次加载，将数据库已有任务显示回页面，完成刷新后恢复列表的闭环。

## Day 11 — GET 查询与首次加载（2026-10-27）

状态：检查已有尝试，先修正查询接口，再接客户端。

- 已发现学习者新增 GET 和 getTasks，但 GET 使用 where({ title: { contains: q } })，这是其他 ORM 风格，非当前 Drizzle SQL 查询构造器的条件表达式；TypeScript 本轮虽通过，不能据此确认查询运行正确。
- 第一轮先去掉 q 筛选，客户端已有本地搜索；使用 select id/title、from(tasks)、orderBy(createdAt,id) 返回稳定顺序，失败返回 500 JSON。
- UUID 已是字符串，不需 String(id) 映射；getTasks 中 as Task[] 不做实际校验，下一轮改为列表响应 Zod schema。
- TaskDraft 尚未首次加载数据库列表；继续分步推进，避免混淆“读取接口完成”和“页面刷新恢复”。
- 本轮只读业务代码、检查类型并布置修正，不代改实现。

### Day 11 GET 失败排查 — 2026-10-27

- 学习者截图显示 GET 返回读取失败；已检查 select/from/orderBy 写法正确。
- 提权检查 Docker 状态仍提示 dockerDesktopLinuxEngine 命名管道不存在，当前 Docker Linux 引擎不可用，无法运行项目数据库；先恢复 Docker 与 db 容器，再复验接口，暂不归因于查询逻辑。
- 恢复命令：docker compose --env-file .env.local up -d --wait db。已有命名卷保留，不需重新迁移或删库。
- GET 中残留 debugger，可清除；服务端 catch 后续补安全诊断日志，客户端继续返回稳定错误，不泄露连接串。

### Day 11 GET 恢复验证

- 导师实际请求 http://localhost:3000/api/tasks，返回 HTTP 200 和数据库已有“学习 React”，确认数据库恢复且 GET 读取链路正常；TypeScript 检查通过。
- 下一步添加 ListTasksResponseSchema = z.object({ tasks: z.array(TaskSchema) })，将 getTasks 改为 Promise<Task[]>，移除 as Task[]，复用响应校验与错误处理。
- 查询函数完成 Review 后再接 TaskDraft 首次加载及加载/错误状态，不一次堆入 Effect 与数据校验两个新点。

### Day 11 列表响应校验 Review

- ListTasksResponseSchema 正确使用 z.array(TaskSchema)，getTasks 已移除 as Task[]，校验后返回 parsed.data.tasks，核心实现通过。
- lint 与 TypeScript 检查通过。Promise<Task[]> 可被自动推断，显式标注属于可读性建议；data: unknown 建议用于明确外部数据边界。
- 下一步 TaskDraft 使用 useEffect 首次读取，区分 isLoading、loadError 与提交状态；Effect 回调本身不能 async，异步函数放内部，清理时忽略过期响应。
- 首次加载及重试期间阻止新增，避免较早 GET 的返回覆盖刚新增任务；加载失败不显示“暂无任务”，成功空数组才显示空态。
- 页面文案更新为数据库持久保存，完成后验收新增并刷新仍可见。本轮未代改业务代码。

### Day 11 首次加载第一轮 Review

- 已在 Effect 内调用 getTasks，成功写入列表，TypeScript 检查通过。
- lint 未通过：Effect 同步 setIsLoading(true) 触发 react-hooks/set-state-in-effect；初始值已经 true，可删除该行。isLoading 尚未参与界面导致未使用警告。
- 待补 loadError 状态与可见错误；当前仅 console.error，读取失败会被误显示成暂无任务。
- 待补 Effect cleanup 忽略过期回调，then/catch/finally 均需保护；避免开发 Strict Mode 或离开页面后的旧响应更新状态。
- 待补加载/失败时禁止提交，函数入口与 disabled 均检查，避免首次 GET 覆盖新添加记录。
- 页面“刷新后清空”文案尚未修改。业务代码未代改，运行验收待完成。

### Day 11 首次加载第二轮 Review

- Effect 异步函数、ignore 清理及所有加载回调保护已正确补齐；TypeScript 通过。
- lint 无错误，仍有 isLoading 未使用警告。加载状态尚未参与渲染，loadError 仅替换数量段落，下面空态仍独立显示，导致错误提示与暂无任务同时出现。
- 提交函数入口与输入/按钮仍只判断 isSubmitting，首次查询覆盖新增记录的风险尚未修正。
- 旧“刷新后清空”文案仍存在。本轮继续聚焦这些已有要求，不添加新功能，业务代码未代改。

### Day 11 首次加载收尾 — 导师直接实现

- 学习者明确要求直接生成基础界面与状态修正，后续减少基础 JSX 往返，重点转向数据流、服务端边界和工程问题。
- TaskDraft 的加载、加载失败、成功列表/空态改为互斥展示；数量仅在加载成功时显示，错误不会与暂无任务混在一起。
- 统一 isFormDisabled，用于提交函数入口和任务输入/提交按钮，避免初始 GET 返回覆盖加载期间新增记录。
- 更新数据库持久化文案，保留已有 ignore 清理逻辑与失败保留输入。
- 导师修改后 lint 与 TypeScript 检查均通过，无警告；本轮未独立验证浏览器刷新和慢网交互，不标记端到端验收完成。

## Day 12 — 动态路由与任务删除（2026-10-27 开始）

状态：删除功能已完成，代码检查、真实 HTTP 与浏览器核心交互验收通过；仍在全栈基础阶段。

- 核对当前 Next.js route 文档，动态 params 是 Promise，使用 await params。
- [x] 学习者创建 src/app/api/tasks/[id]/route.ts，导出 DELETE，取得并用 Zod 校验 UUID。
- [x] 非法 id 返回 400；限定删除并 returning id；无记录 404，成功 204，数据库异常有稳定 500 JSON 分支（未停库注入真实故障）。
- [x] 根据 delete returning 判断结果，不先 select 再 delete。
- [x] 导师补齐 deleteTask 与按钮，成功后更新列表，失败保留并提示，写操作进行中禁用按钮并用 ref 阻止渲染前重复请求。
- [x] 使用专用测试任务完成 400、204、重复删除 404、刷新确认移除，不删除已有学习任务。
- 基础 UI 可由导师直接实现，核心接口由学习者先尝试；尚未执行删除操作。

### Day 12 DELETE 第一轮 Review

- 动态路由文件位置、await params、按 tasks.id 限定删除和 204 无响应体正确；TypeScript 检查通过。
- 待补：UUID 格式校验返回 400，判断 deleted 不存在返回 404，数据库异常 try/catch 返回 500。
- 当前 deleted 未使用，不能区分删除成功与目标不存在；非法 UUID 可能直接导致 PostgreSQL 查询异常。
- 未执行删除测试，避免将未完成的错误处理视为验收通过；下一轮再用专用任务验证完整状态码。

### Day 12 DELETE 第二轮 Review

- UUID 校验与 400、deleted 不存在返回 404 已补齐，使用校验后的 result.data 限定删除；lint / TypeScript 均通过，无警告。
- 尚未补数据库操作的 try/catch，数据库异常仍可能返回框架默认响应，缺少约定的 500 JSON；本轮未执行删除测试。
- 剩余修正只涉及数据库错误分支，不扩展功能；补齐后执行专用任务的创建/删除/重复删除验证。

### Day 12 DELETE 异常处理补齐

- 学习者明确授权补充；导师将删除查询与 404/204 分支放入 try，数据库异常返回稳定 500 JSON，UUID 校验仍在查询前。
- 修改后 lint 与 TypeScript 检查通过；本轮未执行实际删除或模拟数据库故障，运行验收仍待进行。

### Day 12 删除运行验收与数据流复盘 — 2026-10-27

- 修改前说明：请求层处理空正文 204 与失败响应；组件采用服务端确认后删除的方式，未做乐观更新。
- 实现：deleteTask 返回 Promise<void>；TaskDraft 使用 deletingId 显示当前项进度、deleteError 独立展示错误、mutationInFlight ref 作为同步写锁；finally 解除锁和按钮状态。GET 残留 debugger 已移除。
- scripts/verify-task-delete.mjs 实际调用本地 HTTP：非法 ID 400、创建专用任务 201、首次删除 204 且空正文、同 ID 再删 404、GET 前后列表一致，全部通过。
- scripts/verify-delete-client.mjs 执行实际请求函数并模拟 fetch：204 不读 JSON、404 错误信息、非 JSON 502 兜底、网络错误传播均通过。这是请求层测试，不冒充浏览器断网验收。
- 浏览器实际操作：添加“界面删除验收-1027”，刷新仍存在；点击删除后从列表移除，刷新仍不存在。
- 浏览器 404 路径：创建专用冲突测试任务，从服务端删除后再点击旧页面删除，显示“任务不存在”、保留旧项并恢复按钮；刷新后与数据库一致。测试任务均已清理。
- 验收截图：artifacts/task-delete-acceptance.png。lint 与 TypeScript 检查通过。
- 启动并保留 Next.js 开发服务与项目数据库供继续学习；运行环境曾未启动，恢复后完成验收。
- 排错重点：HTTP DELETE 的 204 没有 JSON；网络失败不等于服务端一定没执行，发生歧义时重新 GET 对账；404 可反映其他客户端已删除，当前实现提示后由刷新恢复一致。
- useRef 同步锁与 useState 的区别：ref 可在同一事件时序立即生效但不驱动界面，state 驱动按钮和进度显示，避免把 UI 禁用当成唯一的重复提交防护。

## Day 13 — 任务状态更新：独立实现与讲解验收

状态：已布置，等待学习者独立实现；导师不预写业务代码。任务状态是手动学习任务标记，不代表 Agent 执行状态。

### 目标与边界

- 状态仅有 todo / done，默认 todo；可从任意一个切换到另一个，不实现执行引擎、状态机队列或新依赖。
- 数据库新增非空 status，使用 PostgreSQL enum 或 CHECK 约束；已有任务迁移后默认 todo。必须生成和查看 SQL，再 migrate，不改写已执行的初始迁移、不清库。
- Zod 校验状态枚举；Task、创建/列表响应和数据库查询返回 status，确保新增与刷新表现一致。
- PATCH /api/tasks/[id] 仅接收 { status }，拒绝其他字段；UUID/JSON/状态错误 400，目标不存在 404，更新成功返回 200 { task }，数据库错误稳定 500。
- 使用带 ID 条件的 update returning，不先查询再更新；重复设置同一状态允许成功。
- 请求层新增 updateTaskStatus，校验成功响应，组件成功后按 ID 替换返回的 task；失败保持旧状态并显示错误，请求中禁止重复操作。
- 用两个状态按钮或复用现有控件即可，不考核装饰性 JSX；继续保持数据库连接仅供服务端使用。

### 独立验收清单

- [ ] 提交实施顺序与涉及文件说明，独立完成迁移、PATCH、请求函数和页面交互；遇到问题可描述证据请求提示。
- [ ] 已有任务默认 todo，新建默认 todo；切换 done 后刷新仍 done，可切回 todo。
- [ ] 用专用测试记录验证非法 UUID、非法 JSON、非法状态/额外字段 400，不存在 ID 404，合法更新 200。
- [ ] 慢请求防重复、失败不假显示成功；删除、创建、搜索无回归。
- [ ] lint / TypeScript 通过；提供实际请求状态码和浏览器运行证据。
- [ ] 独立讲解：一次状态更新从点击到数据库再到界面的路径；为何 TS 类型不能代替服务端校验；网络超时后如何确认最终状态。

## 每周复习与独立验收节奏（学习者最新要求）

- 基础 JSX 和重复表单接线可由导师直接处理；核心数据流、服务端边界、数据库约束与排错由学习者实践和讲解。明确记录独立实现与导师代写，不能混作独立掌握。
- 每周两次前端原理复习，各约 20–30 分钟，覆盖 JavaScript 通用原理、React 与 Vue 3，不只围绕当前 React 工程。
- 第 2 周 2026-10-29：事件循环、Promise 与请求竞态；对照 Vue 3 的 nextTick / 更新调度与 React 状态批处理，解释状态更新后何时能读取更新后的 DOM。
- 第 2 周 2026-10-31：Vue 3 的 ref/reactive、响应式依赖追踪、computed 与 watch/watchEffect；对照 React 状态快照、派生计算及 useEffect，讨论闭包、异步副作用清理与列表 key 身份。每次选 1–2 个核心问题深入，其余顺延，不压缩为术语背诵。
- 每周独立讲解至少包含一个 Vue 3 场景，可用小段代码或现有 Vue 项目经验说明，不要求为复习给 Agent Workspace 引入 Vue。后续轮换组件通信、组合式函数、渲染更新、性能与工程排错。
- 每周一次独立实现加讲解验收，约 60–90 分钟；第 2 周安排 2026-11-01。Day 13 状态更新作为本周独立实现候选，完成后再验收，不提前标记通过。
- 验收组成：独立实现可运行功能、现场解释关键设计、定位一个失败案例；按独立完成/提示后完成/导师实现记录，不以代码量或日历天数判定掌握。
- 第 1 周正式独立验收未完成，保留历史事实；第 2 周用当前工程补充证据，不倒填通过。

### Day 13 状态迁移第一轮 Review — 2026-10-27

- 学习者已定义 pgEnum task_status（todo/done）和非空 status 默认 todo，生成独立 0001_add_task_status.sql。
- SQL 仅 CREATE TYPE 与 ALTER TABLE ADD COLUMN，初始迁移未改写，已有行将获得 todo 默认状态；TypeScript 检查通过。
- Review 通过，下一步学习者执行 npx drizzle-kit migrate；实际数据库状态尚未验证，不提前标记已应用。
- 然后独立更新 Zod TaskSchema 与 PATCH 请求 schema（strict 对象只允许 status），POST/GET 返回 status，准备 PATCH 接口。

### Day 13 迁移实际执行排查

- 学习者反馈执行完毕；导师查询实际项目库发现 status 不存在，迁移记录仍为 1 条。不能以生成文件或命令开始日志判断迁移成功。
- 核对配置和脱敏连接目标为 127.0.0.1:5433/agent_workspace，迁移文件与 journal 正确。
- 导师执行此前已 Review 且已授权的 npx drizzle-kit migrate，命令明确返回 migrations applied successfully；随后只读复查默认状态及迁移条数。
- Zod TaskSchema 与 POST/GET 的 status 返回尚未修改，后续继续由学习者实现，未代写独立状态更新代码。

### Day 13 数据契约 Review

- TaskStatusSchema、TaskSchema.status、strict 的 UpdateTaskStatusSchema 已正确实现；POST returning 和 GET select 都已包含 status。
- 导师实际请求 GET，HTTP 200，两条原任务都返回 status: todo，契约同步目标通过。
- [id]/route.ts 中 PATCH 仍为注释模板，且复制了 DELETE 查询；下一步独立实现时必须替换为 update/set/where/returning，不能误删任务。
- 只更新 status，服务端根据更新返回记录决定 404 或 200；非法 JSON、UUID、状态和额外字段返回 400，数据库异常 500。重复设置相同状态返回 200。

### Day 13 PATCH 第一轮 Review 与实际请求验证

- 学习者实现 UUID/JSON/strict 状态校验、按 ID update returning、无记录 404 和异常分支；lint 与 TypeScript 均通过。
- 实际创建专用任务后 PATCH done，数据库 GET 确认为 done；非法 ID、非法 JSON、非法状态、额外字段均实测 400。
- 测试任务已删除，GET 前后比较确认已有任务未改动。
- 尚未符合接口契约：PATCH 成功沿用 DELETE 的 204 空正文，应返回 200 { task }，客户端才能获取服务端实际状态；异常文案仍写“删除任务失败”，应改“更新任务状态失败”。
- 核心更新和输入边界正确，等待学习者修正这两处后再验证 200 响应、重复同状态与不存在任务 404，之后接请求层。

### Day 13 PATCH 响应修正与复验

- 学习者明确授权补充；导师仅将 PATCH 成功改为 200 { task }，异常文案改为更新任务状态失败，DELETE 的 204 与文案保留。
- lint 与 TypeScript 检查通过。
- 实际创建专用任务确认默认 todo，依次 PATCH done、重复 done、todo 均返回 200，响应 id/title/status 正确，每次再 GET 验证数据库状态一致；删除后 PATCH 返回 404。
- 专用任务已清理，GET 前后比较确认已有任务未被改动。未模拟真实数据库故障，500 分支仅静态 Review。
- 接口验收通过。请求层 updateTaskStatus 与页面状态切换尚未实现，继续由学习者独立推进；本轮响应修正明确记录为导师协助，不冒充完全独立完成。

### 2026-10-28 — 状态更新请求层与页面联动

- 恢复学习检查：PATCH 与 schema 已就绪，updateTaskStatus 请求函数及 UI 状态切换尚未实现。
- 今日第一轮：学习者独立编写 updateTaskStatus(id, status: Task["status"]): Promise<Task>，PATCH JSON、错误响应校验、成功响应校验，返回服务端任务对象。
- 可复用现有 { task: TaskSchema } 响应规则，无需重复定义同形状 schema；错误文案使用状态更新语义。
- 第一轮 Review 后接界面：成功后按 ID 替换任务，失败保留旧状态，更新中与新增/删除共享写操作保护，刷新验证持久化。
- 复盘与验收聚焦请求/服务端/数据库/UI 数据流，不安排重复基础 JSX 练习。状态仅为学习任务手工标记，不代表 Agent 已执行。

### 2026-10-28 — updateTaskStatus 第一轮 Review

- 请求路径编码、PATCH 方法、JSON header、错误响应解析与函数返回类型正确；lint 和 TypeScript 检查通过。
- 两处数据契约不匹配：JSON.stringify(status) 发送字符串，应发送 JSON.stringify({ status })；TaskSchema 校验的是任务本身，但接口返回 { task }，应复用 CreateTaskResponseSchema 并返回 result.data.task。
- 未代改独立实现，下一轮先修正这两个边界再接组件，不以静态检查通过代替 HTTP 契约正确。

### 2026-10-28 — updateTaskStatus 第二轮 Review

- 请求已改为 JSON 对象 { status }，响应复用 CreateTaskResponseSchema 并返回 result.data.task，无用 TaskSchema 导入已移除。
- lint 和 TypeScript 检查通过，请求层代码 Review 通过；尚未在本轮执行真实请求，页面尚未导入状态更新函数。
- 下一步学习者独立完成 handleUpdateTaskStatus 数据流：更新进度与错误状态，复用 mutationInFlight 写锁，成功按 ID 替换服务端返回任务、失败保留旧值、finally 解锁；基础状态按钮由导师接线并做运行验收。

### 2026-10-28 — 状态按钮对接与运行验收

- 学习者明确授权对接页面；保留其 map 按 ID 替换任务的实现，导师补 updatingId/updateError，修正更新流程误用删除状态的问题。
- 增加待完成/已完成显示和双向切换按钮；更新期间与新增/删除共用 mutationInFlight 同步写锁及控件禁用，成功采用服务端返回对象，失败不改旧列表，finally 释放更新状态。
- 文案明确这是手动任务状态，不代表 Agent 执行。
- lint 与 TypeScript 检查通过。运行时最初 GET 500，核实 Docker Linux 引擎未启动，恢复 Docker Desktop 与项目 db 后 Healthy，继续完成验收。
- 浏览器创建专用任务、点击完成、刷新仍完成、切回待完成均成功；使用唯一 ID 的复验任务，通过独立 HTTP GET 分别确认 done/todo 已落库。
- 404 失败路径显示“任务不存在”，旧状态保留且按钮恢复；该项先前页面观察通过，最后一次重复断言受 Next.js 路由播报器额外 role=alert 干扰，不把该选择器错误误判为产品错误。
- 测试只更新/删除明确的临时任务 ID，已清理测试记录；验收期间其他列表数据有变化，未将全量基线不变作为本轮结论，也未改写非测试任务。
- 截图证据：artifacts/task-status-acceptance.png（临时任务完成后刷新截图，任务随后已清理）。浏览器全局 Offline/慢速网络未在本轮注入，不声称全部网络场景均验收。
- 实现归属：请求层由学习者独立实现并经提示修正；页面核心 map 由学习者实现，状态/按钮/错误接线由导师协助，不能将整项标记为完全独立完成。
- 状态更新功能核心运行验收通过，独立讲解验收仍保留：解释从按钮到 PATCH、Zod、数据库、响应校验和 map 更新的完整链路。

### 2026-10-28 — 状态更新独立讲解反馈

- 学习者正确概述 PATCH 成功返回修改记录、前端按 ID 更新；补充完整边界为客户端请求函数、服务端参数校验、数据库更新 returning、响应 Zod 校验、组件替换。
- 学习者将“成功后才更新 UI”理解为防止执行 PATCH 后删除；需区分：服务端确认后更新 UI 用于避免假成功，更新与删除之间的本地并发由 mutationInFlight 和控件禁用处理，当前锁不跨浏览器/进程。
- 学习者正确回答响应丢失时重新 GET 列表确认真实状态，不仅凭客户端错误判断数据库未写入。
- 讲解总体方向正确，服务端/客户端一致性与并发控制的区别经导师说明后待后续情境复验；不将整项记为完全独立讲解通过。
- 后续学习顺序：服务端搜索先于分页，重点解释过滤位置、查询参数校验与请求竞态，减少基础 JSX 重复。

## Day 14 — 服务端搜索与请求竞态（2026-10-28 开始）

状态：先做 GET 查询参数与数据库筛选，不同时改页面或加入分页。

- [ ] GET(request) 读取 URL q，缺省为空，Zod trim 后最多 100 字符，超长 400，空查询返回全量。
- [ ] 数据库标题使用 ilike，不区分英文大小写；保持 createdAt/id 稳定排序及原有 { tasks } 响应。
- [ ] 查询按普通文字包含匹配；输入的反斜杠、百分号和下划线先转义，避免意外变成 LIKE 通配符。参数化防注入与通配符转义是不同概念。
- [ ] 保留数据库失败 500 与写接口；浏览器或 HTTP 验证缺省、空格、大小写、无结果、100/101 边界及特殊字符。
- [ ] 接口 Review 后 getTasks 支持 q 和 AbortSignal，用 URLSearchParams 编码；再接搜索提交和防旧请求覆盖，分页独立后续任务。
- 页面显示的匹配数是返回列表数，不应把返回的匹配列表长度冒充数据库总数；接页面时调整数量文案或单独增加 total 元数据。
- 独立实现由学习者完成，基础按钮接线可由导师处理，继续保留每周 JS/Vue3/React 原理与讲解验收。

### Day 14 服务端搜索直接实现与验收 — 2026-10-28

- 学习者明确要求直接生成，传统业务开发与原理已有经验；后续常规 CRUD、校验和 JSX 接线由导师直接完成，讲解聚焦 Next.js 特有执行/缓存/服务端边界和真实排错，周独立验收选有新知识的任务而非重复基础实现。
- 新增 TaskSearchQuerySchema，q 缺省空串，trim 后最多 100 字符，非法返回 400；GET(request) 读取查询并使用参数化 ilike 查询。
- 反斜杠、% 与 _ 转义后按字面包含匹配，大小写不敏感；保留 createdAt/id 排序和 { tasks } 契约，写接口未改。
- 新增 scripts/verify-task-search.mjs，通过真实 HTTP 创建六条专用记录，覆盖缺省/空串/纯空格、英文大小写、无匹配、%、_、反斜杠、引号、类似注入的文本、100/101 字符边界，全部通过；按创建返回的 ID 清理六条测试记录，未修改原有任务。
- lint 与 TypeScript 检查均通过。测试执行命令：node scripts/verify-task-search.mjs；服务需已启动且数据库可用。
- 本轮仅完成服务端搜索，页面仍为原有本地过滤。下一步 getTasks(q, signal) 与页面异步搜索、AbortController/过期结果保护；不要把本轮 API 验收称为页面服务端搜索已完成。

### Day 14 页面服务端搜索与恢复逻辑 — 2026-10-28

- 按学习者授权直接完成常规实现，未布置重复 JSX 练习。
- getTasks(q, signal) 使用 URLSearchParams 编码、透传 AbortSignal、no-store，并统一处理 HTTP、非 JSON 与结构异常。
- 页面删除本地 filter；关键词 trim 后作为查询依赖，非空查询 300ms 防抖，Effect cleanup 清理计时器、abort 并置 ignore，旧回调不更新列表/错误/加载状态。
- 输入变动时立即进入加载状态；相同归一化关键词不触发无效 loading。写操作期间冻结查询条件，加载期间禁止写入，避免查询覆盖新写入记录。
- 创建/删除成功触发当前条件重新查询，查询失败与写入失败分开处理；状态切换仅更改状态，不影响当前标题搜索条件。新增不匹配任务不会混入当前结果。
- 数量显示“匹配 N 项任务”，无查询时显示“共 N 项任务”，没有伪造全库总数。错误分支提供重试查询按钮，恢复可用。
- 真实 API 搜索回归脚本通过；浏览器实测大小写/空格查询、查出页面加载后新入库数据、新增匹配/不匹配项、删除后重查、快速换词、101 字符错误提示和重试、改合法查询恢复、清空恢复，均通过。
- scripts/verify-task-read-client.mjs 执行真实请求函数并控制 fetch，验证 URL 编码、signal/cache 选项、错误兜底、非法任务响应与 AbortError 传播，通过。它不等于完整组件乱序测试。
- 尝试用独立本地代理注入慢响应/503，但代理页面未正常水合，后续连接重置；测试代理已停止并移除，不修改正式接口注入延迟。强制旧请求晚于新请求返回的浏览器故障注入未完成，不标记为实测通过；保护逻辑已代码 Review。
- 临时搜索任务已按专用 ID 清理，GET 前后比较确认原有任务未改动；截图 artifacts/task-search-acceptance.png 展示临时任务搜索结果，记录随后已清理。
- 重要知识点：AbortController 取消客户端等待，不保证服务端 SQL 停止；ignore 防止旧结果提交到 UI。防抖减少请求次数，取消与过期结果保护负责正确性。

## 2026-10-29 — 请求竞态实验与 JS / Vue 3 / React 更新时序

状态：进行中；接续 Day 14，仍在全栈基础阶段，不以日历日期跳过未掌握内容。

- 当前代码检查：TaskDraft 搜索 Effect 已包含防抖、AbortController 和 ignore，成功、失败及 finally 均有过期保护。昨日强制响应乱序的浏览器验证未完成，保留该事实。
- 今日安排（约 2 小时）：20 分钟解释请求完成顺序与事件循环；50 分钟独立构造可控乱序实验并验证状态保护；35 分钟比较 Vue 3 nextTick 与 React 状态快照、DOM 更新；15 分钟讲解与复盘。
- 第一项先诊断：旧请求 A 先发后到、新请求 B 后发先到，解释为何旧结果可能覆盖新结果，以及旧 finally 为何可能提前关闭新请求的 loading。
- 实践采用独立实验文件，不拆除正式页面保护、不向正式接口注入延迟；覆盖旧成功晚到、旧失败晚到、旧 finally 在新请求等待期间执行。实验通过不冒充浏览器端到端验收。
- Vue 3 / React 部分围绕读取状态与更新后 DOM 的时机，用具体输出或 DOM 观察验证，不将 nextTick 与普通 Promise.then 简单等同。
- 完成情况：已检查学习记录与组件；实验和独立讲解待完成。本轮只更新学习安排，未修改业务代码、未运行功能验收。

### 2026-10-29 — 口头复习结果与后续调整

- 学习者正确指出旧请求 catch/finally 会错误显示失败、提前结束 loading，两处也需要过期保护。
- 学习者有实际请求 ID 防竞态经验，明确要求跳过重复实验；导师补充响应 ID 应与当前最新请求 ID 比较。今日独立乱序实验未执行，不记为实践通过。
- Vue 3：正确判断单次与连续两次自增时数据/DOM 的输出（1/0/1、2/0/2）；经提示澄清 nextTick 等待本轮 DOM 更新，而非响应式值才生效。
- React：起初将直接更新及函数式更新后的同步日志均误判为新值；经示例理解当前渲染快照不变，函数式更新使用队列上一步的结果。最后能解释连续累加与旧快照的区别，记为提示后理解，待后续独立迁移题复验。
- 本轮仅做代码阅读和口头推演，未运行 Vue/React DOM 实验，不等同于完整周验收。
- 按学习者跳过熟悉内容的要求，将后续实践调整为 Next.js 客户端/服务端模块边界与 server-only 诊断；已阅读项目内置 Server and Client Components 指南，暂不修改业务代码。

### 2026-10-29 — 服务端页面查询第一轮 Review

- 学习者在 tasks/page.tsx 独立导入 db、tasks、asc，查询 id/title/status，并保持 createdAt/id 升序，服务端模块位置正确。
- 待修正两处：getData 不应返回 HTTP Response，应直接返回任务数组；TasksPage 调用 getData 时需要 await 并接收结果，当前未等待也未使用，查询失败可能产生未处理的 Promise 拒绝。
- 页面不是 Route Handler：普通服务端函数返回数据供组件使用，Response.json 用于接口响应。本轮先修正取数，不提前对接 props 或改造搜索 Effect。
- 单文件 ESLint 与项目 TypeScript 检查通过；说明静态检查通过不能代替数据流 Review。本轮未运行数据库查询或页面验收，业务代码未代改。

### 2026-10-29 — 服务端首屏取数与持续刷新排错

- 学习者已将查询改为返回数组、在页面 await 接收并通过 taskList props 传入；TaskDraft 使用 Task[] 类型和服务端数组初始化状态，初始 loading 为 false。
- 浏览器复现 /tasks 持续刷新。历史日志曾有 initialTaskss 拼写错误，但当前代码已修正，不将历史错误当作当前唯一原因。
- 当前浏览器反复报 uncached data during prerendering：next.config.ts 开启 cacheComponents，而页面新增数据库查询缺少 Suspense 边界。导师之前布置时漏掉该前提；按内置 caching/loading 指南新增 tasks/loading.tsx，自动包装该页面，错误消失。
- 补边界后仍持续热更新。服务端 HMR WebSocket 实测持续发出入口 chunk 的 restart 消息，6 秒源码文件监听未见修改；Effect 的 query/reloadKey 不依赖 tasks，未发现其自身循环触发。
- 曾试验限定 Tailwind 扫描到 src，未解决，已撤回，未保留无效样式变更。
- 经授权识别并停止本项目原 Next.js 进程，重新启动 npm run dev（localhost:3000）；未删除缓存、未升级依赖。新标签加载正常，初始日志只有 React 开发提示和 HMR connected；持续重启消息的内部诱因尚未确认，不断言缓存损坏。
- 新增 loading 文件及页面 ESLint、项目 TypeScript 检查通过；只读页面请求 HTTP 200。数据库未执行写入。TaskDraft 挂载时额外 GET 尚未优化，后续单独处理，不把它与无限整页刷新混为一谈。
- 重启后 HMR 通道观察 8 秒：building=0、restart=0；浏览器无错误日志，未提交输入在后续检查中仍保留，随后清空。截图 artifacts/task-refresh-fix.png；没有用静态截图替代持续刷新观察。

### 2026-10-29 — 首屏重复 GET 优化：已布置

- 当前首屏由服务端查询并通过 taskList 初始化；原搜索 Effect 挂载后仍发 GET，属于重复读取，不是无限刷新。
- 本轮由学习者修改查询触发条件：将现有 reloadKey 扩展为客户端查询版本号，初始 0 表示尚无客户端查询操作；归一化关键词变化时递增，重试及新增/删除后的 reloadSearch 仍递增。Effect 在版本为 0 时直接返回，之后沿用防抖、取消与过期保护。
- 不能仅以 query 为空跳过请求，否则搜索后清空无法恢复全量列表；相同 trim 结果不启动 loading，也不递增版本。
- 待验收：首屏无额外列表 GET；搜索与清空正确；重试和新增/删除后仍重新查询。当前仅阅读代码并布置任务，尚未修改业务代码或运行新逻辑。

### 2026-10-29 — 首屏重复 GET 优化 Review 与运行验证

- 学习者独立补齐 Effect 的 reloadKey === 0 早返回，并在归一化关键词变化分支中递增 reloadKey；初始数据仍来自服务端 props，重试及新增/删除后的 reloadSearch 保留递增。业务代码本轮未由导师代改。
- Review：query 与版本号更新在同一事件中提交；清空查询后版本不会回到 0，仍能查询全量；输入仅增加空格不会错误进入 loading。防抖、取消与过期结果保护保留。
- 单文件 ESLint、项目 TypeScript 检查通过。新开浏览器任务页正常展示，首屏服务端请求后未观察到额外列表 GET；搜索 Vue 发出 GET /api/tasks?q=Vue，清空发出 GET /api/tasks，两者 200。
- 当前数据库列表为空，浏览器分别显示“没有匹配的任务”和“暂无任务”。本轮未新增/删除测试记录，写入后重查及重试触发链仅代码 Review，不宣称已重新运行这些场景。
- 学习结论：没有浏览器 GET /api/tasks 不等于没有数据库查询，首屏查询移到了服务端页面；后续交互仍经客户端请求接口。截图 artifacts/task-initial-query-review.png。

### 2026-10-29 — 服务端首屏错误边界

- 已阅读当前 Next.js 内置 error 文件指南：错误边界为客户端组件，当前版本 retry() 重新取数并渲染；reset() 仅重置边界并重渲染，不应混同。
- 导师补齐 tasks/error.tsx 的基础错误 UI 与重试按钮，显示稳定提示，不直接展示数据库错误消息。本项 UI 为导师实现，不计学习者独立实现。
- 要点：服务端 page 的 getData 查询失败时 TaskDraft 尚未渲染，内部 loadError 无法处理；error.tsx 处理首屏渲染异常。客户端搜索、事件处理器的异步请求仍在原 try/catch 中处理，不能指望路由边界接管所有异步错误。
- loading 负责等待、error 负责失败、page 负责正常内容。当前阶段尚未注入数据库故障或运行重试恢复验收，后续先由学习者区分各错误的处理位置。

### 2026-10-29 — 错误传播实验反馈与服务端查询复用

- 学习者提供浏览器截图：模拟首屏查询失败进入自定义错误页；故障代码保留时点击 retry 再次抛出相同错误，符合预期。导师说明 retry 重新尝试取数渲染，不修复故障本身。
- 当前源码中的模拟 throw 已注释，不再执行。本轮仅确认源码；去除故障后点击 retry 的真实恢复未独立实测，不记为完整恢复验收。
- 下一步抽取共享服务端查询：src/lib/server/tasks.ts 导出 listTasks(keyword = "")，包含字段选择、文字包含匹配转义和稳定排序，返回任务数组；保留 server-only，不返回 HTTP Response，不在失败时伪造空数组。
- 第一轮仅由学习者创建查询函数，暂不替换调用。Review 后页面直接调用；GET 保留 URL/Zod 校验与 HTTP 状态码处理，调用共享函数获取数据。客户端 lib/api/tasks.ts 继续通过 fetch 访问接口，不导入服务端查询。
- 目的：把可复用的数据访问与 HTTP 协议处理区分，避免页面和接口字段/排序规则漂移；不更改数据库结构或搜索行为。

### 2026-10-29 — listTasks 第一轮 Review

- server-only、关键词特殊字符转义、可选 ilike 条件、字段选择及 createdAt/id 排序均正确；页面和 GET 尚未接入。
- 待修正：查询函数保留了接口 catch，失败时返回 Response.json(500)。这使返回类型成为任务数组或 Response，并将异常转成普通返回值，调用方无法按预期用 error.tsx 或 GET catch 处理。
- 本轮指导移除查询函数内的 try/catch，正常返回数组、失败向上传播；HTTP 500 转换仍由 GET 负责。建议声明 Promise<Task[]> 返回类型，使协议响应混入数据层时得到类型提示。
- 未代改核心代码，未调用数据库验证；当前代码 Review 尚未通过，等待学习者修正后接入调用方。

### 2026-10-29 — listTasks 修正与调用方 Review

- listTasks 已移除 HTTP Response 与 catch，返回 Promise<Task[]>；关键词转义、字段和排序正确。页面已通过 getData 包装调用 listTasks，前端请求文件本轮未改。
- 后台 GET 接入遗漏 await：const taskList = listTasks(keyword) 得到 Promise，而非任务数组；直接 JSON 序列化会破坏 { tasks: Task[] } 契约，异步查询拒绝也无法被该 try/catch 捕获。
- 下一步学习者在 GET 的 try 内 await listTasks(keyword)。页面的 getData 薄包装可后续简化，不作为本轮阻塞项。核心代码未代改。

### 2026-10-29 — 共享查询接入验收通过，进入数据流讲解

- 学习者已在后台 GET 的 try 内 await listTasks(keyword)，数据访问和 HTTP 响应职责分开；公共函数与调用方的相关 ESLint、项目 TypeScript 检查通过。
- 真实 HTTP 搜索回归脚本通过：缺省/空串/空格、大小写、无匹配、%、_、反斜杠、引号、类似注入的文字及 100/101 字符边界；按创建 ID 清理六条专用测试任务，不操作已有任务 ID。
- 共享查询的实现和接入由学习者完成，导师通过 Review 指出并引导修正 Response 与缺 await 两处问题；记为提示后完成，不记完全独立。
- 下一步以口头数据流复盘收尾：分别解释首次打开页面与页面内搜索的执行路径、两条路径在何处汇合；再检查查询抛错由谁处理。尚未完成该讲解，不提前标记周验收通过。

### 2026-10-29 — 数据流讲解通过与 URL 搜索参数任务

- 学习者能解释首屏 page/getData/listTasks/初始化状态，以及交互 handleSearchChange/Effect/getTasks/后台 GET/listTasks/setTasks 的两条路径，明确共享查询汇合点。后台 GET 在首次回答中省略，随后明确知道该步骤；本轮讲解通过，不等同于全部周验收。
- 补充客户端边界：use client 标记模块边界，导入依赖也进入客户端模块图；客户端组件首次加载仍可能参与服务端 HTML 预渲染。
- 下一项为 URL 参数取数：先让服务端 tasks/page.tsx 读取 searchParams.q，复用 TaskSearchQuerySchema 校验后调用 listTasks(q)。当前版本 searchParams 是 Promise，await 后为普通对象；重复 q 可成为数组，需拒绝而非强制断言成字符串。
- 本轮仅布置服务端读取与筛选，保留 loading/error 边界。后续再把归一化关键词传给 TaskDraft 初始化输入，并处理导航时的状态同步；输入修改同步 URL、历史导航另行设计，不宣称链接搜索功能已经完成。
- 目前业务代码未修改。页面参数校验失败使用明确的失败分支，不访问数据库；合法缺省/空格、大小写及超长参数待运行验证。

### 2026-10-29 — 今日收尾

- 学习者明确表示今天不做 URL 参数搜索，本日学习到此结束；该项仅已布置，不记为已实现或已验收，下次先检查代码再继续。
- 今日完成：Vue 3 nextTick 与 React 状态快照/更新队列口头复习；服务端页面首屏取数及 props 初始化；首屏重复 GET 优化；loading/error 边界和 retry 语义；共享 listTasks 查询抽取、接入及真实搜索回归；页面请求与 RSC Payload 区别；两条数据流讲解。
- 需要后续巩固：Promise 必须 await 后再序列化或在当前 try/catch 中捕获拒绝；查询函数返回数据，后台接口返回 HTTP 响应；React 更新队列和快照经提示理解，尚待独立迁移题。
- 保留验证边界：错误页已通过学习者截图验证模拟失败及持续故障下重试再次失败；故障移除后的按钮恢复未单独实测。周独立实现验收尚未完成，不将今日收尾视为周验收通过。
- 下次起点：tasks/page.tsx 的 searchParams（Promise）、q 参数校验及服务端筛选，再接输入框初始关键词和后续导航状态同步。

## 2026-10-30 — URL 搜索参数与首屏数据一致性

状态：进行中；第一阶段第 2 周，接续昨天暂缓的 URL 参数任务。

- 恢复检查：tasks/page.tsx 仍通过无参数 getData/listTasks 查询全部；TaskDraft 的关键词初始仍为空。URL 参数搜索尚未实现；不因昨天已布置而视为完成。
- 今日安排约 2 小时：20 分钟理解 URL 与客户端状态的数据来源、服务端参数边界；60 分钟实现页面 searchParams 校验与查询、接入输入框初始关键词；25 分钟检查缺省/空白/重复/超长参数及刷新表现；15 分钟讲解数据流并记录问题。按实际掌握调整，不直接增加 AI 功能。
- 第一轮由学习者改 page.tsx：await searchParams，使用 TaskSearchQuerySchema.safeParse 校验 { q: params.q ?? "" }；失败展示参数错误且不调用数据库；成功使用归一化 q 调用 listTasks，移除无参数 getData 包装。
- 当前版本 searchParams 为 Promise，await 后得到普通对象；q 可以是 string、string[] 或 undefined，重复 q 数组交给 schema 拒绝，不能强制断言为 string。
- 第一轮 Review 后再让 TaskDraft 接收初始关键词，保持首屏列表与输入框一致；URL 导航导致 props 更新时需另行考虑 useState 只初始化一次，不能盲目认为会自动同步。
- 暂不将输入修改同步 URL 或浏览器前进后退验收混入首轮，不宣称完整可分享搜索已交付。保留 loading/error 边界和现有客户端搜索保护。
- 本轮仅核对工程与本地 Next.js 指南、记录任务，业务代码尚未代改，未运行验收。

### 2026-10-30 — URL 参数服务端部分 Review

- 学习者已 await searchParams，复用 TaskSearchQuerySchema.safeParse；经提示将 parsed.q 修正为 parsed.data.q，并将参数失败从 throw 改为返回页面提示。
- 当前直接 safeParse(params) 可行：schema 对 q 提供默认值并 trim，其他 URL 参数按默认对象规则剔除；重复 q 的数组及超长字符串被拒绝。合法参数用于 listTasks(parsed.data.q)，无参数 getData 包装已删除。
- 页面 ESLint 与项目 TypeScript 检查通过。只读 HTTP 验证缺省、空串、空格、Vue、100 字符均显示任务页面，101 字符及重复 q 显示参数错误；这些页面响应为 200，不与 API 校验失败的 400 混淆。
- 本轮未创建筛选测试任务，没有单独核对有匹配/无匹配记录的精确集合；后续联同输入初值做浏览器验收。不声称已验证 URL 导航与客户端状态同步。
- 下一步：页面传递校验后的 initialKeyword，TaskDraft 接收 string 并初始化 keyword；否则列表已按 URL 筛选，但输入框和数量文案仍按空查询显示。仅布置该步骤，未代改业务代码。

### 2026-10-30 — URL 关键词初始化 Review 与浏览器验证

- 学习者将 parsed.data.q 作为 initialKeyword 传入 TaskDraft，组件解构 string 类型 prop，并通过 useState(initialKeyword) 初始化 keyword；相关 ESLint 与项目 TypeScript 检查通过。
- 使用专用 Vue/React 标题任务验证：打开 /tasks?q=Vue 后输入框为 Vue，显示“匹配”，只展示 Vue 测试项而不展示 React 测试项；清空后显示全量列表与“共”，可以继续操作。
- 已复现当前阶段限制：清空只改变组件状态，地址仍是 ?q=Vue，刷新恢复 Vue 输入和匹配列表。并非筛选出错，下一步需要设计输入/查询条件与 URL 同步，尚未实现。
- 截图 artifacts/task-url-keyword-review.png 为临时任务的筛选状态；两条测试任务已按创建返回的专用 ID 删除，不操作其他任务 ID。本轮未改业务代码。
- 首次进入/刷新初始化验证通过；同一路由客户端导航时 props 变化后的状态同步，以及浏览器前进后退，尚未验收，不等同于完整 URL 搜索交付。

### 2026-10-30 — 搜索与 URL 同步 Review

- 学习者在 Effect 的 load 内、getTasks 前添加 URL 对象与 replaceState：非空 query 设置 q，空 query 删除 q，保留其他参数与 hash。与原先建议的事件分支位置不同，但可实现防抖后、发请求时同步地址；本轮未代改。
- 相关 ESLint 与项目 TypeScript 检查通过。浏览器从 /tasks?q=Vue&view=list#tasks 开始，输入带空格的 React 后 URL 规范化为 q=React，显示实际匹配项；刷新后输入为 React、结果仍一致。
- 点击清空后 URL 删除 q，仍保留 view=list 和 #tasks，展示全部任务；刷新后保持空输入与全量列表。浏览器未见错误日志，截图 artifacts/task-url-sync-review.png。本轮未执行数据库写入。
- 已完成首次打开、搜索与清空后的刷新一致性。地址在防抖后更新，等待期间立即刷新仍可能使用旧 URL；此语义需与即时地址同步区分。
- replaceState 不增加每次搜索的历史条目；浏览器前进后退、同路径客户端导航产生新 props 后的 useState 同步，尚未完成验收，不将本轮当作全部导航场景通过。

### 2026-10-30 — 客户端导航保留旧状态：已复现，待分析修复

- 下一项聚焦导航与组件身份，未跳到 AI 阶段。已核对本地导航与 useRouter 指南，当前 Cache Components 会涉及状态保留，不能把 Link 导航等同整页刷新。
- 浏览器实测：首次打开 /tasks?q=React，输入 React 且显示匹配项；点击顶部 Link“任务工作区”后 URL 已变为 /tasks，但输入仍为 React，文案仍为“匹配”。截图 artifacts/task-navigation-state-issue.png。
- 相关代码将 taskList/initialKeyword 仅用于 useState 初始值，后续 props 变化不自动覆盖本地状态。需要区分用户编辑、History API 只更新地址、真实 RSC 导航与组件重新挂载，不能只以刷新通过判断完整导航正确。
- 本轮布置学习者复现场景并解释 useState 初始化与状态保留，再讨论修复方案；尚未代改业务代码，也未声称 key 或 props 同步已解决全部情况。
- 后续修复需同时覆盖直接带 q 进入后导航、空 URL 进入后客户端搜索再导航，以及前进后退；避免只按初始 q 加 key 而遗漏客户端已改变 URL 的路径。

### 2026-10-30 — URL 驱动搜索与导航同步：导师实现（后续已按要求撤回重构）

- 学习者明确授权修改。TaskDraft 通过 useSearchParams 读取 URL 的 q；搜索输入作为 draft，防抖后只负责 replaceState，列表 Effect 只根据 URL 查询条件和显式重查版本取数，避免查询 Effect 反写旧地址。
- 旧草稿在 q 变化时作有条件的状态调整并丢弃，防止后退到相同关键词时复活未提交输入。该调整采用 React 文档中的受条件保护的渲染期状态调整，不在 Effect 内同步 setState，也不使用定时器规避 lint。
- 列表结果记录 query、reloadKey 和服务端数组来源；只展示与当前条件相符的结果，新的服务端 props 可以直接作为首屏数据。加载状态由草稿是否待提交、当前结果是否就绪推导，保留 AbortController/ignore 取消与过期保护。
- reloadKey 现在仅用于重试和写操作后的重查；状态更新采用服务端返回任务替换对应行，并更新结果版本。保留新增表单草稿、写锁和错误展示。非法 URL 查询显示参数提示，不提供无效重试按钮。
- 浏览器验证：直接带 React 进入再点击 /tasks、从空 URL 搜索后再点击 /tasks，输入和列表均按新 URL 更新；首页往返、后退与前进恢复相应关键词/列表；防抖未提交时导航、再后退，不会让旧输入回写地址。
- 浏览器写操作回归：在 React 筛选下新增唯一 Vue 测试任务，新项未混入 React 结果；搜索到新任务、标记完成、刷新仍完成、删除后重新查询、清空恢复原列表均成功。只操作测试任务返回的专用 ID，测试记录已清理，未更新或删除原任务。
- 特殊字符与其他参数验证：Vue & Agent? 正确编码；view=list 和 #tasks 保留；101 字符参数错误后可清空恢复。真实页面网络故障、强制请求乱序注入及生产构建本轮未执行，不宣称覆盖。
- 本轮实现归属为导师直接完成；先前学习者提出监听 URL 的方向正确。后续讲解聚焦草稿与已提交查询、为什么防抖写 URL 与读取列表不能互相回写，不追加基础 JSX 练习。
- 最终 npm run lint、TypeScript 检查、请求层查询编码/校验/取消测试均通过；最终导航复验无浏览器错误日志，截图 artifacts/task-url-driven-acceptance.png。生产构建未运行。

### 2026-10-30 — 按学习者要求缩小为 URL 监听改动

- 学习者指出前轮修改过多，明确要求仅监听地址变化。导师撤回 TaskQueryResult、draft、结果来源标记、推导加载状态及状态更新版本重构，恢复学习者原有 tasks/keyword/isLoading/loadError/reloadKey、搜索与增删改逻辑。
- 在原流程上新增 useSearchParams 获取规范化 q，一个 Effect 在外部 q 变化时同步 keyword、清理读取错误并触发原查询流程。lastUrlKeyword ref 区分程序自身 replaceState 和外部导航，避免自身写 URL 后重复查询。
- 保留原 300ms 防抖、AbortController/ignore、首屏跳过重复 GET、写锁和按 ID 更新状态；不额外引入查询状态模型或更改项目 lint 规则。
- 浏览器复验通过：带 React 直接进入后导航到 /tasks、空条件搜索 Vue 后导航到 /tasks、后退恢复 Vue、前进恢复全量，输入框与列表对应 URL。此次未执行数据库写入，不沿用前版写操作回归作为本版实测。
- 该改动聚焦 q 变化，不处理同一 q 下 router.refresh 后新 props 的额外同步，不声明为所有导航及服务器状态刷新场景的通用方案。

### 2026-10-30 — 任务详情页（进行中）

- 目标：实现 /tasks/[id]，理解路径参数 params、服务端直接查询数据库，以及资源不存在时的 notFound() 边界。
- 已核对当前安装版本的 page 与 notFound 文档：params 是 Promise；notFound() 会终止当前路由段的渲染，不应当作普通数据库异常捕获。
- 下一项独立实践：在 src/lib/server/tasks.ts 添加 getTaskById(id)，按 ID 查询并返回 Task 或 undefined；不返回 HTTP Response，不把查询异常转换为“任务不存在”。
- 后续：接入详情页，校验 UUID 后查询；不存在走 404，数据库故障走 error.tsx。基础展示和列表链接可由导师补齐。
- 当前状态：已讲解并布置，详情查询、页面及运行验收均未完成。

## 每周验收

- 第 1 周验收日期：2026-10-25。
- 方式：独立完成小任务、解释关键代码、定位一个问题，并提供运行或检查证据。
- 验收内容随当周实际学习记录确定，不以抄写代码或完成打勾替代理解。
- 结果：待验收。

## 后续每日记录模板

### Day N — YYYY-MM-DD

- 状态：待开始 / 进行中 / 已完成 / 已验收。
- 目标与必要知识：
- 理论任务：
- 实践任务与完成情况：
- 验证步骤与实际结果：
- 问题、原因、解决过程：
- 代码 Review 意见与修正结果：
- 技术复盘与可用于面试的经验：
- 次日巩固内容：

### 2026-10-30 — 任务详情页代码 Review

- 学习者已修正 safeParse 成功数据读取为 ID.data，并在解构前判断任务是否存在，详情页核心逻辑 Review 通过。
- 导师补充列表任务名称 Link 和详情段 not-found.tsx，提供返回任务列表入口。
- TypeScript 与 ESLint 检查通过；真实任务、非法 UUID、合法但不存在 UUID 三种运行场景待学习者验收。

### 2026-10-30 — 详情页动态元信息

- 学习者已用 generateMetadata 替换固定 metadata，按 UUID 查询任务生成 title 和 description，并处理非法 ID、任务不存在两种情况。
- 代码 Review、TypeScript、ESLint 通过；浏览器标签实际展示待确认。
- 待巩固：generateMetadata 与页面都会调用 getTaskById，Drizzle 查询不会自动获得 fetch 的请求去重；下一步学习 React cache 在一次服务端渲染中共享查询结果。

### 2026-11-02 — Server Actions 与详情页修改标题（待实践）

- 当前核对：getTaskById 已用 React cache 包装，临时查询日志已移除；学习者此前观察同次渲染打印一次，并正确解释缓存不跨请求。详情页三类地址运行结果仍未明确确认。
- 今日目标：在第一阶段全栈基础范围内，学习 Server Action 与 Route Handler 的边界；用详情页修改标题作小型实践，保留列表现有 PATCH 流程。
- 理论：use server 标记可通过网络调用的服务端函数；与 server-only 防止客户端导入不同。Action 仍需服务端参数校验和权限检查，不能信任隐藏字段。
- 实践分步：先理解调用链，再独立实现参数校验与数据库更新；导师补基础表单，接入提交状态、错误反馈和刷新后验收。尚未开始修改业务代码。
- 时间安排：旧功能核对 10 分钟、理论 15 分钟、实现与 Review 60 分钟、运行验收 20 分钟、Vue3/React 原理复盘 15 分钟。
- 今日复盘：Vue watch 与 React Effect 的依赖追踪及清理；以项目 URL 搜索为例。周验收仍待独立实现及讲解证据，不倒填通过。

### 2026-11-02 — 标题修改表单接入 useActionState

- 学习者已实现 Action 的 Zod 校验、按 ID 更新、任务不存在及数据库异常处理、成功后 revalidatePath，并调整 prevState/formData 参数。
- 导师新增 TaskTitleForm 客户端组件，接收任务 ID/标题，使用 useActionState 处理结果与 pending，提交期间保留字段提交并限制编辑，重新输入后隐藏旧反馈。移除详情页临时 submitTitle 包装。
- 详情页及数据库查询仍在服务端，表单只通过 Server Action 更新。React cache 包装保持不变。
- TypeScript 与 ESLint 通过；本轮未执行浏览器及数据库写入测试。待验证：成功反馈及标题刷新、纯空格校验、刷新持久化。列表本地状态同步仍未处理，不宣称已完成。

### 2026-11-02 — 标题保存验收与列表同步练习

- 学习者反馈当前保存流程无问题；已澄清带首尾空格的有效标题经 trim 后正常保存。纯空格失败、数据库异常等场景未取得单独运行证据，不标记全面通过。
- 已讲解 revalidatePath 在 Action 中更新当前受影响页面的数据，不等同于路由跳转或浏览器整页刷新。
- 下一项实践：观察修改详情标题后返回列表的显示，区分服务端路径数据刷新与 TaskDraft useState 首次初始化的客户端副本；先复现和定位，再做最小同步修改。
- 列表同步尚未实现或验收。

### 2026-11-02 — 路由与渲染知识回顾

- 已整理 [知识回顾](./KNOWLEDGE_REVIEW.md)：CSR/SSR/SSG 与 SPA/MPA 的维度区分、浏览器解析过程、Next.js 客户端导航、组件状态保留、特殊文件约定、Action 表单数据流与缓存刷新。
- 文档包含 Vue 对比、当前项目实例和自测问题，后续复习从此入口继续。
- 本次仅整理文档；列表旧标题的同步问题仍待修正与运行验收，不标记已解决。

### 2026-11-02 — 知识库长期规划

- KNOWLEDGE_REVIEW.md 调整为总目录，原文保留至 docs/knowledge/01-web-rendering-routing-and-next-basics.md。
- 新增主题规划、条目模板、版本与验收状态标记规则；按实际学习逐步补充，不改变学习阶段。
- 每日进度仍在本文件，知识库记录原理及复习题，架构文档记录整体设计。

### 2026-11-02 — 标题修改与列表刷新验收

- 已核对 Action 成功后调用详情路径与 /tasks 的 revalidatePath。
- 学习者运行反馈：详情改名保存后，点击顶部任务工作区返回，列表显示新标题。
- 学习者运行反馈：在 React 搜索结果进入详情，改为不包含 React 的标题后后退，搜索条件保留，任务退出匹配结果。
- 证据来源为学习者实际运行反馈；导师本轮未做浏览器自动化复验。无需为已通过场景额外加入客户端状态同步。
- 本小节功能验收收尾，接续数据流独立复述；不等同于整周独立验收通过。

### 2026-11-02 — 派生数据与编辑草稿

- 复习纠正：Vue ref(props.title) 与 ref(computedValue.value) 是独立初值，不自动跟随来源；React 普通派生表达式在组件重渲染时重新计算。学习者已能判断完成数量应由 tasks 推导。
- 导师补充标题表单取消修改按钮；hasChanges/canSave 直接计算，不新增状态；取消还原最新 title 并隐藏旧反馈，不提交请求。
- 空白或去除首尾空格后无变化时禁用保存，服务端 Zod 校验继续保留。此行为调整后，纯空格不会从正常按钮提交；服务端拦截仍需独立验证。
- 运行待验收：修改后可保存、取消还原且不发送请求、保存成功后再次编辑再取消恢复新标题。

- 派生数据练习验收：学习者反馈保存新标题后再编辑、取消，可恢复刚保存的新标题。导师已将机制及验证范围整理到 docs/knowledge/02-derived-data-and-editing-drafts.md 并登记总目录。

### 2026-11-03 — 服务端分页与查询契约（进行中）

- 接续已完成的标题修改与派生数据练习，仍在第一阶段全栈基础，不提前进入模型 API。
- 今日目标：理解服务端分页的数据流、page/pageSize/offset/total 契约，以及搜索条件与页码的关系。
- 安排：理论与契约 20 分钟，服务端查询独立实践及 Review 50 分钟，导师补 UI 与运行验收 35 分钟，JS/React/Vue3 复盘 15 分钟。
- 分步推进：先定义分页查询参数的 Zod 规则；再实现专用分页查询并接入列表与 GET 接口，保持现有 listTasks 合约直到明确迁移，不混改所有入口。
- 实践要求：查询参数来自 URL 字符串，页码需转换为正整数；每页先固定 5 条；搜索变化回到第一页，页码变化保留搜索条件；总数统计需使用相同筛选条件。
- 当前仅讲解及布置，尚未修改业务代码；后续按独立实现、导师接线与实际验收分别记录。

### 2026-11-03 — 分页查询与 GET 接口 Review

- 学习者完成分页参数、响应 Zod Schema、TaskPage 类型和 listTasksPage 查询，旧 listTasks 保持全量。分页与 count 使用相同搜索条件及稳定排序。
- Review 中纠正：分页调用缺 await、误将旧查询默认限制五条、GET 校验后漏传 page。类型检查不能发现可选参数漏传造成的逻辑错误。
- 本轮对 localhost:3000 GET 执行只读分页及非法参数复验，未写入数据库；具体返回结果见本轮工具输出。
- 待接入前端分页请求和初始页面数据、翻页与搜索页码联动；当前页面尚未完成分页，不作为完整功能验收。

### 2026-11-03 — 分页前后台接线与运行验收

- 学习者完成首屏 listTasksPage 接入与 getTasksPage；导师 Review 后修正 URL 编码及 GET 漏传页码，类型检查通过。
- 导师将 TaskDraft 接收参数改为 initialResult，保存完整分页结果、独立请求页码、派生总页数，补翻页按钮、搜索回到首页与 URL q/page 同步，保留防抖、取消与写锁。
- 浏览器实际验证：6 条唯一测试任务按 5+1 分页、下一页 URL、第二页刷新、搜索变化回第一页、删除第二页唯一任务自动回退、状态更新与返回全量列表；均成功。
- 测试数据使用 Page1103-053465 前缀，仅操作创建返回的 6 个专用 ID，已全部清理，未修改原有任务。截图 artifacts/task-pagination-acceptance.png 是清理后的页面。
- 已补知识条目 docs/knowledge/03-server-pagination-and-query-contracts.md。保留 replaceState 不新增每页历史项；直接超出总页数的首屏空页策略、并发增删、故障注入和生产构建未全面验收。
- 代码归属：查询/契约/请求方法由学习者提示后实现，分页 UI/客户端联动由导师实现；尚待学习者实际复验与数据流复述，不记整周独立验收通过。

### 2026-11-03 — redirect 越界页修正与验收

- 学习者完成页面层越界跳转，经 Review 修正分支位置、目标页码及 initialKeyword 类型，TypeScript 通过。
- 浏览器验证带 React & Vue 搜索词的 page=99 跳到 page=1，搜索词完整保留；正常 /tasks 无循环跳转。截图 artifacts/task-pagination-redirect.png，未写数据库。
- 已更新分页知识条目的边界策略和 redirect/revalidatePath 区别。

### 2026-11-03 — Promise.all 并行查询

- 学习者将分页记录查询与总数查询交给同一个 Promise.all，按输入顺序解构，保持筛选、排序与返回契约不变；代码 Review 和 TypeScript 检查通过。
- 本轮只读请求复验 GET 第一页，不执行数据库写入；不宣称压测或性能提升测量已完成。
- 待口头巩固：结果顺序不随完成顺序改变；任一拒绝导致整体拒绝，不会自动取消其他查询；并行不保证同一数据库快照。

### 2026-11-03 — 独立实现验收：任务状态筛选（待开始）

- Promise.all 口头复习：学习者正确解释结果按输入顺序排列；失败行为经提示纠正为整体拒绝，其他任务不自动取消。
- 验收目标：在现有搜索分页上增加可选 status=todo/done，缺省表示全部；列表查询和总数统计复用相同组合条件，切换筛选回第一页，分页保留筛选。
- 分步实施：先独立修改 TaskListQuerySchema 和 listTasksPage 的筛选条件，再 Review；后续统一接入页面、GET、请求方法与基础 UI。暂不计验收通过。

### 2026-11-03 — 状态筛选前后台接线与验收

- 学习者提示后补齐 optional 状态校验、and 组合条件、GET/page 参数传递、越界重定向保留状态与 getTasksPage 可选第四参数；查询/计数复用条件，类型检查通过。
- 导师补初始状态 prop、下拉框、q/page/status URL 同步、切换回首页；筛选中状态更新改用重查，同步成员、total 及页码，保留防抖取消与写锁。
- 浏览器实测：todo 第二页首屏、切 done 回首页、todo 第二页唯一任务改 done 后退出并回退、搜索和状态组合、越界跳转保留状态、顶部返回全部均通过；类型与 lint 通过。
- 专用前缀 Status1103-311411 的 7 条测试记录已按创建返回 ID 清理，原任务未修改。截图 artifacts/task-status-filter-acceptance.png 是清理后的页面。
- 已更新分页知识条目；实现归属区分为提示后完成与导师补齐，尚待学习者复验与口头解释，不记整周独立验收通过。

### 2026-11-03 — 下一主题：登录会话与任务权限（理论开始）

- 现有工程核对：没有用户表、任务归属字段或认证依赖，当前任务是共享数据；查询、PATCH/DELETE 与标题 Action 尚无用户权限隔离。
- 阅读当前安装 Next.js 认证指南，先区分 Authentication、Session Management、Authorization；具体库选型、用户表迁移和登录接入尚未开始，不自行实现密码加密或伪造会话。
- 后续目标：从可信服务端会话取得用户 ID，所有任务读取/修改按归属限制；前端隐藏按钮不能替代服务端校验。先讲解边界再分步设计，尚不安装依赖或修改数据表。

### 2026-11-03 — 认证库选型：Better Auth（待安装）

- 核对已安装 Next.js 认证指南及 cacheComponents 认证边界，并查阅 Better Auth 官方安装、Next.js 集成、Drizzle adapter 文档。
- 接入方向：Better Auth + Drizzle adapter + 现有 PostgreSQL，采用邮箱密码及数据库会话逐步学习。认证库管理会话，不替代任务归属校验。
- 下一步由学习者安装 better-auth 与 @better-auth/drizzle-adapter；安装后必须核对实际版本和导出，再写配置，避免官方页面新旧导入示例差异。
- 业务代码、数据表和会话尚未接入。相关来源：https://better-auth.com/docs/installation 、https://better-auth.com/docs/adapters/drizzle 、https://better-auth.com/docs/integrations/next 。

### 2026-11-03 — Better Auth 配置 Review

- 已核对 better-auth 与 @better-auth/drizzle-adapter 均为 1.7.15，现有 Drizzle 0.45.4 在适配器 peer 范围内。
- 仅检查环境变量是否存在，未输出密钥；学习者创建 src/lib/auth.ts，开启邮箱密码，复用 pg Drizzle 连接，类型检查通过。
- 下一步用匹配版本 CLI generate 输出独立 auth-schema.ts，先 Review 再纳入 Drizzle 迁移；不得覆盖现有任务表定义，不直接执行 migrate/push。
- CLI 配置加载时的 server-only 与 .env.local 兼容尚未实际验证，如失败需针对错误调整，不移除业务服务端边界保护。

### 2026-11-03 — 认证 CLI 与 server-only 边界排错

- 实际错误：独立 auth CLI 加载 src/lib/auth.ts 时无法解析 server-only；不是数据库连接或查询问题。保留运行配置与 db 模块的 server-only 保护。
- 导师新增 CLI 专用 auth-schema.config.ts，显式读取 .env.local（不输出密钥），使用 generate --adapter drizzle --dialect postgresql，无需导入 db。
- src/lib/auth-options.ts 共享影响表结构的认证选项，运行配置与生成配置都复用，避免双份开关漂移；这些文件名均为自定义组织。
- 使用已下载的 auth 1.7.15 CLI 成功生成 src/lib/db/auth-schema.ts，包含 user/session/account/verification 及关联，TypeScript 与 ESLint 通过。CLI 的模块类型警告不影响此次生成，未为此改 package.json 模块模式。
- 尚未纳入 drizzle.config.ts、尚未生成迁移 SQL，也未执行数据库迁移，登录接口仍未接入。
- 可复用命令：npx.cmd auth@1.7.15 generate --config ./auth-schema.config.ts --adapter drizzle --dialect postgresql --output ./src/lib/db/auth-schema.ts 。重新生成前先检查已有文件差异。

### 2026-11-03 — 认证表迁移 SQL Review

- 学习者将 drizzle.config.ts schema 改为任务表与认证表路径数组，并生成 0002_add_auth_tables.sql。
- 导师检查：新增 account/session/user/verification 四表、两个关联 user 的级联删除外键、邮箱与 token 唯一约束和相关索引；没有 DROP 或修改现有 tasks 表的语句。
- 下一步学习者执行 drizzle-kit migrate，随后检查实际数据库表及 __drizzle_migrations。目前只完成文件 Review，不提前标记数据库已应用。
- 运行认证仍需向 adapter 显式传入认证 schema（现有 db 未注册 schema），以及挂载认证 Route Handler；这两项尚未接入。

### 2026-11-03 — 认证表迁移实际验收

- 学习者执行 migrate 后，导师通过 pg 只读查询确认 public 下 account/session/user/verification 四表及原 tasks 表存在。
- drizzle.__drizzle_migrations 共 3 条，最新 created_at 与 0002_add_auth_tables 的 journal 时间一致。此次未查询用户资料、凭证或会话内容。
- 下一步在运行时 drizzleAdapter 传入 auth-schema 模块，明确表映射，再接认证路由。

### 2026-11-03 — 注册、登录、退出与会话页面验收

- 导师新增 auth-client.ts、AuthPanel.tsx、/login 页面及导航入口，使用 Better Auth 客户端 API 与 useSession，不自己保存 Cookie/token 或密码，不把认证当作业务权限。
- TypeScript、ESLint 通过；浏览器用专用本地账号验证注册自动登录、刷新保持会话、退出、错误密码提示、正确密码重新登录。
- 数据库只统计专用测试用户的账号/会话数量，未读取或输出凭证。测试后按用户 ID 与专用邮箱共同限定清理用户，关联账号/会话数量均为零，未改原任务。
- 清空表单后的截图 artifacts/auth-login-acceptance.png；知识条目 docs/knowledge/04-authentication-sessions-and-authorization.md 已加入目录。
- 尚未实现任务归属或业务 API/Action 的用户授权；邮箱验证、找回密码和生产部署未验收。基础页面为导师实现，后续学习者需实际注册及解释数据流。

### 2026-11-03 — 服务端会话与 GET 登录检查

- 学习者实现 getCurrentUser：headers 传入 Better Auth getSession，有会话返回 user，无会话返回 null，异常向上传播；类型检查通过。
- GET 在 try 内调用该函数，未登录返回 401。导师用不带 Cookie 的只读请求实测返回 401 与请先登录，未写数据库。
- 待学习者在浏览器实际登录后验证 GET 返回 200，再退出验证 401。任务页面服务端直接查询、POST/PATCH/DELETE 与标题 Action 尚未补齐认证，任务归属未实现；不称为完整访问保护。

- GET 会话验收补充：学习者反馈同浏览器登录后返回正常分页数据，退出后返回 401；记为学习者运行反馈通过。下一步为直接访问数据库的任务页面补登录检查，不能依赖 API 的认证间接保护页面。

### 2026-11-03 — 任务列表页登录保护

- 学习者授权导师补基础检查；tasks/page.tsx 查询前调用 getCurrentUser，无用户 redirect 到 /login，会话查询异常不吞掉。
- TypeScript、ESLint 通过，浏览器无会话直接访问 /tasks 实际跳转 /login；截图 artifacts/tasks-login-guard.png。未新建账号或修改任务。
- 本轮未重新验证带有效会话的页面访问。详情页及其 metadata、POST/PATCH/DELETE、标题 Action 和任务归属仍待保护。

### 2026-11-03 — 学习收尾：withAuth、高阶函数与闭包

- 学习者在 src/lib/server/api-auth.ts 实现 withAuth，经指导补齐 Handler/User 类型、返回请求处理函数，并向业务回调传 request/user。
- 已用实际代码和分步演示解释：withAuth(fn) 在模块加载时创建并返回函数，不立即查询会话；Next.js 收到请求后调用导出的 GET(request)，内层才读取用户并调用 fn(request,user)。
- 学习者先误判包装阶段会查询用户，经区分创建/执行后理解；能解释内层引用外层 fn 构成闭包，request 则是每次请求传入的新参数。后续仍需独立迁移验证。
- 当前 GET 仍使用原有 getCurrentUser 检查，尚未接入 withAuth；包装器尚未补统一异常处理及动态路由 context 支持，不称为通用封装完成。
- 下次从 GET 接入 withAuth 和错误边界继续，再分步补详情/metadata、写接口、Action 认证及任务归属；不提前标记完整权限隔离。
- 学习者明确今日结束，停止新增开发任务。

- 应学习者要求，闭包已独立归档至 docs/knowledge/05-javascript-closures.md，并加入知识库目录；涵盖 withAuth 捕获 fn、request 来源、创建与调用时机、独立环境、易错点和面试自测。与认证条目交叉链接，记录提示后理解与尚待独立验收的边界。

### 2026-11-04 — 认证包装器接入与异常边界（进行中）

- 当前核对：withAuth 已有类型、会话验证和业务函数传参；GET 仍手写 getCurrentUser，尚未接入包装器。
- 今日计划：理论与昨日闭包复习 15 分钟；包装器异常处理及 GET 接入 40 分钟；认证入口逐步补齐及运行验收 50 分钟；知识复盘 15 分钟。任务归属迁移视完成情况另行分步安排，不提前标记数据隔离。
- 第一项独立实践：withAuth 内统一 try/catch 覆盖会话查询和业务处理，返回稳定 500；执行异步回调时使用 return await fn(request,user)，确保当前 catch 捕获其拒绝。未登录分支保留 401。
- 后续迁移 GET 保留参数校验、分页查询与响应契约，不在业务回调重复查询会话。当前未修改业务代码。

### 2026-11-04 — withAuth 与 GET 接入 Review

- 学习者在包装器中用 try/catch 覆盖会话查询和业务执行，使用 return await fn 捕获异步拒绝，失败返回稳定 500。
- 学习者将 GET 改为 withAuth 回调，删除重复会话检查与 catch，保留查询参数校验及分页返回；代码 Review、TypeScript、ESLint 通过。
- 导师不带 Cookie 只读实测 /api/tasks 和 page=0 均返回 401，证明先认证再进入业务回调。
- 本轮带有效会话的 200 与非法参数 400 待学习者验证；未实际注入异常，不宣称 500 路径运行验收。POST 与动态 ID 接口尚未接包装器，任务归属未完成。

- GET 带会话验收：学习者反馈登录后正常查询返回 200、page=0 返回 400，认证优先与参数校验分工通过学习者运行反馈验证。下一步迁移 POST，保留 request.json 解析失败的 400，数据库异常交包装器 500。

### 2026-11-04 — POST 接入 withAuth Review

- 学习者将 POST 改为包装器回调，保留 JSON 解析错误与 Zod 失败的 400，移除数据库外层 catch，成功保持 201 { task }。
- 代码 Review、TypeScript、ESLint 通过；导师无 Cookie 发送非法 JSON 实测 401，认证先于请求体解析且未写入数据。
- 登录状态下的非法 JSON/纯空格 400，以及有效新增 201 本轮尚未复验，继续区分静态检查和运行验收。

- POST 登录态错误输入验收：学习者反馈非法 JSON 和纯空格标题均按预期返回 400，未触发新增。下一项为动态 ID 路由包装器的 context 透传。

### 2026-11-04 — 动态路由 context 与 DELETE Review

- 学习者将 Handler/withAuth 改为泛型 Context，返回函数接收 Next.js context 并作为第三参数传给业务回调；GET/POST 类型兼容。
- DELETE 已接包装器，保留 UUID 校验、按 ID where、404 与无响应体 204，移除数据库 catch；TypeScript、ESLint 通过。
- 导师无 Cookie 对 not-a-uuid 发 DELETE 返回 401，无写入；此项未进入业务回调，不能作为 params 透传及实际删除的运行证明。后续登录态需验证 400/404/204。PATCH 尚未接入。

### 2026-11-04 — PATCH 迁移及认证接口统一运行验收

- 学习者授权导师补 PATCH 重复接线：改为 withAuth，转交 context.params，保留 JSON/UUID/状态校验、404 和 200 { task }，where 使用校验后的 result.data。类型与 lint 通过。
- 无 Cookie PATCH 实测 401。随后临时本地账号执行 13 项认证态请求，验证 POST 201、错误 JSON/空白标题/非法状态/UUID 400、PATCH 200 返回正确 ID/状态、DELETE 204 无正文及后续 404，动态参数透传生效。
- 仅操作测试时创建并返回 ID 的任务；临时账号退出后按专用 ID/邮箱清理，账号与会话级联删除，任务清理已确认，未改原有任务；不输出凭证。
- 已更新认证及闭包知识条目。GET/POST/DELETE 为学习者提示后接入，PATCH 为导师实现；500 故障路径未注入验证。详情与 metadata、标题 Action、任务归属仍待完成。

### 2026-11-04 — 导师补页面、metadata 与标题 Action 认证

- 学习者明确要求重复简单接线由导师直接完成。标题 Action 在原 try 内先查询会话，无用户返回失败状态；详情正文和 generateMetadata 共用 getVisibleTask，先登录检查再查任务。
- 实际登录验收发现会话签名校验触发当前版本 Blocking Route 提示；查阅本地 authentication-with-cache-components 指南后，详情页设置 instant=false，明确允许请求期等待。不改全局 cacheComponents，不缓存用户身份。
- 浏览器临时账号创建专用任务，登录态详情正文/动态标题及 Action 保存成功；另一页面退出后，在旧详情表单再次保存，提示请先登录。pg 只读确认标题未被未登录提交修改；刷新详情跳转 /login。
- TypeScript、ESLint 通过。临时任务按创建返回 ID 清理、临时用户按唯一测试邮箱清理；未修改原有数据。截图 artifacts/task-action-login-guard.png 是被拒绝的临时详情提交，记录已清理。
- 认证知识条目已更新；本轮为导师实现，不记独立实践。下一步设计 tasks 用户归属及历史数据迁移，再按用户隔离查询和写入；当前只有登录检查，尚无跨用户授权。

### 2026-11-04 — 任务归属设计（进行中）

- 实际只读核对：当前 tasks 为 0 条，user 为 1 条，仅统计数量，不输出个人资料。认证表 user.id 使用 text，任务主键 UUID 不决定归属字段类型。
- 设计：tasks.userId 使用 text 外键关联 user.id，新增任务归属来自可信会话，列表/计数/详情/写操作均需限制归属；API 响应不必暴露所有者字段。
- 因当前任务表为空，可以直接规划 NOT NULL 字段，无需给历史任务猜测归属；其他环境如有旧数据，应另做回填迁移。默认外键删除行为保留，不启用自动删除任务的 cascade。
- 下一项独立实践：修改任务 schema 并生成 add_task_owner SQL，先 Review，再协同修改写入与读取并应用迁移；目前不标记权限隔离完成。

### 2026-11-04 — 归属字段与新增入口接入

- 学习者已添加 userId text NOT NULL 外键并生成 0003_add_task_owner.sql；Review 确认只新增列与关联 user.id 的外键，无删除语句。
- 原 POST 类型检查提示缺少必填 userId；导师补重复接线：回调接收已验证 user，插入使用 userId:user.id，不读取前端归属字段。修改后 TypeScript 通过。
- 本轮未执行 migrate。列表、计数、详情及修改/删除仍需按用户限制，不称为数据隔离完成。

### 2026-11-04 — 任务归属迁移实际验收

- 学习者提供 migrate 启动日志后，导师直接只读核对实际数据库：tasks.user_id 为 text NOT NULL，外键关联 user.id 存在；迁移记录共 4 条，最新时间与 0003_add_task_owner journal 一致，确认已应用。
- 不以驱动启动日志推断成功。下一步 listTasksPage 使用必传服务端 userId 限制列表与 count，所有调用入口同步传可信会话用户；详情及写入归属限制待接。

### 2026-11-04 — 分页列表归属隔离 Review 与运行验证

- 学习者修正调用顺序：任务列表 page 与 GET 均以可信 user.id 作为 listTasksPage 第一参数；列表和 count 共用用户条件，TypeScript 通过。
- 导师使用两个临时账号和各一条临时任务完成 7 项实际检查：各自列表和 total 只含自己的任务、搜索另一用户专用标题返回 0、前端伪造创建 userId 与查询 userId 均不改变服务端身份归属、无会话仍为 401。
- 测试记录、两个账号及会话已清理，未改原数据；本轮证明 API 列表及总数隔离，不宣称详情、PATCH/DELETE 或标题 Action 已限制归属。
- 下一步 getTaskById 增加必传 userId 并与任务 ID 组合，详情正文和 metadata 统一传可信身份；React cache 参数须同时包含 userId 和 taskId。

### 2026-11-05 — 详情与写操作归属限制

- 已核对学习者完成 getTaskById(userId,id) 及 getVisibleTask 传 user.id，正文和 metadata 共用归属查询。
- 导师补 PATCH、DELETE、标题 Action 同一条 SQL 中的任务 ID + 会话 user.id 条件，匹配不到沿用 404/失败状态；不接受客户端所有者。TypeScript、ESLint 通过。
- 首次运行验证因开发服务未启动失败，测试未遗留数据；启动 npm dev 后双临时账号 7 项实测通过：他人 PATCH/DELETE 404，数据保持原值；他人详情为不存在且响应未包含任务标题；所有者详情可见、PATCH 200、DELETE 204 空正文。临时账号和任务已全部清理。
- 标题 Action 的跨用户拒绝本轮仅代码检查，尚未运行验收；先前退出登录后拒绝不等同于跨用户验证。旧全量 listTasks 无调用但仍待清理。

### 2026-11-05 — Promise API 与错误行为回顾

- 应学习者要求新增知识条目 docs/knowledge/06-javascript-promises.md，涵盖四种组合方法、状态、静态/实例方法、async/await、取消及事务区别，澄清标准 Promise 无 once。
- 本地基础示例验证 all/allSettled/race/any、业务失败值与 rejected、catch 恢复及 finally 透传/覆盖；不将示例检查记为学习者独立掌握。
- 已纠正事务讲解歧义：同一 PostgreSQL 事务的 SQL 错误与被吞掉的 JavaScript 业务错误不同；Promise.all 不提供数据库回滚。

### 2026-11-06 — 第一次接入模型回复（进行中）

- 当前起点是聊天工作区。发送接口校验登录和会话归属，将用户消息写入数据库，再返回 `201 { message }`。代码中尚无模型调用。
- 今日目标是跑通一轮非流式回复。先梳理发送链路与服务端边界，再由学习者实现第一版模型调用，最后检查正常回复和模型调用失败两种情况。
- 第一项练习是找到发送消息的 POST 处理函数，确认模型调用前应从哪里获取历史消息，以及如何避免把本轮用户消息重复传给模型。
- 复盘题是模型调用失败时，用户消息和助手消息各是什么状态，前端应该显示什么。实现和运行验收待完成。

### 流式对话验收与 Tool Calling

- 实际接入采用 Vercel AI SDK 和火山方舟。学习者反馈多轮历史、完整回复刷新后保留、手动停止后半截回复不入库均通过。
- 开始 Tool Calling。第一个练习是注册只读的北京时间工具，观察模型提出工具调用、服务端执行、模型根据返回值回答的过程。工具实现和运行验收待完成。
- 周五存档。已确认工具的使用边界：登录校验、查历史和落库由后端按固定流程执行，是否查询时间由模型根据用户问题决定。
- 下次从会话消息 POST 的 `streamText` 开始，注册 `getBeijingTime`。用「现在北京时间几点？请调用工具查询」和「React 的 useState 有什么用？」做对照，先在服务端确认工具执行，再让模型使用工具结果生成最终回复。

### 2026-11-09 — 第一次工具调用与结果回传

- 学习者实现 `getBeijingTime`，终端确认执行并返回时间。首次页面只有思考内容，原因是 `streamText` 默认只执行一个模型步骤。
- 导师补上 `stopWhen: stepCountIs(2)`，学习者确认页面能够显示最终回答。步数限制的是模型调用次数，同一步可以请求多个工具。
- 下一步观察浏览器收到的工具事件，以及 `useChat` 如何把它们归入助手消息的 `parts`，再渲染工具结果。
- 学习者在浏览器确认 `tool-input-available` 和 `tool-output-available` 的 `toolCallId` 一致，并验收了查询北京时间卡片。卡片 JSX 由导师补齐。
- 下一项练习是为工具声明带参数的 Zod schema，在 Network 中核对模型生成的参数和服务端返回值。
- 学习者反馈 `convertMinutes` 参数与结果验收通过。方舟要求工具参数的 JSON Schema 顶层为对象，`minutes` 是对象里的数字字段。
- 下一项练习是串行调用工具，观察第二次调用如何使用第一次工具的输出，并为最终回答预留一个模型步骤。
- 学习者确认工具执行失败的 Network 验收通过。合法的 `{ minutes: 135 }` 进入 `execute` 后触发临时异常，通过同一个 `toolCallId` 对照调用输入和失败事件。验收后移除模拟异常。

### 2026-11-10 — 工具轨迹持久化与恢复

- `messages.tool_calls` 通过迁移新增为非空 JSONB，默认空数组。助手回复结束后保存工具记录，历史 GET 一并返回。
- 前端将工具记录恢复为历史消息的 `parts`，经 `validateUIMessages` 校验后交给 `useChat`。学习者确认刷新后北京时间卡片和原工具结果正常恢复。
- 学习者独立实现 `listMyRecentConversations`。代码 Review 确认 `limit` 校验为 1–10 的整数，查询通过服务端会话的 `user.id` 限制归属，按创建时间和 ID 倒序，只返回标题和创建时间。本轮未复验跨账号运行结果。

### 2026-11-10 — Markdown 关键词检索

- 已在聊天 POST 接入闭包笔记检索。服务端按 Markdown 二级标题切分，将命中段落随本轮请求交给模型。
- 学习者确认同义问法和无关问题的对照验收通过。下一项练习是扩展到闭包和 Promise 两篇笔记，并记录命中的文件名和章节。
- 导师接入双文档检索，学习者确认复合问题能同时命中闭包和 Promise 笔记。下一步先验证方舟文本向量化调用，再用相似度给现有 Markdown 片段排序。
- 学习者成功调用方舟向量接口，并用余弦相似度比较问题「函数能看到哪些外层变量？」和两个候选段落。闭包第 1 节得分约 0.548，Promise 第 4 节约 0.265，闭包排在前面。该结果验收的是这组样本的排序。
- 下一步把实验里的向量调用整理成服务端函数，再将文档向量预先生成并复用，避免每次提问都重新计算文档向量。

### 2026-11-13 — 向量检索接入与相关性门槛

- 已生成两段资料的进程内索引缓存，共用构建中的 Promise，失败后允许重试。学习者完成 `searchKnowledge`，经 Review 修正 Promise.all 等待与数组解构，返回按余弦相似度降序排列的结果。
- 聊天 POST 已用向量检索替换关键词规则。学习者提供运行结果：闭包问题最高分约 0.548，Promise 问题约 0.640，无关晚饭问题约 0.142。
- 暂设 `minimumScore = 0.4`，仅向模型提供超过门槛的第一条资料。学习者反馈门槛分支验证通过，代码核对已接入。当前阈值只经过上述小样本验证。
