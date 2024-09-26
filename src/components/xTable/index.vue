<script lang="ts" setup>
import { ContentWrap } from '@/components/ContentWrap'
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { formatTime } from '@/utils'
import { userGold } from '@/api/user'
import userCurd from '@/crud/user'
import { fundConfig } from '@/api/log'
import userForm from '@/form/user'
import { useRouter } from 'vue-router'
import { userUnban, changeDirect, whiteAdd, whiteDelete } from '../../api/user/index'
import { userAlipay } from '../../api/user/index'
import { ElMessageBox } from 'element-plus'
const router = useRouter()
defineOptions({
  name: 'XTable'
})
const props = defineProps({
  title: {
    type: String,
    default: '标题'
  },
  crudFrom: {
    type: Object
  },
  onLoadFun: {
    type: Function,
    default: () => 0
  },
  isFirst: {
    // 首次是否获取数据
    type: Boolean,
    default: false
  },
  handleSelect: {
    // 多选
    type: Function
  },
  delText: {
    type: String,
    default: '删除'
  },
  delAction: {
    type: Function,
    default: () => 0
  }
})
const addWhiteModal = ref(false)
const firstFlag = ref(false)
firstFlag.value = props.isFirst
const form = reactive({
  param: {}
})
const data = reactive<dataType>({
  list: [],
  page: {
    pageSize: 10,
    currentPage: 1,
    total: 0
  }
})
const getData = async (param, done?) => {
  const _res = await props.onLoadFun({
    ...param,
    page: data.page.currentPage,
    pageSize: data.page.pageSize
  })
  const res = _res.data
  data.list = res.list
  data.page.pageSize = res.pageSize
  data.page.currentPage = res.currentPage
  data.page.total = res.total
  done && done()
}

firstFlag.value && getData({ ...form.param })
firstFlag.value = false
const selectList = ref({})
const selectform = reactive({
  userId: ''
})
const selectionChange = (val) => {
  selectList.value = val
  let mapList = val.map((item) => item.userId)
  // 去重
  mapList = new Set(mapList)
  selectform.userId = [...mapList].join(',')
}
const dialogVisible = ref(false)
// 信息展示
const showDetail = ref(false)
const dTitle = ref('')
const userId = ref('')
// 元宝信息获取
const userStatistic = reactive({
  propNum: '',
  list: []
})
const saveAction = (form, loading, done) => {
  console.log(form)
  whiteAdd({ userId: form.userId, battleLevel: form.BattleLevel }).then((res) => {
    loading()
    if (res.code === 0) {
      ElMessage.success('添加成功')
      getData()
    } else {
      ElMessage.error(res.msg)
    }
    done()
  })
}
const getUserStatistic = async (userId) => {
  const res = await userGold({ userId: userId })
  if (res.code === 0) {
    userStatistic.propNum = res.data.propNum
    userStatistic.list = res.data.list
  }
}
const handleDel = async () => {
  if (elText.value === '封禁') {
    const res = await props.delAction({ userIds: selectform.userId })
    if (res.code === 0) {
      ElMessage.success('成功')
      dialogVisible.value = false
      await getData({ ...form.param })
    } else {
      ElMessage.error(res.msg)
      dialogVisible.value = false
    }
  } else {
    const res = await userUnban({ userIds: selectform.userId })
    if (res.code === 0) {
      ElMessage.success('成功')
      dialogVisible.value = false
      await getData({ ...form.param })
    } else {
      ElMessage.error(res.msg)
      dialogVisible.value = false
    }
  }
}
const config = ref({})
const fundName = ref({})
const getConfig = async () => {
  const res = await fundConfig()
  config.value = res.data.condition.operateType
}
const elText = ref('')
if (props.title === '用户列表') {
  getConfig()
}
const nickname = ref('')
const propModal = ref(false)
// 道具充值
const propForm: { userId; propId; propNum } = reactive({
  userId: '',
  propId: '',
  propNum: ''
})
const clear = () => {
  propForm.userId = ''
  propForm.propId = ''
  propForm.propNum = ''
}
const handlePropSubmit = () => {
  dialogVisible.value = false
  userProp({ ...form }).then((res) => {
    if (res.code === 0) {
      ElMessage.success('设置成功')
      clear()
    }
  })
}
const showConfirm = ref(false)
const userInfo = reactive({
  alipayAccount: '',
  userId: '',
  newInviteUserId: ''
})
const toProp = (row) => {
  router.push({ name: 'UserPropSetting', query: { userId: row.userId } })
}
// 设置支付宝账号
const setAliShow = ref(false)
const handleSet = async () => {
  const res = await userAlipay({
    key: 'alipay_account',
    value: userInfo.alipayAccount,
    userId: userInfo.userId
  })
  if (res.code === 0) {
    ElMessage.success('设置成功')
    getData()
    setAliShow.value = false
  } else {
    console.error(res.msg)
  }
}
// 变更直推
const changeD = ref(false)
// 变更直推id表单
const changeDForm = ref('')
const handleChangeD = async () => {
  const res = await changeDirect({
    key: formatTime(new Date(), 'yyyyMMddHHmm'),
    userId: userInfo.userId,
    newInviteUserId: userInfo.newInviteUserId
  })
  if (res.code === 0) {
    ElMessage.success('修改成功')
    getData()
    setAliShow.value = false
  } else {
    console.error(res.msg)
  }
}
const whiteForm = reactive({
  userId: '',
  battleLevel: ''
})
const addWhite = async () => {
  const res = await whiteAdd({ ...whiteForm })
  if (res.code === 0) {
    ElMessage.success('添加成功')
    getData()
  } else {
    ElMessage.error(res.msg)
  }
}

