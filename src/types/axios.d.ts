import 'axios';
declare module 'axios'{
    export interface AxiosRequestConfig{
        authToken?:string;//自定义字段
    }
}