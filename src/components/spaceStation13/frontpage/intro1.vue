<script setup>
  const getIntro1BlockUrl = (name) => {
    return new URL('/src/assets/frontpage/intro1/'+name, import.meta.url).href
  }
  import intro1Block from './intro1Block.vue'
  import medical_img from '/src/assets/frontpage/intro1/medical1.png'
  import cargo_img from '/src/assets/frontpage/intro1/cargo1.png'
  import engineering_img from '/src/assets/frontpage/intro1/engineering1.png'
  import science_img from '/src/assets/frontpage/intro1/science1.png'
  import service_img from '/src/assets/frontpage/intro1/service1.png'
  import security_img from '/src/assets/frontpage/intro1/security1.png'
  import nanotransen_bg from '/src/assets/icons/Icon_Nanotransen.svg'
</script>
<template>
  <!--
  <div class="frontpage-intro1-content-section">
    <div class="frontpage-intro1-content-select">
      <button @click="currentTab=1">医疗部</button>
      <button @click="currentTab=2">补给部</button>
      <button @click="currentTab=3">工程部</button>
      <button @click="currentTab=4">科研部</button>
      <button @click="currentTab=5">安保部</button>
      <button @click="currentTab=6">服务部</button>
    </div>    
  </div>
  -->
  
  <div class="frontpage-intro1-captian">
    <div style="width:30%;">
      <img class="frontpage-intro1-captian-image" src="/src/assets/frontpage/intro1/Generic_captain.png">
    </div>
    <div style="width:70%;"> 
      <p class="frontpage-intro1-captian-name">Catherin Brown , 舰长 说:</p>
      <p class="frontpage-intro1-captian-speech">欢迎来到广阔的十三号空间站世界 ! 将鼠标悬浮于下面的角色人物之上即可查看该部门信息。<br>进入导航栏上的"加入游戏"页面或使用最上方的"加入空间站!"按钮可以找到进入游戏的方法。</p>
    </div>
  </div>
  <div class="frontpage-intro1-content-select">
    
    <div class="frontpage-intro1-tab">
      <intro1Block title="医疗部" titleColor="#3F7597" content="确保船员保持健康和活着,治愈伤员并救活死者。"     
      :bgId="nanotransen_bg"
      :imgId="medical_img"
      include="医疗部长/医生/化学家/急救员/病毒学家/验尸官"
      name="Anthony Ivanov , 医生"
      speech="医生！我得你撕掉那个男人的阑尾，把那个小丑从医疗里扔出去，把那个馆长的脸缝起来！"
      > 
      </intro1Block>
    </div>
    <div class="frontpage-intro1-tab">
      <intro1Block title="补给部" titleColor="#78430D" content="装卸板条箱，为人们订购东西,保证空间站矿物供应。" 
      :bgId="nanotransen_bg"
      :imgId="cargo_img"
      include="军需官/货仓技工/竖井矿工/比特矿工"
      name="Joey Quiver , 货运技术员"
      speech="是的，我想订购一整堆能量枪，比如 PUPPIES FROM A KENNEL。毕竟，任何东西都可以以适量的 PLASMA 购买或出售。"
      ></intro1Block>
    </div>
    <div class="frontpage-intro1-tab">
      <intro1Block title="工程部" titleColor="#FF9D00" content="维护引擎,建造物体和机械,修理结构损坏,以及在寒冷的太空中执行EVA任务。" 
      :bgId="nanotransen_bg" 
      :imgId="engineering_img"
      include="总工程师/工程师/大气工程师/电信技术员"
      name="Supermatter , 超物质引擎"
      speech="5...4...3...2...1...  *爆*"
      >
      ></intro1Block>
    </div>
    <div class="frontpage-intro1-tab">
      <intro1Block title="科研部" titleColor="#A06DA0" content="推进科技研究,制作工具,培育五颜六色的史莱姆,制作美味的有趣炸弹。" 
      :bgId="nanotransen_bg"
      :imgId="science_img"
      include="首席科学家/科学家/基因学家/机械学家"
      name="Fernas morfili , 科学家"
      speech="嘿，我终于完成了我超棒的组合翻译器/远程炸弹雷管的设计！等等，你说穿梭机已经离开了么？！"
      >
      ></intro1Block>
    </div>
    <div class="frontpage-intro1-tab">
      <intro1Block title="安保部" titleColor="#486091" content="确保船员遵守规则并应对突发事件,熟知太空法并灵活运用。" 
      :bgId="nanotransen_bg"
      :imgId="security_img"
      include="安保部长/典狱长/安保/侦探"
      name="Fan Wilbur , 安保"
      speech="安保部的工作任重而道远，在成为安保之前，你最好看看 太空法"  
      ></intro1Block>
    </div>
    <div class="frontpage-intro1-tab">
      <intro1Block title="服务部" titleColor="#03870C" content="提供船员所需的各种服务。"
      :bgId="nanotransen_bg"
      :imgId="service_img"
      include="人事部长/厨师/小丑/酒保/园丁/助手/馆长等等"
      name="Michael Jordan , 人事部长"
      speech="Ian"
      >
      ></intro1Block>
    </div>
  </div>
</template>

<style>
.frontpage-intro1-content-select {
  position:relative;
  opacity: 90%;
  margin: 2.3vw;
  justify-content: space-around;
  display: flex !important;
}

.frontpage-intro1-content-select button{
  color: #ffffff;
  background-color: #333333;
  position:relative;
  width: 17%;
  opacity: 90%;
  padding: 20px;
  opacity: 90%;
}

.frontpage-intro1-content-section {
  position:relative;
  opacity: 90%;
  padding: 20px;
  opacity: 90%;
}

.frontpage-intro1-tab{
  border-color: #dddddd;
  border-style: dashed;
  border-width: 1px;
  margin:10px;
  width:20%;
  height:450px;
  background-color: #252525;
  transform:translate(0,0);
	transition:all 0.6s ease;
  overflow: hidden;
  clip-path: xywh(0 0 100% 100%);
}

.frontpage-intro1-tab:hover{
  width:120vw;
	transition:all 0.6s ease;
}

.frontpage-intro1-captian{
  border-color: #dddddd;
  border-style: dashed;
  border-width: 2px;
  display:flex;
  background-repeat: no-repeat;
  background-position: center;
  background-size: 30%;
  background-image:url("/src/assets/icons/Icon_Nanotransen.svg");
  position:relative;
  margin: 3vw;
  padding:5px;
  background-color: #252525;
  height:calc(150px + 8vw);
}

.frontpage-intro1-captian-image{
  position:relative;
  top:calc(47% - 5vw);
  image-rendering:pixelated;
  width:calc(20px + 10vw);
  height:auto;
  margin-top:auto;
}

.frontpage-intro1-captian-name{
  position:relative;
  top:5%;
  text-align: left;
  color: #ffffff;
  font-size:calc(10px + 2.0vw);
}

.frontpage-intro1-captian-speech{
  position:relative;
  text-align: left;
  color: #ffffff;
    font-size:calc(3px + 1.4vw);
}
</style>
