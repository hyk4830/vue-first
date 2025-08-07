import {type Directive} from 'vue'
const vFocus:Directive={
	mounted(el) {
        console.log('aaa');
		el.focus();
	}
}
export default vFocus;