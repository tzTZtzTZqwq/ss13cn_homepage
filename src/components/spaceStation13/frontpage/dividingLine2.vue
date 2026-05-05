<template>
  <div class="frontpage-intro1-divideLine2-jobs">
  <img src='/src/assets/frontpage/other/Antag_Alien.png'>
  <img src='/src/assets/frontpage/other/Antag_Assistant.png'>
  <img src='/src/assets/frontpage/other/Antag_Cultist.png'>
  <img src='/src/assets/frontpage/other/Antag_Heretic.png'>
  <h3 style="display: inline;color: #ffffff;margin-left:20px;margin-right:20px;font-size:1.3vw;">部分反派与其他角色</h3>
  <img src='/src/assets/frontpage/other/Antag_Traitor.png'>
  <img src='/src/assets/frontpage/other/Antag_nukesyndie.png'>
  <img src='/src/assets/frontpage/other/Antag_spy.png'>
  <img src='/src/assets/frontpage/other/Antag_wizard.png'>
  </div>
  <div class="frontpage-intro1-divideLine2"></div>
</template>
<style>
.frontpage-intro1-divideLine2{
  position:relative;
  margin-left:auto;
  margin-right:auto;
  width:95%;
  height:2px;
  background-color: #333333;
  transform: translateY(-20px);
  z-index:1;
}
.frontpage-intro1-divideLine2-jobs{
  gap:10px;
  display: inline-block;
  background-color:#212b8a;
  position:relative;
  margin-left:auto;
  margin-right:auto;
  width:calc(250px + 40vw);
  z-index:2;
}
.frontpage-intro1-divideLine2-jobs img{
  position:relative;
  z-index:2;
  transform: translateY(20%);
  height:max(2vw,20px);
}
</style>