export default function mSessionStorage(){
    const saveTo=<T>(key:string,value:T):Boolean=>{
        if(typeof(Storage)!==undefined){
            sessionStorage.setItem(key,JSON.stringify(value));
            return true;
        }
        return false;
    }
    const read=<T>(key:string):T|null=>{
         if(typeof(Storage)!==undefined){
            let result=sessionStorage.getItem(key)
            if(result!==null){
                return JSON.parse(result);
            }else{
                return null;
            }
         }
         return null;
    }
    return {
        saveTo,read
    }
}