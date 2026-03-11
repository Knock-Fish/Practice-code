// 引入Vue核心库
import Vue from 'vue'
// 引入Vuex
import Vuex from 'vuex'
// 应用Vuex插件
Vue.use(Vuex)
// 创建actions对象——响应组件中用户的动作
const actions = {}
// 创建mutations对象——修改state中的数据
const mutations = {}
// 创建state 对象——保存具体的数据
const state = {}

// 创建并暴露 store
export default new Vuex.Store({
    actions,
    mutations,
    state
})