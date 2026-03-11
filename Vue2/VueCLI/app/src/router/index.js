// 配置路由文件
import Vue from 'vue'
import VueRouter from 'vue-router'
// 使用插件
Vue.use(VueRouter)
// 引入路由组件
import Home from '@/views/Home'
import Login from '@/views/Login'
import Register from '@/views/Register'
import Search from '@/views/Search'
// 配置路由
export default new VueRouter({
    // 配置路由
    routes:[
        {
            path:"/home",
            component:Home,
            meta:{show:true}
        },
        {
            path:"/login",
            component:Login,
            meta:{show:false}
        },
        {
            path:"/register",
            component:Register,
            meta:{show:false}
        },
        {
            name:"search",
            path:"/search",
            component:Search,
            meta:{show:true}
        },
        // 重定向，在项目运行起来的时候，访问 / 定向到首页
        {
            path:"*",       // 参数 * 或 / 
            redirect:"/home"
        }
    ]
})