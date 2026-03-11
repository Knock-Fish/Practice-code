<template>
  <div>
    <MyDemo/>
    <hr>
    <MyPerson/>
  </div>
</template>

<script>
import MyDemo from './components/MyDemo'
import MyPerson from './components/MyPerson'
export default {
  name:'App',
  components:{MyDemo,MyPerson}
}
</script>

<style>

</style>