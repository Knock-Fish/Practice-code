const fs = require('fs')
/*fs.appendFile('./demo/追加写入.txt','我是第一追加的内容', err => {
    if(err){
        console.log('写入失败')
        return
    }
    console.log('追加写入成功')
})*/

// fs.appendFileSync('./demo/追加写入.txt','\n我是第二追加的内容')

// writeFile 实现追加写入
fs.writeFile('./demo/追加写入.txt','\n我是wrieFile追加进来的',{flag: 'a'}, err => {
    if(err){
        console.log('写入失败');
        return;
    }
    console.log('写入成功')
})