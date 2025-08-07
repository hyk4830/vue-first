<template>
<el-card>
    <div class="title" >
        <el-row>
            <el-col :span="12">
                <span>内容表现趋势</span>
            </el-col>
            <el-col :span="12">
                <div class="button-zone">
                    <el-button :color="getColor('7天')"  @click="currentValue='7天'" >7天</el-button>
                    <el-button :color="getColor('30天')" @click="currentValue='30天'" > 30天</el-button>
                    <el-button :color="getColor('90天')" @click="currentValue='90天'">90天</el-button>
                </div>
                
            </el-col>
        </el-row>
    </div>
</el-card>
</template>
<script lang='ts' setup>
import {ref} from 'vue'
const currentValue=ref('7天')
const getColor=(str:string)=>{
    let result;
    if(currentValue.value===str){
        result='#172B4D'
    }else{
        result='#fff'
    }
    return result;
}

</script>
<style scoped>
.title{
    min-height: 400px;
}
.button-zone{
    display: flex;
    justify-content: end;
}
.el-button{
    border: 1px solid #bbb;
}
.el-button:hover{
    border: 1px solid #bbb;
    color: #409eff;
}
</style>