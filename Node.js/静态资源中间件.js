const express = require('express');
const app = express();

// 静态资源中间件
app.use(express.static(__dirname + '/public'))

// 创建路由
app.get('/index.html', (req, res) => {
    res.send('首页');
});

// 监听端口
app.listen(9000, () => {
    console.log('http://127.0.0.1:9000')
    console.log('服务器启动中....')
})