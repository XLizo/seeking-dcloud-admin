<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as echarts from 'echarts'

const option = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    }
  },
  xAxis: {
    type: 'category',
    data: ['0级', '1级', '2级', '3级', '4级', '5级', '6级', '7级', '8级', '9级', '10级', '11级']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [5000, 4650, 6650, 4650, 3650, 4950, 5000, 4950, 3500, 2000, 3566, 4514],
      type: 'line'
    }
  ]
}
const chart = ref()
onMounted(() => {
  const myChart = echarts.init(chart.value)
  option && myChart.setOption(option)
})
</script>

<template>
  <div class="chart">
    <div class="mgChart" style="width: 100%; height: 145%" ref="chart"></div>
  </div>
</template>

<style scoped lang="less">
.chart {
  width: 750px;
  height: 175px;
  box-sizing: border-box;
  overflow: hidden;
  position: relative;
  margin-top: 10px;
  background: white;
  border-radius: 8px;
}
.mgChart {
  top: -40px;
  position: absolute;
}
</style>
