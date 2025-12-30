<script setup lang="ts">
import XTable from '@/components/xTable/index.vue'
import { userBan, userBanUser, userCheat } from '@/api/user'
import { logCrud } from '@/crud/log'
import { ref } from 'vue'

defineOptions({
  name: 'CheatList'
})
userCheat({ page: 1, pageSize: 10 }).then()
const dialogVisible = ref(false)
const title = '封禁用户'
const id = ref('')
</script>

<template>
  <x-table
    :title="'作弊用户列表'"
    :crud-from="logCrud.cheat"
    :on-load-fun="userCheat"
    :is-first="true"
    :del-action="userBanUser"
  >
    <template #menu="{ size, row }">
      <div class="action" v-if="!row.state">
        <el-button
          icon="el-icon-close"
          text
          type="danger"
          :size="size"
          @click="(dialogVisible = true) && (id = row.userId)"
          >拒绝申请</el-button
        >
      </div>
    </template>
  </x-table>
</template>

<style scoped lang="less"></style>
