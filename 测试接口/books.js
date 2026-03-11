const express = require('express');
const app = express()

app.use((request,response,next)=>{
    console.log('有人请求服务器');
    console.log('请求的资源是：',request.url);
    console.log('请求来自于',request.get('Host'));
    next();
})

app.get('/books',(request, response) => {
    const books = [
        {id:'001',name:'书1',price:'$8.99'},
        {id:'002',name:'书2',price:'$9.99'},
        {id:'003',name:'书3',price:'$10.99'},
        {id:'004',name:'书4',price:'$11.99'},
    ]
    response.send(books)
})

app.listen(5000,(err)=>{
    if(!err) console.log('books服务器启动成功，请求书籍地址为：http://127.0.0.1:5000/books')
})