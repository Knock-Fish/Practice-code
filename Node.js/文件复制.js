const fs = require('fs')
/*
// 创建读取流对象
const rs = fs.createReadStream('./demo/MV.mp4')
// 创建写入对象
const ws = fs.createWriteStream('./demo/MV(Copy).mp4')
 // 绑定 data 事件
 rs.on('data',chuck => {
    ws.write(chuck)
 })
 */

 const rs = fs.readFileSync('./demo/MV.mp4')
 const ws = fs.writeFileSync('./demo/MV(Copy(2)).mp4',rs)
