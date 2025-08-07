<template>
    <el-container class="page">
        <el-aside width="260px" :style="{height:asideHeight}">
            <el-container class="list">
                <el-header >
                   <span style="margin-left: 20px;" >创作中心</span> 
                </el-header>
                <el-main :style="{height:listMainHeight}">
                    <themelist  :select-index="themeSelectInfo.themeSelectInfo.selectIndex"
                        :data="(theme_data as any)"
                        @select="themeSelectHandle" ></themelist>
                </el-main>
                <el-footer :style="{height:list_footer_height+'px'}" >
                    <user-info 
                        :account="loginUser.currentUser.account" 
                        :user-name="loginUser.currentUser.accountName"
                        :level="loginUser.currentUser.level"
                        :level-name="loginUser.currentUser.levelName"
                        :src="loginUser.currentUser.photo"
                        @exit="LoginOut"></user-info>
                </el-footer>
            </el-container>
        </el-aside>
        <el-main class="page-main"  :style="{height:asideHeight}">
            <el-container >
                <el-header v-show="searchShow"  >
                    <el-row type="flex"  justify="start"  >
                            <el-col :span="20" class="inputCol" >
                                <el-input type="text" placeholder="搜索草稿、素材或评论"></el-input>
                            </el-col>
                            <el-col :span="1"    >
                                <div class="col-div-dot"  >
                                    <el-badge is-dot   badge-style="width:10px;height:10px;" ></el-badge>
                                </div>
                            </el-col>
                            <el-col :span="3"  >
                                <div class="col-div-newcontent">
                                    <el-button type="primary">新建内容</el-button>
                                </div>
                            </el-col>
                    </el-row>
                </el-header>
                <el-main style="overflow: auto; " :style="{height:contentMainHeight}">
                    <router-view></router-view> 
                </el-main>
            </el-container>
        </el-main>
</el-container>     
</template>
<script lang="ts" setup>
import {computed, onMounted, ref,onBeforeUnmount, nextTick, onBeforeMount, watch} from 'vue';
import themelist from '@/components/mainPage/themelist.vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { OpenLoading,CloseLoading } from '@/ts/LoadingService';
import UserInfo from '@/components/UserInfo.vue';


import mainPageVM from './mainPage/mainPage';

const {searchShow,
        theme_data,
        themeSelectInfo,
        themeSelectHandle,
        asideHeight,
        listMainHeight,
        contentMainHeight,
        list_footer_height,
        loginUser
    }=mainPageVM();

import { loginService } from '@/ts/loginService';
// const linkData=async ()=>{
//     return Promise.all([getUserInfo(),getThemeList()])
// }
// const getUserData=async()=>{}
const itemtypetest:itemType={value:'0',label:'零'}

const router=useRouter();
//退出登录
const LoginOut=()=>{
    //console.log('退出登录');
    loginService.loginOut().then(res=>{
        router.push('/login');
    }).catch(err=>{
        console.error('loginOut:err>',err);
        router.push('/login');
    })
}
onMounted(()=>{
    OpenLoading();
    
   
    nextTick(()=>{
       // console.log('close')
        CloseLoading();
    })
})

</script>
<style scoped>
.el-container,.el-aside ,.el-header ,.el-main,.el-footer{
    margin: 0px;
    padding: 0px;
}
.page > .el-aside{
    background-color: #172b4d;
    min-height: 600px;
}
.page-main >.el-container >.el-header{
    background-color: white;
    height: 90px;
}
.page-main >.el-container  >.el-main{
    background-color: #f3f4f6;
    border-top: 1px solid #c1c1c1;
    padding-top: 1px;
}
.page-main >.el-container>.el-header>.el-row{
    height: 100%;
    background-color: #fff;
}
.col-div-dot{
    width: 100%;
    height: 100%;
    display: flex;
    align-items:end;
    justify-content: end;
    padding-bottom: 10px;
}
.col-div-newcontent{
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

}
.inputCol{
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-left: 40px;
}
.el-input{
    width: 400px;
    font-size: 16px;
    height: 45px;
}
.list {
    line-height: 60px;
    color: #fff;
    padding-left: 10px;
    padding-right: 10px;
}
.list >.el-header{
    font-size: 26px;
    height: 100px;
    line-height: 100px;
}
.list >.el-main{
    font-size: 18px;
    color: #fff;
    min-height: 400px;
}
.theme{
    margin-left: 10px;
    font-size: 18px;
    line-height: 70px;
}

</style>