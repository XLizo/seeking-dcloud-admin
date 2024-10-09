<script setup lang="ts">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
defineOptions({
  name: 'IndexSCard'
})
const option = {
  grid: {
    top: '10%', // 顶部留白百分比
    left: '0%',
    right: '7%',
    bottom: '0%', // 底部留白百分比
    height: '80%', // 绘图区高度百分比
    containLabel: true
  },
  xAxis: {
    show: false,
    type: 'category',
    boundaryGap: false,
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  yAxis: {
    type: 'value',
    show: false
  },
  series: [
    {
      data: [1, 10, 20, 11, 33, 22, 1, 11, 33, 22, 55, 11, 33, 22, 1],
      lineStyle: {
        color: '#77a4f1' // 设置折线颜色为红色
      },
      type: 'line',
      smooth: true,
      symbol: 'none', // 隐藏折线上的坐标点,
      areaStyle: {
        color: '#d9e4f8'
      }
    }
  ]
}
onMounted(() => {
  const myChart = echarts.init(chart.value)
  option && myChart.setOption(option)
})
const props = defineProps({
  data: {
    type: Object,
    // eslint-disable-next-line vue/require-valid-default-prop
    default: {
      data1: {
        label: '1',
        value: '11'
      },
      data2: {
        label: '1',
        value: '11'
      },
      data3: {
        label: '1',
        value: '11'
      }
    }
  },
  type: {
    type: String
  }
})
if (props.type === '2') {
  option.series[0].lineStyle.color = '#80D79E'
  option.series[0].areaStyle.color = '#F2FFF8'
}
const chart = ref()
</script>

<template>
  <div class="s-card">
    <div class="top-info">
      <div class="left">
        <div class="top">{{ data.data1.value }}</div>
        <div class="bottom">{{ data.data1.label }}</div>
      </div>
      <img class="sep-line" src="@/assets/imgs/sep-icon.png" alt="" />
      <div class="right">
        <div class="top">{{ data.data2.value }}</div>
        <div class="bottom">{{ data.data2.label }}</div>
      </div>
    </div>
    <div class="bottom-info">
      <div class="left">
        <div class="top" style="font-weight: bold; font-size: 22px">{{ data.data3.value }}</div>
        <div class="bottom">{{ data.data3.label }}</div>
      </div>
      <div class="right">
        <div
          ref="chart"
          style="width: 122px; height: 50px; left: -10px; position: relative; top: 10px"
        ></div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.s-card {
  position: relative;
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  width: 280px;
  background: white;
  flex-direction: column;
  border-radius: 8px;
  .sep-line {
    position: absolute;
    top: 3px;
    width: 2px;
    height: 64px;
  }
  .top-info {
    border-bottom: 1px solid #adadad;
    .bottom {
      padding-bottom: 13px;
    }
  }
  .top-info,
  .bottom-info {
    display: flex;
    width: 280px;
    justify-content: space-evenly;
  }
  .top,
  .bottom {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .top {
    font-size: 18px;
  }
  .bottom {
    font-size: 14px;
    color: #8a8c93;
  }
  .left,
  .right {
    width: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
}
</style>
