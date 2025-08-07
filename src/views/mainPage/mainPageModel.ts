import axios from "axios";
import {onMounted, ref} from 'vue'
class mainPageModel{
    getThemeList=async()=>{
        let data=await  axios.get('/api/article/themeList');
        return data;
    }
}
export default new mainPageModel();