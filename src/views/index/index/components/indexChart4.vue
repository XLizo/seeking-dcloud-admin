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
// if (props.type === 'type1') {
//   option.series[1].itemStyle.color = '#FD4265'
//   option.series[0].itemStyle.color = '#FF91A6'
// }
// if (props.type === 'type2') {
//   option.series[1].itemStyle.color = '#FE7D54'
//   option.series[0].itemStyle.color = '#FFAB91 '
// }
// if (props.type === 'type3') {
//   option.series[1].itemStyle.color = '#FDBE4D'
//   option.series[0].itemStyle.color = '#FFD791 '
// }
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
  //transform: scale(0.5);
  //position: absolute;
}
.small {
  //width: 250px * 4;
  //height: 138px * 4;
  width: 100%;
  height: 100%;
}
.big {
  width: 100%;
  height: 100%;
  //width: 292px * 4;
  //height: 173px * 4;
}
</style>
