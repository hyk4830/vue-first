
import axios from "axios";
import {useRouter} from 'vue-router';
import { NEED_CLEAR_LOCAL_KEY,NEED_CLEAR_SESSION_KEY } from "@/stores/contians";
import { loginUserStore } from "@/stores/login";
export interface loginResult{
    status:boolean;
    message:string;
}
export const loginService={
    loginOn:(account:string,password:string)=>{
        return new Promise((resolve,reject)=>{
            axios.get('/api/user/login',{
                params:{
                    account:account,
                    password:password
                }
            }).then(res=>{
                if(res.status===200){
                    if(res.data.statusCode===200){
                        //成功获取数据
                        resolve(res.data.data);
                    }else{
                        reject(res.data.message);
                    }
                }else{
                    reject(res.statusText);
                }
            }).catch(err=>{
                reject(err)
            })
        });
    },
    checkToken:(token:string)=>{
        return new Promise((resolve,reject)=>{
            axios.get('/api/user/checkToken',{
                params:{
                    token:token
                }
            }).then(res=>{
                if(res.status===200){
                    if(res.data.statusCode===200){
                        //成功获取数据
                        resolve(res.data.data);
                    }else{
                        reject(res.data.message);
                    }
                }else{
                    reject(res.statusText);
                }
            }).catch(err=>{
                reject(err)
            })
        })
    },
    loginOut:()=>{
        return new Promise((resolve,reject)=>{
            try{
                const loginUser=loginUserStore();
                //清除状态
                loginUser.clear();
                //清除localStorage 和sessiongStorage
                if(typeof(Storage)!=='undefined'){
                    NEED_CLEAR_LOCAL_KEY.forEach(item=>{
                        localStorage.removeItem(item);
                    });
                    NEED_CLEAR_SESSION_KEY.forEach(item=>{
                        sessionStorage.removeItem(item);
                    })
                }
                resolve(true);
            }catch(err){
                reject(err);
            }
        })
    }
}
