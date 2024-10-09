<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { bigData } from '@/api/index'
import { reactive, ref } from 'vue'
import IndexSCard from '@/views/index/index/components/indexSCard.vue'
import IndexSCard3 from '@/views/index/index/components/indexSCard3.vue'
import IndexSCard2 from '@/views/index/index/components/indexSCard2.vue'
import IndexChart4 from '@/views/index/index/components/indexChart4.vue'
import IndexChart6 from '@/views/index/index/components/index-chart6.vue'

defineOptions({
  name: 'IndexData'
})
const getData = () => {
  bigData().then((res) => {
    data.userCount = res.data.userCount
    data.userCountValid = res.data.userCountValid
    data.userRatSum = res.data.userRatSum
    data.propSum = res.data.propSum
    data.condition = res.data.condition
    data.callbackCount = res.data.callbackCount
  })
}
const propConfig = [
  '灵纹石总数量',
  '玄冰铁总数量',
  '五灵石总数量',
  '龙鳞玉总数量',
  '紫灵晶总数量',
  '赤炎晶总数量',
  '金叶总数量',
  '金莲总数量',
  '灵册总数量'
]
const data: BigDataRes = reactive({
  userCount: '',
  userCountValid: '',
  userRatSum: '',
  callbackCount: '',
  propSum: {},
  // 注册
  info1: {
    data1: {
      label: '今日注册',
      value: '111111'
    },
    data2: {
      label: '昨日注册',
      value: '111111'
    },
    data3: {
      label: '总共注册',
      value: '111111'
    }
  },
  // 实名
  info2: {
    data1: {
      label: '今日实名',
      value: '111111'
    },
    data2: {
      label: '昨日实名',
      value: '111111'
    },
    data3: {
      label: '总实名',
      value: '111111'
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
  }
})
const activeName = ref('second')
const handleToggle = () => {}
// getData()
const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles'
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles'
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles'
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles'
  }
]
</script>

<template>
  <div class="container">
    <section class="section1" style="margin-right: 10px">
      <div style="display: flex">
        <index-s-card :data="data.info1" style="margin-right: 11px" />
        <index-s-card :data="data.info2" :type="'2'" />
      </div>
      <index-s-card2 />
      <div class="chart3">
        <index-s-card3 :data="data.info3" style="margin-right: 11px" />
        <index-s-card3 :data="data.info4" />
      </div>
      <div class="card4">
        <img src="@/assets/imgs/card4_icon.png" style="width: 22px; height: 23px" />
        <div style="font-size: 14px; color: #ffffff">全网神驹令数量</div>
        <div class="ex-data">3,225,212,00</div>
      </div>
    </section>
    <section class="section2">
      <div class="s2-top-data">
        <div class="d-item">
          <div class="title">拉取失败数量</div>
          <div class="num">545,245,300.00</div>
        </div>
        <div class="d-item">
          <div class="title">成功展示数量</div>
          <div class="num">209,545,245,300.00</div>
        </div>
        <div class="d-item">
          <div class="title">回调成功数量/去重后</div>
          <div class="num">209,545,245,300.00</div>
        </div>
      </div>
      <div class="chart4">
        <index-chart4 :chart-size="'small'" class="c1" :type="'type1'" />
        <index-chart4 :chart-size="'big'" class="c2" :type="'type2'" />
        <index-chart4 :chart-size="'small'" class="c3" :type="'type3'" style="left: -21px" />
      </div>
      <div class="data5">
        <div
          class="d5-item"
          v-for="(item, index) in propConfig"
          :key="index"
          :class="`i${index + 1}`"
        >
          <div class="item-t">
            <div class="prop-icon"></div>
            <div class="prop-data">
              <span>{{ item }}</span>
              <div class="num">3000.00</div>
            </div>
          </div>
          <div class="item-b">
            <img class="sep" src="@/assets/imgs/sep-icon.png" style="width: 1px; height: 52px" />
            <div class="l">
              <div class="title">昨日数量</div>
              <div class="data">2,000.00</div>
            </div>
            <div class="r">
              <div class="title">今日数量</div>
              <div class="data">2,000.00</div>
            </div>
          </div>
        </div>
      </div>
      <index-chart6 />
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
              <div :class="activeName === 'first' ? 'tab-active' : 'tab-inactive'">昨日</div>
            </template>
          </el-tab-pane>
          <el-tab-pane label="Config" name="second">
            <template #label>
              <div :class="activeName === 'second' ? 'tab-active' : 'tab-inactive'"> 总榜 </div>
            </template>
            <template #default>
              <el-table :data="tableData" style="width: 100%">
                <el-table-column prop="date" label="名字" align="center" />
                <el-table-column prop="name" label="人数" align="right" />
              </el-table>
            </template>
          </el-tab-pane>
          <el-tab-pane label="Role" name="third">
            <template #label>
              <div :class="activeName === 'third' ? 'tab-active' : 'tab-inactive'">今日</div>
            </template>
          </el-tab-pane>
        </el-tabs>
        <div class="sub-push">查看间推排行榜>></div>
      </div>
      <div class="ingot">
        <div class="top-info">
          <div class="top-title">
            <span style="margin-right: 4px">元宝总数量</span>
            <img src="@/assets/imgs/ingo.png" alt="" style="width: 24px; height: 12px" />
          </div>
          <div class="top-data">20,124,852</div>
        </div>
        <div class="bottom-info">
          <div class="bottom-title">
            <span style="margin-right: 5px">比昨日上涨/下跌幅度</span>
            <img src="@/assets/imgs/up-blue-icon.png" alt="" style="width: 17px; height: 17px" />
          </div>
          <div class="bottom-data">
            <img src="@/assets/imgs/up-green-icon.png" alt="" style="width: 19px; height: 11px" />
            <span style="font-weight: bold; font-size: 24px; color: #67b580">10.2%</span>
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
