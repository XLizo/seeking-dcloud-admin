<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { bigData, getIndexInfo } from '@/api/index'
import { onMounted, reactive, ref, toRaw, watch } from 'vue'
import IndexSCard from '@/views/index/index/components/indexSCard.vue'
import IndexSCard3 from '@/views/index/index/components/indexSCard3.vue'
import IndexSCard2 from '@/views/index/index/components/indexSCard2.vue'
import IndexChart4 from '@/views/index/index/components/indexChart4.vue'
import IndexChart6 from '@/views/index/index/components/index-chart6.vue'
import { formatCurrency } from '../../../utils'
import router from '@/router'
import { indexConfig } from '@/data/indexConfig'

defineOptions({
  name: 'IndexData'
})
const data = reactive({
  userCount: '',
  Jackpot: '',
  userCountValid: '',
  userRatSum: '',
  callbackCount: '',
  propSum: [],
  ingoPercent: undefined,
  propYD: [],
  login: [],
  // 用户等级
  level: [],
  // 注册
  register: {},
  info1: {
    data1: {
      label: '今日注册',
      value: null
    },
    data2: {
      label: '昨日注册',
      value: null
    },
    data3: {
      label: '总共注册',
      value: null
    }
  },
  // 实名
  info2: {
    data1: {
      label: '今日实名',
      value: null
    },
    data2: {
      label: '昨日实名',
      value: null
    },
    data3: {
      label: '总实名',
      value: null
    }
  },
  // 作弊
  info3: {
    data1: {
      label: '全网作弊用户数量',
      value: '111111121'
    },
    data2: {
      label: '今日作弊用户数量',
      value: '111111'
    },
    data3: {
      label: '昨日作弊用户数量',
      value: '11111112'
    },
    percent: 20,
    type: 0
  },
  // 活跃用户
  info4: {
    data1: {
      label: '今日活跃用户',
      value: '111111121'
    },
    data2: {
      label: '今日触发登录接口用户',
      value: '111111'
    },
    data3: {
      label: '昨日用户活跃',
      value: '11111112'
    },
    percent: -30,
    type: 1
  },
  // 广告
  ad: [],
  // 团队
  relation: {}
})
const filterPropSum = ref(Array(9))
const filterPropYD = ref(Array(9))
// 用户详情
const getDetail = (id) => {
  console.log(id)
  router.push({ name: 'UserList', query: { id: id } })
}
const mapProp = [
  '105040',
  '100047',
  '100055',
  '105022',
  '105016',
  '105029',
  '100007',
  '100049',
  '100016'
]
// 道具
const option1 = ref({
  ...indexConfig.propsOption
})
// 用户等级
const option2 = ref({
  ...indexConfig.levelOption
})
// 广告表盘1
const option3 = ref({
  ...indexConfig.adOption1
})
// 广告表盘2
const option4 = ref({
  ...indexConfig.adOption2
})
// 广告表盘3
const option5 = ref({
  ...indexConfig.adoption3
})
// 注册 实名
const option6 = ref({
  ...indexConfig.registerReelOption
})

