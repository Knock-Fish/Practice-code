const fs =require('fs')

// 调用 unlink 方法
fs.unlink('./demo/删除文件1.txt',err => {
    if(err){
        console.log('删除失败')
        return
    }
    console.log('删除成功')
});

// 调用 unlinkSync 方法
fs.unlinkSync('./demo/删除文件1.txt')


// 调用 rm 方法  14.4版本   同步 rmSync
fs.rm('./demo/删除文件2.txt', err => {
    if (err) {
      console.log('删除失败')
      return
    }
    console.log('删除成功')
  })

fs.rmSync('./demo/删除文件1.txt')