<template>
    <div class="category">
        <h3>{{title}}分类</h3>
        <!-- 作用域插槽 -->
        <slot :books="books"></slot>
    </div>
</template>

<script>
export default {
    props:['title'],
    data(){
    return{
      books:['西游记','水浒传','红楼梦','三国演义']
    }
  }
};
</script>

<style>
.category{
  width: 200px;
  height: 300px;
  background-color: skyblue;
  text-align: center;
}
ul{
    padding: 0;
}
li{
  list-style: none;
}
h3{
    text-align: center;
    background-color:orange;
}
</style>