<template>
  <div>
    <MyDemo name="张三" gender="男" age="18" :sum="sum"/>
  </div>
</template>

<script>
import MyDemo from './components/MyDemo'
export default {
  name: 'App',
  data(){
    return{
      
    }
  },
  methods:{
    sum(n1, n2){
      console.log('我是App组件，已从MyDemo组件获取数据！',n1, '+', n2, '=',n1 + n2)
    }
  },
  components: {
    MyDemo
  }
}
</script>

