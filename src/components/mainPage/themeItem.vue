<template>
<div class="container" :style="{width:width,height:height}" >
    <span class="label" :style="txtStyle" ><slot></slot></span>
    <div class="bg" :style="bgStyle" ></div>
</div>
</template>
<script lang='ts' setup>
import {ref} from 'vue'
const props=defineProps({
    width:{
        type:String
    },
    height:{
        type:String
    },
    bgStyle: {
        type:String
    },
    txtStyle:{
        type:String
    }
})

</script>
<style scoped>
 div.container{
    margin: 0px;
    padding: 0px;
    width: 200px;
    height: 50px;
    position: relative;
    overflow: hidden;
    border-radius: 6px;
    color: #fff;
    box-sizing: border-box;
}
div.container div.bg{
    width: 100%;
    height: 100%;
    /* background-color: #234b7c; */
    position: absolute;
    z-index: 0;
}
div.container div.bg::after{
    content: '';
    position: absolute;
    background-color: #376baa;
    top: 0;
    left: -100%;
    height: 100%;
    width: 100%;
    transition: all  0.5s;
}

div.container span.label{
    margin: 0px;
    padding-left: 25px;
    display: inline-block;
    position: absolute;
    z-index: 1;
    width: 100%;
    height: 100%;
    text-align: start;
    vertical-align:middle;
    line-height: 50px;
}
div.container span.label:hover{
    cursor: pointer;
}
div.container span.label:hover ~div.bg::after{
    left:0;
    transition: left 0.5s;
} 

</style>