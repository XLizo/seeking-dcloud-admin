<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as echarts from 'echarts'

let option = {
  title: {
    // text: 'World Population'
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  legend: {
    show: false
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'value',
    boundaryGap: [0, 0.01]
  },
  yAxis: {
    type: 'category',
    data: ['龙鳞玉', '五灵石', '灵纹石', '玄冰铁', '赤炎晶', '紫灵晶', '金莲', '灵叶', '灵册']
  },
  series: [
    {
      name: '2011',
      type: 'bar',
      data: [18203, 23489, 29034, 104970, 131744, 630230, 100212, 21901, 12902],
      itemStyle: {
        color: function (params) {
          // 根据索引设置不同的颜色
          let colors = [
            '#b2c059',
            '#6079d6',
            '#e55e5e',
            '#f8bd3b',
            '#E24676',
            '#AE9FF9',
            '#F7902C',
            '#1F99A5',
            '#EC61F9'
          ]
          return colors[params.dataIndex]
        }
      }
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
  <div class="outer">
    <div class="chart" ref="chart"></div>
  </div>
</template>

<style scoped lang="less">
.outer {
  width: 572px;
  height: 396px;
  background: white;
  border-radius: 8px;
  margin: 10px 0;
}
.chart {
  width: 532px;
  height: 396px;
}
</style>
