<template>
<div class="data_analysis_view_root">
    <el-row :gutter="10" class="el-row-title" >
        <el-col :span="12">
            <div class="title" >
                <span>用户增长数据</span>
            </div>
        </el-col>
        <el-col :span="12">
            <div class="button_zone" >
                    <el-select class=" item " size="large" v-model="showDateSelectValue" placeholder="请选择">
                    <el-option
                        v-for="item in dateSelectOption"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                    >
                    </el-option>
                </el-select>
                    <el-button class="item" type="primary" color="#0095ff" >
                        <template #icon>
                            <el-icon><Refresh/></el-icon>
                        </template>
                        <template #default>
                            刷新数据
                        </template>
                    </el-button>
            </div>
        </el-col>
    </el-row>
    <el-row :gutter="20" class="el-row-data_trend">
        <el-col v-for="(item,index) in userActiveData" :key="item.type"
            :span="getSpanValue(index)">
            <el-card  >
                <template #default>
                    <div class="el-card-default data_trend_time" >
                        <div class="el-card-defualt-item top">
                            <span class="data_trend_time_title">{{item.title}}</span>
                        </div>
                        <div class="el-card-defualt-item data_trend_time_data">
                            <span>{{item.value}}</span>
                        </div>
                        <span>{{item.typeValue}}</span>
                    </div>
                </template>
            </el-card>
        </el-col>
    </el-row>
    <el-row :gutter="20" class="el-row-user-active-trend" >
        <el-col :span="16">
            <el-card class="user_active_trend">
                <template #default>
                    <div class="el-card-default" >
                        <div class="el-card-defualt-item top">
                            <span class="top-item">用户活跃趋势</span>
                            <div class="top-item">
                                <el-button type="primary">日</el-button>
                                <el-button type="primary">周</el-button>
                                <el-button type="primary">月</el-button>
                            </div>
                        </div>
                         <div ref="userActiveTrendRef" class="el-card-defualt-item  content">

                        </div>
                    </div>
                   
                </template>
            </el-card>
        </el-col>
        <el-col :span="8">
            <el-card class="userChannelSource">
                <template #default>
                    <div class="el-card-default">
                        <div class="el-card-defualt-item top">
                            <span class="top-item">用户渠道来源</span>
                            <div class="top-item">
                                <el-icon><Help/></el-icon>
                            </div>
                        </div>
                        <div class="el-card-defualt-item content" ref="userChannelSourceRef">
                                
                        </div>
                    </div>
                </template>
            </el-card>
        </el-col>
    </el-row>
    <el-row :gutter="12" class="el-row-user-data-analysis">
        <el-col :span="12">
            <el-card class="el-card-user-conversion-funnel" >
                <template #default>
                    <div class="el-card-default" >
                        <div class="top">
                            <span class="top-item">用户转化漏斗</span>
                            <span class="top-item">
                                查看详情<el-icon><ArrowRight/></el-icon>
                            </span>
                        </div>
                        <div class="el-card-defualt-item content"  ref="userConversionFunnelRef" >

                        </div>
                    </div>
                    
                </template>
            </el-card>
        </el-col>
        <el-col :span="12">
            <el-card class="el-card-user-segmentation-portrait">
                <template #default>
                    <div class="el-card-default">
                        <div class="el-card-defualt-item top">
                            <span class="top-item">用户分群画像</span>
                            <div class="top-item user-type-example">
                                <span>新用户</span>
                                <span>活跃用户</span>
                                <span>流失用户</span>
                            </div>
                        </div>
                        <div class="el-card-defualt-item content" 
                            style=" "
                            ref="userSegmentationPortraitRef">

                        </div>
                    </div>
                    
                </template>
            </el-card>
        </el-col>
    </el-row>
