<script setup lang="ts">
import { onMounted, reactive, ref, toRaw, watch } from 'vue'
import * as echarts from 'echarts'
// eslint-disable-next-line vue/require-prop-types
const { option } = defineProps(['option'])
const chart = ref()
console.log('inner')

watch(option, () => {
  const myChart = echarts.init(chart.value)
  myChart.setOption(option)
})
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
  width: 542px;
  height: 396px;
}
</style>
