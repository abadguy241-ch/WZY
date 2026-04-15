\# Data\_Contract.md



\## 1. 全局数据实体 (Core Entities)



\### 1.1 User (用户档案)

\*\*说明\*\*：记录注册学生的基本结构化信息。

\*\*数据结构 (JSON)\*\*：

```json

{

&#x20; "user\_id": { "type": "string", "required": true, "description": "系统生成的唯一用户标识" },

&#x20; "student\_id": { "type": "string", "required": true, "description": "学号" },

&#x20; "gender": { "type": "string", "required": true, "description": "性别 (男/女/其他)" },

&#x20; "grade": { "type": "string", "required": true, "description": "年级 (如：大一/大二/大三)" },

&#x20; "major": { "type": "string", "required": true, "description": "所属专业" },

&#x20; "contact": { "type": "string", "required": true, "description": "联系方式（QQ/微信/电话）" },

&#x20; "created\_at": { "type": "string", "required": true, "description": "注册时间，ISO 8601格式" }

}

```



\### 1.2 MicroMajor (微专业资源)

\*\*说明\*\*：定义微专业的核心聚合数据。为了满足 PRD 2.2 中的“简略列表”与“详情穿透”，聚合了概览和详情所需的所有字段。

\*\*数据结构 (JSON)\*\*：

```json

{

&#x20; "major\_id": { "type": "string", "required": true, "description": "微专业全局唯一ID" },

&#x20; "college\_name": { "type": "string", "required": true, "description": "1. 开设学院名称" },

&#x20; "major\_name": { "type": "string", "required": true, "description": "2. 微专业名称" },

&#x20; "director": { "type": "string", "required": true, "description": "3. 微专业负责人" },

&#x20; "introduction": { "type": "string", "required": true, "description": "4. 微专业介绍" },

&#x20; "objectives": { "type": "string", "required": true, "description": "5. 培养目标" },

&#x20; "courses": { "type": "array", "required": true, "description": "6. 开设课程列表" },

&#x20; "target\_audience": { "type": "string", "required": true, "description": "7. 招生对象及要求" },

&#x20; "contact\_person": { "type": "string", "required": true, "description": "8. 联系人" },

&#x20; "contact\_info": { "type": "string", "required": true, "description": "9. 联系方式" },

&#x20; "enrollment\_channel": { "type": "string", "required": true, "description": "10. 报名渠道 (URL或指导文案)" },

&#x20; "keywords": { "type": "array", "required": true, "description": "核心关键词（用于列表卡片展示）" }

}

```



\## 2. 本地持久化结构 (Local Storage Specs)



\### 2.1 需本地缓存的数据集合

\*\*说明\*\*：为了满足 PRD 4.1 中“1 秒内完成响应”的性能预期，对低频变动数据及用户凭证进行本地持久化（基于 `localStorage` 或 `sessionStorage`）。

\*\*数据结构 (JSON)\*\*：

```json

{

&#x20; "auth\_token": {

&#x20;   "type": "string",

&#x20;   "description": "用户登录凭证 (JWT Token)，用于请求鉴权"

&#x20; },

&#x20; "cached\_colleges": {

&#x20;   "type": "array",

&#x20;   "description": "学院分类列表数据缓存，避免每次切换或刷新重新请求"

&#x20; }

}

```



\## 3. 客户端与服务端通信协议 (Client-Server API)



\### 3.1 注册与档案录入接口 (POST /api/v1/users/register)

\* \*\*触发时机\*\*：用户在首页填写完结构化档案，点击提交时触发。

\* \*\*Request 结构 (JSON)\*\*：

```json

{

&#x20; "student\_id": "202100001234",

&#x20; "gender": "男",

&#x20; "grade": "大二",

&#x20; "major": "软件工程",

&#x20; "contact": "VX: geek\_student"

}

```

\* \*\*Response 结构 (JSON)\*\*：

```json

{

&#x20; "code": 200,

&#x20; "msg": "注册成功",

&#x20; "data": {

&#x20;   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",

&#x20;   "user\_id": "usr\_99823xx"

&#x20; }

}

```



