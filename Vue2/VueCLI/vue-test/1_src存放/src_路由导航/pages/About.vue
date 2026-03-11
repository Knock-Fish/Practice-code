<template>
  <div>
    <h3>About</h3>
  </div>
</template>

<script>
export default {
    name:"About",
    beforeRouteEnter(to,from,next){
      console.log('About----beforeRouteEnter',to,from)
      if(to.meta.isAuth){
          if(localStorage.getItem('id') === '345'){
              next()
          }else{
              alert('id不对，无权限查看！')
          }
      }else{
          next()
      }
    },
    beforeRouteLeave(to,from,next){
      console.log('About----beforeRouteLeave',to,from)
      next()
    }
}
</script>

<style>

</style>