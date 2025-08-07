import { Image } from "echarts/types/src/util/graphic.js";
export interface propsType{
    image:string;
    status:String;
    statusName:string;
    descript:{
        title:string;
        content:string;
    }
    readingVolumn?:number;
    likesVolumn?:number;
    forwardingVolumn?:number
    createTime?:string;

}
export interface dataOverViewType{
    fString:string;
    sString:string;
    tString:string
}
export interface switchButtonType{
    value:string;
    label:string;
}