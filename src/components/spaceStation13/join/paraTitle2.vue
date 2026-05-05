<script setup>
    defineProps(['title'])
</script>
<template>
    <h4 class="paraTitle2">{{title}}</h4>
</template>
<style>
    .paraTitle2 {
        width:80%;
        padding:10px;
        background-color: #AAAAAA;/*#bd1533 红色背景 */
        color: #ffffff; /* 白色字体 */
        border-radius: 5px; /* 圆角边框 */
        font-size: 15px; /* 调整字体大小 */
        margin-top: 30px;
        margin-left: auto; /* 取消外边距 */
        margin-right: auto;
        height:20px;
    }
</style>