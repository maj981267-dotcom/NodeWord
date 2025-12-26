# Node.js API with Neon Database

这是一个使用 Node.js + Neon PostgreSQL + Vercel 构建的 API 项目。

## 技术栈

- **后端**: Node.js
- **数据库**: Neon PostgreSQL
- **部署**: Vercel
- **包管理**: npm

## 项目结构

```
├── api/
│   └── index.js          # API 主文件
├── config/
│   └── database.js       # 数据库配置
├── .env                  # 环境变量
├── .gitignore           # Git 忽略文件
├── package.json         # 项目配置
├── vercel.json          # Vercel 配置
└── README.md            # 项目说明
```

## 本地开发

1. 安装依赖：
```bash
npm install
```

2. 配置环境变量：
复制 `.env` 文件并填入你的数据库连接信息

3. 启动开发服务器：
```bash
npm run dev
```

4. 访问 http://localhost:3000

## API 接口

- `GET /` - 首页，显示 API 信息
- `GET /api/test` - 测试接口
- `GET /api/health` - 健康检查
- `GET /api/db-test` - 数据库连接测试

## 部署到 Vercel

1. 推送代码到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量 `DATABASE_URL`
4. 部署完成

## 环境变量

```
DATABASE_URL=你的Neon数据库连接字符串
NODE_ENV=development
```