<template>
<svg :class="className" :fill="color" aria-hidden="true">
    <use :xlink:href="`#${name}`"/>
</svg>
</template>
<script lang='ts' setup>
defineProps({
    name:{
        type:String,
        required:true
    },
    className:{
        type:String,
        default:''
    },
    color:{
        type:String,
        default:'balck'
    }
})
</script>
<style scoped>
.svg-icon {
    width: 20px;
    height: 20px;
    fill: currentColor;
    vertical-align: middle;
    overflow: hidden;
}
</style>