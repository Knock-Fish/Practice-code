<template>
    <div>
       <About @snum="fnum"></About>
        <h3>父组件接收子组件的num值：{{getnum}}</h3>
    </div>
</template>

<script>
import About from './components/About'
export default {
  name:'App',
  data(){
    return{
        getnum:0
    }
  },
  components:{About},
  methods:{
    fnum(value){
        console.log(`子组件的num为：${value}`)
        return this.getnum = value
    }
  }
}
</script>

<style>
   
</style>