<template>
    <div>
        <h1>{{name}}</h1>
    </div>
</template>

<script>
export default {
    data(){
        return{
            name:'张三'
        }
    }
};
</script>
<style scoped>
    h1{
        background-color: orange;
    }
</style>