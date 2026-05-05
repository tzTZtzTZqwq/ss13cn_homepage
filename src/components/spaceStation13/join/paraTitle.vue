<script setup>
    defineProps(['title'])
</script>
<template>
    <h2 class="paraTitle">{{title}}</h2>
</template>
<style>
    .paraTitle {
        position: relative;
        z-index:2;
        width:90%;
        padding:15px;
        background-color: #666666;/*#bd1533 红色背景 */
        color: #ffffff; /* 白色字体 */
        border-radius: 5px; /* 圆角边框 */
        font-size: 20px; /* 调整字体大小 */
        margin: 0 auto; /* 取消外边距 */
        height:30px;
    }
</style>