const express = require('express');
const app = express()

app.use((request,response,next)=>{
    console.log('有人请求服务器');
    console.log('请求的资源是：',request.url);
    console.log('请求来自于',request.get('Host'));
    next();
})

app.get('/goods',(request, response) => {
    const goods = [
        {id:'001',name:'零食',price:'$80.99'},
        {id:'002',name:'衣服',price:'$90.99'},
        {id:'003',name:'数码',price:'$100.99'},
        {id:'004',name:'电器',price:'$110.99'},
    ]
    response.send(`<div>${goods}</div>`)
})

app.listen(5001,(err)=>{
    if(!err) console.log('goods服务器启动成功，请求书籍地址为：http://127.0.0.1:5001/goods')
})
