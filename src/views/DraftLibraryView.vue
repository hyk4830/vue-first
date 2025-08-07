<template>
<el-container class="template_root"  ref="rootRef" 
    v-loading="loading" 
    element-loading-text="拼命加载中..."
    :element-loading-spinner="Loading"
    element-loading-background="'rgba(255,255,255,0.7)'"
    >
    <el-header :height=el_headerHeight  >
        <div style="margin-top: 20px;">
            <div class="title">
                <span>草稿库</span><br>
                <span>管理您的创作内容和发布状态</span>
            </div>
            <div class="operation-zone" >
                <el-row>
                    <el-col :span="12">
                        <switch-button-group :data="(radioList as any)"
                            @select-type="select_type"></switch-button-group>
                    </el-col>
                    <el-col :span="12" >
                        <el-row type="flext" justify="end">
                            <div style="display: flex; align-items: center; height:78px; margin-right: 30px;" >
                                <span>排序</span>
                                <el-select v-model="orderSelect" style="width: 100px; margin-left: 10px;" >
                                    <el-option label="最近编辑" value="1"></el-option>
                                    <el-option label="创建时间" value="2"></el-option>
                                    <el-option label="阅读量" value="3" ></el-option>
                                </el-select>
                                <el-checkbox style="width: 0px; margin-left: 20px;"></el-checkbox>
                                <el-checkbox></el-checkbox>
                            </div>
                        </el-row>
                    </el-col>
                </el-row>
            </div>
        </div>
    </el-header>
    <el-main >
        <div class="article-content" >
                <el-row :gutter="20" v-for="n in card_typesetting.length" :key="n" >
                    <el-col :span="8" v-for="m in card_typesetting[n-1]" :key="m" style="margin-top: 20px;">
                        <info-card :data="cardData[3*(n-1)+m-1]"></info-card>
                    </el-col> 
                </el-row>
                 
        </div>
        <div class="article-data-pre">
            <div class="header">
                <span>数据概览</span><br>
                <span>您内容的表现和粉丝互动数据</span>
            </div>
            <div class="data-main">
                <el-row :gutter="20">
                  <el-col v-for="(item,index ) in dataOverView_data"
                   :span="data_col_span(index)" >
                        <data-over-view :data="item"></data-over-view>
                    </el-col>
                </el-row>
                <el-row :gutter="20" style="margin-top: 20px;">
                    <el-col :span="12">
                        <performance-trend></performance-trend>
                    </el-col>
                    <el-col :span="12">
                        <performance-trend></performance-trend>
                    </el-col>
                </el-row>
            </div>
        </div>
    </el-main>
</el-container>
</template>
<script lang="ts" setup >
import { nextTick, onBeforeUpdate, onMounted, reactive, ref, watch} from 'vue'
import type { propsType as cardType,dataOverViewType } from '@/components/draftLibrary/types';
import InfoCard from '@/components/draftLibrary/InfoCard.vue';
import dataOverView from '@/components/draftLibrary/DataOverView.vue';
import PerformanceTrend from '@/components/draftLibrary/PerformanceTrend.vue';
import switchButtonGroup from '@/components/draftLibrary/switchButtonGroup.vue';
import type {propsType as articleType} from '@/components/draftLibrary/types'
import axios from 'axios';
import { number } from 'echarts';
import { Loading } from '@element-plus/icons-vue';
import { loginUserStore } from '@/stores/login';
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router';


// axios.defaults.baseURL="http://172.16.41.225:9016"
type typeItemType={
    value:string;
    label:string;
}
const loginUserInfo=loginUserStore();
const loading=ref(true);
const radioList=ref<typeItemType[]>([]);
//获取类型列表
const getSelectTypes=async()=>{
    let data=await axios.get("/api/article/typesInfo");
    if(data.data.code===200){
        return data.data.data;
    }else{
        return [];
    }
}

//获取对应类型的数据
const getArticleList=async (sType:string,account:string)=>{
   // console.log('userinfo:',loginUserInfo.currentUser)
    let data=await axios.get("/api/article/getList",{
        params:{
            type:sType,
            account:account
        }
    })
    if(data.data.code===200){
        return data.data.data;
    }else{
        return [];
    }
}

