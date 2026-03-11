<template>
    <div>
        <h1>当前求和的值：{{sum}}</h1>
        <h2>当前求和的值放到10倍：{{bigSum}}</h2>
        <h3>{{name}}，{{msg}}</h3>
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
            // 借助mapState生成计算属性，从state中读取数据（对象写法）
            // ...mapState({sum:'sum',name:'name',msg:'msg'}),
            // 借助mapState生成计算属性，从state中读取数据。（数组写法）
            ...mapState(['sum','name','msg']),

            // 借助mapGetters生成计算属性，从
            // ...mapGetters({bigSum:'bigSum'})
            ...mapGetters(['bigSum'])
        },
        methods:{
            // increment(){
            //     this.$store.commit('INSUM',this.n)
            // },
            // decrement(){
            //     this.$store.commit('DESUM',this.n)
            // },

            // 借助mapMutations生成对应的方法，方法中会调用commit去联系mutations（对象写法）
            ...mapMutations({increment:'INSUM',decrement:'DESUM'}),

            // 借助mapMutations生成对应的方法，方法中会调用commit去联系mutations（数组写法）
            // ...mapMutations([INSUM','DESUM']),   // 记得调用要该 INSUM，DESUM

            // incrementOdd(){
            //     this.$store.dispatch('inSumOdd',this.n)
            // },
            // incrementWait(){
            //     this.$store.dispatch('inSumWait',this.n)
            // }

            // 借助mapActions生成对应的方法，方法中会调用dispatch去联系zctions（对象写法）
            ...mapActions({incrementOdd:'inSumOdd',incrementWait:'inSumWait'})

            // 借助mapActions 生成对应的方法，方法中会调用dispatch 去联系actions（数组写法）
            // ...mapActions(['inSumOdd','inSumWait'])





        }
    })
</script>

<style>
    button{
        margin-left: 10px;
    }
</style>