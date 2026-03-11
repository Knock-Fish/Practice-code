<template>
    <div class="con">
      <Category title="美食">
        <img src="../public/images/fj1.jpg" alt="">
      </Category>
      <Category title="书籍">
        <ul>
            <li v-for="(b,index) in books" :key="index">{{b}}</li>
        </ul> 
      </Category>
      <Category title="游戏">
        <video controls src="../public/video/MV.mp4"></video>
      </Category>
    </div>
</template>

<script>
import Category from './components/MyDemo'
export default {
  name:'App',
  components:{Category},
  data(){
    return{
      foods:['火锅','烧烤','水果','牛排'],
      games:['红色警戒','CS','罪恶都市','超级玛丽'],
      books:['西游记','水浒传','红楼梦','三国演义']
    }
  }
}
</script>

<style>
.con{
  display: flex;
  justify-content: space-around;
}
img{
  width: 100%;
}
video{
  width: 100%;
}
</style>