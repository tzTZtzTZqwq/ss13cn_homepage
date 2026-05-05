<script setup>
import hotkeysIntro from './hotkeysIntro.vue'
import navBar from './../general/navBarTutorial.vue'
import bottom from './../general/bottom.vue'
</script>

<template>
<div class="tutorial-main">
  <hotkeysIntro/>
  <navBar/>
</div>
</template>

<style>
.tutorial-main {
  font-size:14px;
  font-family: font2;
  text-align: center;
  background-color:#212b8a;
  margin-top:0px;
  width:100%;
  min-height:1400px;
}
</style>