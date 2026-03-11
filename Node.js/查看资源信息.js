const fs = require('fs')

// stat 方法 status的缩写 状态
// fs.stat('./demo/MV.mp4', (err, data) => {
//     if(err){
//         console.log('操作失败')
//         return
//     }
//     console.log(data)
// })

// statSync 同步查看
const data = fs.statSync('./demo/MV.mp4')
console.log(data)
