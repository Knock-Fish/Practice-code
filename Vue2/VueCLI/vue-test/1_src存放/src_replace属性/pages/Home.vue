<template>
  <div>
    <h3>Home</h3>
    <div class="nav">
        <router-link replace class="inList" active-class="active" to="/home/news">News</router-link>
        <router-link replace class="inList" active-class="active" to="/home/message">Message</router-link>
    </div>
    <router-view></router-view>
  </div>
</template>

<script>
export default {
    name:"Home"
}
</script>

<style>

</style>