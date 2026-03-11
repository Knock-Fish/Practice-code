// axios 进行二次封装
import axios from "axios"
// 引入进度条
import nprogress from 'nprogress'
// 引入进度条样式
import "nprogress/nprogress.css"


// create方法创建 axios 实例
const request = axios.create({
    // 配置对象
    // 基础路径
    baseURL: "/categoryList",
    // 请求超时的时间
    timeout: 5000
})
// 请求拦截器：检测发送请求之前的数据
request.interceptors.request.use((config)=>{
    // config：配置对象
    // 进度条开始
    nprogress.start()
    return config
})

// 响应拦截器
request.interceptors.response.use(()=>{
    // 成功的回调函数：检测响应服务器返回的数据
    // 进度条结束
    nprogress.done()
    return resizeBy.data;
},(error)=>{
    // 响应失败的回调函数
    return Promise.reject(new Error('faile'))
})


// 对外暴露
export default axios