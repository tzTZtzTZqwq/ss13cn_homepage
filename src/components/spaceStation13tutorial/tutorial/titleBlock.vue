<script setup>
const props = defineProps(['title'])
</script>
<template>
    <div class="titleBlock">
        <h3 class="tutorial-titleBlock-title">{{title}}</h3>
    </div>
</template>

<style>
.titleBlock{
    display: flex;
    position: relative;
    margin-left:auto;
    margin-right:auto;
    margin-top:10px;
    margin-bottom:10px;
    height:50px;
    width:90%;
    min-width:300px;
    padding:10px;
    background-color: #333333;
    border-radius: 5px;
    box-shadow: 0px 6px teal;
}

.tutorial-titleBlock-title{
    margin:auto;
    position: relative;
    height:100%;
    color:#dddddd;
    font-size: 30px;
}

</style>