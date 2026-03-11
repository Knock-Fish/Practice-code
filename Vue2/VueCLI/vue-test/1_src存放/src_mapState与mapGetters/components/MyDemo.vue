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
        <button @click="increment">+</button>
        <button @click="decrement">-</button>
        <button @click="incrementOdd">值为奇数加</button>
        <button @click="incrementWait">等0.5秒后加</button>
    </div>
</template>

<script>
    import {mapState, mapGetters} from 'vuex'; 
    export default({
        name:'MyDemo',
        data(){
            return{
                n:1
            }
        },
        computed:{
            // sum(){
            //     return this.$store.state.sum
            // },
            // name(){
            //     return this.$store.state.name
            // },
            // msg(){
            //     return this.$store.state.msg
            // },

            // 借助mapState生成计算属性，从state中读取数据（对象写法）
            // ...mapState({sum:'sum',name:'name',msg:'msg'}),
            // 借助mapState生成计算属性，从state中读取数据。（数组写法）
            ...mapState(['sum','name','msg']),

            /* 
            bigSum(){
                return this.$store.getters.bigSum
            }
             */
            // 借助mapGetters生成计算属性，从
            // ...mapGetters({bigSum:'bigSum'})
            ...mapGetters(['bigSum'])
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