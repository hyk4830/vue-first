import fucLocalStorage from '@/utils/localStorage';
import {onMounted, ref} from 'vue';
import { useRoute } from 'vue-router';
//记住密码
export interface formType{
    account:string;
    password:string;
}
export  function userRemind(){
    const form=ref<formType>({account:'', password:''});
    const users:formType[]=[];//记录下的账号、密码信息
    const isRemindPassword=ref(false);
    const route=useRoute();//获取路由参数
    const {saveTo,Read}=fucLocalStorage();
    const remindAP=()=>{
        let historyUser=Read<formType>('hykHistory:user');
        if(historyUser===null){
            return;
        }
        if(isRemindPassword.value){
            //记住密码：更新：
            let filterUser=historyUser.filter(item=>item.account!==form.value.account);
            let updateUsers=null;
            if(filterUser.length===historyUser.length){
                //当前记录不存在当前用户，插入记录
                updateUsers=[form.value,...historyUser];

            }else{
                updateUsers=[form.value,...filterUser];
            }
            if(updateUsers!==null){
                saveTo<formType>('hykHistory:user',updateUsers);
                return;
            }
            
        }else{
            //若记录中没有,记录账号信息
            let filterUser=historyUser.filter(item=>item.account!==form.value.account);
            if(filterUser.length===historyUser.length){
                const updateUser=[{
                    account:form.value.account,
                    password:''
                },...historyUser];
                saveTo<formType>('hykHistory:user',updateUser);
            }else{
                //更新顺序
                const updateUser=[form.value,...filterUser];
                saveTo<formType>('hykHistory:user',updateUser);
            }
        }
    }
    const readRemindPassword=():formType[]=>{
        let result=Read<formType>('hykHistory:user');
        return result===null? []:result;
    }
    //初始化数据
    const initData=()=>{
        let {account='',password=''}=getQuery();
        if( account!==''){
            form.value.account=account as any;
            form.value.password=password as any
        }else{
            users.push(...readRemindPassword());
            if(users.length>0){
                form.value.account=users[0].account;
                form.value.password=users[0].password;
            }
        }   
    }
        //获取路由参数
    const getQuery=()=>{
        return route.query;
    }
    onMounted(()=>{
        initData();
    })
    return{
        users,
        form,
        isRemindPassword,
        remindAP
    }
}






