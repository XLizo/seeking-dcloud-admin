<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import { string } from 'vue-types'

const option = {
  series: [
    {
      type: 'gauge',
      center: ['50%', '60%'],
      startAngle: 200,
      endAngle: -20,
      min: 0,
      max: 60,
      splitNumber: 12,
      itemStyle: {
        color: '#FFAB91'
      },
      progress: {
        show: true,
        width: 8
      },
      pointer: {
        show: false
      },
      axisLine: {
        lineStyle: {
          width: 8
        }
      },
      axisTick: {
        distance: -20,
        splitNumber: 5,
        lineStyle: {
          width: 1,
          color: '#999'
        }
      },
      splitLine: {
        distance: -20,
        length: 5,
        lineStyle: {
          width: 2,
          color: '#999'
        }
      },
      axisLabel: {
        distance: -10,
        color: '#999',
        fontSize: 8
      },
      anchor: {
        show: false
      },
      title: {
        show: false
      },
      detail: {
        valueAnimation: true,
        width: '80%',
        lineHeight: 20,
        borderRadius: 8,
        offsetCenter: [0, '-15%'],
        fontSize: 10,
        fontWeight: 'bolder',
        formatter: '广告请求总数\n{value}',
        color: 'inherit'
      },
      data: [
        {
          value: 10000
        }
      ]
    },
    {
      type: 'gauge',
      center: ['50%', '60%'],
      startAngle: 200,
      endAngle: -20,
      min: 0,
      max: 60,
      itemStyle: {
        color: '#FD7347'
      },
      progress: {
        show: true,
        width: 3
      },
      pointer: {
        show: false
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: false
      },
      axisLabel: {
        show: false
      },
      detail: {
        show: false
      },
      data: [
        {
          value: 20
        }
      ]
    }
  ]
}
const props = defineProps({
  chartSize: {
    type: string,
    default: 'small'
  },
  type: {
    type: string
  }
})
if (props.type === 'type1') {
  option.series[1].itemStyle.color = '#FD4265'
  option.series[0].itemStyle.color = '#FF91A6'
}
if (props.type === 'type2') {
  option.series[1].itemStyle.color = '#FE7D54'
  option.series[0].itemStyle.color = '#FFAB91 '
}
if (props.type === 'type3') {
  option.series[1].itemStyle.color = '#FDBE4D'
  option.series[0].itemStyle.color = '#FFD791 '
}
const chart = ref()
onMounted(() => {
  const myChart = echarts.init(chart.value)
  option && myChart.setOption(option)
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
