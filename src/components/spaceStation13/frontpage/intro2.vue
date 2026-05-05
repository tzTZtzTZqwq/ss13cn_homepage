<script setup>
  import {ref} from 'vue';
  const getintro2BlockUrl = (name) => {
    return new URL('/src/assets/frontpage/intro2/'+name, import.meta.url).href
  }
  import intro2Block from './intro1Block.vue'
  import traitor_img from '/src/assets/frontpage/other/Antag_Traitor.png'
  import cultist_img from '/src/assets/frontpage/other/Antag_Cultist.png'
  import nukesyndie_img from '/src/assets/frontpage/other/Antag_nukesyndie.png'
  import wizard_img from '/src/assets/frontpage/other/Antag_wizard.png'
  import ashwalker_img from '/src/assets/frontpage/other/Antag_Ash.png'
  import ling_img from '/src/assets/frontpage/other/Antag_Ling.png'
  import traitor_bg from '/src/assets/icons/Icon_Traitor.svg'
  import cultist_bg from '/src/assets/icons/Icon_Cultist.svg'
  import nukie_bg from '/src/assets/icons/Icon_nukie.svg'
  import wizard_bg from '/src/assets/icons/Icon_wizard.svg'
  import ashwalker_bg from '/src/assets/icons/Icon_Ashwalker.svg'
  import ling_bg from '/src/assets/icons/Icon_Ling.svg'
  
</script>
<template>
  <!--
  <div class="frontpage-intro2-content-section">
    <div class="frontpage-intro2-content-select">
      <button @click="currentTab=1">医疗部</button>
      <button @click="currentTab=2">补给部</button>
      <button @click="currentTab=3">工程部</button>
      <button @click="currentTab=4">科研部</button>
      <button @click="currentTab=5">安保部</button>                                           
      <button @click="currentTab=6">服务部</button>
    </div>    
  </div>
  -->
  
  <div class="frontpage-intro2-content-select">
    
    <div class="frontpage-intro2-tab">
      <intro2Block title="叛徒" titleColor="#575757" content="完成偷窃及暗杀任务，在不被发现的情况下安全离开。"     
      :bgId="traitor_bg"
      :imgId="traitor_img"
      include="使用特殊的上行链路购买强力物品，让安保无踪可循"
      name="Anthony Ivanov , 隐藏的卧底"
      speech="其实我不是医生，我是辛迪加，哈哈"
      ></intro2Block>
    </div>
    <div class="frontpage-intro2-tab">
      <intro2Block title="异端" titleColor="#860d0d" content="施展法术，唤醒将另一个位面的力量" 
      :bgId="cultist_bg"
      :imgId="cultist_img"
      include="“人类最古老、最强烈的情感是恐惧，而最古老、最强烈的恐惧是对未知的恐惧。”"
      name=" fara'qha , 异端"
      speech="NAR'SIE HAS RISEN"
      ></intro2Block>
    </div>
    <div class="frontpage-intro2-tab">
      <intro2Block title="核特工队" titleColor="#48c007" content="辛迪加精英中的精英，使用核弹摧毁13号空间站。"  
      :bgId="nukie_bg"
      :imgId="nukesyndie_img"
      include="辛迪加精英中的精英（值得怀疑）"
      name="Commander Alpha , 核特工"
      speech="拿着你的核弹密码，加上核磁盘，爆了ssb!"
      ></intro2Block>
    </div>
    <div class="frontpage-intro2-tab">
      <intro2Block title="巫师" titleColor="#062d98" content="字面意思。" 
      :bgId="wizard_bg"
      :imgId="wizard_img"
      include="你终究会屈服于强大的巫师联盟。"
      name="wizard , 巫师"
      speech="FRO'`BRT'TRO,`DA!"
      ></intro2Block>
    </div>
    <div class="frontpage-intro2-tab"
    >
      <intro2Block title="灰烬行者" titleColor="#947e1f" content="拉瓦兰野生动物。" 
      :bgId="ashwalker_bg"
      :imgId="ashwalker_img"
      include="在拉瓦兰的营地中执行仪式，狩猎落单的矿工。"
      name="Ashemma-Zorlessa , 灰烬行者"
      speech="ssssss"  
      ></intro2Block>
    </div>
    <div class="frontpage-intro2-tab">
      <intro2Block title="调换儿" titleColor="#9f7b51" content="能够改变自己的形状的生物，使其完美地类似于人类。"
      :bgId="ling_bg"
      :imgId="ling_img"
      include="..."
      name="Real Changeling , 调换儿"
      speech="..."
      ></intro2Block>
    </div>
  </div>
</template>

<style>
.frontpage-intro2-content-select {
  position:relative;
  opacity: 90%;
  margin: 2.3vw;
  justify-content: space-around;
  display: flex !important;
}

.frontpage-intro2-content-select button{
  color: #ffffff;
  background-color: #333333;
  position:relative;
  width: 17%;
  opacity: 90%;
  padding: 20px;
  opacity: 90%;
}

.frontpage-intro2-content-section {
  position:relative;
  opacity: 90%;
  padding: 20px;
  opacity: 90%;
}

.frontpage-intro2-tab{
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

.frontpage-intro2-tab:hover{
  width:120vw;
	transition:all 0.6s ease;
}

.frontpage-intro2-captian{
  position:relative;
  margin: 3vw;
  margin-bottom: 0;
  margin-top:5;
  background-color: #252525;
  height:240px;
}

.frontpage-intro2-captian-image{
  position: relative;
  left:-30%;
  top:45%;
  image-rendering:pixelated;
  transform: scale(4,4);
}

.frontpage-intro2-captian-name{
  position: relative;
  color: #ffffff;
  font-size:170%;
  right:10%;
  bottom:7%;
  font-size:2.3vw;
}

.frontpage-intro2-captian-speech{
  left:30%;
  text-align: left;
  position: relative;
  color: #ffffff;
  font-size:1.6vw;
  bottom:15%;
  width:70%;
}
</style>
