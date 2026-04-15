\# Architecture.md (工程架构文档)



\## 1. 宏观系统拓扑 (System Topology)

\* \*\*1.1 运行环境 (纯本地 / C/S 架构 / 边缘计算)\*\*

&#x20;   \* \*\*B/S 架构 (Browser/Server)\*\*：采用现代 Web 前后端分离理念，但物理仓库合并（Monorepo）。

&#x20;   \* \*\*边缘与无服务器计算 (Serverless \& Edge)\*\*：推荐将前端与 API 路由统一托管至 Vercel 平台。前端页面静态生成（SSG）或服务器端渲染（SSR）配合 CDN 分发，以满足 PRD 要求的“1秒内完成响应”。

&#x20;   \* \*\*云端托管数据库\*\*：数据库和 Auth 认证服务托管于 Supabase（基于 PostgreSQL），与 Vercel 配合实现低延迟的数据访问。



\## 2. 核心技术栈选型矩阵 (Tech Stack Matrix)

\* \*\*2.1 表现层 (UI Framework)\*\*

&#x20;   \* \*\*核心框架\*\*：Next.js (App Router, 基于 React 18+)。兼顾 SEO 与极速首屏加载。

&#x20;   \* \*\*样式引擎\*\*：Tailwind CSS。极度适合实现 PRD 中要求的“深邃黑”、“高阶灰”、“高级玻璃拟物 (Glassmorphism)”。

&#x20;   \* \*\*动画引擎\*\*：Framer Motion。处理“Hover 态轻微向上浮动”、“详情面板平滑滑出”、“底层背景压暗二次模糊”等核心微交互，确保心流连贯。

\* \*\*2.2 逻辑控制层 (State Management)\*\*

&#x20;   \* \*\*全局状态\*\*：Zustand。极简轻量，用于管理用户登录状态（Token）、当前选中的学院分类等。

&#x20;   \* \*\*表单处理\*\*：React Hook Form + Zod。用于处理“新用户注册与信息录入”的表单校验。

\* \*\*2.3 数据持久层 (Database / ORM)\*\*

&#x20;   \* \*\*数据库\*\*：PostgreSQL (由 Supabase 提供)。关系型数据库完美契合结构化的 `User` 和 `MicroMajor` 实体。

&#x20;   \* \*\*ORM 层\*\*：Prisma。提供强类型的数据库操作体验，根据 `Data\_Contract.md` 自动生成类型，杜绝单人开发的字段拼写低级错误。

&#x20;   \* \*\*本地缓存\*\*：LocalStorage/SessionStorage（存储 JWT Token 与 `cached\_colleges`）。

\* \*\*2.4 网络层 (Networking)\*\*

&#x20;   \* \*\*数据请求与缓存\*\*：TanStack Query (React Query) 或 SWR。内置缓存机制，完美实现 `GET /api/v1/colleges` 和列表接口的数据复用与秒开体验。

&#x20;   \* \*\*基础请求客户端\*\*：Axios 或 Native Fetch。



\## 3. 核心目录结构规范 (Directory Structure)

\* \*\*3.1 树状图展示 (限定 AI 创建文件的位置)\*\*

```text

/

├── prisma/                  # 数据库模型与迁移文件

│   └── schema.prisma        # Prisma 数据表结构定义 (对应 Data Contract)

├── src/

│   ├── app/                 # Next.js App Router 路由与页面层

│   │   ├── (auth)/          # 注册/登录相关页面

│   │   ├── api/v1/          # 服务端 API 路由 (对应 Data Contract 的 4 个接口)

│   │   │   ├── users/register/route.ts

│   │   │   ├── colleges/route.ts

│   │   │   └── micro-majors/

│   │   │       ├── route.ts          # 简略列表

│   │   │       └── \[major\_id]/route.ts # 详情接口

│   │   ├── page.tsx         # Web 首页 (微专业看板)

│   │   └── layout.tsx       # 全局布局 (包含深色背景、玻璃拟物 Navbar)

│   ├── components/          # 可复用组件层

│   │   ├── ui/              # 基础 UI 组件 (Button, Input, GlassCard)

│   │   └── features/        # 业务组件 (MajorList, MajorDetailPanel)

│   ├── lib/                 # 核心工具层

│   │   ├── prisma.ts        # 数据库实例导出

│   │   └── utils.ts         # Tailwind 合并函数 (cn) 等辅助工具

│   ├── store/               # Zustand 状态管理

│   │   └── useAuthStore.ts  # Token 与用户信息管理

│   └── types/               # 全局 TypeScript 类型定义 (映射 Data\_Contract JSON)

├── public/                  # 静态资源 (背景图、Logo)

├── tailwind.config.ts       # 核心视觉规范配置 (定义品牌主色、高斯模糊参数)

└── package.json

```



