<template>
    <h1>当前sum的值：{{sum}}</h1>
    <button @click="sum++">点击sum+</button>
    <hr>
    <h1>{{person.name}}</h1>
    <button @click="person.name+='~'">修改名字</button>
    <hr>
    <h1>{{person.job.j.salary}}</h1>
    <button @click="person.job.j.salary++">涨薪</button>
</template>
<script>
import {reactive,ref,watchEffect} from 'vue'
export default { 
  name: 'App',
  setup(){
    let sum = ref(0)
    let person = reactive({
      name:'张三',
      age:18,
      job:{
        j:{
          salary:20
        }
      }
    })
    watchEffect(()=>{
      const x1 = sum.value
      const x2 = person.job.j.salary
      console.log('watchEffect配置的回调执行了',x1,'@@@',x2)
    })

    return{
      person,
      sum
    }
  }

}
</script>

<style>

</style>
