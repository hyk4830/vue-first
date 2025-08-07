<template>
<div class="root">
    <el-button   v-for="(item,index) in props.data"
        :key="index" 
        :color="getColor(item.value)" 
        @click="clickHandle(item.value)"  >
        {{ item.label }}
    </el-button>
</div>
</template>
<script lang='ts' setup>
import {ref} from 'vue'
import type { switchButtonType } from './types';
interface dataType{
    data:switchButtonType[]
}
const props=defineProps<dataType>();
const currentValue=ref('all');
const getColor=(value:string)=>{
    if(value===currentValue.value){
        return '#172B4D'
    }else{
        return '#fff'
    }
}
const emit=defineEmits(['select-type']);
const clickHandle=(value:string)=>{
    currentValue.value=value;
    const item=props.data.find(i=>i.value===currentValue.value);
    emit('select-type',item);
}
</script>
<style scoped>
.root{
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: start;
    padding-left: 30px;
}
.el-button{
    padding: 20px 20px;
    border-radius: 4px;
    border:  1px solid #bbb;
}
.el-button:hover{
    border: 1px solid #bbb;
    color: #409eff;
}
</style>