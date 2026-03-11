const fs = require('fs')
const http = require('http')
const path = require('path')
let mimes = {
    html: 'text/html',
    css: 'text/css',
    js: 'text/javascript',
    png: 'image/png',
    jpg: 'image/jpeg',
    gif: 'image/gif',
    mp4: 'video/mp4',
    mp3: 'audio/mpeg',
    json: 'application/json'
}

const server = http.createServer((request, response) => {
    let { pathname } = new URL(request.url, 'http://127.0.0.1')
    let root = __dirname + '/file'
    let filePath = root + pathname
    fs.readFile(filePath, (err, data) => {
        if (err) {
            response.setHeader('content-type', 'text/html;charset=utf-8')
            response.statusCode = 500
            response.end('文件读取失败')
            return
        }
        let ext = path.extname(filePath).slice(1);
        let type = mimes[ext]
        if(type){
            response.setHeader('content-type',type)
        }else{
            response.setHeader('content-type','applocation/octet-stream')
        }
        response.end(data)
    })
})

server.listen(9000, () => {
    console.log('服务器启动中……')
})