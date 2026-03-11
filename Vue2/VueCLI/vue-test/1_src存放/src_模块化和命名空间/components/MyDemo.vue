<template>
    <div>
        <h1>当前求和的值：{{sum}}</h1>
        <h2>当前求和的值放到10倍：{{bigSum}}</h2>
        <h3>{{name}}，{{msg}}</h3>
        <h3 style="color:red">当前人员组件的总人数为：{{personList.length}}</h3>
        <select v-model.number="n">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
        </select>
        <button @click="increment(n)">+</button>
        <button @click="decrement(n)">-</button>
        <button @click="incrementOdd(n)">值为奇数加</button>
        <button @click="incrementWait(n)">等0.5秒后加</button>
    </div>
</template>

<script>
    import {mapState, mapGetters,mapMutations,mapActions} from 'vuex'; 
    export default({
        name:'MyDemo',
        data(){
            return{
                n:1
            }
        },
        computed:{
            ...mapState('countAbout',['sum','name','msg']),
            ...mapState('personAbout',['personList']),
            ...mapGetters('countAbout',['bigSum'])
        },
        methods:{
            ...mapMutations('countAbout',{increment:'INSUM',decrement:'DESUM'}),
            ...mapActions('countAbout',{incrementOdd:'inSumOdd',incrementWait:'inSumWait'})
        }
    })
</script>

<style>
    button{
        margin-left: 10px;
    }
</style>