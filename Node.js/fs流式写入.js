const fs = require('fs');
// 创建写入的流对象
const ws = fs.createWriteStream('./demo/流式写入.txt');
// write 写入
ws.write('我是第一行\n');
ws.write('我是第二行\n');
ws.write('我是第三行\n');

// 关闭通道
ws.end();   // 或 ws.close()