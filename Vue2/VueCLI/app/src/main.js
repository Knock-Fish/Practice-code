import Vue from 'vue'
import App from './App.vue'
// 三级联动组件---全局组件
import TypeNav from '@/components/TypeNav'
Vue.component(TypeNav.name,TypeNav)

Vue.config.productionTip = false
// 引入路由
import router from '@/router'
// 引入store仓库
import store from '@/store'
// 引入Mockserver.js----mock数据
import '@/mock/mockServer';
new Vue({
  render: h => h(App),
  // 注册路由
  router,
  // 注册仓库
  store
}).$mount('#app')
