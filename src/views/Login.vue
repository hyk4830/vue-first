<template>
<div class="login" :style="{'height':initHeight}">
    <div class="card">
        <div class="header">
            <span>欢迎您，请登录</span>
            <!-- <input type='text' v-chinese-only ></input> -->
        </div>
        <div class="content">
        <el-form ref="formRef" :model="form" label-width="0"
          :rules="rules" 
          >
            <el-form-item label="" prop="account">
                <el-autocomplete
                    placeholder="请输入账号"
                    class="input_underLine"
                    v-model="form.account"
                    value-key="account"
                    :fetch-suggestions="querySearch"
                    @select="inputSelect"
                    ref="accountRef">
                    <template #prefix>
                        <el-icon size="20px" ><User/></el-icon>
                    </template>
                </el-autocomplete>
            </el-form-item>
            <el-form-item label="" prop="password" >
                <el-input :type="passwordType" class="input_underLine" 
                placeholder="请输入密码"
                v-model="form.password"
                maxlength="20"
                @keyup.enter="LoginOn"
                clearable
                v-chinese-allow:no
                >
                <template #prefix>
                    <el-icon size="20px"><Lock/></el-icon>
                </template>
                <template #suffix >
                     <icon-svg 
                     :name="passwordType==='password' ? 'icon-eyeoff':'icon-eye' " 
                     class="icon"
                     @click="passwordType= passwordType==='password'? 'text':'password'"
                     />
                </template>
              </el-input>
            </el-form-item>
        </el-form>
        </div>
        <div class="passwordSet">
            <el-checkbox v-model="isRemindPassword" >记住密码</el-checkbox>
            <el-link type="primary"   @click="handleForgetPassword" >
                <template #default>
                    <span class="fogetPassword" >
                       忘记密码
                    </span>
                </template>
            </el-link>
            <el-link type="primary" class="registration" 
              @click="handleRegistration">
              注册
            </el-link>
        </div>
        <div class="footer" >
            <el-button type="primary" size="large" color="#234B7c" round
                @click="LoginOn(pageChange)" >
                <template #default>
                    <span class="loginButton">登录</span>
                </template>
            </el-button>
        </div>
    </div>
</div>
</template>
<script lang='ts' setup>
import {ref,onMounted,onBeforeUnmount} from 'vue'

import { User } from '@element-plus/icons-vue';
import {useRouter} from 'vue-router';
import fValidate from './Login/validate';//form输入验证
import Login from './Login/login'; //登录

//路由
const router=useRouter();

//密码验证
const {rules}=fValidate();
//登录
const {form,LoginOn,querySearch,passwordType,formRef,isRemindPassword}=Login();
//登录成功后，路由跳转
const pageChange=(path:string)=>{
    router.push({
        path:path
    })
}
const initHeight=ref('');
//初始化页面
const initWeb=()=>{
    initHeight.value=window.innerHeight+'px';
}
//在获取焦点状态下，再次点击时，触发输入建议
const accountRef=ref();
//从输入框选择的账号
const inputSelect=(item:any)=>{
    //console.log('选择的账号：',item);
    form.value=item;
}
const handleClick=()=>{
   // let res=form.value.account;
    form.value.account='';
    //form.value.account=res;
}
//注册
const handleRegistration=()=>{
    console.log('注册')
    router.push('./registration');
}
//忘记密码，找回
const handleForgetPassword=()=>{
    console.log('忘记密码');
}

onMounted(()=>{
    initHeight.value=window.innerHeight+'px';
    window.addEventListener('resize',initWeb);  
})
onBeforeUnmount(()=>{
    window.removeEventListener('resize',initWeb)
})
</script>
<style scoped>
.custom-message {
  top: 50% !important; /* 或者其他百分比值 */
  left: 50% !important; /* 或者其他百分比值 */
  transform: translate(-50%, -50%) !important; /* 居中调整 */
}
div.login{
    width: 100%;
    padding: 40px;
    display: flex;
    /* direction: rtl; */
    justify-content: center;
    align-items: center;
    background-image: url('../assets/image/loginBG.png');
    background-size:100% 100%;
    background-position: center;
    background-repeat: no-repeat;
    background-origin: border-box;
    /* background-clip: content-box; */
}
.card{
    width: 450px;
    min-height: 350px;
    border-radius: 30px;
    background-color: #fff;
    display: flex;
    -webkit-display:flex;
    flex-direction: column;
    -webkit-flex-direction:column;
    justify-content: start;
    align-items: center;
    text-overflow: ellipsis; /* 显示省略号 */
    animation: cardLoad 0.2s;
}
@keyframes cardLoad{
    0% {width: 0px;}
    100% { width: 450px;}
}
div.card div.header{
    width: 100%;
    height: 80px;
    display: flex;
    justify-content: center;
    align-items: end;
    font-size: 20px;
}
.content{
    margin:30px 0px 0px 0px;
    width: 60%;
    /* min-height: 200px; */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
.content .el-form{
    width: 100%;
}
.content .el-form .el-form-item {
    width: 100%;
    margin-bottom: 10px;
}
.content .el-form .el-form-item:last-child {
    width: 100%;
    margin-bottom: 0px;
}
/* .el-input{
    width: 100%;
    margin-top: 40px;
}
.el-input:first-child{
    margin-top: 10px;
} */
 .input_underLine {
    width: 100%;
    margin-top: 10px;
 }

.passwordSet{
    margin:10px auto;
    width: 60%;
    font-size: 12px;
    display: flex;
    align-items: center;
    line-height:1;
}
.passwordSet .el-checkbox{
    margin-right: auto;
}
.fogetPassword{
    font-size: 12px; 
    color: #666; 
    text-decoration: underline;
}
.fogetPassword:hover{
    color: #3498db;;
}
.passwordSet .registration{
    margin-left: 6px;
    font-size: 12px;
}
:deep(.passwordSet .el-checkbox__label){
    font-size: 12px;
}
/* :deep(.el-input__icon){
    font-size: 20px;
} */
:deep(.input_underLine .el-input__wrapper){
    border: none;
    border-bottom:1px solid #bbb;
    box-shadow: none;
    border-radius:0;
}
.footer{
    height: 70px;
    display: flex;
    justify-content: center;
    align-items: end;
}
.loginButton{
    padding: 0px 30px;
    font-size: 16px;
}

.icon{
    width: 18px;
    height: 18px;
    cursor: pointer;
}
</style>