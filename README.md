# 小博士华文 XiaoBoshi Chinese

🚀 **AI驱动的新加坡华文学习应用** | Singapore's Intelligent Chinese Learning App

---

## ✨ 功能特性

- 📖 **分级阅读** - 7-76本精选书籍，智能匹配年级
- ✍️ **AI作文批改** - 4维度评分（结构、词汇、表达、逻辑）
- 🗣️ **口语训练** - 发音、流利度、自然度实时评分
- ❌ **错题消灭** - 自动归类错题，遗忘曲线复习
- 👨‍👩‍👧‍👦 **家长报告** - 周报、成长曲线、改进建议
- 🎯 **PSLE对标** - 按新加坡PSLE标准设计

---

## 🛠️ 快速开始

### 前置要求
- Node.js 18+
- npm 或 yarn
- PostgreSQL（或其他数据库）

### 安装

```bash
# 克隆仓库
git clone https://github.com/Grace88W/xiaoboshi.git
cd xiaoboshi

# 安装依赖
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### 配置

```bash
# 复制环境变量文件
cp .env.example .env

# 编辑 .env 文件，配置数据库连接和JWT密钥
# DATABASE_URL="postgresql://user:password@localhost:5432/xiaoboshi"
# JWT_SECRET="your-secret-key-here"
```

### 运行

```bash
# 终端1: 后端服务
cd backend
npm run dev
# 服务器运行在 http://localhost:3001

# 终端2: 前端应用
cd frontend
npm run dev
# 应用运行在 http://localhost:5173
```

### 首次使用

1. 打开 http://localhost:5173
2. 点击「注册」创建账户
3. 选择年级（P1-P6）
4. 开始学习！

---

## 📁 项目结构

```
xiaoboshi/
├── frontend/              # React + TypeScript 前端
│   ├── src/
│   │   ├── pages/        # 页面组件
│   │   ├── components/   # 可复用组件
│   │   ├── stores/       # Zustand状态管理
│   │   ├── services/     # API服务
│   │   └── App.tsx       # 主应用
│   └── package.json
├── backend/               # Express + Prisma 后端
│   ├── src/
│   │   ├── routes/       # API路由
│   │   ├── middleware/   # 中间件
│   │   ├── prisma/       # 数据库模型
│   │   └── server.ts     # 服务器入口
│   └── package.json
├── database/              # 数据库配置和种子
│   └── seeders/          # 初始数据
├── docs/                  # 文档
└── README.md
```

---

## 🔌 API 端点

### 认证
- `POST /api/v1/auth/register` - 注册
- `POST /api/v1/auth/login` - 登录

### 书籍
- `GET /api/v1/books` - 获取书籍列表
- `GET /api/v1/books/:id` - 获取书籍详情

### 阅读
- `POST /api/v1/reading/:bookId/start` - 开始阅读
- `POST /api/v1/reading/:bookId/complete` - 完成阅读
- `GET /api/v1/reading/progress` - 获取阅读进度

### 作文
- `POST /api/v1/composition/submit` - 提交作文

### 学生
- `GET /api/v1/student/dashboard` - 获取仪表盘数据

---

## 📊 使用数据

### 已包含书籍
- P1-P2: 基础识字阅读 (4本)
- P3-P4: 故事与理解 (2本)
- P5-P6: 经典名著与散文 (2本)

### 可扩展内容
- 支持最多 76 本书籍
- 支持多个难度等级
- 支持主题分类

---

## 🔐 安全性

- ✅ JWT令牌认证
- ✅ 密码加密（bcryptjs）
- ✅ CORS配置
- ✅ 环境变量管理

---

## 📱 浏览器支持

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 📝 许可证

MIT License - 详见 LICENSE 文件

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📞 联系方式

- 📧 Email: gracewuyl@gmail.com
- 🔗 GitHub: https://github.com/Grace88W

---

**让每个新加坡学生都能享受AI驱动的华文学习体验！** 🎓✨
