import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue';
import MainPage from '@/views/MainPage.vue';
import DraftLibraryView from '../views/DraftLibraryView.vue'
import { loginUserStore } from '@/stores/login';
import {loginService} from '@/ts/loginService';
import {NEED_CLEAR_SESSION_KEY} from '@/stores/contians'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      redirect:'/login'
    },
    {
      path:'/login',
      name:'login',
      component:Login
    },
    {
      path:'/registration',
      name:'registration',
      component:()=>import('../views/Registration.vue')
    },
    {
      path:'/mainPage',
      name:'mainPage',
      component:MainPage,
      redirect:'/mainPage/draftLibrary',
      children:[
        {
          path:'draftLibrary',
          component:DraftLibraryView,
        },{
          path: 'dataAnalysis',
          name: 'dataAnalysis',
          component: () => import('../views/DataAnalysisView.vue'),
        },{
          path:'materialManagement',
          name:'materialManagement',
          component:()=>import('../views/MaterialManagementView.vue')
        },{
          path:'commentInteraction',
          name:'commentInteraction',
          component:()=>import('../views/CommentInteractionView.vue')
        },{
          path:'typeSettingTools',
          name:'typeSettingTools',
          component:()=>import('../views/TypeSettingToolsView.vue')
        }
      ]
    }
  ]
});
//获取本地浏览器的token值
const getTokenByLocalStorage=()=>{
  let result:string|null;
  if(typeof(Storage)!=='undefined'){
    result=localStorage.getItem('Login:token');
  }else{
    result=null;
  }
  return result;
}
//重新输入初始地址时，跳转主页时，清除sessionStorage数据
const clearSessionStorage=()=>{
  if(typeof(Storage)!=='undefined'){
    NEED_CLEAR_SESSION_KEY.forEach(item=>{
       sessionStorage.removeItem(item);
    })
  }  
  
}
router.beforeEach((to,from,next)=>{
  if(to.fullPath==='/registration'){
    next();
    return;
  }
  const loginUser=loginUserStore(); 
  const currentUser=loginUser.currentUser
  if(currentUser.token===''){
      const token=getTokenByLocalStorage();
      if(token===null){
           if(to.path!=='/login') 
              next('/login');//未跳转，跳转至登录页
            else
              next();
      }else{
        loginService.checkToken(token).then(res=>{
            loginUser.updateUser(res as User);
            if(to.fullPath==='/login'||to.fullPath==='/mainPage'){
              clearSessionStorage();//强行跳转主页，清除多余数据
              next('/mainPage');
            }else{
              if(to.fullPath==='/mainPage/draftLibrary'){
                clearSessionStorage();//强行跳转主页，清除多余数据
              }
              next();//有数据，直接跳转至默认页
            }
          }).catch(err=>{
              if(to.fullPath!=='/login')  
                next('/login');
              else
                next();
          })
      }
  }else{
    next();  
  }
})

export default router
