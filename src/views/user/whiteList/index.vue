<script setup>
import XTable from '@/components/xTable/index.vue'
import { userBan, userBanUser, whiteDelete } from '@/api/user'
import { logCrud } from '@/crud/log'
import userCurd from '../../../crud/user/index'
import { whiteList, whiteAdd } from '@/api/user/index'
defineOptions({
  name: 'WhiteList'
})
const title = '试炼白名单列表'
const whiteListCrud = userCurd.whiteList
</script>

<template>
  <x-table
    :title="title"
    :crud-from="whiteListCrud"
    :on-load-fun="whiteList"
    :is-first="true"
    :del-action="whiteDelete"
    :save-action="whiteAdd"
  />
</template>

<style scoped lang="less"></style>
