// 导入 express
const express = require('express')
// 创建应用对象
const app = express();

// 创建路由
app.get('/request',(req, res) => {
    // 原生操作
    // console.log(req.method);        // 请求类型
    // console.log(req.url);           // 请求的 url
    // console.log(req.httpVersion);    // http 协议的版本号
    // console.log(req.headers);       // 请求头

    // express 操作
    console.log(req.path);      // 请求的url
    console.log(req.query);     // 查询字符串
    console.log(req.ip);        // 获取 ip

    res.end('Hi')
})

app.listen(9000,()=>{
    console.log('http://127.0.0.1:9000/request')
    console.log('服务器启动中...')
})