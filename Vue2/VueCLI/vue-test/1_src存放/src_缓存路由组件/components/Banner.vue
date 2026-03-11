<template>
    <div class="title">
        <h1>Vue router</h1>
        <button @click="back">后退</button>
        <button @click="forward">前进</button>
        <button @click="test">go</button>
    </div>
</template>

<script>
export default {
    name:'Banner',
    methods:{
        back(){
            this.$router.back()
        },
        forward(){
            this.$router.forward()
        },
        test(){
            // go的参数：正数为前进，负数为后退，0为刷新页面
            this.$router.go(2)
        }
    }
}
</script>

<style>

</style>