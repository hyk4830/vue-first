interface IUser{
     ID?:string;
     account:string;
     accountName:string;
     level:string;
     levelName:string;
     photo:string;
     createTime:string;
     token:string;
}
interface IRes<T>{
    statusCode:number;
    message:string;
    data:T;
}
