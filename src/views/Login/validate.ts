export default function fValidate(){
    const checkAccount=(rule:any,value:any,callback:any)=>{
        if(!value){
             callback(new Error('请输入账号'));
        }
         callback();
    };
    const checkPassword=(rule:any,value:any,callback:any)=>{
        if(!value){
             callback(new Error('请输入密码'));
        }
        callback();
    }
    const rules={
    account:[
        // {required:true,message: '请输入用户名',trigger:'blur'}
        {validator:checkAccount,trigger:'manul'}
    ],
    password:[
        // {required:true,message: '请输入密码',trigger:'blur'}
        {validator:checkPassword,trigger:'manul'}
    ]
}
    return{
        rules
    }
}