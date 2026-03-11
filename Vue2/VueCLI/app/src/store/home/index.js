import { reqCategoryList } from '@/api'
// home小仓库
// state存储数据
const state = {
    categoryList: []
}
// action处理业务逻辑，也可以处理异步
const actions = {
    // 通过API里面的接口函数借用，向服务器发送请求，获取服务器的数据
    async categoryList({ commit }) {
        let result = await reqCategoryList();
        if (result.status == 200) {
            commit("CATEGORYLIST", result.data)
        }
    }
}
// mutations方法修改state
const mutations = {
    CATEGORYLIST(state, categoryList) {
        state.categoryList = categoryList
    }
}
// getters简化仓库数据
const getters = {}

// 对外暴露Store类的一个实例
export default {
    state,
    mutations,
    actions,
    getters
}