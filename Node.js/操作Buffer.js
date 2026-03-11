// 1、butter 与字符串的转换
// let buf = Buffer.from([105, 108, 111, 118, 101, 121, 111, 117])
// console.log(buf);  // <Buffer 69 6c 6f 76 65 79 6f 75>
// console.log(buf.toString())     // 以utf-8编码输出：iloveyou

// 2、[索引]
// let buf = Buffer.from('hello');
// console.log(buf);   // <Buffer 68 65 6c 6c 6f>

// 2.1、获取指定索引的元素
console.log(buf[0]);    // 104 (以十进制表示)
// 2.2、改为二进制（这里toString(2)进行数字进制转换的）
console.log(buf[0].toString(2));    // 01101000

// 2、可以对里面元素进行修改
buf[0] = 95;
console.log(buf)    // <Buffer 5f 65 6c 6c 6f>
console.log(buf.toString());    // _ello

// 3、溢出
let buf = Buffer.from('hello');
// 8个二进制位，所能存储的最大数字是 255，361显然超出
buf[0] = 361;   // 超出将会舍弃高位的数字 0001 0110 1001 => 0110 1001
console.log(buf);   // <Buffer 69 65 6c 6c 6f>

// 4、中文
let buf = Buffer.from('你好');	// 一个utf-8的中文，一般占三个字节
console.log(buf);   // <Buffer e4 bd a0 e5 a5 bd>