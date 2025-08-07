interface themeType{
    value:string;
    label:string;
    code:string
}
interface selectDataType{
    themeSelectInfo:{
        selectIndex:number;
        sel_info?:themeType;
    }
}