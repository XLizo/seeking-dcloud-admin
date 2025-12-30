<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'
import { string } from 'vue-types'

const props = defineProps({
  chartSize: {
    type: string,
    default: 'small'
  },
  type: {
    type: string
  },
  option: Object
})

const chart = ref()
watch(props.option, () => {
  const myChart = echarts.init(chart.value)
  myChart.setOption(props.option)
})
onMounted(() => {
  const myChart = echarts.init(chart.value)
  props.option && myChart.setOption(props.option)
})
</script>

<template>
  <div class="chart" ref="chart" :class="props.chartSize"> </div>
</template>

<style scoped lang="less">
.chart {
}
.small {
  width: 100%;
  height: 100%;
}
.big {
  width: 100%;
  height: 100%;
}
</style>
