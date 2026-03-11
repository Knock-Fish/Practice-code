const fs = require('fs')
// // 调用 rename 方法修改文件名
// fs.rename('./demo/要重命名的文件.txt','./demo/我是文件.txt', err => {
//     if(err){
//         console.log('重命名失败')
//         return
//     }
//     console.log('重命名成功')
// })

// // 调用 rename 方法移动文件
// fs.rename('./demo/移动的文件.txt','../移动的文件.txt', err => {
//     if(err){
//         console.log('移动失败')
//     }
//     console.log('移动成功')
// })


// 移动文件
fs.renameSync('./demo/移动的文件.txt', './移动的文件.txt')
// 重命名
fs.renameSync('./demo/要重命名的文件.txt', './demo/我是重命名后的文件.txt')