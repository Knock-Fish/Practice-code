const http = require('http')
const server = http.createServer((request, response) => {
    // 1、设置响应状态码
    response.statusCode = 203
    // 2、响应状态的描述
    response.statusMessage = 'zhangsan'
    // 3、自定义响应头
    // response.setHeader('content-type','text/html;charset-utf-8');
    // response.setHeader('myHeader','test test test')
    // 设置多个同名的响应头
    response.setHeader('test', ['a', 'b', 'c'])
    // 4、响应体设置(可设置多个)
    // write 和 end 的两种使用情况：write 和 end 的结合使用 响应体相对分散
    response.write('Hi!')
    response.write('Jack')
    response.end()  // //每一个请求，在处理的时候必须要执行 end 方法的

    // 单独使用 end 方法 响应体相对集中
    // response.end('xxx');
})

server.listen(9000, () => {
    console.log('服务器启动中……')
})