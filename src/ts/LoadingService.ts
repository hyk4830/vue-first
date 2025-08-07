import { ElLoading } from "element-plus";
let Loading:{close:()=>void};
const OpenLoading=()=>{
    Loading=ElLoading.service({
        body:true,
        lock:true,
        text:'拼命加载中...',
        spinner:'el-icon-loading',
        background:'rgb(255,255,255,0.6)'
    })
}
const CloseLoading=()=>{
    Loading.close();
}
export {OpenLoading,CloseLoading};