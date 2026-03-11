const fs = require('fs')

// 异步创建文件夹
// fs.mkdir('./demo/code', err => {
//     if(err){
//         console.log('创建失败')
//         return
//     }
//     console.log('创建成功')
// })

// 异步递归创建
// fs.mkdir('./demo/code/a/b/c', {recursive: true},err => {
//     if(err){
//         console.log('创建失败')
//         return
//     }
//     console.log('创建成功')
// })


// 同步创建
// fs.mkdir('./demo/code')
// // 同步递归创建
// fs.mkdirSync('./demo/code',{recursive: true})

// 异步读取文件夹
// fs.readdir('./demo',(err, data) => {
//     if(err){
//         console.log('读取失败')
//         return
//     }
//     console.log(data)
// })


// 同步读取 
// const data = fs.readdirSync('./demo')
// console.log(data)


// 异步删除文件夹
// fs.rmdir('./demo/我是文件夹',err => {
//     if(err){
//         console.log('删除失败')
//         return
//     }
//     console.log('删除成功')
// })

// 异步递归删除
// fs.rmdir('./demo/code',{recursive: true},err => {
//     if(err){
//         console.log('删除失败')
//         return
//     }
//     console.log('删除成功')
// })


// 同步
fs.rmdirSync('./demo/我是文件夹')

//同步递归删除文件夹
fs.rmdirSync('./demo/code', {recursive: true})

// 建议使用
fs.rm('./demo/code', { recursive: true }, err => {
  if (err) {
    console.log(err)
    return
  }
  console.log('删除成功')
})