\## 4. 核心数据流转图 (Data Flow Strategy)

\* \*\*4.1 举例说明一个核心行为：点击微专业卡片查看详情\*\*

&#x20;   1. \*\*\[UI 触发]\*\*：用户在主内容区点击 “人工智能应用开发” (mj\_101) 卡片。

&#x20;   2. \*\*\[动效与状态流转]\*\*：

&#x20;       \* Framer Motion 触发底层背景的“压暗与二次模糊”动画。

&#x20;       \* Zustand/React 状态更新，标识 `activeMajorId = 'mj\_101'`，触发详情侧边栏的滑出动画。

&#x20;   3. \*\*\[网络与缓存]\*\*：

&#x20;       \* React Query 拦截对 `/api/v1/micro-majors/mj\_101` 的请求。

&#x20;       \* 检查本地内存/缓存中是否已有该详情数据。若有，直接秒级渲染。

&#x20;       \* 若无，通过 Fetch 发起网络请求，并在 Header 中携带 LocalStorage 中的 `auth\_token`。

&#x20;   4. \*\*\[后端处理]\*\*：Next.js `/api/v1/micro-majors/\[major\_id]/route.ts` 接收请求，校验 Token，通过 Prisma ORM 从 PostgreSQL 中检索完整的 10 项标准化关键字段。

&#x20;   5. \*\*\[数据返回与渲染]\*\*：后端返回规范的 JSON 数据，React Query 接收并存入缓存。详情面板 (Glassmorphism 材质) 绑定数据，高对比度文字色渲染页面，完成闭环。



\## 5. 算力与安全隔离策略 (Compute \& Security)

\* \*\*5.1 哪些计算必须在本地？哪些数据绝对不能上传？\*\*

&#x20;   \* \*\*本地计算\*\*：

&#x20;       \* 所有的 UI 渲染、高斯模糊计算、Hover Z轴位移计算、页面切换的平滑过渡动画必须由客户端 GPU/CPU 在本地执行。

&#x20;       \* 表单的基础防呆校验（如学号位数、联系方式正则表达式校验）必须在客户端完成拦截，减少服务端无效请求。

&#x20;   \* \*\*安全与隔离策略 (数据不上传/不泄露)\*\*：

&#x20;       \* \*\*隐私数据\*\*：用户的联系方式（QQ/微信/电话）属于高敏数据。写入数据库时，建议在传输过程必须使用 HTTPS (SSL/TLS)，服务端持久化时应对隐私字段进行对称加密存储，严格防范拖库风险。

&#x20;       \* \*\*凭证安全\*\*：API 访问依赖的 `auth\_token` (JWT) 严禁在 URL 参数中传递，必须置于 HTTP 请求头 `Authorization: Bearer <token>` 中。对于 Web 优先的项目，推荐将 Token 升级存储于 `HttpOnly Secure Cookie` 中，以物理隔离 XSS 攻击，而不是单纯放在 LocalStorage 中。

&#x20;       \* \*\*系统边界\*\*：MVP 阶段绝对不触碰、不扫描、不连接学校真实教务内网数据库。微专业数据通过人工或离线脚本清洗为静态数据导入我们自己的 PostgreSQL 数据库进行隔离展示。

