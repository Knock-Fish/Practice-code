<template>
  <h1>姓名：{{name}}</h1>
  <h1>年龄：{{age}}</h1>
  <h1>工作岗位：{{job.type}}</h1>
  <h1>工作岗位：{{job.salary}}</h1>
  <button @click="changeInfo">修改个人信息</button>
</template>

<script>

import {ref,reactive} from 'vue'
export default {
  name: 'App',
  setup(){
    let name = ref('张三')
    let age = ref(18)
    const job = reactive({
      type:'前端',
      salary:'30k'
    })

    function changeInfo(){
      name.value = '李四'
      age.value = 48
      job.type = 'UI设计'
      job.salary = '20k'
    }
    return{
      name,
      age,
      job,
      changeInfo
    }
  }

}
</script>

<style>

</style>
