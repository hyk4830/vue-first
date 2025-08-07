<template>
<div>
    <el-card shadow="hover" >
        <el-image  :src="props.data.image" fit="cover" lazy>
            <template #placeholder>
                <div class="image-slot">
                    加载中<span class="dot" >...</span>
                </div>
            </template>
        </el-image>
        <!-- <el-image :src="img"></el-image> -->
        <template v-if="props.data.status==='success'">
            <!-- <el-button type="success" disabled size="small" round >{{ props.data.statusName }}</el-button> -->
            <div class=" status success" >
                {{ props.data.statusName }}
            </div>
        </template>
        <template v-else-if="props.data.status==='review'">
            <div class="status review" >
                {{ props.data.statusName }}
            </div>
        </template>
        <template v-else>
            <div class="status no-success" >
                {{ props.data.statusName }}
            </div>
        </template>
        <div class="descript" >
            <span class="title">{{trucatedText(props.data.descript?.title)}}</span><br>
            <span>{{trucatedText(props.data.descript?.content) }}</span>
        </div>
        <div class="useIfo">
            <el-row>
                <el-col :span="6">{{ props.data.readingVolumn==undefined? '--':props.data.readingVolumn }}</el-col>
                <el-col :span="6">{{ props.data.likesVolumn==undefined? '--':props.data.likesVolumn }}</el-col>
                <el-col :span="6">{{ props.data.forwardingVolumn==undefined? '--':props.data.forwardingVolumn }}</el-col>
                <el-col :span="6">{{ formattedDate }}</el-col>
            </el-row>
            
        </div>
    </el-card>
</div>
</template>
<script lang='ts' setup>
import type { propsType } from './types';
import {ref,defineProps, computed} from 'vue';
type dataType={
    data:propsType
}
const props=defineProps<dataType>();
import { parseISO,format} from 'date-fns';
const formattedDate=computed(()=>{
    if(props.data.createTime !=undefined)
    {
       let date=parseISO(props.data.createTime);
        return format(date,'yyyy-mm-dd');
    }else{
        return '---'
    }
})
const textMaxLength=30;//显示最大长度
const trucatedText=(stext:string)=>{
    return stext.length>textMaxLength ?stext.substring(0,textMaxLength)+'...':stext;
}
// console.log('props:',props)
</script>
<style scoped>
.el-card{
    height: 530px;;
    --el-card-padding:0px;
}
.el-card:hover{
    transform: translateY(-8px);
    transition: transform 0.3s;
}
.status{
    margin: 10px 20px;
    padding:3px 10px;
    background-color: #1dc188;
    border-radius: 20px;
    width: fit-content;
    color: #fff;
    font-size: 12px;
}
.success{
    background-color: #1dc188;
}
.review{
    background-color: #efa651;
}
.no-success{
    background-color: #dd5145;
}
.descript{
    margin: 10px 20px;
    line-height: 30px;
}

.descript span:first-child{
    font-weight: bold;
    font-size: 18px;
}

.useIfo{
    margin: 15px 20px;
    color: #666;
}
.el-image{
    width: 100%;
    height:300px;
}
.image-slot{
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>