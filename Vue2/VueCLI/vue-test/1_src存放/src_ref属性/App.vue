<template>
  <div>
    <!-- ref标识 -->
    <h1 v-text="msg" ref="title"></h1>
    <button ref="btn" @click="showDOM">点击获取上方DOM元素</button>
    <MyDemo ref="demo"/>
  </div>
</template>

<script>
import MyDemo from './components/MyDemo'
export default {
  name: 'App',
  data(){
    return{
      msg:'你好'
    }
  },
  methods:{
    showDOM(){
      // $refs获取
      console.log(this.$refs.title) // 真实DOM元素
      console.log(this.$refs.btn)   // 真实DOM元素
      console.log(this.$refs.demo)  // MyDome组件的实例对象（VueComponent）
    }
  },
  components: {
    MyDemo
  }
}
</script>

<style>

</style>