\### 3.2 获取学院分类列表 (GET /api/v1/colleges)

\* \*\*触发时机\*\*：进入系统主页，渲染左侧/顶部“开设学院”导航栏时触发。

\* \*\*Request 结构\*\*：无请求体，基于 Header Token 鉴权。

\* \*\*Response 结构 (JSON)\*\*：

```json

{

&#x20; "code": 200,

&#x20; "msg": "success",

&#x20; "data": \[

&#x20;   { "college\_id": "col\_01", "college\_name": "计算机与人工智能学院" },

&#x20;   { "college\_id": "col\_02", "college\_name": "商学院" }

&#x20; ]

}

```



\### 3.3 获取微专业简略列表 (GET /api/v1/micro-majors)

\* \*\*触发时机\*\*：用户点击左侧某一“开设学院”，或首次进入主内容区时触发。

\* \*\*Request 结构 (Query Parameters)\*\*：`?college\_id=col\_01\&limit=20\&page=1`

\* \*\*Response 结构 (JSON)\*\*：

\*(注：列表接口仅返回简要字段：微专业名称、核心关键词、授课老师/负责人，降低带宽压力以保障响应速度)\*

```json

{

&#x20; "code": 200,

&#x20; "msg": "success",

&#x20; "data": {

&#x20;   "total": 12,

&#x20;   "list": \[

&#x20;     {

&#x20;       "major\_id": "mj\_101",

&#x20;       "major\_name": "人工智能应用开发",

&#x20;       "director": "张教授",

&#x20;       "keywords": \["AI", "跨学科", "实战驱动"]

&#x20;     }

&#x20;   ]

&#x20; }

}

```



\### 3.4 获取微专业详情 (GET /api/v1/micro-majors/:major\_id)

\* \*\*触发时机\*\*：用户在主内容区点击某一微专业卡片，滑出/弹出详情面板时触发。

\* \*\*Request 结构 (Path Parameter)\*\*：如 `/api/v1/micro-majors/mj\_101`

\* \*\*Response 结构 (JSON)\*\*：

```json

{

&#x20; "code": 200,

&#x20; "msg": "success",

&#x20; "data": {

&#x20;   "major\_id": "mj\_101",

&#x20;   "college\_name": "计算机与人工智能学院",

&#x20;   "major\_name": "人工智能应用开发",

&#x20;   "director": "张教授",

&#x20;   "introduction": "面向全校非计算机专业学生的AI应用培训...",

&#x20;   "objectives": "掌握大模型应用调用与提示词工程...",

&#x20;   "courses": \["Python基础", "机器学习导论", "AIGC应用"],

&#x20;   "target\_audience": "大一、大二非计算机大类学生",

&#x20;   "contact\_person": "李辅导员",

&#x20;   "contact\_info": "电话：021-12345678",

&#x20;   "enrollment\_channel": "http://jwc.school.edu.cn/enroll"

&#x20; }

}

```



\## 4. 第三方服务集成 (Third-party Integrations)



\### 4.1 暂不适用 (N/A)

\*(说明：根据 PRD 5.1 限制，V1.0 明确不进行跨校数据聚合、不直连内部教务系统数据库，因此 MVP 阶段无外部第三方 API 强依赖。)\*



\## 5. 全局异常状态字典 (Error Codes)



\### 5.1 业务错误码与对应的默认文案

```json

{

&#x20; "200": "请求成功 (Success)",

&#x20; "40001": "请求参数错误或缺失必填项 (Bad Request)",

&#x20; "40002": "学号格式不合法，请检查后重试 (Invalid Student ID)",

&#x20; "40100": "用户未登录或登录已过期，请重新验证 (Unauthorized)",

&#x20; "40300": "无权访问该资源 (Forbidden)",

&#x20; "40401": "请求的微专业/学院数据不存在 (Resource Not Found)",

&#x20; "50000": "服务器内部错误，请稍后再试 (Internal Server Error)",

&#x20; "50300": "服务暂不可用或正在维护 (Service Unavailable)"

}

```

