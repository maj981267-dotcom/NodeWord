const http = require('http');
const url = require('url');
const { pool, testConnection } = require('../config/database');

// 路由处理函数
const handleRequest = async (req, res) => {
  // 设置CORS头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  
  try {
    // 根路径
    if (path === '/' || path === '/api') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        message: '🎉 Node.js API 服务运行中',
        timestamp: new Date().toISOString(),
        endpoints: [
          'GET /api/test - 测试接口',
          'GET /api/health - 健康检查',
          'GET /api/db-test - 数据库连接测试'
        ]
      }));
      return;
    }
    
    // 测试接口
    if (path === '/api/test') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: '测试接口正常工作',
        data: {
          server: 'Node.js',
          database: 'Neon PostgreSQL',
          hosting: 'Vercel',
          timestamp: new Date().toISOString()
        }
      }));
      return;
    }
    
    // 健康检查
    if (path === '/api/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        status: 'healthy',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
      }));
      return;
    }
    
    // 数据库连接测试
    if (path === '/api/db-test') {
      const isConnected = await testConnection();
      
      if (isConnected) {
        // 执行一个简单的查询测试
        const result = await pool.query('SELECT NOW() as current_time, version() as db_version');
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          message: '数据库连接成功',
          data: {
            connected: true,
            currentTime: result.rows[0].current_time,
            dbVersion: result.rows[0].db_version,
            timestamp: new Date().toISOString()
          }
        }));
      } else {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: false,
          message: '数据库连接失败',
          data: {
            connected: false,
            timestamp: new Date().toISOString()
          }
        }));
      }
      return;
    }
    
    // 404 处理
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      message: '接口不存在',
      path: path
    }));
    
  } catch (error) {
    console.error('请求处理错误:', error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      message: '服务器内部错误',
      error: error.message
    }));
  }
};

// 创建服务器
const server = http.createServer(handleRequest);

// 启动服务器
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 服务器运行在端口 ${PORT}`);
  console.log(`📍 本地访问: http://localhost:${PORT}`);
  
  // 测试数据库连接
  testConnection();
});

// Vercel 导出
module.exports = server;