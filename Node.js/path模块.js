const path = require('path')

// resolve 拼接路径
// console.log(path.resolve(__dirname, './index.html'))
// console.log(path.resolve(__dirname, 'index.html'))
// console.log(path.resolve(__dirname, 'index.html', '../test'))
// console.log(path.resolve('C:/file/code', 'index.html', '../../test'))

// sep 分隔符
// console.log(path.sep)   // window路径分隔符： \ ，Linux路径分隔符 /

// parse 方法  __filename  '全局变量'
// console.log(__filename) // 文件的绝对路径 

// 解析路径


let str = 'C:\\Program Files\\demo\\app.js'
console.log(path.parse(str));

// // 获取路径基础名称
// console.log(path.basename(str))

// // 获取路径的目录名
// console.log(path.dirname(str))

// // 获取路径的拓展名
// console.log(path.extname(str))