<script setup>
    import paraTitle2 from './paraTitle2.vue'
</script>
<template>
    <div class="join-intro">
    <paraTitle2 title="step1 下载byond"></paraTitle2>
    <p class="join-intro-section-content">要玩十三号空间站，你需要先下载byond引擎客户端。</p>
    <p class="join-intro-section-content">byond官网较为不稳定，有时不能正常访问。你可以通过加入我们的qq群 884013901 来下载byond，当然你也可以自行去官网下载。</p>
    <button onclick="window.open('http://www.byond.com/download/')" class="join-intro-button">按我访问byond官网</button>
    <button onclick="window.open('https://jq.qq.com/?_wv=1027&k=yMiPWKSe')" class="join-intro-button">按我加入qq群</button>
    <paraTitle2 title="step2 注册账号"></paraTitle2>
    <p class="join-intro-section-content">你可以自己在byond官网上面注册(如果你进得去的话)，如果进不去你也可以找qq群的群主帮你注册。</p>
    <paraTitle2 title="step3 登录"></paraTitle2>
        <div class="join-intro-section">
            <div style="width:30%">
                <paraTitle2 title="自己注册账号"></paraTitle2>
                <p class="join-intro-section-content">如果你上得去byond官网就可以自己注册。</p>
            </div>
            <div style="width:30%">
                <paraTitle2 title="群主帮你注册"></paraTitle2>
                <p class="join-intro-section-content">如果你无法自己在线登录或者上不去byond官网，可以找群主帮你登录一次生成密钥。将密钥放入byond的文件夹后你就可以离线登录了。</p>
            </div>
            <div style="width:30%">
                <paraTitle2 title="不想注册账号"></paraTitle2>
                <p class="join-intro-section-content">登录时用户名填GUEST即可游客登录。</p>
                <p class="join-intro-section-content">即使你没有账号实际上也能进去服务器，但是你的角色无法保存而且每局开始的时候热键会被清空，需要手动重设，比较麻烦。</p>
            </div>
        </div>
    <paraTitle2 title="step4 进入服务器"></paraTitle2>
    <p class="join-intro-section-content">在qq群内发送.server ip可以获取服务器的ip地址。打开byond客户端后按左上角的open按钮，输入服务器ip就可以玩了。</p>
</div>
</template>
<style>
    .join-intro{
        position: relative;
        z-index:2;
    }
    .join-intro-section{
        width:80%;
        gap:30px;
        margin-left:auto;
        margin-right:auto;
        padding:30px;
        opacity: 90%;
        display: flex;
    }

    .join-intro-section-content{
        margin-top:20px;
        margin-left:auto;
        margin-right:auto;
        width:90%;
        color:#ffffff;
    }

    .join-intro-button{
        margin:10px;
        color: #ffffff; /* 白色字体 */
        background-color: #333333;
        position:relative;
        width: 40%;
        opacity: 90%;
        padding: 20px; /* 内边距 */
        opacity: 90%;
    }
</style>