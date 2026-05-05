<script setup>
import navBar from './../general/navBarTutorial.vue'
import spacelawIntro from './spacelawIntro.vue'
import spacelawTable from './spacelawTable.vue'
</script>

<template>
<div class="tutorial_spacelaw">
  <spacelawIntro/>
  <spacelawTable/>
  <navBar/>
</div>
</template>

<style>
.tutorial_spacelaw {
  font-size:14px;
  font-family: font2;
  text-align: center;
  background-color:#212b8a;
  margin-top:0px;
  min-height:1000px;
}
</style>