const option7 = ref({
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
        color: '#80D79E' // 设置折线颜色为红色
      },
      type: 'line',
      smooth: true,
      symbol: 'none', // 隐藏折线上的坐标点,
      areaStyle: {
        color: '#F2FFF8'
      }
    }
  ]
})
const getData = () => {
  getIndexInfo().then((res) => {
    data.Jackpot = res.data.Jackpot
    data.info1.data1.value = res.data.user.today_user_register
    data.info1.data2.value = res.data.user.yesterday_user_register
    data.info1.data3.value = res.data.user.total_user_register
    data.info2.data1.value = res.data.auth.today_auth
    data.info2.data2.value = res.data.auth.yesterday_auth
    data.info2.data3.value = res.data.auth.total_auth
    data.info3.data1.value = res.data.cheat.total_cheat
    data.info3.data2.value = res.data.cheat.today_user_cheat
    data.info3.data3.value = res.data.cheat.yesterday_user_cheat
    data.relation = res.data.Relation
    data.ad = res.data.adverLog
    data.info3.percent =
      res.data.cheat.today_user_cheat === res.data.cheat.yesterday_user_cheat
        ? 0
        : ((res.data.cheat.today_user_cheat - res.data.cheat.yesterday_user_cheat) /
            Number(res.data.cheat.yesterday_user_cheat)) *
          100
    data.propSum = res.data.prop
    data.propYD = res.data.income
    // 元宝比例
    data.ingoPercent =
      Number(data.propYD[0].yesterday_income) === 0
        ? 0
        : ((data.propYD[0].today_income - data.propYD[0].yesterday_income) /
            Number(data.propYD[0].yesterday_income)) *
          100
    data.level = res.data.level
    data.propSum.forEach((item, index) => {
      if (mapProp.findIndex((_item) => _item === item.id) !== -1) {
        filterPropSum.value[mapProp.findIndex((_item) => _item === item.id)] = item
        filterPropYD.value[mapProp.findIndex((_item) => _item === item.id)] = [
          data.propYD[index].today_income,
          data.propYD[index].yesterday_income
        ]
      }
    })
    option1.value.yAxis.data = filterPropSum.value.map((item) => item.name)
    option1.value.series[0].data = filterPropSum.value.map((item) => item.num)
    option2.value.series[0].data = data.level.map((item) => item.user_count)
    data.info4.data1.value = res.data.login.today_user_login
    data.info4.data2.value = res.data.login.today_user_login
    data.info4.data3.value = res.data.login.yesterday_user_login
    option3.value.series[0].data[0].value = res.data.adverLog.yesterday_adverLog
    option4.value.series[0].data[0].value = res.data.adverLog.total_adverLog
    option5.value.series[0].data[0].value = res.data.adverLog.today_adverLog
    data.register = res.data.user
    console.log(option5.value.series[0].data.value)
    data.info4.percent =
      res.data.login.yesterday_user_login === 0
        ? 0
        : ((res.data.login.today_user_login - res.data.login.yesterday_user_login) /
            res.data.login.yesterday_user_login) *
          100
    toggleData()
    // 注册实名 七天数据
    option6.value.series[0].data = res.data.user.user_data
    option7.value.series[0].data = res.data.auth.user_data
  })
}
const propConfig = [
  '灵纹石总数量', // 105040
  '玄冰铁总数量', // 100047
  '五灵石总数量', // 100055
  '龙鳞玉总数量', // 105022
  '紫灵晶总数量', // 105016
  '赤炎晶总数量', // 105029
  '灵叶总数量', // 100007
  '金莲总数量', // 100049
  '灵册总数量' // 100016
]
const activeName = ref('second')
const isDirect = ref(true)
const handleToggle = () => {}
const tableData = ref([])
watch([activeName, isDirect], () => {
  toggleData()
})
// 切换表格数据
const toggleData = () => {
  if (activeName.value === 'first') {
    if (isDirect.value) {
      tableData.value = data.relation.yesterdayRanking
    } else {
      tableData.value = data.relation.yesterdayRanking_jian
    }
  } else if (activeName.value === 'second') {
    if (isDirect.value) {
      tableData.value = data.relation.totalRanking
    } else {
      tableData.value = data.relation.totalRanking_jian
    }
  } else {
    if (isDirect.value) {
      tableData.value = data.relation.todayRanking
    } else {
      tableData.value = data.relation.todayRanking_jian
    }
  }
}
getData()
</script>

