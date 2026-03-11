// 求和相关的配置
export default{
    namespaced:true,
    actions:{
        inSumOdd(context,value){
            console.log('actions中的inSumOdd被调用了')
            if(context.state.sum % 2){
                context.commit('INSUM',value)
            }   
        },
        inSumWait(context,value){
            console.log('actions中的nSumWait被调用了')
            setTimeout(()=>{
                context.commit('INSUM',value)
            },500)      
        },
    },
    mutations:{
        INSUM(state,value){
            console.log('mutations中的INSUM被调用了');
            state.sum += value
        },
        DESUM(state,value){
            console.log('mutations中的DESUM被调用了');
            state.sum -= value
        },
    },
    state:{
        sum:0,
        name:'张三',
        msg:'Hello World!',
    },
    getters:{
        bigSum(state){
            return state.sum*10
        }
    }
}