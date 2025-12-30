<script setup lang="ts">
import red_arrow from '@/assets/imgs/red-arrow.png'
import green_arrow from '@/assets/imgs/green-arrow.png'

defineOptions({
  name: 'UserOtherData'
})
const props = defineProps({
  data: {
    type: Object,
    // eslint-disable-next-line vue/require-valid-default-prop
    default: {
      data1: {
        label: '',
        value: ''
      },
      data2: {
        label: '',
        value: ''
      },
      data3: {
        label: '',
        value: ''
      },
      percent: '',
      type: 0
    }
  }
})
</script>

<template>
  <div class="index-s-card-3" :class="data.type ? 'type1' : 'type0'">
    <div class="top-info">
      <div class="title">{{ data.data1.label }}</div>
      <div class="top-data">
        <div>{{ data.data1.value }}</div>
        <div class="ex-data" v-if="data.percent !== 0">
          <img
            class="arrow"
            style="width: 7px; height: 5px"
            :src="data.percent > 0 ? green_arrow : red_arrow"
            alt=""
          />
          <div class="percent" :class="data.percent > 0 ? 'up' : 'down'"
            >{{ Math.round(Math.abs(data.percent)) }}%</div
          >
        </div>
        <div class="ex-data" v-else style="color: black">
          <div class="percent">--</div>
        </div>
      </div>
    </div>
    <div class="bottom-info">
      <div class="item" :class="data.type ? 'type1' : 'type0'">
        <div class="i-title">{{ data.data2.label }}</div>
        <div class="i-data">{{ data.data2.value }}</div>
      </div>
      <div class="item" :class="data.type ? 'type1' : 'type0'">
        <div class="i-title">{{ data.data3.label }}</div>
        <div class="i-data">{{ data.data3.value }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.index-s-card-3 {
  width: 280px;
  display: flex;
  border-radius: 8px;
  flex-direction: column;
  justify-content: space-evenly;
  box-sizing: border-box;
  background-size: cover !important;
  &.type0 {
    background: url('@/assets/imgs/card3-1.png');
  }
  &.type1 {
    background: url('@/assets/imgs/card3-2.png');
  }
  background-repeat: no-repeat;
  .top-info {
    color: white;
    font-size: 14px;
    display: flex;
    flex-direction: column;
    padding-top: 11px;
    padding-left: 18px;
    .top-data {
      position: relative;
      display: flex;
      justify-content: space-between;
      font-size: 22px;
      margin-bottom: 5px;
      .ex-data {
        width: 44px;
        height: 14px;
        background: #fff1ef;
        border-radius: 7px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        color: #d81e06;
        margin-right: 5px;
        align-self: flex-end;
        .arrow {
          margin-right: 3px;
        }
        .percent {
          &.up {
            color: #2b96a0;
          }
          &.down {
            color: #d81e06;
          }
        }
      }
    }
  }
  .item {
    width: 132px;
    height: 42px;
    display: flex;
    flex-direction: column;
    place-items: center;
    background: #ffffff;
    border-radius: 8px;
    &.type1 {
      color: #2b96a0;
    }
    &.type0 {
      color: #576fe6;
    }
    .i-title {
      font-size: 12px;
    }
    .i-data {
      font-weight: bold;
      font-size: 16px;
    }
  }
  .bottom-info {
    display: flex;
    justify-content: space-evenly;
    margin-bottom: 5px;
    .item {
      box-sizing: border-box;
      padding-top: 3px;
      //margin-right: 6px;
    }
  }
}
</style>
