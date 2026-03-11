<template>
  <div>
    <h3>Home</h3>
    <div class="nav">
        <router-link class="inList" active-class="active" to="/home/news">News</router-link>
        <router-link class="inList" active-class="active" to="/home/message">Message</router-link>
    </div>
    <keep-alive include="News">
      <router-view></router-view>
    </keep-alive>
  </div>
</template>

<script>
export default {
    name:"Home"
}
</script>

<style>

</style>