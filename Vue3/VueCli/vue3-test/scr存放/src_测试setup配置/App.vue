<template>
  <h1>{{name}}</h1>
  <h1>{{age}}</h1>
  <button @click="sayHi">自我介绍</button>
</template>

<script>


export default {
  name: 'App',
  setup(){
    let name = '张三'
    let age = 18

    function sayHi(){
      alert(`你好，我叫${name}，年龄${age}`)
    }
    return{
      name,
      age,
      sayHi
    }
  }

}
</script>

<style>

</style>
