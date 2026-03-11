const fs = require('fs')

// 相对路径参照物：命令行的工作目录
fs.writeFileSync('./index.html', '内容');