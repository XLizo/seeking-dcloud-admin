<script setup lang="ts">
import { getNotice } from '@/api/index'
import XTable from '@/components/xTable/index.vue'
import IndexCrud from '@/crud/index'

defineOptions({
  name: 'NoticeList'
})
</script>

<template>
  <x-table
    :title="'公告列表'"
    :is-first="true"
    :crud-from="IndexCrud.noticeCrud"
    :on-load-fun="getNotice"
  />
</template>

<style scoped lang="less"></style>
