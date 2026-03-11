const express = require('express');
const app = express();

// 路由中间件
let checkCodeMiddleware = (req, res, next) => {
    // 判断 URL 中是否 code 参数等于 521
    if(req.query.code === '521'){
        next();
    }else{
        res.send('参数不对')
    }
}

// 创建路由
app.get('/index', checkCodeMiddleware,(req, res) => {
    res.send('首页');
});

// 监听端口
app.listen(9000, () => {
    console.log('http://127.0.0.1:9000/index?code=521')
    console.log('服务器启动中....')
})