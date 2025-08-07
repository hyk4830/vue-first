import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import Elementplus from 'element-plus';
import 'element-plus/dist/index.css';
import locale from 'element-plus/es/locale/lang/zh-cn'
// import MainPage from './MainPage.vue'
import * as ElementPlusIcons from '@element-plus/icons-vue';

//引入svg组件
// import IconSvg from './components/icons/svgIcon.vue';
import gIcons from './components/icons/index'
//给svg-icon组件注册svg图标
import "virtual:svg-icons-register";

//导入指令
import mDirective from './directives/index';

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Elementplus,{locale});

//全局注册el-icon
for(const [key,component] of Object.entries(ElementPlusIcons)){
    app.component(key,component);
}
// Object.keys;
//app.component("icon-svg",IconSvg);//全局使用组件
app.use(gIcons);
app.use(mDirective);
app.mount('#app')