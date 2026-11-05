# 知识回顾总目录

Agent Workspace 长期知识库入口。按主题拆分，避免所有知识堆在一篇文档。规划不代表已经学习或掌握。

## 文档分工

| 文档 | 职责 |
| --- | --- |
| LEARNING.md | 每日任务、进度、Review、实际验收证据 |
| 本目录与 docs/knowledge | 可持续复习的知识、机制、易错点与自测 |
| ARCHITECTURE.md | 架构设计、技术分工与学习阶段映射 |

## 已有条目

- [06 · Promise 与常用 API](docs/knowledge/06-javascript-promises.md)：状态、all/allSettled/race/any、错误链、async/await、取消与事务的区别。

- [05 · JavaScript 闭包](docs/knowledge/05-javascript-closures.md)：词法作用域、函数创建与执行、withAuth 参数来源、独立调用环境及自测。

- [04 · 身份认证、会话与业务权限](docs/knowledge/04-authentication-sessions-and-authorization.md)：认证分工、数据库会话、文件职责、CLI 排错、注册登录验收和待实现的业务授权。

- [03 · 服务端分页与查询契约](docs/knowledge/03-server-pagination-and-query-contracts.md)：参数、响应、数据流、Review 问题和运行验收。

| 文档 | 内容 | 状态 |
| --- | --- | --- |
| [01 · Web 渲染、路由与 Next.js 基础](docs/knowledge/01-web-rendering-routing-and-next-basics.md) | 渲染方式、浏览器解析、路由、组件状态、文件约定、Action 与缓存入门 | 已整理；部分场景待运行验收 |

## 主题规划

补充条目：[02 · 派生数据与编辑草稿（React / Vue3）](docs/knowledge/02-derived-data-and-editing-drafts.md)。已讲解，取消修改场景获学习者运行反馈通过。

按实际学习逐步建文档，不提前填满目录。一类可以包含多篇文章。

| 分类 | 后续内容 | 学习阶段 |
| --- | --- | --- |
| Web 与浏览器 | HTTP、渲染、事件循环、网络与跨域 | 第一阶段及持续复习 |
| JavaScript / TypeScript | 闭包、异步、类型、运行时校验 | 第一阶段及持续复习 |
| React / Vue3 | 状态、响应式、生命周期、副作用与清理 | 第一阶段及每周复习 |
| Next.js | 路由、服务端边界、元信息、Action、缓存 | 第一阶段 |
| 数据库与接口 | PostgreSQL、Drizzle、迁移、约束与接口契约 | 第一阶段及持续实践 |
| LLM 应用 | 模型 API、流式输出、工具调用、AI SDK | 第二阶段 |
| RAG 与 Agent | Embedding、检索、工作流、执行与轨迹 | 第三阶段 |
| 工程化 | 测试、日志、部署、性能与排错 | 贯穿项目，第四阶段集中整理 |
| 工程案例与面试 | 问题证据、方案取舍、项目表达 | 每周提炼，第四阶段汇总 |

## 持续维护规则

1. 同一知识优先更新原条目，跨主题内容通过链接引用，避免多份内容不一致。
2. 新主题或过长章节独立成文，使用稳定编号与可读文件名，并登记到已有条目。
3. 记录更新日期、技术版本与依据。项目特有行为应核对实际代码。
4. 区分已讲解、代码已检查、已验证、独立验收通过；没有证据不提前标记完成。
5. 每周从已有条目抽取自测题，实际结果记入 LEARNING.md。
6. 导师在学习小节结束或问题解决后维护；不要求学习者重复抄写。
7. 01 号文章后续扩展时，将 Action、缓存等拆入专题，保留原位置的链接。

## 新条目模板

使用 [知识条目模板](docs/knowledge/TEMPLATE.md)。简单问题可以省略不适用章节。

## 维护记录

- 2026-11-02：建立总目录；原有总结完整保留到 01 号文章，后续按主题扩展。
