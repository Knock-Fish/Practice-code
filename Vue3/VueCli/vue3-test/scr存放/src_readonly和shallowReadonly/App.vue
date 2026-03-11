<template>
    <h1>当前sum的值：{{sum}}</h1>
    <button @click="sum++">点击sum+</button>
    <hr>
    <h1>{{name}}</h1>
    <button @click="person.name+='~'">修改名字</button>
    <hr>
    <h1>{{job.j.salary}}</h1>
    <button @click="job.j.salary++">涨薪</button>
</template>
<script>
import {reactive,ref,toRefs} from 'vue'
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

    // const x = toRefs(person)
    // console.log(x)

    return{
      sum,
      // name:toRef(person,'name'),
      // age:toRef(person,'age'),
      // salary:toRef(person.job.j,'salary')
      ...toRefs(person)
    }
  }

}
</script>

<style>

</style>
