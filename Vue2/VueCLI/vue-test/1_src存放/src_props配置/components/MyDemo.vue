<template>
    <div>
        <h1>{{ msg }}</h1>
        <h1>姓名：{{ name }}</h1>
        <h1>性别：{{ gender }}</h1>
        <h1>年龄：{{ age }}</h1>
        <button @click="add">点击</button>
    </div>
</template>

<script>
export default {
    data(){
        return{
            msg: '学习Vue',
            num1: 10,
            num2: 20
        }
    },
    props:['name','gender','age','sum'],
    methods:{
        add(){
            this.sum(this.num1, this.num2)
        }
    }
    
};
</script>
<style scoped>
    h1{
        background-color: orange;
    }
</style>