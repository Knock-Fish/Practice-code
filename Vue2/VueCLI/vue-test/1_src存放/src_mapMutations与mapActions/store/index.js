// 引入Vue核心库
import Vue from 'vue'
// 引入Vuex
import Vuex from 'vuex'
// 应用Vuex插件
Vue.use(Vuex)
// 创建actions对象——响应组件中用户的动作
const actions = {
    // inSum(context, value){
    //     console.log('actions中的insum被调用了')
    //     context.commit('INSUM',value)
    // },
    // deSum(context,value){
    //     console.log('actions中的desum被调用了')
    //     context.commit('DESUM',value)
    // },
    inSumOdd(context,value){
        console.log('actions中的inSumOdd被调用了')
        if(context.state.sum % 2){
            context.commit('INSUM',value)
        }   
    },
    inSumWait(context,value){
        console.log('actions中的nSumWait被调用了')
        setTimeout(()=>{
            context.commit('INSUM',value)
        },500)      
    },
}
// 创建mutations对象——修改state中的数据
const mutations = {
    INSUM(state,value){
        console.log('mutations中的INSUM被调用了');
        state.sum += value
    },
    DESUM(state,value){
        console.log('mutations中的DESUM被调用了');
        state.sum -= value
    }
}
// 创建state 对象——保存具体的数据
const state = {
    sum:0,
    name:'张三',
    msg:'Hello World!'
}

// 创建getter对象 用于将state中的数据进行加工
const getters = {
    bigSum(state){
        return state.sum*10
    }
}

// 创建并暴露 store
export default new Vuex.Store({
    actions,
    mutations,
    state,
    getters
})