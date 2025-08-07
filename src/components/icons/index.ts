import iconSvg from './svgIcon.vue'
import type { App } from 'vue'
const globalComponent:any={
    iconSvg
}
export default {
    install(app:App){
        Object.keys(globalComponent).forEach((key:any)=>{
            app.component(key,globalComponent[key]);
        })
    }
}