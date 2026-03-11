const fs = require('fs')
// 创建读取流对象
const rs = fs.createReadStream('./demo/MV.mp4')

// 每次取出 64k 数据后执行一次 data 回调
// 绑定 data 时事件
rs.on('data', chunk => {
    console.log(chunk);     // 65536字节 => 64kb
    console.log(chunk.length);
})

//  读取完毕后，执行 end 回调（可选）
rs.on('end', () => {
    console.log('读取完成')
})
