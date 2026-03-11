<template>
    <h1>当前sum的值：{{sum}}</h1>
    <button @click="sum++">点击sum+</button>
    <hr>
    <h1>{{person.name}}</h1>
    <button @click="person.name+='~'">修改名字</button>
    <hr>
    <h1>{{msg}}</h1>
    <button @click="msg+='!'">修改文本</button>
</template>
<script>
import {reactive,ref,watch} from 'vue'
export default { 
  name: 'App',
  setup(){
    let sum = ref(0)
    let msg = ref('你好啊')
    let person = reactive({
      name:'张三',
      age:18,
      job:{
        j1:{
          salary:20
        }
      }
    })

    // 情况一：监视ref所定义的一个响应式数据
    // watch(sum,(nawValue,oldValue)=>{
    //   console.log('(sum变化了',nawValue,oldValue)
    // })

    // 情况二：监视ref所定义的多个响应式数据
    // watch([sum,msg],(nawValue,oldValue)=>{
    //   console.log('person变化了',nawValue,oldValue)
    // },{immediate:true})

    // 情况三：监视reactive所定义的一个响应式数据的全部属性，
    /*  注意：
        此次person对象无法正确的获取oldValue
        强制开启了深度监视（depp配置无效）
    */
      // watch(person.value,(newValue,oldValue)=>{
      //   console.log('person变化了',newValue,oldValue)
      // },{deep:false})  //depp配置无效

    // 情况四：监视reactive所定义的一个响应式数据中的某个属性
    // watch(()=>person.name,(newValue,oldValue)=>{   // ()=>person.name为基本字符串，可以拿到oldValue
    //   console.log('person的name变化了',newValue,oldValue)
    // })

    // 情况五：监视reactive所定义的一个响应式数据中的某些属性
    // watch([()=>person.name,()=>person.age],(newValue,oldValue)=>{
    //   console.log('person的name或age变化了',newValue,oldValue)
    // })

    // 特殊情况
    watch(()=>person.job,(newValue,oldValue)=>{
      console.log('person的name或age变化了',newValue,oldValue)  // 此次拿不到oblValue
    },{deep:true})  // 此次由于监视的是reactive所定义的对象中的某个属性，所以deep配置有效



    return{
      person,
      sum,
      msg
    }
  }

}
</script>

<style>

</style>
