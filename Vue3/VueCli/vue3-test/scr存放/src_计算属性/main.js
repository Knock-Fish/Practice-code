// 引入createApp工厂函数
import { createApp } from 'vue'
import App from './App.vue'
// 创建应用实例对象---app（类似于Vue2中的vm，但app比vm更“轻量”）
createApp(App).mount('#app')    // 方法：mount挂载    umount卸载


