<template>
    <div>
        <theme-item style="margin-top: 10px; width: 230px;height: 50px; " 
            :bg-style="'background-color:'+getColor(index)"
            v-for="(item,index) in props.data" :key="index"
            @click="clickHandle(index)" >
        {{ item.label }}
    </theme-item>
    </div>
    
</template>
<script lang='ts' setup>
import {computed, onMounted, ref, watch} from 'vue'
import type { themeType } from './types';
import themeItem from './themeItem.vue'


interface props_extend extends themeType{
    isHover?:boolean
}
interface propsType{
    data:props_extend[];
    selectIndex:number;
}
const props=defineProps<propsType>();
const emit=defineEmits(['select']);
const currentValue=ref(0);
watch(()=>props.selectIndex,(newVal,oldVal)=>{
    //console.log('props->newVal',newVal);
    currentValue.value=newVal;
})
// const isHover=ref(false);
const getColor=(index:number)=>{
   if(index===currentValue.value){
        return '#234b7c';
    }else{
        return 'transparent';
   }
} 
const clickHandle=(index:number)=>{
    currentValue.value=index;
    let select_data=props.data[index];
    emit('select',select_data,currentValue.value);
}
onMounted(()=>{
    currentValue.value=props.selectIndex;
})
// console.log('props>',props)
</script>
<style scoped>

</style>