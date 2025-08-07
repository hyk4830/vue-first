import {type App} from 'vue';
import chineseAllow from './chinese-allow';
import focus from './focus'
const directives:any={
	chineseAllow,focus
}
export default(app:App<Element>)=>{
	Object.keys(directives).forEach((key:any)=>{
		app.directive(key,directives[key]);
	})
}