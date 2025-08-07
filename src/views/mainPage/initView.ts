import {onMounted, ref, type Ref,watch,onBeforeUnmount} from 'vue'

export default function InitView(searchShow:Ref){
    const list_header_height=100;
    const list_footer_height=100;
    const content_main_header_height=90;
    const asideHeight=ref('0px');
    const listMainHeight=ref('0px');
    const contentMainHeight=ref('0px');
    const setHeight=()=>{
        asideHeight.value=window.innerHeight+'px';
        listMainHeight.value=window.innerHeight-list_header_height-list_footer_height +'px';
        if(searchShow.value===true)
            contentMainHeight.value=window.innerHeight-content_main_header_height+'px';
        else{
            contentMainHeight.value=window.innerHeight+'px';
        }
    }
    watch(searchShow,(newVal,oldVal)=>{
        if(newVal===true){
            contentMainHeight.value=window.innerHeight-content_main_header_height+'px';
        }else{
            contentMainHeight.value=window.innerHeight+'px';
        }
    })
    onMounted(()=>{
        setHeight();
        window.addEventListener('resize',setHeight)
    })
    onBeforeUnmount(()=>{
        window.removeEventListener('resize',setHeight)
    })
    return {
        asideHeight,
        listMainHeight,
        contentMainHeight,
        list_footer_height
    }
}