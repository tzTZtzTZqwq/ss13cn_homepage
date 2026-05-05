<script setup>
    const props = defineProps(['title','titleColor','content','imgId','name','speech','include','bgId'])
</script>
<template>
  <div class="frontpage-intro1Block-content-row">
    <img class="frontpage-intro1Block-backgroundImg" :src="bgId">
    <h3 class="frontpage-intro1Block-section-title" :style="{'--titleColor':titleColor}">{{title}} </h3>
    <p class="frontpage-intro1Block-section-content">{{content}}</p>
    <div class="frontpage-intro1Block-container">
      <p class="frontpage-intro1Block-content-include">{{include}}</p>
      <img class="frontpage-intro1Block-titleImg" :src="imgId" alt='title_img'>
      <p class="frontpage-intro1Block-content-name">{{name}} 说:</p>
      <p class="frontpage-intro1Block-content-speech">{{speech}}</p>
    </div>
  </div>
</template>

<style>
.frontpage-intro1Block-content-row {
  height:100%;
  margin-bottom: 20px;
  padding:20px;
  background-color: #252525;
}

.frontpage-intro1Block-backgroundImg{
  top:30px;
  left:0;
  width:100%;
  height:100%;
  position:absolute;
  z-index:0;
}

.frontpage-intro1Block-section-title {
  position: relative;
  z-index:1;
  padding:5px;
  background-color: var(--titleColor);/*#bd1533 红色背景 */
  color: #ffffff;
  border-radius: 5px;
  font-size: 20px;
  margin: 0;
  height:30px;
}

.frontpage-intro1Block-section-content {
  position: relative;
  z-index:1;
  text-align: middle;
  min-width:50%;
  color: #ffffff;
}

.frontpage-intro1Block-content-name {
  font-weight: bold;
  text-align: left;
  position: relative;
  left:150px;
  top:-80px;
  width:70%;
  color: #ffffff;
}

.frontpage-intro1Block-content-speech {
  position: relative;
  left:150px;
  top:-110px;
  width:70%;
  text-align: left;
  color: #ffffff;
}

.frontpage-intro1Block-content-include {
  position: relative;
  left:150px;
  top:-50px;
  width:70%;
  text-align: left;
  color: #ffffff;
}

.frontpage-intro1Block-container {
  transform: translateX(50px);
  position: absolute;
  left:90px;
  top:200px;
  display: grid;
  grid-template-columns: 0px 400px;
  grid-template-rows: repeat(5% 1fr 1fr);
  gap: 10px;
  padding: 10px;
}

.frontpage-intro1Block-titleImg{
  grid-row-start: 1;
  grid-row-end: 4;
  image-rendering:pixelated;
  transform:translateX(calc(-145px + 6vw)) translateY(60px) scale(4,4);
}

.frontpage-intro1Block-bubbleImg{
  position:absolute;
  image-rendering:pixelated;
  right:110px;
  transform:scale(5.3,5.3);
}

.frontpage-intro1Block-container button{
  margin-left:auto;
  color: #ffffff;
  background-color: #333333;
  position:relative;
  width: 17%;
  padding: 10px;
  opacity: 90%;
}

.frontpage-intro1Block-speechBlock{
  position:absolute;
  background-color: rgb(252, 251, 206);
  right:10px;
  width:70%;
  height:30px;
}
</style>
