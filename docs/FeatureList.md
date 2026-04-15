\# FeatureList.md (任务拆解清单)



\## 1. 阶段里程碑规划 (Phase Milestones)

\* \*\*Phase 1: 基础设施建设与数据模型铺路 (Infrastructure \& Data)\*\*

&#x20;   \* 目标：完成项目基础配置、全局样式变量注入以及 Prisma 数据库 Schema 搭建。

\* \*\*Phase 2: 核心状态流与高阶视觉组件 (State \& Visual UI)\*\*

&#x20;   \* 目标：构建 Zustand 状态库，封装符合 PRD 要求的“玻璃拟物”与“Framer Motion 动效”基础组件。

\* \*\*Phase 3: 后端 API 路由开发 (Backend API Routes)\*\*

&#x20;   \* 目标：严格按照 Data Contract 实现 4 个 Next.js API 路由接口，连通 Prisma ORM。

\* \*\*Phase 4: 注册鉴权闭环 (Auth Flow)\*\*

&#x20;   \* 目标：完成用户注册表单录入、防呆校验、网络请求与全局 Token 存储。

\* \*\*Phase 5: 主业务看板与详情穿透 (Dashboard \& Details)\*\*

&#x20;   \* 目标：实现学院分类切换、微专业列表展示、以及“沉浸式”侧边栏详情滑出动效与数据绑定。



\---



\## 2. 纳米级任务队列 (Nano-Task Queue)



\### Phase 1: 基础设施建设与数据模型铺路

\* \*\*Task 1.1\*\*: 定义全局 TypeScript 类型

&#x20;   \* \*\*依赖项\*\*: 无

&#x20;   \* \*\*涉及文件\*\*: `src/types/index.ts`

&#x20;   \* \*\*动作\*\*: 根据 `Data\_Contract.md` 编写 `User`、`MicroMajor` 接口类型，以及 API Response 泛型结构。

&#x20;   \* \*\*验收标准 (DoD)\*\*: TypeScript 编译无报错，所有必填字段（如 `major\_id`, 10项关键字段等）类型正确。



\* \*\*Task 1.2\*\*: Prisma Schema 建立

&#x20;   \* \*\*依赖项\*\*: Task 1.1

&#x20;   \* \*\*涉及文件\*\*: `prisma/schema.prisma`

&#x20;   \* \*\*动作\*\*: 编写 PostgreSQL 的数据表结构，包含 `User` 表和 `MicroMajor` 表，映射所有字段。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 运行 `npx prisma validate` 终端无报错红字，成功生成 Prisma Client。



\* \*\*Task 1.3\*\*: 视觉规范与全局样式配置

&#x20;   \* \*\*依赖项\*\*: 无

&#x20;   \* \*\*涉及文件\*\*: `tailwind.config.ts`, `src/lib/utils.ts`, `src/app/globals.css`

&#x20;   \* \*\*动作\*\*: 在 tailwind 配置中定义深邃黑背景 (`#0a0a0a`) 和低饱和紫品牌色；在 utils 中封装 `cn` 函数；在 globals.css 中设定全局深色背景。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 页面启动后背景呈现纯粹的深色，可使用自定义的 Tailwind 颜色变量。



\### Phase 2: 核心状态流与高阶视觉组件

\* \*\*Task 2.1\*\*: Zustand 全局状态库搭建

&#x20;   \* \*\*依赖项\*\*: Task 1.1

&#x20;   \* \*\*涉及文件\*\*: `src/store/useAuthStore.ts`

&#x20;   \* \*\*动作\*\*: 创建 Zustand store，包含 `auth\_token`、`userInfo` 和 `activeCollegeId`，并配置 `persist` 中间件存入 LocalStorage。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 控制台调试可正确读写 Token，刷新页面状态不丢失。



\* \*\*Task 2.2\*\*: 封装核心 UI：GlassCard 玻璃拟物卡片

&#x20;   \* \*\*依赖项\*\*: Task 1.3

&#x20;   \* \*\*涉及文件\*\*: `src/components/ui/GlassCard.tsx`

&#x20;   \* \*\*动作\*\*: 结合 `framer-motion` 与 Tailwind CSS，实现带有 `backdrop-blur`、半透明白/紫边框、以及 Hover 时 Z 轴向上位移和阴影扩散的卡片组件。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 鼠标悬停卡片时，有平滑向上的浮动动画及背景透视模糊效果。



\* \*\*Task 2.3\*\*: 全局 Layout 搭建

&#x20;   \* \*\*依赖项\*\*: Task 1.3

&#x20;   \* \*\*涉及文件\*\*: `src/app/layout.tsx`

&#x20;   \* \*\*动作\*\*: 引入全局字体，构建带有高斯模糊效果的顶部/侧边 Navbar 骨架。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 所有页面均能渲染出统一的深色科技风导航栏。

> **新增任务**
> * **Task 2.4: 真实数据播种 (Data Seeding)**
>     * **依赖项**: Task 1.2
>     * **涉及文件**: `prisma/seed.ts`, `data/micro-majors.csv (或 .json)`
>     * **动作**: 编写自动脚本，解析真实数据文件，清洗并批量写入 `College` 和 `MicroMajor` 数据表。
>     * **验收标准 (DoD)**: 运行 `npx prisma db seed` 终端无报错，数据库内存在真实的学校专业数据。


