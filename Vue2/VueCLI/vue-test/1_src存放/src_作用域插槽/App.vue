<template>
    <div class="con">
        <Category title="书籍">
          <template slot-scope="booksData">
            <ul>
                <li v-for="(g,index) in booksData.books" :key="index">{{g}}</li>
            </ul>
          </template>
        </Category>
    </div>
</template>

<script>
import Category from './components/MyDemo'
export default {
  name:'App',
  components:{Category},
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