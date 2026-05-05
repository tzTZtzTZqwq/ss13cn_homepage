<script setup>
    import navBar from './../general/navBar.vue'
    import paraTitle from './paraTitle.vue'
    import intro from './intro.vue'
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    
    }
    scrollToTop()
</script>
<template>
    <div class="join-main">
        <img src="/src/assets/join/join.svg" class="join-joinBackground">
        <paraTitle title="如何加入游戏"></paraTitle>
        <intro/>
        <navBar/>
    </div>
</template>

<style>
.join-main {
    background-color:#212b8a;
    min-height:1000px;
    z-index:2;
  font-family: font2;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;

  width:100%;
}

.join-joinBackground {
    left:10px;
    right:10px;
    position: absolute;
    top:66px;
    z-index:1;
}
</style>