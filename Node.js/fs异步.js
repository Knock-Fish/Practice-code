const fs = require('fs');
fs.writeFile('./demo/异步.txt','我是内容', err => {
    if(err){
        console.log(err)
        return
    }
    console.log('写入成功')
})
// 先输出 2 ，再输出 写入成功
console.log(1 + 1);