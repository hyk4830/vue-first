import { type Directive } from "vue";
const vChineseAllow:Directive={
    mounted(el,binding){
        //console.log('指令参数：',binding.arg);
        function handleFunc(event:any){
            if(binding.arg==='no'){
                // console.log('no');
                event.target.value=event.target.value.replace(/[\u4e00-\u9fa5]/g, '');
                
            }else if(binding.arg==='only') {
                event.target.value=event.target.value.replace(/[^\u4e00-\u9fa5]/g, '');
                // console.log('only');
            }
        }
        el.addEventListener('input',handleFunc)
        el._vueHandleFunc=handleFunc;
    },
    unmounted(el,binding) {
		document.removeEventListener('input',el._vueHandleFunc);
		delete el._vueHandleFunc;
	}
}
export default vChineseAllow;