<template>
  <div class="container">
    <section class="section1" style="margin-right: 10px">
      <div style="display: flex">
        <index-s-card :option="option6" :data="data.info1" style="margin-right: 11px" />
        <index-s-card :option="option7" :data="data.info2" :type="'2'" />
      </div>
      <index-s-card2 :option="option1" />
      <div class="chart3">
        <index-s-card3 :data="data.info3" style="margin-right: 11px" />
        <index-s-card3 :data="data.info4" />
      </div>
      <div class="card4">
        <img src="@/assets/imgs/card4_icon.png" style="width: 22px; height: 23px" />
        <div style="font-size: 14px; color: #ffffff">全网神驹数量</div>
        <div class="ex-data">{{ data.Jackpot }}</div>
      </div>
    </section>
    <section class="section2">
      <div class="s2-top-data">
        <div class="d-item">
          <div class="title">拉取失败数量</div>
          <div class="num">{{ data.ad.error_adver }}</div>
        </div>
        <div class="d-item">
          <div class="title">成功展示数量</div>
          <div class="num">{{ data.ad.success_adver }}</div>
        </div>
        <div class="d-item">
          <div class="title">回调成功数量/去重后</div>
          <div class="num">{{ data.ad.final_adver }}</div>
        </div>
      </div>
      <div class="chart4">
        <index-chart4 :option="option3" :chart-size="'small'" class="c1" :type="'type1'" />
        <index-chart4 :option="option4" :chart-size="'big'" class="c2" :type="'type2'" />
        <index-chart4
          :option="option5"
          :chart-size="'small'"
          class="c3"
          :type="'type3'"
          style="left: -21px"
        />
      </div>
      <div class="data5">
        <div
          class="d5-item"
          v-for="(item, index) in data.propSum.slice(0, 9)"
          :key="index"
          :class="`i${index + 1}`"
        >
          <div class="item-t">
            <div class="prop-icon"></div>
            <div class="prop-data">
              <span>{{ propConfig[index] }}</span>
              <!--              <div class="num">{{ formatCurrency(Number(data.propSum[index])) }}</div>-->
              <div class="num">{{ formatCurrency(Number(filterPropSum[index].num)) }}</div>
            </div>
          </div>
          <div class="item-b">
            <img class="sep" src="@/assets/imgs/sep-icon.png" style="width: 1px; height: 52px" />
            <div class="l">
              <div class="title">昨日数量</div>
              <div class="data">{{ formatCurrency(Number(filterPropYD[index][1])) }}</div>
            </div>
            <div class="r">
              <div class="title">今日数量</div>
              <div class="data">{{ formatCurrency(Number(filterPropYD[index][0])) }}</div>
            </div>
          </div>
        </div>
      </div>
      <index-chart6 :option="option2" />
    </section>
    <section class="section3">
      <div
        style="
          background: white;
          border-radius: 8px;
          margin-bottom: 10px;
          padding: 20px 8px;
          height: 570px;
          position: relative;
        "
      >
        <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleToggle">
          <el-tab-pane label="User" name="first" style="">
            <template #label>
              <div
                @click="toggleData('first')"
                :class="activeName === 'first' ? 'tab-active' : 'tab-inactive'"
                >昨日</div
              >
            </template>
            <template #default>
              <el-table :data="tableData" style="width: 100%">
                <el-table-column prop="name" label="名字" align="center">
                  <template #default="{ row }">
                    <div class="get-detail" @click="getDetail(row.user_id)">{{ row.name }}</div>
                  </template>
                </el-table-column>
                <el-table-column prop="count" label="人数" align="right" />
              </el-table>
            </template>
          </el-tab-pane>
          <el-tab-pane label="Config" name="second">
            <template #label>
              <div
                @click="toggleData('second')"
                :class="activeName === 'second' ? 'tab-active' : 'tab-inactive'"
              >
                总榜
              </div>
            </template>
            <template #default>
              <el-table :data="tableData" style="width: 100%">
                <el-table-column prop="name" label="名字" align="center">
                  <template #default="{ row }">
                    <div class="get-detail" @click="getDetail(row.user_id)">{{ row.name }}</div>
                  </template>
                </el-table-column>
                <el-table-column prop="count" label="人数" align="right" />
              </el-table>
            </template>
          </el-tab-pane>
          <el-tab-pane label="Role" name="third">
            <template #label>
              <div
                @click="toggleData('third')"
                :class="activeName === 'third' ? 'tab-active' : 'tab-inactive'"
                >今日</div
              >
            </template>
            <template #default>
              <el-table :data="tableData" style="width: 100%">
                <el-table-column prop="name" label="名字" align="center">
                  <template #default="{ row }">
                    <div class="get-detail" @click="getDetail(row.user_id)">{{ row.name }}</div>
                  </template>
                </el-table-column>
                <el-table-column prop="count" label="人数" align="right" />
              </el-table>
            </template>
          </el-tab-pane>
        </el-tabs>
        <div class="sub-push" @click="isDirect = !isDirect" style="cursor: pointer"
          >查看{{ isDirect ? '间' : '直' }}推排行榜>></div
        >
      </div>
      <div class="ingot">
        <div class="top-info">
          <div class="top-title">
            <span style="margin-right: 4px">元宝总数量</span>
            <img src="@/assets/imgs/ingo.png" alt="" style="width: 24px; height: 12px" />
          </div>
          <div class="top-data" v-for="(item, index) in data.propSum.slice(0, 1)" :key="index">{{
            formatCurrency(Number(item.num))
          }}</div>
        </div>
        <div class="bottom-info">
          <div class="bottom-title">
            <span style="margin-right: 5px">比昨日上涨/下跌幅度</span>
            <img src="@/assets/imgs/up-blue-icon.png" alt="" style="width: 17px; height: 17px" />
          </div>
          <div class="bottom-data">
            <img
              v-if="data.ingoPercent > 0"
              src="@/assets/imgs/up-green-icon.png"
              alt=""
              style="width: 19px; height: 11px; position: relative; top: -2px; right: 4px"
            />
            <img
              v-if="data.ingoPercent < 0"
              src="@/assets/imgs/down-icon.png"
              alt=""
              style="width: 19px; height: 11px; position: relative; top: -2px; right: 4px"
            />
            <span
              v-if="data.ingoPercent >= 0"
              style="font-weight: bold; font-size: 24px; color: #67b580"
              >{{ Math.abs(data.ingoPercent) }}%</span
            >
            <span v-else style="font-weight: bold; font-size: 24px; color: #d81e06"
              >{{ Math.abs(data.ingoPercent) }}%</span
            >
          </div>
        </div>
      </div>
    </section>
  </div>

  <!--  <ContentWrap :title="''">-->
  <!--    <el-card>-->
  <!--      <template #header>-->
  <!--        <div class="card-header">-->
  <!--          <span>全网数据</span>-->
  <!--        </div>-->
  <!--      </template>-->
  <!--      <el-row>-->
  <!--        <el-col :span="8">-->
  <!--          <el-statistic title="全网注册用户数" :value="data.userCount" />-->
  <!--        </el-col>-->
  <!--        <el-col :span="8">-->
  <!--          <el-statistic title="全网有效注册用户数" :value="data.userCountValid" />-->
  <!--        </el-col>-->
  <!--        <el-col :span="8">-->
  <!--          <el-statistic title="全网鼠宝数量" :value="data.userRatSum" />-->
  <!--        </el-col>-->
  <!--      </el-row>-->
  <!--      <h3>全网道具统计</h3>-->
  <!--      <el-row>-->
  <!--        <el-col :span="8">-->
  <!--          <div v-for="(item, index) in Object.entries(data.propSum)" :key="index">-->
  <!--            <span style="width: 100px">{{ data.condition?.propName[item[0]] }}</span>-->
  <!--            :-->
  <!--            <span>{{ item[1] }}</span>-->
  <!--          </div>-->
  <!--        </el-col>-->
  <!--      </el-row>-->
  <!--      <h3>七日广告回调统计</h3>-->
  <!--      <el-row :gutter="21">-->
  <!--        <el-col :span="3" v-for="(item, index) in Object.entries(data.callbackCount)" :key="index">-->
  <!--          <el-statistic :title="item[0]" :value="item[1]" />-->
  <!--        </el-col>-->
  <!--      </el-row>-->
  <!--    </el-card>-->
  <!--    </ContentWrap>-->
