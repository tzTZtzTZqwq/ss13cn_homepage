<template>
  <div class="frontpage-intro1-divideLine1-jobs">
  <img src='/src/assets/frontpage/intro1/cargo1.png'>
  <img src='/src/assets/frontpage/intro1/medical1.png'>
  <img src='/src/assets/frontpage/intro1/engineering1.png'>
  <img src='/src/assets/frontpage/intro1/science1.png'>
  <img src='/src/assets/frontpage/intro1/service1.png'>
  <img src='/src/assets/frontpage/other/Generic_atmos.png'>
  <img src='/src/assets/frontpage/other/Generic_ce.png'>
  <h3 style="display: inline;color: #ffffff;margin-left:20px;margin-right:20px;font-size:1.3vw;">空间站角色</h3>
  <img src='/src/assets/frontpage/other/Generic_cargo.png'>
  <img src='/src/assets/frontpage/other/Generic_chef.png'>
  <img src='/src/assets/frontpage/other/Generic_clown.png'>
  <img src='/src/assets/frontpage/other/Generic_detective.png'>
  <img src='/src/assets/frontpage/other/Generic_mime.png'>
  <img src='/src/assets/frontpage/other/Generic_warden.png'>
  <img src='/src/assets/frontpage/other/Generic_paramedic.png'>
  </div>
  <div class="frontpage-intro1-divideLine1"></div>
</template>
<style>
.frontpage-intro1-divideLine1{
  position:relative;
  margin-left:auto;
  margin-right:auto;
  width:95%;
  height:2px;
  background-color: #333333;
  transform: translateY(-20px);
  z-index:1;
}
.frontpage-intro1-divideLine1-jobs{
  gap:10px;
  display: inline-block;
  background-color:#212b8a;
  position:relative;
  margin-left:auto;
  margin-right:auto;
  width:calc(250px + 40vw);
  z-index:2;
}
.frontpage-intro1-divideLine1-jobs img{
  position:relative;
  z-index:2;
  transform: translateY(20%);
  height:max(2vw,20px);
}
</style>