const select_type=(sel_item:typeItemType)=>{
    radioSelect.value=sel_item.value;
}
const orderSelect=ref('1');
const radioSelect=ref('all');
const el_header_height=190;
const el_headerHeight=ref('');
const el_mainHeight=ref('');
const rootRef:any=ref(null);

const cardData=reactive<articleType[]>([]);
const card_typesetting=ref<number[]>([]);
const InitCardList=(strValue:string,account:string)=>{
    getArticleList(strValue,account).then((res)=>{
        //console.log('articleList>',res)
        cardData.splice(0,cardData.length);//清空数组
        cardData.push(...res);
        card_typesetting.value=[];//清空排版数据
        for (let i=0;i< Math.floor(cardData.length/3);i++){
            card_typesetting.value.push(3)
        }
        let remainder=cardData.length%3;
        if(remainder!==0){
            card_typesetting.value.push(remainder);
        }
        loading.value=false;
        // console.log('cardData>',cardData);
        // console.log('card_typesetting>',card_typesetting.value)
    })
}
watch(radioSelect,(newVal:any,oldVal:any)=>{
    //console.log('watch>>>');
    InitCardList(newVal,loginUserInfo.currentUser.account);
    // console.log('newVal:>',newVal);
    // console.log('radioSelect:',radioSelect.value)
})
//已增加登录页，此方法暂时不用
// loginUserInfo.$subscribe((mutation,state)=>{
//     console.log('发生变化了:',state.currentUser)
//     //获取值
//     if(radioSelect.value !='all')
//         radioSelect.value='all';
//     else{
//         InitCardList('all',loginUserInfo.currentUser.account);
//     }   
// })

const data_col_span=(index:any)=>{
    let num:number;
    if(index<dataOverView_data.length-1){
        num=Math.floor(24/ dataOverView_data.length);
    }else{
        num=24- Math.floor(24/ dataOverView_data.length)*3;
    }
    return num;
}
const dataOverView_data:dataOverViewType[]=reactive<dataOverViewType[]>([
    {
        fString:'阅读量',
        sString:'43651',
        tString:'8.3%环比上周'
    },{
        fString:'互动量',
        sString:'5248',
        tString:'12.5%环比上周'
    },{
        fString:'粉丝总数',
        sString:'12835',
        tString:'5.2%环比上周'
    },{
        fString:'平均停留时间',
        sString:'4分12秒',
        tString:'2.1%环比上周'
    }
])
//判断是否初次加载(根据状态判断是否初次加载，
// 初次加载时，数据由用户loginUserInfo.$subscribe更新)


onMounted(()=>{
    getSelectTypes().then((res)=>{
        radioList.value=res;
    })
   // console.log('moduleStats:',moduleStats.isLogined)
   //刷新页面时，判断处理
   //若在当前页刷新时，暂无登录信息，在loginUserInfo.$subscribe中获取数据
   //若在其他页面刷新时，存在登录信息（isLogined===true),在此处获取数据
   //已增加登录，并在路由跳转前处理，此处处理放弃 
   // if(moduleStats.drafLibrary.isFirstLoad===true && moduleStats.isLogined===false ){
    //     moduleStats.drafLibrary.isFirstLoad=false;
    // }else{
    //     InitCardList(radioSelect.value,loginUserInfo.currentUser.account);
    // }
    // InitCardList(radioSelect.value);
    InitCardList(radioSelect.value,loginUserInfo.currentUser.account);
    el_headerHeight.value=el_header_height+'px';
    //console.log('height>>>',rootRef?.value.getBoundingClientRect().height)
    // el_mainHeight.value=rootRef.value.element.offsetHeight
})

</script>

<style scoped>
.el-main{
    padding-top: 0px;
}
.title >span:first-child{
     font-size: 26px;
}
.operation-zone{
    margin: 20px 20px 0px 0px;
    height: 78px;
    background-color: white;
    border-radius: 8px;
    box-shadow: -1px 1px 2px #ddd;
}
.select-type-button{
    margin: 20px 10px;
}
.select-type-button:first-child{
    margin-left: 40px;
}
.article-data-pre{
    margin-top: 30px;
    font-size: 16px;
    line-height: 35px;
}
.article-data-pre .header span:first-child{
    font-size: 26px;
    font-weight: bold;
}
.article-data-pre .data-main{
    margin-top: 30px;
}
</style>