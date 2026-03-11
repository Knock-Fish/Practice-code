<template>
  <div>
        <div class="row">
            <div class="title">
                <h1>Vue router</h1>
            </div>
            <div class="demo">
                <!-- <a class="list" href="">About</a>
                <a class="list" href="">Home</a> -->
                <router-link class="list" active-class="active" to="/about">About</router-link>
                <router-link class="list" active-class="active" to="/home">Home</router-link>
            </div>
            <div class="text">
                <router-view></router-view>
            </div>
        </div>
    </div>
</template>

<script>
import MyAbout from './pages/MyAbout'
import MyHome from './pages/MyHome'
export default {
  name:'App',
  components:{MyAbout,MyHome}
}
</script>

<style>
    .row {
          float: left;
          width: 80%;
          height: 70%;
        }
        .title{
            text-align: center;
            border-bottom: 1px solid gray;
            margin-bottom: 10px;
        }
        .demo{
            float: left;
            height: 100px;
        }
        .list:nth-child(2) {
            border-radius: 0 0 12px 12px;
            border-top: none;
        }

        .list:nth-child(1) {
            border-radius: 12px 12px 0 0;
        }
        .list {
            display: block;
            width: 100px;
            height: 50px;
            text-align: center;
            line-height: 50px;
            text-decoration: none;
            border: 1px solid black;
        }
        .list:hover {
            background-color: gainsboro;
        }
        .text{
            float: left;
            margin-left: 20px;
        }
        .active{
          background-color: skyblue;
        }
</style>