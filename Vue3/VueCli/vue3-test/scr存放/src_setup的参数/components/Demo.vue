<template>
    <h1>姓名：{{person.name}}</h1>
    <h1>年龄：{{person.age}}</h1>
    <slot name="qwe"></slot>
  <button @click="text">点击显示文本</button>
</template>

<script>
import { reactive } from 'vue'
export default {
    name:'Demo',
    props:['msg','school'],
    emits:['hello'],
    setup(props,context){
        const person = reactive({
            name:'张三',
            age:18
        })

        function text(){
            context.emit('hello',666)
        }

        return{
            person,
            text
        }
    },
}
</script>

<style>

</style>