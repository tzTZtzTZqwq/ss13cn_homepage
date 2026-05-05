<script setup>
function scrollToFeature(){
  window.scrollTo({
    top: 1500,
    behavior: "smooth"
});
}

</script>

<template>
  <div class="frontpage-imageShowcase-intro-section">
      <img class="frontpage-imageShowcase-image-background" src="@/assets/frontpage/imageShowcase/frontpage-imageShowcase.svg" alt="Example Image">
      <button class="frontpage-imageShowcase-button-1" @click="$router.push('/join')">按我加入空间站!</button>
      <button class="frontpage-imageShowcase-button-2" @click="scrollToFeature()">关于游戏内容</button>
  </div>
</template>

<style>
.frontpage-imageShowcase-intro-section{
  position: static;
  width: 100%;
  height:50vw;
  margin: 0 auto;
  bottom: 0;

}


.frontpage-imageShowcase-image-overlay {
  position: absolute;
  width: 30%;
  bottom: 30%;
  left: 50%;
  transform: translateX(-50%);
  color: #fff;
  padding: 5px 10px;
  border-radius: 5px;
}

.frontpage-imageShowcase-image-background {
  position: relative;
  width: 100%;
  height: auto;
  background-color: rgba(0, 0, 0, 1);
  
}

.frontpage-imageShowcase-intro-text {
  color: #ffffff;
}

.frontpage-imageShowcase-button-1{
  margin-right:2vw;
  font-size:2vw;
  color: #ffffff;
  background-color: #333333;
  position:absolute;
  top:45vw;
  right:10px;
  width: 32vw;
  height: 4vw;
  opacity: 90%;
}

.frontpage-imageShowcase-button-2{
  margin-right:2vw;
  font-size:2vw;
  color: #ffffff;
  background-color: #333333;
  position:absolute;
  top:40vw;
  right:10px;
  width: 32vw;
  height: 4vw;
  opacity: 90%;
}
</style>
