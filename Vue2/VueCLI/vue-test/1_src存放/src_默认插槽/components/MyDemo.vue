<template>
    <div class="category">
        <h3>{{title}}分类</h3>
        <!-- 默认插槽 -->
        <slot>我是默认的</slot>
    </div>
</template>

<script>
export default {
    props:['title'],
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