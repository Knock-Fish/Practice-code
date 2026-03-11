const express = require('express');
const app = express();
// 声明中间件函数
function recordMiddleware(req, res, next) {
    // 获取 url 和 ip
    let { url, ip } = req;
    console.log(`${url} ${ip}`);
    // 调用 next
    next();
}

// 使用中间件函数
app.use(recordMiddleware);

// 创建路由
app.get('/index', (req, res) => {
    res.send('首页');
});

// 监听端口
app.listen(9000, () => {
    console.log('http://127.0.0.1:9000/index')
    console.log('服务器启动中....')
})