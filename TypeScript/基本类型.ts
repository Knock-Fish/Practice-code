// 使用number进行类型声明
// let a:number;
// a = 10;
// a = 15;

// 使用string进行类型声明
// let a:string;
// a = "hello"
// a = "world"

// 使用boolean进行类型声明
// let a:boolean;
// a = true;
// a = false;

// 使用字面量进行类型声明
// let a: 10;  // 类似于常量，限制a的值只能是10
// a = 10;
// a = 15;  // 报错

// 可以使用 | 来连接多个类型（联合类型）
// let a: "male" | "female";
// a = "male";
// a = "female";
// b = "Hello"; // 报错

// let c: boolean | string;
// c = true;
// c = "hello";


// any表示的是任意类型，一个变量设置类型为any后相当于对该变量关闭了TS的类型检测
//  let a:any;
//  a = 10;
//  a = "hello";
//  a = true;

// 声明变量如果不指定类型，则TS解析器会自动判断变量的类型为any（隐式any）
//  let b;
//  b = 10;
//  b = "hello";
//  b = "true";

// any类型也可以赋值给任意变量
// let e:any;
// e = true;   // 不影响类型赋值操作
// let d;      // 未先类型声明
// d = e;      // 将any类型赋值给变量


// unknown表示未知类型的值
// let a:unknown;
// a = 10;
// a = "hello";
// a = true;

// unknown 实际上就是一个类型安全的any
// unknown 类型的变量，不能直接赋值给其他变量
// let s:string;
// a = "hello"
// s = a;   // 报错

// void 用来表示空，以函数为例，就表示没有返回值的函数
// function fn():void{
//     // return "hello";  // 报错
// }

// never 表示永远不会返回结果
// function fn():never{
//     throw new Error('报错了！')
// }



/* // object表示一个js对象
let a:object;
a = {};
a = function(){

}

// {}用来指定对象中可以包含哪些属性
// 语法：{属性名:属性值,属性名:属性值,....}
// 在属性名后边加上?，表示属性是可选的，否则结构必须一样
let b :{name:string, age?:number};
b = {name:'张三'};
b = {name:'李四',age:18}

// 定义对象结构
// [变量:string]:类型   中括号表示属性名的类型；分号右边表示属性值的类型；并且可以写多个元素
let c: {name:string,[propName: string]:any};
c = {name: '王五', age: 18, gender: '男'}


// 定义函数结构
/* 设置函数结构的类型声明
*   语法：(形参:类型,形参:类型,...) => 返回值
*
*/
// let d:(a:number, b:number) => number */

/* 
*   数组的类型声明
*       类型[]
*       Array<类型>
*/
// string[] 表示字符串数组
// let a:string[];
// a = []

/* 
   元组：元组就是固定长度的数组
       语法：[类型,类型,类型]
*/
//  let a:[string, number]
//  a = ['hello', 123]


// enum
enum Gender{
    // Male = 1      // 也可以作赋值操作
    Male,      
    Female
}

let a:{name: string, gender:Gender};
a = {
    name:"张三",
    gender:Gender.Male  // 'male
}
console.log(a.gender === Gender.Male);  // true