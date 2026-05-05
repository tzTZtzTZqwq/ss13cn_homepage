<script>
import * as echarts from 'echarts'
import {ref,markRaw} from 'vue'
export default {
	name: 'hello',
	data(){
    return {
		viewMode: 1,
		date: ref([]),
		myChart: null,
		options: {
            title: { text: '服务器人数纪录' },
            tooltip: {
				trigger: 'axis'
			},
            xAxis: {
				type: 'category',
                data: []
            },
            yAxis: {
				type: 'value'
			},
            series: [{
                name: '人数',
                type: 'line',
                data: []
            }]
        }
    }
	},
	mounted(){
    	this.drawLine();
		this.set1DayData();
	},
	methods: {     
	toggleMode(){
		this.viewMode = !this.viewMode;
		if(this.viewMode){
			this.set30DayData();
		}else{
			this.set1DayData();
		}
	},
    getDay(day) {
        var today = new Date();
        var targetday_milliseconds = today.getTime() + 1000 * 60 * 60 * 24 * day;
        today.setTime(targetday_milliseconds);
        var tYear = today.getFullYear();
        var tMonth = today.getMonth();
        var tDate = today.getDate();
        tMonth = this.doHandleMonth(tMonth + 1);
        tDate = this.doHandleMonth(tDate);
        return tYear + "-" + tMonth + "-" + tDate;
    },
    doHandleMonth(month) {
        var m = month;
        if (month.toString().length == 1) {
            m = "0" + month;
        }
        return m;
    },
	drawLine(){
        this.myChart = markRaw(echarts.init(document.getElementById("myChart")));
        this.myChart.setOption(this.options);
    },
	dateTimeToDate(arr){
		for(let i = 0;i<arr.length;i++){
			arr[i] = arr[i];
		}
		return arr;
	},
	setData(data){
		var option = this.myChart.getOption();
      	option['series'][0]['data'] = data['popArr'];
		option['xAxis'][0]['data'] = this.dateTimeToDate(data['timeArr']);
		console.log(option)
      	this.myChart.setOption(option);  
	},
	async set30DayData(){
		let url = "https://tonyz.top/processPopulation.php?action=get&begin="+this.getDay(-30)+"&end="+this.getDay(0);
		console.log(url);
		let response = await fetch(url);
		const data = await response.json()
		console.log(await data);
		this.setData(await data);
	},
	async set1DayData(){
		let url = "https://tonyz.top/processPopulation.php?action=get&date="+this.getDay(0
		);
		console.log(url);
		let response = await fetch(url);
		const data = await response.json()
		console.log(await data);
		this.setData(await data);
	}
	}
}
</script>

<template>
	<button @click="toggleMode">切换视图</button>
	<div id="myChart" :style="{width: '600px', height: '300px'}"></div>
</template>


