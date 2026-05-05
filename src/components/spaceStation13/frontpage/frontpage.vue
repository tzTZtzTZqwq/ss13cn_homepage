<script setup>
import navBar from './../general/navBar.vue'
import imageShowCase from './imageShowcase.vue'
import intro1 from './intro1.vue'
import intro2 from './intro2.vue'
import feature from './feature.vue'
import dividingLine1 from './dividingLine1.vue'
import dividingLine2 from './dividingLine2.vue'
</script>
<template>
<div class="frontpage-main">
  <imageShowCase/>
  <feature/>
  <dividingLine1/>
  <intro1/>
  <dividingLine2/>
  <intro2/>
  <navBar/>
</div>
</template>

<style>
.frontpage-main {
  font-family: font2;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  background-color:#212b8a;
  top:0px;
  width:100%;
  min-height:1900px;
}
</style>
