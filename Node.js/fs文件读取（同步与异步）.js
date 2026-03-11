const fs = require('fs')

// 异步读取
fs.readFile('./demo/文件读取.txt', (err, data) => {
    if(err) {
        console.log('读取失败')
        return;
    }
    // 默认为buffer，toString()转成utf-8输出
    console.log(data.toString())
})

// 同步读取
const data = fs.readFileSync('./demo/文件读取.txt')
console.log(data.toString())