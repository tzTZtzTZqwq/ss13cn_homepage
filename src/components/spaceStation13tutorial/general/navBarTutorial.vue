<template>
    <nav class="navBar">
        <p class="navBar-title">十三号空间站·教程和介绍</p>
        <div style="width:100%;height:100%;display:flex;">
          <div style="width:650px;margin-left:220px;height:100%;">
          <a href="https://spacestation13cn.com" class="navBar-button">主页</a>
          <a href="https://spacestation13cn.com" class="navBar-button">加入游戏</a>
          <RouterLink to="/" tag="button" class="navBar-button">常用热键</RouterLink>
          <RouterLink to="/spacelaw" tag="button" class="navBar-button">太空法</RouterLink>
          <RouterLink to="/rules" tag="button" class="navBar-button">服务器规则</RouterLink>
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
