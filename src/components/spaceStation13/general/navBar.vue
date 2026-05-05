<template>
    <nav class="navBar">
        <p class="navBar-title">十三号空间站</p>
        <div style="width:100%;height:100%;display:flex;">
          <div style="width:500px;margin-left:150px;height:100%;">
            <RouterLink to="/" tag="button" class="navBar-button">主页</RouterLink>
            <RouterLink to="/join" tag="button" class="navBar-button">加入游戏</RouterLink>
            <a href="https://spacestation13cn.com/tutorial" class="navBar-button">基础教程与更多介绍</a>
            <RouterLink to="/about" tag="button" class="navBar-button">关于本页</RouterLink>
          </div>
          <div style="left:0px;width:100px;margin-left:auto;margin-right:70px;height:100%;">
            
            <a href='https://jq.qq.com/?_wv=1027&k=yMiPWKSe' style="width:100%;height:100%;">
              <img src="/src/assets/frontpage/frontpage-joinQQ.svg" style="transform:scale(0.9,0.9);">
            </a>
          </div>
        </div>
    </nav>
</template>

<style>

.navBar-title{
  position:absolute;
  text-align:left;
  z-index:3;
  font-size:25px;
  line-height: 0px;
  margin-left: 10px;
}

.navBar {
  left:0;
  padding:10px;
  z-index:3;
  position: fixed;
  top: 0;
  width: 100vw;
  background-color: #222222;
  color: #ffffff;
  height:50px;
}

.navBar-button {
  position:relative;
  font:font2;
  font-size:15px;
  color: #cccccc;
  text-decoration: none;
  padding: 5px 10px;
  margin-left:30px;
  top:30%;
  
}

.navBar-button:hover {
  background-color: #555;
}

.navBar-link {
  z-index:4;
  position:relative;
  font:font2;
  font-size:15px;
  color: #cccccc;
  text-decoration: none;
  padding: 10px 10px;
  margin-top:auto;
  margin-bottom:auto;
  margin-left:30px;
}
</style>
