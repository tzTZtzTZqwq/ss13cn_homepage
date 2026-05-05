<script setup>
import { ref,computed } from 'vue'
var id = ref(1)
var S = ref([])
var answer = ref(-1)
var historyguesses = ref([])
var estimatedguesses = ref([])
var guessA = ref()
var guessB = ref()
var guessval = ref("1000")
var numleft = computed(S.value.length)
var guesskey = ["id","val","A","B"]
var estimatedguesskey = ["id","val","H"]


function resetS(){
  answer.value=-1
  id=1
  historyguesses.value=[]
  console.log(getAB(1234,4123))
  S.value=[]
  for(var i=0;i<=9;i++){
    for(var j=0;j<=9;j++){
      for(var k=0;k<=9;k++){
        for(var l=0;l<=9;l++){
          if(i!=j && i!=k && i!=l && j!=k && j!=l && k!=l){
            S.value.push(i*1000+j*100+k*10+l)
          }
        }
      }
    }
  }
  estimateguess(50)
}

function getAB(x,y){
  var A=0
  var B=0
  
  var xpos=[]
  var ypos=[]
  for(var i=1;i<=10;i++){
    xpos.push(-1)
    ypos.push(-1)
  }
  
  for(var i=0;i<4;i++){
    xpos[x%10]=i
    ypos[y%10]=i
    x=Math.trunc(x/=10)
    y=Math.trunc(y/=10)
  }

  for(var i=0;i<=9;i++){
    if(xpos[i]!=-1 && ypos[i]!=-1){
      if(xpos[i]==ypos[i]){
        A++
      }else{
        B++
      }
    }
  }
  return {"A":A,"B":B}
}

function getH(x,S){
  var ABcounter = []
  var r
  var result = 0
  var cnt = 0
  for(var i=1;i<=5;i++){
    ABcounter.push([])
    for(var j=1;j<=5;j++){
      ABcounter[i-1].push(0)
    }
  }
  for(var i in S.value){
    r=getAB(x,i)
    ABcounter[r["A"]][r["B"]]++
    cnt++
  }
  for(var i=0;i<5;i++){
    for(var j=0;j<5;j++){
      result+=((cnt-ABcounter[i][j])*(ABcounter[i][j]/cnt))
    }
  }
  return result
}

function filterAB(num,a,b){
  num=parseInt(num)
  a=parseInt(a)
  b=parseInt(b)
  S.value=S.value.filter((t) => getAB(num,t)["A"]==a && getAB(num,t)["B"]==b)
}

function estimateguess(q){
  var estimating = 0
  estimatedguesses.value=[]
  q=Math.min(q,S.value.length)
  for(var i=1;i<=q;i++){
    estimating = S.value[Math.floor((S.value.length)*Math.random())]
    estimatedguesses.value.push({id:i,val:estimating,H:getH(estimating,S)})
  }
  estimatedguesses.value=estimatedguesses.value.slice().sort((a, b) => (a["H"]<b["H"]?1:-1))
  console.log(estimatedguesses.value.length)
  guessval.value = estimatedguesses.value[0]["val"]>1000?estimatedguesses.value[0]["val"]:"0"+parseInt(estimatedguesses.value[0]["val"]).toString()
  
}

function guess(){
  filterAB(guessval.value,guessA.value,guessB.value)
  historyguesses.value.push({"id":id++,"val":guessval.value,"A":guessA.value,"B":guessB.value})
  estimateguess(50)
  if(S.value.length==1){
    answer.value=S.value[0]>1000?S.value[0]:"0"+parseInt(S.value[0]).toString()
  }
}


</script>

<template>
  <div id="steps">
  <ol>
    <h4>使用说明</h4>
    <li><p :style="steps">按重置</p></li>
    <li><p>尝试第一个框内的数字</p></li>
    <li><p>记录A(数字和位置都对的数量)和B(数字对位置不对的数量)</p></li>
    <li><p>把AB输入到下面的框里面,按确定</p></li>
    <li><p>重复第二部到第四部直到剩余1数字且答案出现</p></li>
  </ol>
  </div>

  <div id="control">
  <button @click="estimateguess(50)">估值</button>
  <button @click="resetS">重置</button>
  <p>剩余{{S.length}}</p>
  <h2 v-if="answer!=-1">答案:{{answer}}</h2>
  </div>
  <div id="table">
  <table>
    <tbody>
      <th><input v-model="guessval" placeholder="val"></input></th>
      <th><input v-model="guessA" placeholder="A"></input></th>
      <th><input v-model="guessB" placeholder="B"></input></th>
      <button @click="guess">确定</button>
    </tbody>
  </table>
  
  
  <table>
    <thead>
      <tr>
        <th>序号</th>   
        <th>值</th>
        <th>A</th>   
        <th>B</th>   
      </tr>
    </thead>
    <tbody>
      <tr v-for="guess in historyguesses" :key="guess.id">
        <td v-for="key in guesskey">
          {{guess[key]}}
        </td>
      </tr>
    </tbody>
  </table>
  <table>
    <thead>
      <tr>
        <th>序号</th>   
        <th>值</th>
        <th>H</th>    
      </tr>
    </thead>
    <tbody>
      <tr v-for="guess in estimatedguesses" :key="guess.id">
        <td v-for="key in estimatedguesskey">
          {{guess[key]}}
        </td>
      </tr>
    </tbody>
  </table>
  </div>
</template>

<!--
<style>


#steps{
  text-align:left;
}

#control{

}

#table{
  table {
    border: 2px solid #42b983;
    border-radius: 3px;
    background-color: #fff;
  }

  th {
    background-color: #42b983;
    color: rgba(255, 255, 255, 0.66);
    cursor: pointer;
    user-select: none;
  }

  td {
    background-color: #f9f9f9;
  }

  th,
  td {
    min-width: 120px;
    padding: 10px 20px;
  }

  li{
    float:left;
  }
}

</style>
-->

