<template>
<div class="registerRoot" :style="{height:initWebHeight}">
    <div class="bg"></div>
    <div :class="['content',isLeave?'content_leave':'']">
        <div class="close" @click="handleClose">
            <el-icon size="20px"><Close/></el-icon>
        </div>
        <div class="wellcome" >
            <span>欢迎您</span>
        </div>
        <div class="register">
          <div class="item title"> 注册新用户</div>
             <el-form class="item userInfo"  
                :model="formData" 
                :rules="rules" 
                label-width="100px" 
                ref="formRef">
             <el-form-item label="账号：" prop="account" >
                <el-input v-model="formData.account" ></el-input>
             </el-form-item>
                <el-form-item label="用户名：" prop="accountName" >
                    <el-input v-model="formData.accountName" ></el-input>
                </el-form-item>
                <el-form-item label="密码：" prop="password">
                    <el-input v-model="formData.password" type="password">
                    </el-input>
                </el-form-item>
                <el-form-item   label="确认密码：" prop="confirmPassword">
                    <el-input v-model="formData.confirmPassword" type="password"></el-input>
                </el-form-item>
                <el-form-item label="上传头像">
                    <el-upload ref="uploadRef"  class="avatar" 
                        action="#"
                        list-type="picture-card"
                        :on-success="handleAvatarSuccess"
                        :on-error="handleError"
                        :beforeAvatarUpload="beforeAvatarUpload"
                        :on-change="handleChange"
                        :file-list="file_List"
                        :auto-upload="false"
                        >
                      <template #default>
                         <el-icon v-if="!isSelectAvatar"><Plus/></el-icon>
                         <el-icon v-else><Refresh/></el-icon>
                      </template>
                      <template #file="{file}">
                        <div class="thumbnail" v-sho  >
                          <div class="picture">
                             <img width="100%" :src="file.url" alt=""></img>
                          </div>
                          <div class="handle" >
                            <span class="handle_item" @click="handlePictrueCardView(avatarFile)" >
                              <el-icon style="color: #fff;"><ZoomIn/></el-icon>
                            </span>   
                            <span class="handle_item" v-if="!disabled" @click="handeRemove(avatarFile)" >
                                <el-icon><Delete/></el-icon>
                            </span>
                            </div>   
                        </div>
                        </template>
                    </el-upload>
                    
                </el-form-item>
            </el-form>
            <div class="item">
                <el-button type="primary" plain @click="handleClose">取消</el-button>
                <el-button type="primary" @click="submitForm">确认</el-button>
            </div>
        </div>
       <el-dialog v-model="dialogVisible"  class="imgPreview" :center="true">
        <template #default>
            <img :src="dialogImageUrl" alt="" style="margin: auto;max-width: 100%;"/>
        </template>
        </el-dialog>
    </div>
</div>
</template>
<script lang='ts' setup>
import { Close, Plus } from '@element-plus/icons-vue';
import axios from 'axios';
import { ElMessage, ElMessageBox } from 'element-plus';
import {onMounted, reactive, ref} from 'vue';
import { useRouter } from 'vue-router';
const initWebHeight=ref('');
interface formType extends User{
    password:string;
    confirmPassword:string
}
const formData=reactive<formType>({
    ID:'',
    account:'',
    accountName:'',
    password:'',
    confirmPassword:'',
    level:'',
    levelName:'',
    photo:'',
    createTime:'',
    token:''
});
//数据规则验证
const validateConfirmPassword=(rule:any,value:any,callback:any)=>{
    if(value!==formData.password){
        callback(new Error('两次输入的密码不一致'));
    }else{
        callback();
    }
}
const rules={
  account:[
      {required:true,message:'请输入账号',trigger:'blur'},
      {min:3,max:50,message:'长度在3到50个字符',trigger:'blur'}
  ],
  accountName:
  [
    {required:true,message:'请输入用户名',trigger:'blur'},
    {min:2,max:50,message:'长度在2到50个字符',trigger:'blur'}
  ],
  password:[
    {required:true,message:'请输入密码',trigger:'blur'},
    {min:6,max:50,message:'长度在6到50个字符',trigger:'blur'}
  ],
  confirmPassword:[
    {required:true,message:'请再次输入密码',trigger:'blur'},
    {validator:validateConfirmPassword,trigger:'blur'}
  ]
}
//关闭
const isLeave=ref(false);
const handleClose=()=>{
    isLeave.value=true;
    setTimeout(()=>{
        router.push({path:'/login'});
    },400);
    
}
//提交数据,以及跳转
const avatarFile=ref();
const isSelectAvatar=ref(false);
const formRef=ref();
const uploadRef=ref();
const file_List=ref([] as any);
const router=useRouter();
const submitForm=()=>{
    formRef.value.validate((valid:any)=>{
        if(valid){
            //验证成功
            let fd=new FormData();
            fd.append('account',formData.account);
            fd.append('accountName',formData.accountName);
            fd.append('password',formData.password);
            fd.append('level','4');
            if(avatarFile.value!==undefined)
                fd.append('photo',avatarFile.value.raw,avatarFile.value.name);
            axios.post('/api/user/register',fd,{
                headers:{
                    'Content-Type':'multipart/form-data'
                }
            }).then((response)=>{
                if(response.status===200 && response.data.statusCode===200){
                   ElMessageBox({
                        title:'提示',
                        type:'success',
                        message:'恭喜您，注册成功！'
                    }).then(t=>{
                        router.push({path:'/login',
                            query:{
                                account:formData.account,
                                password:formData.password
                            }
                        })
                    })
                     
                }else{
                    ElMessageBox({
                        title:'提示',
                        type:'error',
                        message:response.data? response.data.message:"注册失败！"
                    })
                }
                
            }).catch(err=>{
                ElMessageBox({
                    title:'提示',
                    type:'error',
                    message:'注册失败'
                })
                console.error('上传失败:',err);
            })
        }
    })
}
const handleChange=(file:any,fileList:any)=>{
    file_List.value=[file];
    avatarFile.value=file;
    isSelectAvatar.value=true;
}
const handleAvatarSuccess=(res:any,file:any)=>{
    console.log('upload success',res);
}
const handleError=(err:any,file:any,fileList:any)=>{
    console.log('upload error',err);
}
//上传前检测图片
const beforeAvatarUpload=(file:any)=>{
    const isLt2M=file.size/1024/1024<2;
    if(!isLt2M){
        ElMessage.error('上传图片大小不能超过2MB!');
    }
    return isLt2M;
}
const dialogImageUrl=ref('');
const avatarUrl=ref('');
const dialogVisible=ref(false);
const disabled=ref(false)
const handlePictrueCardView=(file:any)=>{
    console.log('previe fiel>',file.url);
    dialogImageUrl.value=file.url;//URL.createObjectURL(file.raw);
    dialogVisible.value=true;
}
const handeRemove=(file:any)=>{
    // console.log(file);
    file_List.value=[];
    avatarUrl.value='';
    isSelectAvatar.value=false;
}
const handleDownload=(file:any)=>{

}
//使用FormData()方法上传
const uploadPhoto=()=>{
     const mData=new FormData();
    //  mData.append('image',selectfile.value,selectfile.value.name);
    //  mData.append('account',formData.account);
    //  mData.append('accountName',formData.accountName);
    //  mData.append('password',formData.password);

    //  axios.post('/api/upload/singleFile',mData,{
    //     headers:{
    //         'Content-Type':'multipart/form-data'
    //     }
    //  }).then((response)=>{
    //     console.log('upload>>>',response)
    //  }).catch(err=>{
    //     console.error('上传失败:',err);
    //  })
}
onMounted(()=>{
    initWebHeight.value=window.innerHeight+'px';
})
</script>
<style scoped>

