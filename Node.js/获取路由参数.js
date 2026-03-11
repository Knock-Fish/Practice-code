const express = require('express');
const app = express();

app.get('/:id.html',(req,res) => {
    // 获取 URL 路由参数
    console.log(req.params);
    res.send('商品详情');
})

app.listen(9000,() => {
    console.log('http://127.0.0.1:9000')
    console.log('服务启动中...')
})