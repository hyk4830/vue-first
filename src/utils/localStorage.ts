export default function fucLocalStorage(){
    const saveTo=<T>(key:string,value:T[]):boolean=>{
        if(typeof(Storage)!=='undefined'){
            let strValue= JSON.stringify(value);
            localStorage.setItem(key,strValue);
            return true;
        }
        return false;
    }
    const Read=<T>(key:string):T[]|null=>{
        if(typeof(Storage)!=='undefined'){
            let value=localStorage.getItem(key);
            if(value!==null)
            {
                return JSON.parse(value) as T[];
            }
            return null;
        }
        return null;
    }
    const SaveSinge=<T>(key:string,value:T):boolean=>{
        if(typeof(Storage)!=='undefined'){
            localStorage.setItem(key,JSON.stringify(value));
            return true;
        }
        return false;
    }
    const ReadStr=<T>(key:string):T|undefined=>{
        if(typeof(Storage)!=='undefined'){
            let value=localStorage.getItem(key);
            if(value!=null){
                return JSON.parse(value);
            }
            return undefined;
        }
        return undefined;
    }
    return {saveTo,Read,ReadStr,SaveSinge};
}