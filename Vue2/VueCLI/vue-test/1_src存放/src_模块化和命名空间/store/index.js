// 引入Vue核心库
import Vue from 'vue'
// 引入Vuex
import Vuex from 'vuex'
// 导入countOptions模块
import countOptions from './modules/countOptions'
// 导入personOptions模块
import personOptions from './modules/personOptions'
// 应用Vuex插件
Vue.use(Vuex)


// 创建并暴露 store
export default new Vuex.Store({
    modules:{
        countAbout:countOptions,
        personAbout:personOptions
    }
})
    