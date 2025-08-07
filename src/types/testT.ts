//test.ts  testT.ts 均为ts，不需要再使用import导入
declare module './test'{
    interface testT{
        zoomLevel?:number;
        setZoomLevel?(level:number):void
    }
}