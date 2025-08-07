import {onBeforeUnmount, onMounted, ref} from 'vue';
import mSessionStorage from '@/utils/sessionStorage';
import { useRouter } from 'vue-router';
import mainPageModel from './mainPageModel';
import InitView from './initView';
import { loginUserStore } from '@/stores/login';

const getRouterPath=(value:string)=>{
    let result='/mainPage'
    switch(value){
       case 'draft_library':
            result='/mainPage'
            break;
        case 'data_analysis':
            result='/mainPage/dataAnalysis';
            break;
        case 'material_management':
            result='/mainPage/materialManagement';
            break;
        case 'commnent_interaction':
            result='/mainPage/commentInteraction';
            break;
        case 'typesetting_tools':
            result='/mainPage/typeSettingTools';
            break;
        default:
            result='/mainPage';
            break;    
    }
    return result;
}
export default function mainPageVM(){
    const loginUser=loginUserStore();
    const router=useRouter();
    const searchShow=ref(true);
    const theme_data=ref<themeType>()
    //临时存储信息到sessionStorage中
    const key:[string]=["MainPage:themeSelect"];
    const {saveTo,read}=mSessionStorage();
   // const {getThemeList}=mainPageModel();
    const {asideHeight,listMainHeight,contentMainHeight,list_footer_height}=InitView(searchShow);
    //确定左侧列表的点击项，并触发路由切换
    const themeSelectInfo=ref<selectDataType>({
        themeSelectInfo:{
            selectIndex:0,
            sel_info:{value:'',label:'',code:''}
        }
    });
    //恢复刷新前的数据
    const readFromLocalStorage=()=>{
        let readResult=read<selectDataType>(key[0]);
        if(readResult!==null)
        {
            themeSelectInfo.value=readResult;
        }
        if(themeSelectInfo.value.themeSelectInfo.sel_info?.label==='数据分析'){
            searchShow.value=false;
        }
    }
    const themeSelectHandle=(sel_info:themeType,selectIndex:number)=>{
        themeSelectInfo.value.themeSelectInfo.selectIndex=selectIndex;
        themeSelectInfo.value.themeSelectInfo.sel_info=sel_info;
        saveTo(key[0],themeSelectInfo.value);
        if(sel_info.label==='数据分析'){
            searchShow.value=false;
        }else{
            searchShow.value=true;
        }
        // console.log('searchShow:',searchShow.value)
        router.push({path:getRouterPath(sel_info.value)});
    // console.log('已选：',sel_info)
    }
    onMounted(()=>{
        readFromLocalStorage();
        mainPageModel.getThemeList().then(result=>{
            if(result.status===200 && result.data?.code===200){
                theme_data.value=result.data.data;
            }
        });
    })
    return {
        searchShow,
        theme_data,
        themeSelectInfo,
        themeSelectHandle,
        asideHeight,
        listMainHeight,
        contentMainHeight,
        list_footer_height,
        loginUser
    };
}