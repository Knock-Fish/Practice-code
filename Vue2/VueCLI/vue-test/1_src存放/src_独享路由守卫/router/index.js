// 该文件专门用于创建整个应用的路由器
import VueRouter from "vue-router";
// 引入组件
import About from '../pages/About'
import Home from '../pages/Home'
import Message from '../pages/Message'
import News from '../pages/News'
import Detail from '../pages/Detail'
// 创建一个路由器
const router = new VueRouter({
    routes: [
        {
            name:'about',
            path: '/about',
            component: About,
            meta:{title:'关于'}
        },
        {
            path: "/home",
            component: Home,
            meta:{title:'主页'},
            children: [
                {
                    name:'news',
                    path: 'news',
                    component: News,
                    meta:{isAuth:true,title:'新闻'},
                    beforeEnter:(to,from,next) => {
                        console.log('独享路由守卫',to,from)
                        if(to.meta.isAuth){
                            if(localStorage.getItem('id') === '345'){
                                next()
                            }else{
                                alert('id不对，无权限查看！')
                            }
                        }else{
                            next()
                        }
                    }
                },
                {
                    name:'message',
                    path: 'message',
                    component: Message,
                    meta:{isAuth:true,title:'详情'},
                    children: [
                        {
                            name:'detail',
                            path: 'detail/:id/:title',
                            component: Detail,
                            props($route){
                                return {id:$route.query.id,title:$route.query.title}
                            }
                        }
                    ]
                }
            ]
        }
    ]
})
// // 全局前置路由守卫——初始化的时候被调用、每次路由切换之前被调用
// router.beforeEach((to,from,next)=>{
//     console.log('前置路由守卫',to,from)
//     if(to.meta.isAuth){
//         if(localStorage.getItem('id') === '345'){
//             next()
//         }else{
//             alert('id不对，无权限查看！')
//         }
//     }else{
//         next()
//     }
// })

// 全局后置路由守卫——初始化的时候被调用、每次路由切换之后
router.afterEach((to,from)=>{
    console.log('后置路由守卫',to,from)
    // 修改网页的title
    document.title = to.meta.title || 'Vue路由组件'
})


export default router