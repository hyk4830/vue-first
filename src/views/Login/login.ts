import {onMounted, ref, type Ref} from 'vue';
import { loginService } from '@/ts/loginService';
import {type formType, userRemind} from './userRemind';
import { loginUserStore } from '@/stores/login';
import { ElMessage } from 'element-plus';
import { useRoute } from 'vue-router';

export default function Login(){
    const formRef=ref();
    const passwordType =ref('password');//密码显示类型
    const {users,form,remindAP,isRemindPassword}=userRemind();
    const loginUser=loginUserStore();
    const saveTokenToLocalStorage=(token:string)=>{
        if(typeof(Storage)!=='undefined'){
            localStorage.setItem('Login:token',token);   
        }
    }
    const LoginOn=(routcallback:Function)=>{
    formRef.value.validate((valid:any)=>{
        if(valid){
            loginService.loginOn(form.value.account,form.value.password)
            .then((res)=>{
                loginUser.updateUser(res as IUser);
                saveTokenToLocalStorage(loginUser.currentUser.token);
                remindAP();
                ElMessage({
                    message:'登录成功',
                    type:'success',
                    duration:500,
                    offset:window.screen.height/3, //有效
                    onClose:()=>{
                        routcallback('/mainPage')
                    }
                })  
            }).catch(err=>{
                ElMessage({
                    message:err,
                    type:'error',
                    duration:3000,
                    offset:window.screen.height/3, //有效
                })       
            });          
            
        }else{
            return false;
        }
    })
    }
    

    //从localStorage记录中搜索用户
    let isFirstAutocomplete=true;//第一次弹出输入建议，忽略输入框内容
    const querySearch=(querString:any,cb:any)=>{
        if(querString===''||isFirstAutocomplete){
            cb(users);
            isFirstAutocomplete=false;
            return;
        }
        const results=users.filter(item=>{
            return item.account.indexOf(querString)>=0;
        });
        cb(results);  
    }
    
    return {
        form,
        LoginOn,
        querySearch,
        passwordType,
        formRef,
        isRemindPassword
    }
}