.registerRoot{
    width: 100%;
    display:flex;
    position: relative;
    justify-content: center;
    align-items: center;
}
.registerRoot .bg{
    position: absolute;
    content: '';
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('../assets/image/loginBG.png');background-position: center;
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-origin: border-box;
    mask-image: linear-gradient(rgba(0,0,0,0.5),transparent);/**使用渐变作为遮罩 */
    mask-size: auto 300%;/*控制遮罩大小*/
    mask-position: center;/*控制遮罩位置 */
    filter: blur(0px);/*应用模糊效果*/
}
.registerRoot .close{
    position: absolute;
    top: 15px;
    right:15px;
}
.registerRoot .close:hover{
    cursor: pointer;
    color: #a7c9f1;
}
.content{
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    width: 60%;
    height: 65%;
    /* left: 50%;
    top: 50%;
    transform: translate(-50%,-50%); */
    background-color: rgba(255, 255, 255, 0.1);
    z-index: 4;
    border-radius: 10px;
    box-shadow: 3px 3px 10px  rgba(0,0,0,0.3);
    animation: contentLoad 0.2s;
    text-overflow: ellipsis; /* 显示省略号 */
}
.content_leave{
    animation: contentLeave 0.25s forwards ;
}
@keyframes contentLeave{
    0%{width:60%;}
    100% {width: 0%;}
}
@keyframes contentLoad{
    0% {width: 0%}
    100% {width:60%}
}
.content .wellcome{
    width: 40%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: start;
}
.wellcome span{
    font-size: 30px;
    margin-top:30%;
    color: #fff;
    text-shadow: 4px 4px 4px rgba(0,0,0,0.5);
    animation: mwellcome 3s  ;
}
@keyframes mwellcome{
    0% {transform:rotateY(0); font-size: 30px;}
    50% { transform:rotateY(180);font-size: 40px;}
    100%{
        transform:rotateY(360deg); font-size: 30px;
    }
}
.content .register{
    width: 60%;
    height: 100%;
    background-color:#fff;
    border-radius:0px 10px 10px 0px;
    box-shadow: -1px 0px 10px rgba(0,0,0,0.2);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 20px;
    /* opacity: 1; */
}
.register .item{
    margin-top: 20px;
}
.register .item:first-child{
    margin-top: 40px;
}
.title{
    font-size: 20px;
    color: #666;
}
.el-form{
    width: 80%;
    margin-top: 30px;
    /* margin-bottom: auto; */
    overflow: auto;
}
/*头像*/
:deep(.avatar .el-upload-list__item){
    width: 100px;
    height: 100px;
}
:deep(.avatar  .el-upload--picture-card){
    width: 100px;
    height: 100px;
}
.thumbnail{
    position: relative;
    width: 100%;
    height: 100%;
}
.picture{
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0%;
    left: 0%;
    display: flex;
    align-items: center;
}
.thumbnail:hover .picture::after{
    content: '';
    position: absolute;
    top:0%;
    left: 0%;
    width: 100%;
    height: 100%;
    background-color:rgba(0,0,0,0.6);
}
.thumbnail:hover .handle{
    display: flex;
    cursor: pointer;
}
 .thumbnail .handle{
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 20;
    display: none;
    justify-content: center;
    align-items: center;
}
.thumbnail .handle .handle_item{
    margin-right: 5px;
    color:#fff;
    font-size: 18px;
} 

:deep(.imgPreview .el-dialog__body){
    display: flex;
    justify-content: center;
}
/* .picture_thumbnail img:hover ~ .picture_thumbnail::before{
    content: '';
    position: absolute;
    background-color: rgba(0,0,0,0.1);
} */
</style>