<template>
    <h1>当前x.y的值：{{sum}}</h1>
    <button @click="x.y++">点击sum+</button>
</template>
<script>
import {shallowReactive} from 'vue'
export default { 
  name: 'App',
  setup(){
    // let x = shallowRef({
    let x = shallowReactive({
      y:0
    })

    return{
      x,
    }
  }

}
</script>

<style>

</style>