\### Phase 3: 后端 API 路由开发

\* \*\*Task 3.1\*\*: 用户注册 API 开发

&#x20;   \* \*\*依赖项\*\*: Task 1.2

&#x20;   \* \*\*涉及文件\*\*: `src/app/api/v1/users/register/route.ts`, `src/lib/prisma.ts`

&#x20;   \* \*\*动作\*\*: 实例化 Prisma Client；实现 POST 方法，接收校验 5 项基本信息，写入 DB，返回伪造或真实的 JWT Token。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 使用 Postman/Curl 发送 POST 请求返回 HTTP 200 及 `auth\_token`。



\* \*\*Task 3.2\*\*: 列表检索 API 开发

&#x20;   \* \*\*依赖项\*\*: Task 1.2

&#x20;   \* \*\*涉及文件\*\*: `src/app/api/v1/colleges/route.ts`, `src/app/api/v1/micro-majors/route.ts`

&#x20;   \* \*\*动作\*\*: 实现学院列表 GET 接口；实现微专业简略列表 GET 接口（接受 `college\_id` 参数，仅返回简略字段）。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 接口调用成功并严格返回 `Data\_Contract.md` 中 3.2 和 3.3 定义的 JSON 结构。



\* \*\*Task 3.3\*\*: 详情穿透 API 开发

&#x20;   \* \*\*依赖项\*\*: Task 1.2

&#x20;   \* \*\*涉及文件\*\*: `src/app/api/v1/micro-majors/\[major\_id]/route.ts`

&#x20;   \* \*\*动作\*\*: 接收动态路由参数，查询特定 `major\_id` 的所有 10 项核心字段。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 针对有效 ID 返回全量字段，无效 ID 返回 `40401` 错误码。



\### Phase 4: 注册鉴权闭环

\* \*\*Task 4.1\*\*: 注册表单 UI 与防呆校验

&#x20;   \* \*\*依赖项\*\*: Task 1.3

&#x20;   \* \*\*涉及文件\*\*: `src/app/(auth)/register/page.tsx`

&#x20;   \* \*\*动作\*\*: 引入 `react-hook-form` 和 `zod`，构建学号、年级等字段输入框。配置 Zod Schema 拦截非法格式（如学号位数）。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 表单输入非法格式时，输入框变红并提示对应文字，无法点击提交。



\* \*\*Task 4.2\*\*: 注册业务流串联

&#x20;   \* \*\*依赖项\*\*: Task 2.1, Task 3.1, Task 4.1

&#x20;   \* \*\*涉及文件\*\*: `src/app/(auth)/register/page.tsx`

&#x20;   \* \*\*动作\*\*: 提交表单时通过 Axios/Fetch 调用 `/api/v1/users/register`，成功后将 Token 写入 Zustand Store，重定向至首页 `/`。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 完整走通注册流程，成功后跳转主页且 localStorage 中存在有效 token。



\### Phase 5: 主业务看板与详情穿透

\* \*\*Task 5.1\*\*: 学院分类导航与 React Query 缓存

&#x20;   \* \*\*依赖项\*\*: Task 2.1, Task 3.2

&#x20;   \* \*\*涉及文件\*\*: `src/components/features/CollegeNav.tsx`, `src/app/page.tsx`

&#x20;   \* \*\*动作\*\*: 使用 `useQuery` 请求学院列表并配置缓存。渲染左侧/顶部导航，点击时更新 Zustand 中的 `activeCollegeId`。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 学院列表渲染正常，网络控制台显示数据被正确缓存，多次切换不重复发起请求。



\* \*\*Task 5.2\*\*: 微专业列表渲染

&#x20;   \* \*\*依赖项\*\*: Task 2.2, Task 5.1

&#x20;   \* \*\*涉及文件\*\*: `src/components/features/MajorList.tsx`

&#x20;   \* \*\*动作\*\*: 监听 `activeCollegeId`，通过 `useQuery` 请求对应的微专业简要列表，循环渲染 `GlassCard` 组件。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 切换不同学院时，列表在一秒内丝滑切换，数据准确对应。



\* \*\*Task 5.3\*\*: 沉浸式详情面板封装

&#x20;   \* \*\*依赖项\*\*: Task 3.3

&#x20;   \* \*\*涉及文件\*\*: `src/components/features/MajorDetailPanel.tsx`

&#x20;   \* \*\*动作\*\*: 开发侧边抽屉组件。接收 `major\_id`，发起详情接口请求，展示 10 项完整字段。使用 Framer Motion 实现平滑划出动效。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 接收到有效 ID 时，面板从右侧（或中央）顺滑出现，数据排版高对比度且清晰。



\* \*\*Task 5.4\*\*: 首页闭环与心流交互连接

&#x20;   \* \*\*依赖项\*\*: Task 5.2, Task 5.3

&#x20;   \* \*\*涉及文件\*\*: `src/app/page.tsx`

&#x20;   \* \*\*动作\*\*: 在页面级控制选中的 `major\_id` 状态。点击卡片时，触发底层界面的“背景压暗二次模糊”样式，同时挂载/显示 `MajorDetailPanel`。

&#x20;   \* \*\*验收标准 (DoD)\*\*: 点击卡片 -> 首页背景变暗并模糊 -> 详情面板丝滑弹出 -> 关闭面板背景恢复正常。无任何页面割裂感。

