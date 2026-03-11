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
            <div class="main-text">
                <div class="text">
                    <router-view></router-view>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import About from './pages/About'
import Home from './pages/Home'
export default {
  name:'App',
  components:{About,Home}
}
</script>

<style>
    .row {
        float: left;
        width: 80%;
        height: 500px;
        }
        .title{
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
            background-color: skyblue;
        }
        .main-text{
            float: left;
            margin-left: 20px;
        }
        .inList{
            display: inline-block;
            width: 75px;
            height: 35px;
            text-align: center;
            line-height: 35px;
            text-decoration: none;
            border: 1px solid black;
        }
        .inList:nth-child(2){
            border-left: none;
        }
        .nav{
            margin-top: 35px;
        }
        .inList:hover{
            background-color: skyblue;
        }
        .active{
          background-color: skyblue;
        }
</style>