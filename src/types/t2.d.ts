import './t1';//t1.ts t2.d.ts  需导入，否则补充无效

declare module './t1'{
   export  interface T{
        t2:string;
    }
}