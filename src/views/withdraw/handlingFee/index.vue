<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { withdrawCrud } from '@/crud/withdraw'
import { withdrawConfigFee, withdrawConfigFeeList } from '@/api/withdraw'
import XTable from '@/components/xTable/index.vue'
</script>

<template>
  <content-wrap :title="'手续费配置'">
    <x-table
      :title="'手续费配置列表'"
      :on-load-fun="withdrawConfigFeeList"
      :crud-from="withdrawCrud.handleFee"
    />
  </content-wrap>
</template>

<style scoped lang="less"></style>
