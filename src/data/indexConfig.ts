export const indexConfig = {
  // 道具
  propsOption: {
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
        name: '道具总数',
        type: 'bar',
        data: [],
        itemStyle: {
          color: function (params) {
            // 根据索引设置不同的颜色
            const colors = [
              '#EA61F5',
              '#F7902C',
              '#1e97a2',
              '#de4676',
              '#ab9df5',
              '#b0c05c',
              '#6079d6',
              '#f7bc3c',
              '#e65e5f'
            ].reverse()
            return colors[params.dataIndex]
          }
        }
      }
    ]
  },
  // 用户等级
  levelOption: {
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
  },
  // 广告表盘1
  adOption1: {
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
          color: '#FF91A6'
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
          fontSize: 13,
          fontWeight: 'bolder',
          formatter: '昨日请求数量\n{value}',
          color: 'inherit'
        },
        data: [
          {
            value: 10100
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
          color: '#FD4265'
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
  },
  // 广告表盘2
  adOption2: {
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
          fontSize: 13,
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
          color: '#FE7D54'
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
  },
  // 广告表盘3
  adoption3: {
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
          color: '#FFD791'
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
          fontSize: 13,
          fontWeight: 'bolder',
          formatter: '今日请求数量\n{value}',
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
          color: '#FDBE4D'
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
  },
  // 注册
  registerOption: {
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
  },
  // 实名
  reelOption: {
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
          color: '#80D79E'
        },
        type: 'line',
        smooth: true,
        symbol: 'none',
        areaStyle: {
          color: '#F2FFF8'
        }
      }
    ]
  }
}
