<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import settingCrud from '@/crud/setting'
import XTable from '@/components/xTable/index.vue'
import setting from '@/api/setting'
defineOptions({
  name: 'SmsLog'
})
</script>

<template>
  <x-table :title="'短信日志'" :crud-from="settingCrud.sms" :on-load-fun="setting.getSMSlog" />
</template>

<style scoped lang="less"></style>
