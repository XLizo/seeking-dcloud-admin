<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import XTable from '@/components/xTable/index.vue'
import { delNoticeApi, noticeListApi } from '@/api/notice'
import { noticeCrud } from '@/crud/notice'
</script>

<template>
  <content-wrap title="站内信息列表">
    <x-table
      :title="'站内信息列表'"
      :on-load-fun="noticeListApi"
      :crud-from="noticeCrud.list"
      :del-action="delNoticeApi"
    />
  </content-wrap>
</template>

<style scoped lang="less"></style>
