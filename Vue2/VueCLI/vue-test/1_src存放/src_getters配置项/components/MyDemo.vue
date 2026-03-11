<template>
    <div>
        <h1>当前求和的值：{{$store.state.sum}}</h1>
        <h2>当前求和的值放到10倍：{{$store.getters.bigSum}}</h2>
        <select v-model.number="n">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
        </select>
        <button @click="increment">+</button>
        <button @click="decrement">-</button>
        <button @click="incrementOdd">值为奇数加</button>
        <button @click="incrementWait">等0.5秒后加</button>
    </div>
</template>

<script>
    export default({
        name:'MyDemo',
        data(){
            return{
                n:1
            }
        },
        methods:{
            increment(){
                this.$store.commit('INSUM',this.n)
            },
            decrement(){
                this.$store.commit('DESUM',this.n)
            },
            incrementOdd(){
                this.$store.dispatch('inSumOdd',this.n)
            },
            incrementWait(){
                this.$store.dispatch('inSumWait',this.n)
            }
        }
    })
</script>

<style>
    button{
        margin-left: 10px;
    }
</style>