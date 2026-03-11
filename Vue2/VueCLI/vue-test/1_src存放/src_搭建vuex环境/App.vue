<template>
    <div>
      <MyDemo/>
    </div>
</template>

<script>
import MyDemo from './components/MyDemo'
export default {
  name:'App',
  components:{MyDemo},
  mounted(){
    console.log('App',this)
  }
}
</script>

<style>

</style>