const rowDel = async (form) => {
  console.log(form)
  ElMessageBox.confirm('确认要删除该数据吗?', '删除提示', {
    type: 'warning'
  }).then(() => {
    whiteDelete({ id: form.id }).then((res) => {
      if (res.code === 0) {
        ElMessage.success('删除成功')
        getData()
      } else {
        ElMessage.error(res.msg)
      }
    })
  })
}
</script>

<template>
  <ContentWrap :title="title">
    <avue-crud
      :option="crudFrom"
      :data="data?.list"
      v-model:page="data.page"
      @row-save="saveAction"
      @on-load="getData"
      @search-change="getData"
      @selection-change="selectionChange"
      @row-del="rowDel"
      ref="crud"
    >
      <template #avatar="{ row }">
        <el-avatar :size="50" :src="row.avatar" />
      </template>
      <template #menu-left="{ size }">
        <el-button
          :disabled="!selectList.length"
          type="danger"
          icon="el-icon-delete"
          :size="size"
          @click="dialogVisible = true"
          v-if="title !== '试炼白名单列表'"
        >
          {{ props.delText }}
        </el-button>
      </template>
      <slot name="content"></slot>
      <template #content="{ row }">
        <div
          v-html="row.content"
          style="width: 180px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis"
        ></div>
      </template>
      <template #show="{ row }">
        <div>{{ ['每天展示一次', '每个用户展示一次'][row.show - 1] }}</div>
      </template>
      <template #state="{ row }">
        <el-tag :type="row.state ? 'success' : 'danger'" v-show="title !== '用户列表'">{{
          ['失效', '有效'][row.state]
        }}</el-tag>
        <el-tag :type="row.state ? 'danger' : 'success'" v-show="title === '用户列表'">{{
          ['正常', '封禁'][row.state]
        }}</el-tag>
      </template>
      <template #alipayValid="{ row }">
        <el-tag :type="row.alipayValid ? 'success' : 'danger'">{{
          ['否', '是'][row.state]
        }}</el-tag>
      </template>
      <template #newbie_task="{ row }">
        <el-tag :type="row.newbie_task ? 'success' : 'danger'">{{
          ['否', '是'][row.state]
        }}</el-tag>
      </template>
      <template #lastLoginTime="{ row }">{{
        formatTime(row.lastLoginTime * 1000, 'yyyy-MM-dd HH:mm:ss')
      }}</template>
      <template #menu="{ size, row }">
        <div class="action" v-show="title === '用户列表'">
          <div style="display: flex; justify-content: center; flex-direction: column">
            <el-button
              text
              type="danger"
              :size="size"
              v-if="row.state === 0"
              @click="
                (dialogVisible = true) &&
                  (elText = '封禁') &&
                  (selectform.userId = String(row.id)) &&
                  (nickname = row.nickname)
              "
              >用户封禁</el-button
            >
            <el-button
              text
              type="success"
              :size="size"
              v-if="row.state === 1"
              @click="
                (dialogVisible = true) &&
                  (elText = '解封') &&
                  (selectform.userId = String(row.id)) &&
                  (nickname = row.nickname)
              "
              >解除封禁</el-button
            >
            <el-button
              text
              type="primary"
              :size="size"
              @click="(showDetail = true) && (dTitle = '元宝统计') && getUserStatistic(row.userId)"
              >元宝统计</el-button
            >
            <el-button
              text
              type="primary"
              :size="size"
              @click="
                (userInfo.alipayAccount = row.alipayAccount) &&
                  (userInfo.userId = row.userId) &&
                  (setAliShow = true)
              "
              >支付宝账号设置</el-button
            >
            <el-button
              text
              type="primary"
              :size="size"
              @click="(userInfo.userId = row.userId) && (changeD = true)"
              >直推人变更</el-button
            >
            <el-button text type="primary" :size="size" @click="toProp(row)">充值</el-button>
          </div>
        </div>
        <div class="action" v-show="title === '试炼白名单管理'">
          <el-button text type="danger" :size="size" @click="delAction">删除</el-button></div
        >
      </template>
    </avue-crud>
    <el-dialog
      v-if="title === '用户列表'"
      v-model="dialogVisible"
      :title="elText + '用户'"
      width="500"
    >
      <div>确认要{{ elText }}用户 【{{ nickname }}】吗?</div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleDel"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
    <el-dialog
      v-if="title === '作弊用户列表'"
      v-model="dialogVisible"
      :title="'封禁用户'"
      width="500"
    >
      <div>确认要封禁该用户吗?</div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleDel"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
    <el-dialog v-model="propModal" :title="'道具充值'" width="500">
      <avue-form :option="userForm.userPropForm" v-model="propForm" @submit="showDialog">
        <template #propId>
          <el-select v-model="propForm.propId">
            <el-option
              v-for="(item, index) in Object.entries(fundName)"
              :label="item[1]"
              :value="item[0]"
              :key="index"
            />
          </el-select>
        </template>
      </avue-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="propModal = false">取消</el-button>
          <el-button type="primary" @click="showConfirm = true"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
    <el-dialog v-model="setAliShow" :title="'设置支付宝账号'" width="500">
      <div>
        <el-input v-model="userInfo.alipayAccount" size="normal" label="支付宝账号" />
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="setAliShow = false">取消</el-button>
          <el-button type="primary" @click="handleSet"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
    <el-dialog v-model="addWhiteModal" :title="'新增试炼白名单'" width="500">
      <div>用户id</div>
      <div>
        <el-input v-model="whiteForm.userId" size="normal" label="" />
      </div>
      <div>试炼等级</div>
      <div>
        <el-input v-model="whiteForm.battleLevel" size="normal" label="" />
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="addWhiteModal = false">取消</el-button>
          <el-button type="primary" @click="addWhite"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
    <el-dialog v-model="changeD" :title="'变更直推用户'" width="500">
      <div>
        <el-input v-model="userInfo.newInviteUserId" size="normal" placeholder="请输入直推用户id" />
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="changeD = false">取消</el-button>
          <el-button type="primary" @click="handleChangeD"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 充值提示 -->
    <el-dialog v-model="showConfirm" title="充值提示" width="500">
      <span
        >确认要给【 <span style="color: #3f9dfd">{{ userInfo.nickname }}</span
        >】( <span style="color: #3f9dfd">{{ userInfo.realName }}</span> )充值
        <span style="color: #00a680">{{ propForm.propNum }}个{{ fundName[form.propId] }}</span
        >&nbsp;吗?</span
      >
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showConfirm = false">取消</el-button>
          <el-button type="primary" @click="handlePropSubmit"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 元宝统计 -->
    <el-dialog v-model="showDetail" :title="dTitle" width="500">
      <div style="margin: 10px">元宝数量: {{ userStatistic.propNum }}</div>
      <avue-crud
        v-if="userStatistic.list.length"
        :option="userCurd.userStatisticsLog"
        :data="userStatistic.list"
      >
        <template #operateType="{ row }">
          {{ config[row.operateType].name }}
        </template>
      </avue-crud>
      <div v-else>暂无数据</div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showDetail = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
  </ContentWrap>
</template>

<style scoped lang="less"></style>
