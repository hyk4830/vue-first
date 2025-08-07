
declare module 'virtual:config'{
    interface Appconfig{
        baseUrl:string;
        enalbeMock:boolean;
    }
    const config:Appconfig;
    export default config
}
