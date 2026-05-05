
<template>

<div class="frontpage-feature-container">
  <!--<img class="frontpage-feature-animation" src="/src/assets/items/Item_Rcd.png">-->
  <div class="frontpage-feature-left">
    <h3 class="frontpage-feature-title" :style="{'--titleColor':titleColor}">游戏玩法</h3>
    <ul class="frontpage-feature-text-list">
      <li>游戏每回合开始时候,玩家需要选择一个职位,这些职位围绕着空间站的多个部门分配。从舰长和各部门部长的高层职位,到工程师、科学家、医生、保安,再到清洁工和助手一类的底层职业</li>
      <li>一个或多个玩家会被随机分配成为"反派"角色,同时得到各种任务目标(从刺杀某位玩家到盗窃特定物品)</li>
    </ul>
    <h3 class="frontpage-feature-title" :style="{'--titleColor':titleColor}">游戏特色</h3>
    <ul class="frontpage-feature-text-list">
      <li>动态大气系统:飞船外壳破损会使空气和房间里的物品被抽出去。</li>
      <li>可改造的空间站:多张由玩家精心制作空间站地图可供摧毁,或者改造。</li>
      <li>化学系统:混合化合物质来制药,或者爆炸物。</li>
      <li>随机事件:陨石雨,太阳风,辐射暴等。</li>
      <li>无限重玩价值:游戏走向受玩家影响,每一回合都有不同。</li>
      <li>随机生成的行星和太空,玩家制作的远征地图可供探索。包含各种怪物和BOSS可供挑战。</li>
      <li>可改造的空间站:多张由玩家精心制作空间站地图可供摧毁,或者改造。</li>
    </ul>
  </div>
  <!--
  <div class="frontpage-feature-right">
    <div class="frontpage-feature-right-block">
      <img class="frontpage-feature-right-image" src="/src/assets/frontpage/feature/feature1.png">
    </div>
    <div class="frontpage-feature-right-block">
      <p> hello2 </p>
    </div>
    <div class="frontpage-feature-right-block">
      <p> hello3 </p>
    </div>
  </div>
  -->
</div>
</template>

<style>
  .frontpage-feature-container {
    border-color: #dddddd;
    border-style: dashed;
    border-width: 2px;
    overflow: hidden;
    opacity: 90%;
    display: flex;
    gap: 20px;
    margin: 3vw;
    background-color: #252525;
  }

  .frontpage-feature-left {
    background-color: #252525;
    position: relative;
    z-index: 2;
    width:70vw;
  }

  .frontpage-feature-right {
    display: flex;
    flex-direction: column;
    flex-basis: 33.33%;
    gap:20px;
    position:relative;
    width:30vw;
    z-index:1;
  }

  .frontpage-feature-right-block {
    height:150px;
    flex-grow:1;
    background-color: #252525;
    position:relative;
    overflow: hidden;
    z-index:1 ;
  }

  .frontpage-feature-text-list {
    list-style-type: disc;
    color: #ffffff;
    padding-right: 20px;
  }

  .frontpage-feature-text-list li{
    text-align: left;
    color: #ffffff;
    font-size:calc(4px + 1vw);
    margin-bottom: 15px;
  }

  .frontpage-feature-sideImage1 {
    margin-top:20px;
    width: 22vw;
    height:50%;
  }

  .frontpage-feature-charactors-overlay {
    position:absolute;
    left:60px;
    height:100%;
    width:100%;
    background: linear-gradient(to left,#33333300 0%, #333333ff 35%);
  }

  .frontpage-feature-title {
    padding:2px;
    background-color: #dddddd;
    color: #111111;
    border-radius: 5px;
    font-size: 2.3vw;
    width:65vw;
    margin:20px;
  }

  .frontpage-feature-animation{
    left:-50%;
    animation-name:frontpage-feature-move;
    animation-timing-function: linear;
    animation-duration:20s;
    animation-delay:3s;
    animation-iteration-count:infinite;
    position: relative;
    transform: scale(2,2);
    object-fit:none;
  }

  .frontpage-feature-right-image{
    width:100%;
  }

  @keyframes frontpage-feature-move{
    
    0%   {
    left:-50%;
    rotate:0;
    }	
    100%{
    left:100%;
    rotate:8turn;
    }
  }




</style>
