<template>
    <nav class="bottomBar">
        <p class="navBar-title">十三号空间站</p>
        <a href="https://spacestation13cn.com" class="navBar-link" style="left:260px;">主页</a>
        <a href="https://spacestation13cn.com" class="navBar-link" style="left:330px;">加入游戏</a>
        <RouterLink to="/" tag="button" class="navBar-button" style="left:430px;">常用热键</RouterLink>
        <RouterLink to="/departments" tag="button" class="navBar-button" style="left:530px;">部门介绍</RouterLink>
        
    </nav>
</template>

<style>

.bottomBar {
  display: block;
  z-index:3;
  bottom:0px;
  width: 100vw;
  background-color: #222222;
  color: #ffffff;
  height:70px;
}


</style>
