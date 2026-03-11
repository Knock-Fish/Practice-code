<template>
  <div>
    <h1>当前sum的值：{{sum}}</h1>
    <button @click="sum++">点击sum+</button>
    <hr>
    <h1>{{job.j.salary}}</h1>
    <button @click="job.j.salary++">涨薪</button>
    <hr>
    <h2 v-show="person.car">座驾信息：{{person.car}}</h2>
    <button @click="addCar">添加车</button>
    <button @click="changePrice">涨价</button>
    <button @click="showRawPerson">查看原数据</button>
    <video src="../public/MV.mp4" controls></video>
  </div>
</template>
<script>
import {reactive,ref,toRaw,toRefs,markRaw} from 'vue'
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

    function showRawPerson(){
      const p = toRaw(person)
      console.log(p)

      // const s = toRaw(sum)
      // console.log(s)
    }

    function addCar(){
      let car = {name:'奔驰',price:40}
      person.car = markRaw(car)
    }
    function changePrice(){
      person.car.price++
      console.log(person.car.price)
    }
    return{
      sum,
      person,
      showRawPerson,
      addCar,
      changePrice,
      ...toRefs(person)
    }
  }

}
</script>

<style>

</style>
