<template>
    <div class="con">
      <Category title="美食">
        <img  slot="center" src="../public/images/fj1.jpg" alt="">
        <div slot="footer" class="foot">
          <a href="https://www.baidu.com">美景</a>
          <a href="https://www.baidu.com">旅游</a>
        </div>
      </Category>
      <Category title="书籍">
        <ul slot="center">
            <li v-for="(b,index) in books" :key="index">{{b}}</li>
        </ul>
        <div slot="footer" class="foot">
          <a href="https://www.baidu.com">读好书</a>
          <a href="https://www.baidu.com">点击更多</a>
        </div>
      </Category>
      <Category title="游戏">
          <video slot="center" controls src="../public/video/MV.mp4"></video>
        <template v-slot:footer>
          <a href="#">音乐MV</a>
          <a href="#">更多MV</a>
        </template>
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
.con,.foot{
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