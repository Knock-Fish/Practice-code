<template>
  <div>
    <h2>子组件的num值为：{{num}}</h2>
    <button @click="getNum">子转父</button>
  </div>
</template>

<script>
export default {
    name:'About',
    data(){
        return{
            num:0
        }
    },
    methods:{
      getNum(){
        this.num++
        this.$emit('snum',this.num)
      }
    }
}
</script>

<style>

</style>