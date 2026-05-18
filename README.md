# 🍳 小厨房 · 爱心食谱

为女朋友打造的私房点餐软件。上传你的拿手好菜，她来点餐告诉你今天想吃什么。

## 功能

- **📖 食谱浏览** — 按标签筛选，浏览所有菜谱
- **📝 食谱详情** — 食材清单、烹饪步骤时间轴、小贴士
- **📋 点餐系统** — 选菜 → 留言 → 下单，一条龙
- **✏️ 食谱管理** — 新建/编辑/删除食谱，上传封面图
- **🔔 订单管理** — 接单/完成/取消，一目了然

## 启动

```bash
# 安装依赖
npm install && cd client && npm install && cd ../server && npm install && cd ..

# 导入种子数据（4 道家常菜谱）
npm run seed

# 开发模式（前后端同时启动）
npm run dev
```

- 前端：http://localhost:5173
- 后端 API：http://localhost:3001

## 生产部署

```bash
# 构建前端
npm run build

# 启动生产服务
npm run start
# → http://localhost:3001
```

用 PM2 守护进程：

```bash
npm install -g pm2
pm2 start npm --name "yuans-menu" -- run start
pm2 save && pm2 startup
```

## 管理密码

默认密码：**`yuansmenu`**

「管理食谱」和「订单管理」页面需要输入密码才能进入，
浏览食谱和点餐无需密码。

### 修改密码

```bash
# SSH 登录服务器后执行
pm2 stop yuans-menu
ADMIN_PASSWORD=新密码 pm2 start server/index.js --name yuans-menu
pm2 save
```

## 日常维护

### 更新代码

在本地改好代码后：

```bash
# 1. 构建前端
cd /Users/txq/Desktop/Yuans-Menu/client && npm run build && cd ..

# 2. 上传到服务器
scp -r client/dist root@8.162.3.152:/opt/yuans-menu/client/
scp -r server root@8.162.3.152:/opt/yuans-menu/

# 3. SSH 登录，重建依赖，重启
ssh root@8.162.3.152
cd /opt/yuans-menu/server && npm rebuild && cd ..
pm2 restart yuans-menu
```

### 备份数据

```bash
# 下载数据库
scp root@8.162.3.152:/opt/yuans-menu/server/yuans-menu.db ~/Desktop/backup-$(date +%Y%m%d).db

# 下载上传的图片
scp -r root@8.162.3.152:/opt/yuans-menu/server/uploads/ ~/Desktop/backup-uploads/
```

### PM2 常用命令

```bash
pm2 status              # 查看运行状态
pm2 logs yuans-menu     # 查看日志
pm2 restart yuans-menu  # 重启服务
pm2 stop yuans-menu     # 停止服务
```

## 技术栈

| 层 | 技术 |
|---|------|
| 前端 | Vue 3 + Vite + Vue Router + Pinia |
| 后端 | Express.js |
| 数据库 | SQLite (better-sqlite3) |
| 进程管理 | PM2 |

## 项目结构

```
├── client/                # Vue 3 前端
│   └── src/
│       ├── views/         # 5 个页面
│       ├── components/    # 12 个组件
│       ├── stores/        # Pinia 状态管理
│       └── assets/styles/ # CSS 设计系统
├── server/                # Express 后端
│   ├── routes/            # API 路由
│   ├── uploads/           # 食谱封面图
│   └── seed.js            # 种子数据
└── package.json           # 根脚本
```

## API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/recipes | 食谱列表，支持 `?tag=` 筛选 |
| GET | /api/recipes/:id | 食谱详情 |
| POST | /api/recipes | 创建食谱 (multipart) |
| PUT | /api/recipes/:id | 更新食谱 |
| DELETE | /api/recipes/:id | 删除食谱 |
| GET | /api/orders | 订单列表，支持 `?status=` 筛选 |
| POST | /api/orders | 创建订单 |
| PATCH | /api/orders/:id | 更新订单状态 |
| DELETE | /api/orders/:id | 取消订单 |