</template>

<style scoped lang="less">
.get-detail {
  cursor: pointer;
  &:hover {
    color: #536fc4;
  }
}

.container {
  display: flex;
}
.chart2 {
  width: 572px;
  height: 396px;
}
.chart3 {
  display: flex;
}
.card4 {
  margin-top: 10px;
  width: 571px;
  height: 130px;
  background-image: url('@/assets/imgs/card4_bg.png');
  background-size: cover;
  box-sizing: border-box;
  padding: 12px 22px 0;
  .ex-data {
    font-weight: bold;
    font-size: 36px;
    color: #ffffff;
  }
}
.section2 {
  display: flex;
  flex-direction: column;
  .data5 {
    display: flex;
    width: 750px;
    //height: 330px;
    border-radius: 8px;
    background: white;
    margin-top: 10px;
    padding: 11px;
    box-sizing: border-box;
    flex-wrap: wrap;
    gap: 10px;
    .d5-item {
      display: flex;
      flex-direction: column;
      //box-sizing: border-box;
      //border-radius: 20px;
      &.i1 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i1.png');
          .prop-icon {
            background: white url('@/assets/imgs/i1.png') center;
            border: 2px solid #c54747;
            background-size: 18px;
          }
        }
        .item-b {
          background: #fff1f5;
        }
      }
      &.i2 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i2.png');
          .prop-icon {
            background: white url('@/assets/imgs/i2.png') center;
            border: 2px solid #dca732;
            background-size: 21px;
          }
        }
        .item-b {
          background: #fffaf0;
        }
      }
      &.i3 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i3.png');
          .prop-icon {
            background: white url('@/assets/imgs/i3.png') center;
            border: 2px solid #475eb6;
            background-size: 22px;
          }
        }
        .item-b {
          background: #f7f9ff;
        }
      }
      &.i4 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i4.png');
          .prop-icon {
            background: white url('@/assets/imgs/i4.png') center;
            border: 2px solid #70a557;
            background-size: 25px;
          }
        }
        .item-b {
          background: #fafff8;
        }
      }
      &.i5 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i5.png');
          .prop-icon {
            background: white url('@/assets/imgs/i5.png') center;
            border: 2px solid #9182df;
            background-size: 17px;
          }
        }
        .item-b {
          background: #f9f8ff;
        }
      }
      &.i6 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i6.png');
          .prop-icon {
            background: white url('@/assets/imgs/i6.png') center;
            background-size: 17px;
            border: 2px solid #c83563;
          }
        }
        .item-b {
          background: #fff4f7;
        }
      }
      &.i7 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i7.png');
          .prop-icon {
            background: white url('@/assets/imgs/i7.png') center;
            border: 2px solid #116c72;
            background-size: 20px;
          }
        }
        .item-b {
          background: #f2feff;
        }
      }
      &.i8 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i8.png');
          .prop-icon {
            background: white url('@/assets/imgs/i8.png') center;
            border: 2px solid #d0741d;
            background-size: 22px;
          }
        }
        .item-b {
          background: #fff8f2;
        }
      }
      &.i9 {
        .item-t {
          background-image: url('@/assets/imgs/d5-i9.png');
          .prop-icon {
            background: white url('@/assets/imgs/i9.png') center;
            border: 2px solid #cd47da;
            background-size: 19px;
          }
        }
        .item-b {
          background: #fef7ff;
        }
      }
      .item-t {
        width: 236px;
        box-sizing: border-box;
        padding-left: 30px;
        padding-top: 3px;
        background-image: url('@/assets/imgs/d5-i1.png');
        background-size: cover;
        display: flex;
        align-items: center;
        border-radius: 8px 8px 0 0;
        .prop-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          //background: white url('@/assets/imgs/i1.png') center;
          background-repeat: no-repeat !important;
          border: 2px solid #c54747;
          margin-right: 11px;
        }
        .prop-data {
          color: white;
          font-size: 14px;
          display: flex;
          flex-direction: column;
          .num {
            font-weight: bold;
            font-size: 20px;
          }
        }
      }
      .item-b {
        display: flex;
        justify-content: space-evenly;
        position: relative;
        background: #fff1f5;
        border-radius: 0 0 8px 8px;
        .sep {
          position: absolute;
          left: 50%;
          transform: translate(-50%, 0);
        }
        .l,
        .r {
          width: 50%;
          display: flex;
          align-items: center;
          flex-direction: column;
          justify-content: center;
          padding-top: 3px;
          padding-bottom: 4px;
          .title {
            font-size: 12px;
            color: #8a8c93;
          }
          .data {
            font-size: 16px;
            color: #222222;
            padding-top: 3px;
          }
        }
      }
    }
  }
}
.s2-top-data {
  width: 750px;
  display: flex;
  justify-content: space-between;

  background: #f3f7ff;
  border-radius: 8px 8px 0px 0px;
  .d-item {
    padding-top: 17px;
    padding-bottom: 8px;
    width: 30%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    &:nth-child(1),
    &:nth-child(2) {
      border-right: 1px solid #e9f0ff;
    }
    .title {
      margin-bottom: 11px;
      font-weight: 400;
      font-size: 14px;
      color: #8a8c93;
    }
    .num {
      font-weight: bold;
      font-size: 18px;
      color: #5470c6;
    }
  }
}
.chart4 {
  display: flex;
  justify-content: space-between;
  position: relative;
  width: 750px;
  background: white;
  border-radius: 0 0 8px 8px;
  .c1,
  .c3 {
    //display: flex;
    //justify-content: center;
    position: relative;
    top: 30px;
    //left: -200px;
    width: 30%;
    height: 150px;
  }
  .c2 {
    position: relative;
    top: 10px;
    //left: -200px;
    width: 60%;
    height: 190px;
  }

  .c1 {
    left: 13px;
  }
  //.c2 {
  //  left: -88px;
  //}
  .c3 {
    left: -25px;
  }
}
.tab-inactive {
  font-size: 16px;
  color: #8a8c93;
  padding: 20px 0;
  //margin: 20px 0;
  margin-bottom: 20px;
}
.tab-active {
  font-weight: bold;
  font-size: 18px;
  color: #222222;
  padding: 20px 0;
  margin-bottom: 20px;
}
.section3 {
  margin-left: 12px;
  .sub-push {
    font-weight: 400;
    font-size: 12px;
    color: #5470c6;
    line-height: 26px;
    text-decoration-line: underline;
    width: 100%;
    text-align: center;
    //margin-bottom: 19px;
    position: absolute;
    bottom: 19px;
  }
  .ingot {
    margin-top: 10px;
    border-radius: 8px;
    height: 175px;
    width: 100%;
    box-sizing: border-box;
    background-image: url('@/assets/imgs/ingot-bg.png');
    background-position: center;
    background-size: cover;
    padding: 9px 14px;
    display: flex;
    flex-direction: column;
    //justify-content: center;
    align-items: center;
    .bottom-info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      background-image: url('@/assets/imgs/white-bg.png');
      background-size: cover;
      border-radius: 8px;
      margin-top: 5px;
      padding: 12px 0 0px;
      .bottom-title {
        display: flex;
        align-items: center;
        font-weight: 400;
        font-size: 16px;
        color: #8a8c93;
        margin-bottom: 12px;
      }
      .bottom-data {
        position: relative;
        bottom: 10px;
      }
    }
    .top-info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      background-image: url('@/assets/imgs/white-bg.png');
      background-size: cover;
      border-radius: 8px;
      padding: 12px 0;
      .top-title {
        display: flex;
        align-items: center;
        font-size: 16px;
        color: #8a8c93;
      }
      .top-data {
        font-weight: bold;
        font-size: 24px;
        color: #222222;
      }
    }
  }
}
:deep(.el-tabs__nav-wrap) {
  width: 280px;
  display: flex;
  justify-content: center;
}
:deep(.el-table .el-table__header-wrapper tr th, .el-table .el-table__body-wrapper tr td) {
  border: none; /* 取消横向边框 */
}
:deep(.el-table td.el-table__cell) {
  border: none;
}
:deep(.el-table .el-table__body-wrapper tr:nth-child(odd) td) {
  background-color: #f8f8f8; /* 奇数行背景颜色 */
}
:deep(.el-table__inner-wrapper:before) {
  display: none;
}
</style>
