// 当前模块对 API 进行统一管理
import requests from './request'
// 三级联动接口
// 发请求：axios发送请求返回结果 Promise 对象
export const reqCategoryList = () => requests({url:'/categoryList',method:'get'})
