<script setup>
import {ref} from 'vue';
import keyBlock from './keyBlock.vue'
import titleBlock from './titleBlock.vue'
</script>

<template>
    <div class="hotkeysIntro" style="display:block;">
        <titleBlock title="游戏中最常用的操作"></titleBlock>
        <img src='/src/assets/tutorial/keyBoard.png' style="width:92%;">
    </div>
    <div class="hotkeysIntro">
        <titleBlock title="意图"></titleBlock>
        <keyBlock hotkeys="1" content="切换到帮助意图"></keyBlock>
        <keyBlock hotkeys="4" content="切换到攻击意图"></keyBlock>
        <keyBlock hotkeys="F" content="切换意图"></keyBlock>
        <keyBlock hotkeys="左键点按生物" content="抱" conditions="处于帮助意图"></keyBlock>
        <keyBlock hotkeys="左键点按生物" content="殴打" conditions="处于攻击意图"></keyBlock>
        <keyBlock hotkeys="右键点按生物" content="推/缴械"></keyBlock>
        <keyBlock hotkeys="ctrl,左键点按物体" content="拖动"></keyBlock>
    </div>
    <div class="hotkeysIntro" style="margin-bottom:50px">
        <titleBlock title="游戏中较常用的操作"></titleBlock>
        <keyBlock hotkeys="左键点按生物" content="给自己/别人吃" conditions="手持食物"></keyBlock>
        <keyBlock hotkeys="将人拖到椅子上" content="坐下" conditions="用鼠标指针拖"></keyBlock>
        <keyBlock hotkeys="B" content="离开椅子"></keyBlock>
        <keyBlock hotkeys="B" content="打滚,扑灭身上的火" conditions="着火"></keyBlock>
        <keyBlock hotkeys="B" content="强行解开手铐/束带" conditions="被铐住"></keyBlock>
        <keyBlock hotkeys="alt,左键点按PDA" content="拿出PDA内的ID卡" conditions="PDA内有ID卡"></keyBlock>
        <keyBlock hotkeys="G" content="给予旁边人物品" conditions="手持物品"></keyBlock>
        <keyBlock hotkeys="按屏幕右上图片" content="接过给予的物品"></keyBlock>
        <keyBlock hotkeys="U" content="趴下/爬行"></keyBlock>
        <keyBlock hotkeys="shift,中键点按" content="指向"></keyBlock>
        <keyBlock hotkeys="alt,左键点按地板" content="显示此格上所有物体-方法1"></keyBlock>
        <keyBlock hotkeys="shift,右键点按地板" content="显示此格上所有物体-方法2"></keyBlock>
        <keyBlock hotkeys="L" content="角色外说话(LOOC)"></keyBlock>
    </div>
</template>

<style>
.hotkeysIntro{
    grid-template-columns: repeat(auto-fill,33%);
    display: flex;
    flex-wrap: wrap;
    margin-left:auto;
    margin-right:auto;
    margin-bottom:20px;
    gap:5px;
    padding:10px;
    position: relative;
    top:30px;
    width:95%;
    background-color:#dddddd;
    margin-left: auto;
    transform: scale(1);
}

</style>