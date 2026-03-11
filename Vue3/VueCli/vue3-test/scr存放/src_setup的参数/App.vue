<template>
  <Demo @hello="showHelloMsg" msg="你好啊" school="蓝翔">
    <template v-slot:qwe>
      <h2>学习</h2>
    </template>
  </Demo>
</template>

<script>

import Demo from './components/Demo.vue'
export default {
  name: 'App',
  components:{Demo},
  setup(){
    function showHelloMsg(value){
      alert(`我收到的参数是：${value}`)
    }
    return{
      showHelloMsg
    }
    
  }

}
</script>

<style>

</style>
