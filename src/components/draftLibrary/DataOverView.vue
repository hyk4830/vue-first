<template>
    <el-card body-style="padding-top:0px" >
        <span class="title">{{ props.data.fString }}</span><br>
        <span class="volumn" >{{ props.data.sString }}</span><br>
        <span class="trend" >{{props.data.tString}}</span>
        <!-- <span>tetst</span> -->
    </el-card>
</template>
<script lang='ts' setup>
import {ref,defineProps} from 'vue'
import type { dataOverViewType } from './types';
type dataType={
    data:dataOverViewType
}
const props=defineProps<dataType>();

</script>
<style scope>

.title{
    font-size: 14px;
}
.volumn{
    font-size: 34px;
    font-weight: bold;
}
.trend{
    color: #17D46B;
}
</style>