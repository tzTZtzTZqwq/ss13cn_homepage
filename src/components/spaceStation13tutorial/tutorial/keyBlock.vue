<script setup>
const props = defineProps(['hotkeys','content','conditions'])
var hotkeyArr = props.hotkeys.split(',')
var conditionArr = []
if(props.conditions==undefined){
    conditionArr = []
}else{
    conditionArr = props.conditions.split(',')
}


</script>
<template>
    <div class="keyBlock">
        <div class="keyBlockLeft" v-for="thisKey in hotkeyArr">
            <p class="keyBlockText">{{thisKey}}</p>
        </div>
        <div class="conditionBlockLeft" v-for="thisCondition in conditionArr">
            <p class="keyBlockText">{{thisCondition}}</p>
        </div>
        <div class="keyBlockRight">
            <p class="keyBlockText">{{content}}</p>
        </div>
    </div>
</template>

<style>
.keyBlock{
    display: flex;
    position: relative;
    margin-left:auto;
    margin-right:auto;
    margin-top:10px;
    margin-bottom:10px;
    height:50px;
    width:30%;
    padding:10px;
    background-color: #333333;
    border-radius: 5px;
    box-shadow: 0px 6px teal;
}

.keyBlockLeft{
    position: relative;
    width:25%;
    height:100%;
    background-color: #dddddd;
    border-radius: 5px;
    box-shadow: 0px 6px teal;
    margin-left:5px;
}

.conditionBlockLeft{
    position: relative;
    width:25%;
    height:100%;
    background-color: #dddddd;
    border-radius: 5px;
    box-shadow: 0px 6px orange;
    margin-left:5px;
}

.keyBlockRight{
    margin-top: auto;
    margin-bottom: auto;
    margin-left:auto;
    right: 0px;
    position: relative;
    width:30%;
    height:100%;
    color:#ffffff;
}

.keyBlockText{
    font-size: 14px;
}
</style>