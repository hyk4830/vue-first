<template>
<div class="user-info-root">
    <el-image :src="src" lazy loading="lazy" fit="cover" alt="无头像"
        style="width: 50px ;height: 50px;"></el-image>
    <div class="user-info-txt">
        <span>{{userName}}</span><br>
        <span>{{levelName}}</span>    
    </div>
    <div class="operation">
        <el-tooltip effect="light" placement="top"
            content="退出">
            <icon-svg   :name="exitIconName"  class="icon-exit"
            @mousemove="handleExitEnter" @mouseout="handleExitOut" 
            @click="handleExit" /> 
        </el-tooltip>
    </div>
   
</div>
</template>
<script lang='ts' setup>
import {onMounted, ref} from 'vue';
const props=defineProps<{
    src:string|undefined;
    account:string|undefined;
    userName:string|undefined;
    level:string|undefined;
    levelName:string|undefined
}>();
const exitIconName=ref('icon-exit');
const handleExitEnter=()=>{
    exitIconName.value='icon-exitHover'
}
const handleExitOut=()=>{
    exitIconName.value='icon-exit';
}

const emit=defineEmits(['exit']);
//退出登录
const handleExit=()=>{
//  退出登录，退出当前页面，并跳转至登录页，需清除存储的相关数据
    emit('exit');
}
</script>
<style scoped>

.user-info-root{
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
}
.el-image{
    border-radius: 50% 50%;
}
.user-info-txt{
    margin-left: 15px;
    line-height: 20px;
}
.user-info-txt span:last-child{
    font-size: 12px;
    color: #6D9896;
} 
.operation{
    margin-left: auto;
    margin-right: 5px;
    align-self: flex-center;
    display: flex;
    /* flex-direction: column; */
    align-items: center;
    /* justify-content: end; */
}
.icon-exit{
    width: 20px;
    height: 20px;
    margin-right: 8px;
    cursor: pointer;
}
</style>