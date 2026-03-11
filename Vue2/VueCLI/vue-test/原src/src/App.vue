<template>
    <div>
      <button @click="getbooks">获取书籍</button>
      <button @click="getgoods">获取商品</button>
    </div>
</template>

<script>
import axios from 'axios'
export default {
  name: 'App',
  methods:{
    getbooks(){
     axios.get('http://localhost:8080/webBook/books').then(
      response => {
        console.log('请求成功',response.data)
      },
      error => {
        console.log('请求失败',error.message)
      }
     )
    },
    getgoods(){
     axios.get('http://localhost:8080/webGoods/goods').then(
      response => {
        console.log('请求成功',response.data)
      },
      error => {
        console.log('请求失败',error.message)
      }
     )
    }
  }
}
</script>

