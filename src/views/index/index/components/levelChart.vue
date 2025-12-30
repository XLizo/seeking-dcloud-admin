<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'
// eslint-disable-next-line vue/require-prop-types
const { option } = defineProps(['option'])
watch(option, () => {
  const myChart = echarts.init(chart.value)
  myChart.setOption(option)
})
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
