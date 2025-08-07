<template>
<div>
    aaa
</div>
</template>
<script lang='ts' setup>
import { doSomething } from 'customModule';
import { onMounted } from 'vue';
import type { testT } from '@/types/test';
const mtest:testT={
    p1:"ttt",
    zoomLevel:10,
    setZoomLevel(level) {
        console.log(`Zoom level to ${level}`);
    },
}
import axios from 'axios';
axios.get('/a',{
    authToken:''
})
import type { T } from '@/types/t1';

const t:T={
    t1:"ss",
    t2:'s'
}
const a:A={
    a1:'ssss',
    a2:10
}
onMounted(()=>{
    // console.log('test>',doSomething('a'));
})
</script>
<style scoped>
</style>