<script setup lang="ts">
import XTable from '@/components/xTable/index.vue'
import { userBan, userBanUser } from '@/api/user'
import { logCrud } from '@/crud/log'

defineOptions({
  name: 'BanList'
})
const title = '封禁列表'
</script>

<template>
  <x-table
    :title="title"
    :crud-from="logCrud.ban"
    :on-load-fun="userBan"
    :is-first="true"
    :del-action="userBanUser"
  />
</template>

<style scoped lang="less"></style>