</div>
</template>
<script  lang='ts' setup>
import {onMounted, ref} from 'vue'
import * as echarts from 'echarts';
import { max } from 'date-fns';
import { Bottom } from '@element-plus/icons-vue';
const userActiveTrendRef=ref();
const userChannelSourceRef=ref();
onMounted(()=>{
    showUserActiveTrend();
    showUserChannelSource();
    showUserConversionFunnel();
    showUserSegmentationPortrait();
})
const showUserActiveTrend=()=>{
    let mychart=echarts.init(userActiveTrendRef.value);
    let xData=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
    let data=[150,230,224,218,135,147,260];
    let option={
        xAxis:{
            type:'category',
            data:xData
        },
        yAxis:{
            type:'value'
        },
        series:[
            {
                data,
                type:'line',
                smooth:true
            }
        ]
    }
    mychart.setOption(option);
}
const showUserChannelSource=()=>{
    let mychart=echarts.init(userChannelSourceRef.value);
    let option={
            // title:{
            //     text:'饼状图',
            //     subtext:'基本设置',
            //     lef:'center'
            // },
            tooltip:{
                trigger:'item'
            },
            // graphic:[{
            //     type:'circle',
            //     left:'76',
            //     top:'65',
            //     shape:{
            //         r:60
            //     },
            //     style:{
            //         fill:new echarts.graphic.RadialGradient(0.5,0.5,0.5,[{
            //             offset:0,
            //             color:'rgba(0,67,110,1)'
            //         },{
            //             offset:1,
            //             color:'rgba(0,16,50,1)'
            //         }
            //     ])
            //     },
            //     z:-1
            // }],
            legend:{
                orient:'horizontal',//'vertical',
                left:'center',
                top:'bottom',
                // top:'center',
                // itemWidth:7,
                // itemHeight:12,
                // itemGap:20,
                 data:['自然搜索','付费推广','社交推荐','合作渠道']
            },
            series:[
                {
                    name:'用户来源',    
                    type:'pie',
                    radius:['50%','70%'],
                    center:['50%','50%'],
                    avoidLabelOverlap:false,
                    //  width:"80%",
                    itemStyle:{
                        borderColor:'#fff',
                        // shadowBlur:18,
                        // shadowColor:'rgba(0,0,0,0.5)',
                        borderRadius:10,
                        borderWidth:5,
                        // showOffsetX:8,
                        // showOffsetY:5,
                    },
                    emphasis:{
                        scale:true,
                        scaleSize:10
                    },
                    data:userChannelSourceData
                }
                
                
            ]
        };
    mychart.setOption(option);
}
const userConversionFunnelRef=ref();
const showUserConversionFunnel=()=>{
    let myChart=echarts.init(userConversionFunnelRef.value);
    let option={
        tooltip:{//设置弹框
            trigger:'item',
            // formatter:'{a}<br/>{b}:{c}%'
        },
        label:{
            show:true,
            formatter:'{b}({c})'
        },
        series:[
            {
                type:'funnel',
                gap:2,
                data:userConversionFunnelData,
                emphasis:{
                label:{
                    fontSize:18,
                }
            }
            }
            
        ]
    }
    myChart.setOption(option);
}
const userSegmentationPortraitRef=ref();
const showUserSegmentationPortrait=()=>{
    let myChart=echarts.init(userSegmentationPortraitRef.value);
    let option={
        radar:[
            {
                indicator:inicator,
                center:['50%','50%'],
                radius:'70%'
            }
        ],
        legend:{
            orient:'horizontal',//'vertical',
            left:'center',
            bottom:'0%',
            itemGap:20,
            align:'auto'
        },
        series:[
            {
                type:'radar',
                symbol:'circle',
                symbolSize:6,
                // label:{
                //     show:true,
                //     position:'top'
                // },
                data:userSegmentationPortData
            }
        ]
    }
    myChart.setOption(option);
}
const  inicator=[
    {name:'使用频率',max:6500},
    {name:'反馈参与度',max:6500},
    {name:'付费意愿',max:6500},
    {name:'社交互动',max:6500},
    {name:'停留时长',max:6500},
    {name:'内容消费',max:6500}
]
const userSegmentationPortData=[
    {
        name:'新用户',
        value:[4200,3000,2500,4550,5600,6000]
    },{
        name:'活跃用户',
        value:[3200,1000,4500,2550,3600,5000]
    },{
        name:'流失用户',
        value:[2200,2000,3500,5550,4600,3000]
    }
]    
const showDateSelectValue=ref('001');
const dateSelectOption=[
    {
        value:'001',
        label:'最近30天'
    },{
        value:'002',
        label:'最近15天'
    },{
        value:'003',
        label:'最近7天'
    }

]
const userActiveData=[
    {
        title:'日活跃用户(DAU)',
        value:'128546',
        type:'0',
        typeValue:'较上周期'
    },{
        title:'周活跃用户(WAU)',
        value:'573921',
        type:'1',
        typeValue:'较上周期'
    },{
        title:'月活跃用户(MAU)',
        value:'128546',
        type:'2',
        typeValue:'较上月'
    }
]
const userChannelSourceData=[
    {
        value:45,name:'自然搜索'
    },{
        value:30,name:'付费推广'
    },{
        value:15,name:'社交推荐'
    },{
        value:10,name:'合作渠道'
    }
]
const userConversionFunnelData=[
    {
        value:200000,name:'付费用户'
    },{
        value:400000,name:'活跃用户'
    },{
        value:800000,name:'注册量'
    },{
        value:600000,name:'激活量'
    },{
        value:1000000,name:'浏览量'
    }
]
const getSpanValue=(index:number)=>{
    if(index===userActiveData.length-1){
        return 24- Math.floor(24/userActiveData.length)*(userActiveData.length-1) ;
    }else{
        return Math.floor(24/userActiveData.length);
    }
}
const handleClick=()=>{
    console.log('aaa');
}
</script>
<style  scoped>
/* 通用样式 */
.data_analysis_view_root{
    width: 100%;
    height: 100%;
}
.el-row{
    width: 100%;
    padding:10px 20px;
    box-sizing: border-box;
}
.data_analysis_view_root .el-row-title{
    height: 70px;
}
.el-row-data_trend .el-card{
    min-height: 100px;
}
.el-row-user-active-trend .el-card{
    min-height: 400px;
}
.el-row-user-data-analysis .el-card {
    min-height: 300px;
}
.el-card:hover{
    box-shadow: 0px 10px 10px rgba(0, 0, 0,0.4);
    transform: translateY(-8px);
    transition: transform 0.3s, box-shadow 0.3s;
}
.el-card-default{
    display: flex;
    flex-direction:column;
    height: 100%;
    align-items: stretch;
}
.el-card-defualt-item.content  {
    height: 350px;
}
.el-card-default >div.top{
    display: flex;
    justify-content: start;
}
.el-card-default .top .top-item:first-child{
    font-size: 22px;
    font-weight: bold;
}
.el-card-default >div.top .top-item:last-child{
    margin-left: auto;
}


/* 特有样式 */
.el-row-title .title{
    height: 100%;
    display: flex;
    align-items: center;
    font-size: 25px;
    padding-left: 20px;
}
.el-row-title .title span{
    font-weight: bold;
}
.el-row-title .button_zone{
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: end;
    align-items: center;
}
.el-row-title .button_zone > .item{
    height: 40px;
    width: 150px;
    margin-right: 20px;
    font-size: 16px;
}

.data_trend_time_title{
    font-size: 20px;
    font-weight: bold;
    line-height: 50px;
}
.data_trend_time_data{
    font-size: 40px;
}
.data_trend_time>span:last-child{
    color:#666;
}
.data_trend_time_data>span{
    font-weight: bold;
}
.user-type-example{
    
}
.user-type-example>span{
    margin-left: 5px;
    padding: 2px 8px;
    border-radius: 8px;
    font-size: 12px;
    background-color: #dcfce7;
}
.user-type-example>span:first-child{
    background-color: rgb(252, 224, 252);
}
.user-type-example>span:last-child{
    background-color: rgb(247, 217, 207);
}
</style>