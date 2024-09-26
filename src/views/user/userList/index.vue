<script setup lang="ts">
import XTable from '@/components/xTable/index.vue'
import { userBanUser, userList } from '@/api/user'
import { logCrud } from '@/crud/log'
import userCurd from '@/crud/user'

defineOptions({
  name: 'UserList'
})
const title = '用户列表'
</script>

<template>
  <x-table
    :title="title"
    :crud-from="userCurd.userList"
    :on-load-fun="userList"
    :is-first="true"
    :del-action="userBanUser"
  />
</template>

<style scoped lang="less"></style>
