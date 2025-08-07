import { defineStore } from "pinia";
export const moduleStatusStore=defineStore('moduleStatus',{
    state:()=>{
        return {
            isLogined:false,
            drafLibrary:{
                isFirstLoad:true
            }
        }
    }
})