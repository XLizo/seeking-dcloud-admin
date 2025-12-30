<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { onMounted, reactive, ref, toRaw, watch } from 'vue'
import {
  adDouble,
  changeDirect,
  userAlipay,
  userBanUser,
  userCancelSMS,
  userDirect,
  userGold,
  userList,
  userReal,
  userUnban
} from '@/api/user'
import { formatCurrency, formatTime } from '@/utils'
import bracers01 from '@/assets/imgs/equipmentIcon/bracers01.png'
import bracers02 from '@/assets/imgs/equipmentIcon/bracers02.png'
import bracers03 from '@/assets/imgs/equipmentIcon/bracers03.png'
import bracers04 from '@/assets/imgs/equipmentIcon/bracers04.png'
import clothes01 from '@/assets/imgs/equipmentIcon/clothes01.png'
import clothes02 from '@/assets/imgs/equipmentIcon/clothes02.png'
import clothes03 from '@/assets/imgs/equipmentIcon/clothes03.png'
import clothes04 from '@/assets/imgs/equipmentIcon/clothes04.png'
import helmet01 from '@/assets/imgs/equipmentIcon/helmet01.png'
import helmet02 from '@/assets/imgs/equipmentIcon/helmet02.png'
import helmet03 from '@/assets/imgs/equipmentIcon/helmet03.png'
import helmet04 from '@/assets/imgs/equipmentIcon/helmet04.png'
import necklace01 from '@/assets/imgs/equipmentIcon/necklace01.png'
import necklace02 from '@/assets/imgs/equipmentIcon/necklace02.png'
import necklace03 from '@/assets/imgs/equipmentIcon/necklace03.png'
import necklace04 from '@/assets/imgs/equipmentIcon/necklace04.png'
import orbs01 from '@/assets/imgs/equipmentIcon/orbs01.png'
import orbs02 from '@/assets/imgs/equipmentIcon/orbs02.png'
import orbs03 from '@/assets/imgs/equipmentIcon/orbs03.png'
import orbs04 from '@/assets/imgs/equipmentIcon/orbs04.png'
import puppet01 from '@/assets/imgs/equipmentIcon/puppet01.png'
import puppet02 from '@/assets/imgs/equipmentIcon/puppet02.png'
import puppet03 from '@/assets/imgs/equipmentIcon/puppet03.png'
import puppet04 from '@/assets/imgs/equipmentIcon/puppet04.png'
import ritual01 from '@/assets/imgs/equipmentIcon/ritual01.png'
import ritual02 from '@/assets/imgs/equipmentIcon/ritual02.png'
import ritual03 from '@/assets/imgs/equipmentIcon/ritual03.png'
import ritual04 from '@/assets/imgs/equipmentIcon/ritual04.png'
import sash01 from '@/assets/imgs/equipmentIcon/sash01.png'
import sash02 from '@/assets/imgs/equipmentIcon/sash02.png'
import sash03 from '@/assets/imgs/equipmentIcon/sash03.png'
import sash04 from '@/assets/imgs/equipmentIcon/sash04.png'
import shoes01 from '@/assets/imgs/equipmentIcon/shoes01.png'
import shoes02 from '@/assets/imgs/equipmentIcon/shoes02.png'
import shoes03 from '@/assets/imgs/equipmentIcon/shoes03.png'
import shoes04 from '@/assets/imgs/equipmentIcon/shoes04.png'
import token01 from '@/assets/imgs/equipmentIcon/token01.png'
import token02 from '@/assets/imgs/equipmentIcon/token02.png'
import token03 from '@/assets/imgs/equipmentIcon/token03.png'
import token04 from '@/assets/imgs/equipmentIcon/token04.png'
import treasure01 from '@/assets/imgs/equipmentIcon/treasure01.png'
import treasure02 from '@/assets/imgs/equipmentIcon/treasure02.png'
import treasure03 from '@/assets/imgs/equipmentIcon/treasure03.png'
import treasure04 from '@/assets/imgs/equipmentIcon/treasure04.png'
import weapons01 from '@/assets/imgs/equipmentIcon/weapons01.png'
import weapons02 from '@/assets/imgs/equipmentIcon/weapons02.png'
import weapons03 from '@/assets/imgs/equipmentIcon/weapons03.png'
import weapons04 from '@/assets/imgs/equipmentIcon/weapons04.png'
import quality1 from '@/assets/imgs/quality/quality1.png'
import quality4 from '@/assets/imgs/quality/quality4.png'
import quality6 from '@/assets/imgs/quality/quality6.png'
import quality999 from '@/assets/imgs/quality/quality999.png'
import prop1 from '@/assets/imgs/prop1.png'
import prop2 from '@/assets/imgs/prop2.png'
import prop3 from '@/assets/imgs/prop3.png'
import prop4 from '@/assets/imgs/prop4.png'
import prop5 from '@/assets/imgs/prop5.png'
import prop6 from '@/assets/imgs/prop6.png'
import prop7 from '@/assets/imgs/prop7.png'
import prop8 from '@/assets/imgs/prop8.png'
import prop9 from '@/assets/imgs/prop9.png'
import prop10 from '@/assets/imgs/prop10.png'
import prop11 from '@/assets/imgs/prop11.png'
import prop12 from '@/assets/imgs/prop12.png'
import router from '@/router'
import userCurd from '@/crud/user'
import { fundConfig } from '@/api/log'
import { ElMessage, ElTable } from 'element-plus'
import { Back, Edit } from '@element-plus/icons-vue'
import { r } from '@/data/equip.json'
import { isArray } from 'lodash-es'
import { useRoute } from 'vue-router'
import type { TableInstance } from 'element-plus'
import User from '@/crud/user'
console.log(r)
const equipMapImg = {
  bracers01,
  bracers02,
  bracers03,
  bracers04,
  clothes01,
  clothes02,
  clothes03,
  clothes04,
  helmet01,
  helmet02,
  helmet03,
  helmet04,
  necklace01,
  necklace02,
  necklace03,
  necklace04,
  orbs01,
  orbs02,
  orbs03,
  orbs04,
  puppet01,
  puppet02,
  puppet03,
  puppet04,
  ritual01,
  ritual02,
  ritual03,
  ritual04,
  sash01,
  sash02,
  sash03,
  sash04,
  shoes01,
  shoes02,
  shoes03,
  shoes04,
  token01,
  token02,
  token03,
  token04,
  treasure01,
  treasure02,
  treasure03,
  treasure04,
  weapons01,
  weapons02,
  weapons03,
  weapons04,
  quality1,
  quality4,
  quality6,
  quality999
}
const emptyEquip = {
  prop1,
  prop2,
  prop3,
  prop4,
  prop5,
  prop6,
  prop7,
  prop8,
  prop9,
  prop10,
  prop11,
  prop12
}
const mapEquip = ref([])
for (let i = 1; i <= 12; i++) {
  mapEquip.value[i] = null
}
const publicPath = ref(import.meta.env.BASE_URL)
console.log(publicPath.value, '---')
// 获取装备列表
const getEquipment = () => {
  toRaw(cData.value.equip).forEach((item) => {
    console.log(item, '--')
    const c = r[`id${item.equip_id}`]
    if (c) {
      mapEquip.value[c[2]] = [c[6], c[7]]
    }
  })
  console.log(mapEquip.value, 'equip')
}
// 获取道具数据
const currentRow = ref()
const singleTableRef = ref<InstanceType<typeof ElTable>>()
const handleCurrentChange = (index) => {
  cData.value = index
}
const setCurrent = (row) => {
  singleTableRef.value!.setCurrentRow(row)
}
const cData = ref({
  id: 0,
  state: 'false',
  equip: [],
  propYD: [],
  alipay_valid: null,
  real_name: null
})
const data = reactive({
  list: [],
  page: {
    pageSize: 10,
    currentPage: 1,
    total: 0
  }
})
const getData = async (param, done?) => {
  const _res = await userList({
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
const config = ref({})
const getConfig = async () => {
  const res = await fundConfig()
  config.value = res.data.condition.operateType
}
const toProp = () => {
  if (!(cData.value.state !== 'false')) {
    return
  }
  router.push({ name: 'UserPropSetting', query: { userId: cData.value.userId } })
}
const toLog = () => {
  if (!(cData.value.state !== 'false')) {
    return
  }
  router.push({ name: 'RequestLog', query: { userId: cData.value.userId } })
}
// 元宝信息获取
const userStatistic = reactive({
  propNum: '',
  list: []
})
const getUserStatistic = async () => {
  if (!(cData.value.state !== 'false')) {
    return
  }
  showDetail.value = true
  dTitle.value = '元宝统计'
  const res = await userGold({ userId: cData.value.userId })
  if (res.code === 0) {
    userStatistic.propNum = res.data.propNum
    userStatistic.list = res.data.list
  }
}
const showDetail = ref(false)
const dTitle = ref('')
const userInfo = reactive({
  alipayAccount: '',
  userId: '',
  newInviteUserId: ''
})
// 变更直推
const changeD = ref(false)
// 变更直推id表单
const changeDForm = ref('')
const handleChangeD = async () => {
  const res = await changeDirect({
    key: formatTime(new Date(), 'yyyyMMddHHmm'),
    userId: cData.value.userId,
    newInviteUserId: userInfo.newInviteUserId
  })
  if (res.code === 0) {
    ElMessage.success('修改成功')
    await getData()
    setAliShow.value = false
  } else {
    console.error(res.msg)
  }
}
const handleShowChange = () => {
  if (!(cData.value.state !== 'false')) {
    return
  }
  changeD.value = true
}
// 封禁
const dialogVisible = ref(false)
const elText = ref('')
const handleShowDel = (text) => {
  console.log(cData.value)
  if (!(cData.value.state !== 'false')) {
    return
  }
  elText.value = text
  dialogVisible.value = true
}
const handleDel = async () => {
  if (elText.value === '封禁') {
    const res = await userBanUser({ userIds: cData.value.userId })
    if (res.code === 0) {
      ElMessage.success('封禁成功')
      cData.value = {
        ...cData.value,
        state: 1
      }
      console.log(cData.value)
      dialogVisible.value = false
      await getData()
    } else {
      ElMessage.error(res.msg)
      dialogVisible.value = false
    }
  } else {
    const res = await userUnban({ userIds: cData.value.userId })
    if (res.code === 0) {
      ElMessage.success('解封成功')
      cData.value = {
        ...cData.value,
        state: 0
      }
      console.log(cData.value)

      dialogVisible.value = false
      await getData()
    } else {
      ElMessage.error(res.msg)
      dialogVisible.value = false
    }
  }
  setCurrent()
}
// 短信
const handleUserCancelSMS = async (id, is_sms) => {
  const res = await userCancelSMS({ id: id, is_sms: String(Number(is_sms)) })
  if (res.code === 0) {
    if (!is_sms) {
      ElMessage.success('取消成功')
      cData.value.is_sms = 0
    } else {
      ElMessage.success('还原成功')
      cData.value.is_sms = 1
    }
    await getData()
  } else {
    ElMessage.error(res.msg)
  }
}
// 设置支付宝账号
const setAliShow = ref(false)
const handleSet = async () => {
  const res = await userAlipay({
    key: 'alipay_account',
    value: userInfo.alipayAccount,
    userId: cData.value.userId
  })
  if (res.code === 0) {
    ElMessage.success('设置成功')
    await getData()
    setAliShow.value = false
  } else {
    console.error(res.msg)
  }
  setCurrent()
}
const handleShowSet = () => {
  if (!(cData.value.state !== 'false')) {
    return
  } else {
    setAliShow.value = true
  }
}

// 表单
const input2 = ref('')
const searchForm = ref({
  userId: undefined,
  realName: undefined,
  idCard: undefined,
  state: undefined,
  mobile: undefined,
  inviteCode: undefined
})
// 搜索
const handleSearch = () => {
  const _form = {}
  Object.entries(searchForm.value).map((item) => {
    if (item[1]) {
      _form[item[0]] = item[1]
    }
  })
  getData(_form)
}
const disabled = ref(false)
// 选中列样式
const tableRowClassName = ({ row }) => {
  if (row.id === cData.value.id) {
    return 'success-row'
  }
}
// 详情
const detail = ref(false)
const filterPropYD = ref(Array(9))
const handleShowDetail = () => {
  if (!(cData.value.state !== 'false')) {
    return
  } else {
    detail.value = true
    getEquipment()
    cData.value.income.forEach((item, index) => {
      if (mapProp.findIndex((_item) => _item == item.id) !== -1) {
        filterPropYD.value[mapProp.findIndex((_item) => _item == item.id)] = [
          cData.value.income[index].today_income,
          cData.value.income[index].yesterday_income
        ]
      }
    })
    getDirect()
  }
}

const propConfig = ref({
  105040: {
    id: 105040,
    name: '灵纹石总数量',
    value: 0
  },
  100047: {
    id: 100047,
    name: '玄冰铁总数量',
    value: 0
  },
  100055: {
    id: 100055,
    name: '五灵石总数量',
    value: 0
  },
  105022: {
    id: 105022,
    name: '龙鳞玉总数量',
    value: 0
  },
  105016: {
    id: 105016,
    name: '紫灵晶总数量',
    value: 0
  },
  105029: {
    id: 105029,
    name: '赤炎晶总数量',
    value: 0
  },
  100007: {
    id: 100007,
    name: '金叶总数量',
    value: 0
  },
  100049: {
    id: 100049,
    name: '金莲总数量',
    value: 0
  },
  100016: {
    id: 100016,
    name: '灵册总数量',
    value: 0
  }
})
const value = ref('直推')
const page = ref(1)
const getDirect = async () => {
  const res = await userDirect({
    user_id: cData.value.id,
    page: page.value,
    type: { 直推: 1, 间推: 2 }[value.value]
  })
  tableData.value = res.data
}
watch(value, async () => {
  await getDirect()
})
const options = ['直推', '间推']
const tableData = ref([])
const route = useRoute()
onMounted(() => {
  console.log(route.query)
  if (route.query.id) {
    getData({ userId: route.query.id })
  } else {
    getData()
  }
  getConfig()
})
const mapProp = [
  '105040',
  '100047',
  '100055',
  '105022',
  '105016',
  '105029',
  '100007',
  '100049',
  '100016'
]
const handleReal = async () => {
  const res = await userReal({ id: cData.value.id })
  if (!res.code) {
    ElMessage.success('实名成功')
    cData.value.alipayAccount = res.data.alipayAccount
    cData.value.realName = res.data.real_name
  } else {
    ElMessage.success(res.message)
  }
}
const adSettingModel = ref(false)
const adSettingForm = ref({})
const handleSubmitEditAd = async () => {
  const res = await adDouble({ id: cData.value.id, ...adSettingForm.value })
  if (!res.code) {
    ElMessage.success('修改成功')
    cData.value.watch_double_count = res.data.watch_double_count
    adSettingModel.value = false
  } else {
    ElMessage.error(res.message)
  }
}
</script>

<template>
  <div class="list" v-if="!detail">
    <content-wrap :title="'搜索类型'">
      <el-row>
        <el-col :span="8">
          <el-row>
            <div class="flex gap-4">
              <div class="label">用户ID:</div>
              <el-input
                v-model="searchForm.userId"
                style="max-width: 300px"
                placeholder="请输入用户ID"
              >
                <template #append>
                  <el-button
                    @click="handleSearch"
                    :class="searchForm.userId ? 'input-active' : ''"
                    :type="searchForm.userId ? 'primary' : 'info'"
                    style="border-radius: 0 5px 5px 0"
                    >搜索</el-button
                  >
                </template>
              </el-input>
            </div>
          </el-row>
          <el-row>
            <div class="flex gap-4">
              <span class="label">真实姓名:</span>
              <el-input
                v-model="searchForm.realName"
                style="max-width: 300px"
                placeholder="请输入真实姓名"
              >
                <template #append>
                  <el-button
                    @click="handleSearch"
                    :class="searchForm.realName ? 'input-active' : ''"
                    :type="searchForm.realName ? 'primary' : 'info'"
                    style="border-radius: 0 5px 5px 0"
                    >搜索</el-button
                  >
                </template>
              </el-input>
            </div>
          </el-row>
        </el-col>
        <el-col :span="8">
          <el-row>
            <div class="flex gap-4">
              <span class="label">手机号:</span>
              <el-input
                v-model="searchForm.mobile"
                style="max-width: 300px"
                placeholder="请输入用户ID"
              >
                <template #append>
                  <el-button
                    @click="handleSearch"
                    :class="searchForm.mobile ? 'input-active' : ''"
                    :type="searchForm.mobile ? 'primary' : 'info'"
                    style="border-radius: 0 5px 5px 0"
                    >搜索</el-button
                  >
                </template>
              </el-input>
            </div>
          </el-row>
          <el-row>
            <div class="flex gap-4">
              <span class="label">身份证号:</span>
              <el-input
                v-model="searchForm.idCard"
                style="max-width: 300px"
                placeholder="请输入身份证号"
              >
                <template #append>
                  <el-button
                    @click="handleSearch"
                    :class="searchForm.idCard ? 'input-active' : ''"
                    :type="searchForm.idCard ? 'primary' : 'info'"
                    style="border-radius: 0 5px 5px 0"
                    >搜索</el-button
                  >
                </template>
              </el-input>
            </div>
          </el-row>
        </el-col>
        <el-col :span="8">
          <el-row>
            <div class="flex gap-4">
              <span class="label">邀请人ID:</span>
              <el-input
                v-model="searchForm.inviteCode"
                style="max-width: 300px"
                placeholder="请输入用户ID"
              >
                <template #append>
                  <el-button
                    @click="handleSearch"
                    :class="searchForm.inviteCode ? 'input-active' : ''"
                    :type="searchForm.inviteCode ? 'primary' : 'info'"
                    style="border-radius: 0 5px 5px 0"
                    >搜索</el-button
                  >
                </template>
              </el-input>
            </div>
          </el-row>
          <el-row>
            <div class="flex gap-4" style="position: relative; left: -24px">
              <span class="label">状态</span>
              <el-select
                v-model="searchForm.state"
                style="width: 222px"
                placeholder="请选择用户状态"
              >
                <el-option label="正常" value="0">正常</el-option>
                <el-option label="封禁" value="1">封禁</el-option>
              </el-select>
              <el-button
                @click="handleSearch"
                :class="searchForm.state ? 'input-active' : 'in-active'"
                :type="searchForm.state ? 'primary' : 'info'"
                style="border-radius: 0 5px 5px 0; position: relative; left: -20px"
                >搜索</el-button
              >
            </div>
          </el-row>
        </el-col>
      </el-row>
    </content-wrap>
    <div class="wrap">
      <el-table
        ref="singleTableRef"
        :data="data.list"
        :row-class-name="tableRowClassName"
        @current-change="handleCurrentChange"
        style="
          display: inline-block;
          width: calc(100% - 320px);
          padding: 10px 15px 40px;
          border-radius: 8px;
          background: white;
        "
      >
        <el-table-column property="id" label="ID" width="80" align="center" />
        <el-table-column property="userId" label="用户ID" width="100" align="center" />
        <el-table-column property="nickname" label="昵称" width="150" align="center" />
        <el-table-column property="avatar" label="头像" width="80" align="center">
          <template #default="{ row }">
            <el-avatar :size="34" :src="row.avatar" />
          </template>
        </el-table-column>
        <el-table-column property="mobile" label="手机号" width="150" align="center" />
        <el-table-column property="inviteCode" label="邀请人ID" width="100" align="center" />
        <el-table-column property="inviteUserId" label="邀请人加密ID" width="150" align="center" />
        <el-table-column property="realName" label="真实姓名" width="150" align="center" />
        <el-table-column property="idCard" label="身份证号" width="200" align="center" />
        <el-table-column property="alipayAccount" label="支付宝账号" width="150" align="center" />
        <el-table-column
          property="watch_double_count"
          label="广告奖励翻倍次数"
          width="150"
          align="center"
        />
        <el-table-column property="state" label="状态" align="center">
          <template #default="{ row }">
            <el-tag :type="row.state ? 'danger' : 'success'">{{
              ['正常', '封禁'][row.state]
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column property="is_sms" label="短信状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.is_sms == 1" type="success">正常</el-tag>
            <el-tag v-if="row.is_sms == 0" type="danger">限制</el-tag>
            <el-tag v-if="row.is_sms == 2" type="warning">白名单</el-tag>
          </template>
        </el-table-column>
        <el-table-column property="power" label="妖力" align="center" />
        <el-table-column property="level" label="等级" align="center" />
        <el-table-column property="exp" label="经验" align="center" />
        <el-table-column property="rat" label="龙驹数量" align="center" />
        <el-table-column property="newbie_task" label="新手任务是否完成" align="center">
          <template #default="{ row }">
            <el-tag :type="row.newbie_task ? 'success' : 'danger'">{{
              ['否', '是'][row.newbie_task]
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column property="alipayValid" label="实名状态" align="center">
          <template #default="{ row }">
            <el-tag :type="row.alipayValid ? 'success' : 'danger'">{{
              ['否', '是'][row.alipayValid]
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column property="validAt" label="实名时间" width="200" align="center" />
        <el-table-column property="qq" label="QQ" width="150" align="center" />
        <el-table-column property="wx" label="微信" width="150" align="center" />
        <el-table-column property="lastLoginTime" label="上次登录时间" width="200" align="center">
          <template #default="{ row }">
            {{ formatTime(row.lastLoginTime * 1000, 'yyyy-MM-dd HH:mm:ss') }}
          </template>
        </el-table-column>
        <el-table-column property="createdAt" label="创建时间" width="180" align="center" />
      </el-table>
      <div class="action" :class="cData ? 'pointer' : ''" v-if="cData.id">
        <div class="b1 btn" @click="toProp">
          <div>充值</div>
          <div>Recharge</div>
        </div>
        <div class="b2 btn" @click="getUserStatistic">
          <div>元宝统计</div>
          <div>Ingot statistics</div>
        </div>
        <div class="b3 btn" @click="handleShowChange">
          <div>直推人变更</div>
          <div>Direct push person change</div>
        </div>
        <div>
          <div class="b4 btn" v-show="cData.state === 0" @click="handleShowDel('封禁')">
            <div>封禁用户</div>
            <div>Unblock a user</div>
          </div>
          <div class="b5 btn" v-show="cData.state === 1" @click="handleShowDel('解封')">
            <div>解封用户</div>
            <div>User ban</div>
          </div>
        </div>
        <div class="b6 btn" @click="handleShowSet">
          <div>支付宝账号设置</div>
          <div>Alipay account settings</div>
        </div>
        <div class="b7 btn" @click="handleShowDetail">
          <div>查看详情</div>
          <div>Find out more</div>
        </div>
      </div>
    </div>
    <div
      style="
        width: calc(100% - 300px);
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 12px;
        color: #222222;
        margin-top: 30px;
      "
    >
      <div style="margin-right: 20px">共{{ data.page.total }}条</div>
      <el-pagination
        v-model:current-page="data.page.currentPage"
        v-model:page-size="data.page.pageSize"
        :size="data.page.pageSize"
        :page-sizes="[10, 20, 30, 40, 50]"
        :disabled="disabled"
        :background="'f5f7f9'"
        layout="sizes, prev, pager, next, jumper"
        :total="data.page.total"
        @size-change="getData"
        @current-change="getData"
      />
    </div>
  </div>
  <div class="detail" v-else>
    <el-button @click="detail = false">
      <el-icon><Back /></el-icon>
      <span>返回</span>
    </el-button>
    <div style="display: flex">
      <section class="section1">
        <div class="info1">
          <div class="left">
            <div class="avatar">
              <el-avatar :size="90" :src="cData.avatar" />
              <div class="level">Lv.{{ cData.level }}</div>
            </div>
            <div class="userName">{{ cData.nickname }}</div>
            <div class="action-box">
              <el-button type="danger" v-if="!cData.state" @click="handleShowDel('封禁')"
                >封禁用户</el-button
              >
              <el-button type="success" v-else @click="handleShowDel('解封')">解封用户</el-button>
            </div>
          </div>
          <div class="right">
            <div class="inner-left">
              <div class="item">用户ID:</div>
              <div class="item">邀请码:</div>
              <div class="item">手机号:</div>
              <div class="item">广告奖励翻倍次数:</div>
              <div class="item">违规次数:</div>
              <div class="item">用户LOG:</div>
            </div>
            <div class="inner-right">
              <div class="info-item">{{ cData.userId }}</div>
              <div class="info-item">{{ cData.inviteCode }}</div>
              <div class="info-item">{{ cData.mobile }}</div>
              <div class="info-item" style="display: flex; align-items: center">
                <div>{{ cData.watch_double_count }}</div>
                <el-button
                  style="margin-left: 10px"
                  type="primary"
                  :icon="Edit"
                  :size="'small'"
                  @click="adSettingModel = true"
                />
              </div>
              <div class="info-item" style="color: #d81e06">{{ cData.cheat_num }}</div>
              <div
                class="info-item"
                style="position: relative; top: -3px; cursor: pointer"
                @click="toLog"
                >查看详情></div
              >
            </div>
          </div>
        </div>
        <div class="info2">
          <header>
            <div class="i2-title">实名信息</div>
            <el-button @click="handleReal" type="primary" :icon="Edit">实名信息</el-button>
          </header>
          <div class="i2-content">
            <div class="left">
              <div class="item">姓名:</div>
              <div class="item">状态:</div>
              <div class="item">支付宝:</div>
              <div class="item">身份证号:</div>
              <div class="item">注册时间:</div>
              <div class="item">最后一次登录时间:</div>
            </div>
            <div class="right">
              <div class="item">{{ cData.realName ? cData.realName : '--' }}</div>
              <div class="item">
                <span v-if="cData.alipayValid" style="color: #85bb6b">已实名</span>
                <span v-else style="color: #ec6565">未实名</span>
              </div>
              <div class="item">{{ cData.alipayAccount ? cData.alipayAccount : '--' }}</div>
              <div class="item">{{ cData.idCard ? cData.idCard : '--' }}</div>
              <div class="item">{{ cData.createdAt ? cData.createdAt : '--' }}</div>
              <div class="item">{{
                formatTime(cData.lastLoginTime * 1000, 'yyyy-MM-dd HH:mm:ss')
              }}</div>
            </div>
          </div>
        </div>
        <div class="info3">
          <div class="left">
            <div class="contain">
              <div class="title">仙树等级</div>
              <div class="data">Lv.{{ cData.tree_level }}</div>
            </div>
          </div>
          <div class="right">
            <div class="contain">
              <div class="title">乾坤阵等级</div>
              <div class="data">Lv.{{ cData.team_level }}</div>
            </div>
          </div>
        </div>
      </section>
      <section class="section2">
        <!--      道具详情-->
        <content-wrap title="道具详情" style="width: 750px; height: 386px">
          <div class="info4">
            <div
              class="d5-item"
              v-for="(item, index) in Object.entries(propConfig)"
              :key="index"
              :class="`i${index + 1}`"
            >
              <div class="item-t">
                <div class="prop-icon"></div>
                <div class="prop-data">
                  <span>{{ item[1].name }}</span>
                  <div class="num">{{
                    cData.props[item[0]] ? formatCurrency(Number(cData.props[item[0]])) : 0
                  }}</div>
                </div>
              </div>
              <div class="item-b">
                <img
                  class="sep"
                  src="@/assets/imgs/sep-icon.png"
                  style="width: 1px; height: 52px"
                />
                <div class="l">
                  <div class="title">昨日数量</div>
                  <div class="data">{{ formatCurrency(Number(filterPropYD[index][1])) }}</div>
                </div>
                <div class="r">
                  <div class="title">今日数量</div>
                  <div class="data">{{ formatCurrency(Number(filterPropYD[index][0])) }}</div>
                </div>
              </div>
            </div>
          </div>
        </content-wrap>
        <!--        装备详情-->
        <div class="info5">
          <!--          mapEquip[item]-->
          <!--          index + 1-->
          <content-wrap title="装备详情">
            <div style="display: flex; justify-content: center; width: 100%">
              <div class="prop-box">
                <div
                  class="prop-item"
                  v-for="(item, index) in [5, 12, 10, 11, 8, 9, 6, 1, 2, 7, 3, 4]"
                  :key="index"
                  :style="{
                    backgroundImage: mapEquip[item]
                      ? `url(${equipMapImg[`quality${mapEquip[item][0]}`]})`
                      : `url(${emptyEquip[`prop${index + 1}`]})`
                  }"
                  style="
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  "
                >
                  <img
                    v-if="mapEquip[item]"
                    :src="equipMapImg[mapEquip[item][1]]"
                    style="width: 70%; height: 70%; margin: auto"
                  />
                  <span
                    v-if="mapEquip[item]"
                    style="
                      font-size: 22px;
                      color: #ffffff;
                      line-height: 9px;
                      font-weight: bold;
                      text-shadow: 0px -1px 0px #000000;
                      text-stroke: 1.2px #000000;
                      position: absolute;
                      right: 9px;
                      bottom: 16px;
                    "
                    >{{
                      {
                        '1': '凡品',
                        '4': '上品',
                        '6': '极品',
                        '999': '完美'
                      }[mapEquip[item][0]]
                    }}</span
                  >
                </div>
              </div>
            </div>
          </content-wrap>
          <div class="ingo-box">
            <div class="ib1">
              <div class="ib-info">
                <div class="ib-title">
                  <span style="margin-right: 4px">元宝总数量</span>
                  <img src="@/assets/imgs/ingo.png" alt="" style="width: 24px; height: 12px"
                /></div>
                <div class="ib-data">1{{ !isArray(cData.props) ? cData.props[100000] : 0 }}</div>
              </div>
            </div>
            <div class="ib2">
              <div class="ib-info">
                <div class="ib-title">
                  <span style="margin-right: 4px">晶石总数量</span>
                  <img src="@/assets/imgs/spar.png" alt="" style="width: 15px; height: 15px"
                /></div>
                <div class="ib-data">{{
                  cData.props[100001] ? formatCurrency(Number(cData.props[100001])) : 0
                }}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="section3">
        <!--        团队-->
        <div class="info6">
          <content-wrap title="团队详情" style="height: 592px">
            <el-segmented class="tab-box" v-model="value" :options="options" size="large" />
            <el-table :data="tableData.list" style="width: 100%">
              <el-table-column prop="name" label="名字" align="center" />
              <el-table-column prop="count" label="人数" align="right" />
            </el-table>
            <div class="page-box">
              <el-pagination
                v-model:current-page="page"
                :size="10"
                :disabled="disabled"
                :background="'f5f7f9'"
                layout="prev, pager, next"
                :total="tableData.total"
                @size-change="getData"
                @current-change="getData"
              />
              <div style="font-size: 12px; color: #222222; margin-left: 10px"
                >共{{ Math.ceil(tableData.total / 10) }}页</div
              >
            </div>
          </content-wrap>
        </div>
        <!--      短信-->
        <div class="sms-action">
          <div class="btn recover" v-if="cData.is_sms" @click="handleUserCancelSMS(cData.id, true)"
            >恢复短信限制</div
          >
          <div class="btn cancel" v-else @click="handleUserCancelSMS(cData.id, false)"
            >取消短信限制</div
          >
        </div>
      </section>
    </div>
  </div>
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
  <!--  直推-->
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
  <!--  封禁 - 解封-->
  <el-dialog v-model="dialogVisible" :title="elText + '用户'" width="500">
    <div>确认要{{ elText }}用户 【{{ cData.nickname }}】吗?</div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleDel"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
  <!--  设置支付宝账号-->
  <el-dialog v-model="setAliShow" :title="'设置支付宝账号'" width="500">
    <div>
      <el-input v-model="userInfo.alipayAccount" size="normal" label="支付宝账号" />
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button
          @click="
            () => {
              setAliShow = false
              userInfo.alipayAccount = ''
            }
          "
          >取消</el-button
        >
        <el-button type="primary" @click="handleSet"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
  <!--  广告奖励翻倍设置-->
  <el-dialog v-model="adSettingModel" :title="'观看广告奖励翻倍设置'">
    <el-form :model="adSettingForm">
      <el-form-item
        label="观看广告奖励翻倍次数"
        :label-width="200"
        :rules="[{ required: true, message: '请输入观看广告奖励翻倍次数', trigger: 'blur' }]"
      >
        <el-input v-model="adSettingForm.count" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button
          @click="
            () => {
              adSettingModel = false
              adSettingForm.count = null
            }
          "
          >取消</el-button
        >
        <el-button type="primary" @click="handleSubmitEditAd"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped lang="less">
:deep(.el-card) {
  border: none;
}
.info1 {
  margin-top: 7px;
  width: 478px;
  height: 224px;
  background: url('@/assets/imgs/info1-bg.png');
  background-size: cover;
  display: flex;
  box-sizing: border-box;
  .left {
    width: 45%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .avatar {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      position: relative;
      margin-bottom: 13px;
      .level {
        width: 42px;
        line-height: 20px;
        text-align: center;
        position: absolute;
        bottom: 0;
        right: 0;
        background: #fea240;
        border-radius: 12px;
        border: 2px solid #ffffff;
        font-weight: bold;
        font-size: 12px;
        color: #ffffff;
      }
    }
    .userName {
      font-weight: bold;
      font-size: 18px;
      color: #222222;
      line-height: 26px;
      margin-bottom: 34px;
    }
  }
  .right {
    width: 55%;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding-top: 24px;
    position: relative;
    right: 15px;
    .inner-left {
      width: 55%;
      margin-right: 4.5px;
    }
    .inner-right {
      width: 40%;
      margin-left: 4.5px;
      & div:last-child {
        font-size: 16px;
        color: #409efe;
        line-height: 26px;
        text-decoration-line: underline;
      }
    }
    .inner-left,
    .inner-right {
      .item {
        text-align: right;
      }
      .info-item {
        text-align: left;
      }
      flex-direction: column;
    }
    .inner-left,
    .inner-right {
      display: flex;

      .item,
      .info-item {
        margin-bottom: 13px;
      }
      .item {
        font-size: 16px;
        color: #8a8c93;
        line-height: 22px;
        vertical-align: center;
        box-sizing: border-box;
      }
      .info-item {
        font-size: 16px;
        color: #222222;
        line-height: 22px;
        height: 22px;
        vertical-align: center;
        box-sizing: border-box;
      }
    }
  }
}
.info2 {
  width: 478px;
  height: 283px;
  background: #ffffff;
  border-radius: 8px;
  margin-top: 10px;
  box-sizing: border-box;
  & header {
    height: 52px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    border-bottom: 1px solid #f3f6fa;
  }
  .i2-title {
    font-weight: bold;
    font-size: 16px;
    color: #222222;
    line-height: 26px;
  }
  .i2-content {
    display: flex;
    justify-content: space-between;
    padding-top: 14px;
    padding-left: 24px;
    padding-right: 24px;
    .item {
      margin-bottom: 20px;
      font-size: 16px;
      color: #8a8c93;
      line-height: 16px;
    }
    .left .item {
      color: #8a8c93;
    }
    .right .item {
      color: #222222;
    }
  }
}
.info3 {
  margin-top: 10px;
  width: 478px;
  display: flex;
  justify-content: space-between;
  .left,
  .right {
    width: 234px;
    height: 251px;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    padding-top: 10px;
  }
  .left {
    background: url('@/assets/imgs/info3-bg1.png');
    background-size: cover;
    .contain {
      width: 200px;
      height: 61px;
      background: #f5fffe;
      border-radius: 8px;
      padding: 10px 0 0 15px;
      .title {
        font-size: 14px;
        color: #239297;
        text-align: left;
      }
      .data {
        font-weight: bold;
        font-size: 36px;
        line-height: 27px;
        padding-right: 20px;
        color: #239297;
        text-align: right;
      }
    }
  }
  .right {
    background: url('@/assets/imgs/info3-bg2.png');
    background-size: cover;
    .contain {
      width: 200px;
      height: 61px;
      background: #f5fffe;
      border-radius: 8px;
      padding: 10px 0 0 15px;
    }
    .title {
      font-size: 14px;
      color: #ee9e29;
      text-align: left;
    }
    .data {
      font-weight: bold;
      font-size: 36px;
      line-height: 27px;
      padding-right: 20px;
      color: #ee9e29;
      text-align: right;
    }
  }
}
.info6 {
  margin-top: 8px;
  width: 378px;
  height: 592px;
  margin-left: 8px;
  position: relative;
  .tab-box {
    position: absolute;
    top: 13px;
    right: 10px;
  }
  .page-box {
    display: flex;
    align-items: center;
    width: 100%;
    justify-content: center;
    position: absolute;
    bottom: 15px;
  }
}
.sms-action {
  width: 378px;
  height: 176px;
  background-image: url('@/assets/imgs/smsbg.png');
  background-size: cover;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  margin-left: 8px;
  padding-bottom: 13px;
  .btn {
    width: 350px;
    height: 48px;
    line-height: 48px;
    text-align: center;
    border-radius: 8px;
    font-size: 16px;
    color: #ffffff;
    cursor: pointer;
    &.recover {
      background: #f19039;
    }
    &.cancel {
      background: #409efe;
    }
  }
}
.section2 {
  display: flex;
  flex-direction: column;
  margin-top: 8px;
  margin-left: 8px;
  width: 750px;
  box-sizing: border-box;
  & :deep(.el-card__body) {
    padding: 0;
  }
  align-items: center;
  .info5 {
    width: 750px;
    display: flex;
    justify-content: space-between;
    flex-wrap: nowrap;
    margin-top: 7px;
    .prop-box {
      width: 493px;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 18px;
      padding: 10px 0;
      .prop-item {
        background-size: cover;
        background-position: center;
        height: 90px;
        width: 92px;
        &.in-active {
          &.p1 {
            background-image: url('@/assets/imgs/prop1.png');
          }
          &.p2 {
            background-image: url('@/assets/imgs/prop2.png');
          }
          &.p3 {
            background-image: url('@/assets/imgs/prop3.png');
          }
          &.p4 {
            background-image: url('@/assets/imgs/prop4.png');
          }
          &.p5 {
            background-image: url('@/assets/imgs/prop5.png');
          }
          &.p6 {
            background-image: url('@/assets/imgs/prop6.png');
          }
          &.p7 {
            background-image: url('@/assets/imgs/prop7.png');
          }
          &.p8 {
            background-image: url('@/assets/imgs/prop8.png');
          }
          &.p9 {
            background-image: url('@/assets/imgs/prop9.png');
          }
          &.p10 {
            background-image: url('@/assets/imgs/prop10.png');
          }
          &.p11 {
            background-image: url('@/assets/imgs/prop11.png');
          }
          &.p12 {
            background-image: url('@/assets/imgs/prop12.png');
          }
        }
      }
    }
    .ingo-box {
      width: 247px;
      box-sizing: border-box;
      .ib1,
      .ib2 {
        width: 247px;
        height: 186px;
        box-sizing: border-box;
        padding: 15px 10px;
        border-radius: 8px;
        background-size: contain;
      }
      .ib1 {
        background-image: url('@/assets/imgs/s2-i5.png');
        margin-bottom: 10px;
      }
      .ib2 {
        background-image: url('@/assets/imgs/s2-i6.png');
      }
      .ib-info {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-size: cover;
        background: #ffffff;
        box-shadow: 0px 1px 2px 0px #ffffff;
        border-radius: 8px;
      }
      .ib-title {
        margin-top: 15px;
        font-size: 16px;
        margin-bottom: 7px;
        color: #8a8c93;
        line-height: 16px;
        margin-right: 4px;
      }
      .ib-data {
        font-weight: bold;
        font-size: 24px;
        line-height: 23px;
        color: #222222;
        margin-bottom: 10px;
      }
    }
  }
}
.section3 {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.info4 {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 750px;
  border-radius: 8px;
  background: white;
  padding: 8px;
  box-sizing: border-box;
  flex-wrap: wrap;
  gap: 10px;
  .d5-item {
    display: flex;
    flex-direction: column;
    &.i1 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i1.png');
        .prop-icon {
          background: white url('@/assets/imgs/i1.png') center;
          border: 2px solid #c54747;
          background-size: 18px;
        }
      }
      .item-b {
        background: #fff1f5;
      }
    }
    &.i2 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i2.png');
        .prop-icon {
          background: white url('@/assets/imgs/i2.png') center;
          border: 2px solid #dca732;
          background-size: 21px;
        }
      }
      .item-b {
        background: #fffaf0;
      }
    }
    &.i3 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i3.png');
        .prop-icon {
          background: white url('@/assets/imgs/i3.png') center;
          border: 2px solid #475eb6;
          background-size: 22px;
        }
      }
      .item-b {
        background: #f7f9ff;
      }
    }
    &.i4 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i4.png');
        .prop-icon {
          background: white url('@/assets/imgs/i4.png') center;
          border: 2px solid #70a557;
          background-size: 25px;
        }
      }
      .item-b {
        background: #fafff8;
      }
    }
    &.i5 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i5.png');
        .prop-icon {
          background: white url('@/assets/imgs/i5.png') center;
          border: 2px solid #9182df;
          background-size: 17px;
        }
      }
      .item-b {
        background: #f9f8ff;
      }
    }
    &.i6 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i6.png');
        .prop-icon {
          background: white url('@/assets/imgs/i6.png') center;
          background-size: 17px;
          border: 2px solid #c83563;
        }
      }
      .item-b {
        background: #fff4f7;
      }
    }
    &.i7 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i7.png');
        .prop-icon {
          background: white url('@/assets/imgs/i7.png') center;
          border: 2px solid #116c72;
          background-size: 20px;
        }
      }
      .item-b {
        background: #f2feff;
      }
    }
    &.i8 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i8.png');
        .prop-icon {
          background: white url('@/assets/imgs/i8.png') center;
          border: 2px solid #d0741d;
          background-size: 22px;
        }
      }
      .item-b {
        background: #fff8f2;
      }
    }
    &.i9 {
      .item-t {
        background-image: url('@/assets/imgs/d5-i9.png');
        .prop-icon {
          background: white url('@/assets/imgs/i9.png') center;
          border: 2px solid #cd47da;
          background-size: 19px;
        }
      }
      .item-b {
        background: #fef7ff;
      }
    }
    .item-t {
      width: 236px;
      box-sizing: border-box;
      padding-left: 30px;
      padding-top: 3px;
      background-image: url('@/assets/imgs/d5-i1.png');
      background-size: cover;
      display: flex;
      align-items: center;
      border-radius: 8px 8px 0 0;
      .prop-icon {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background-repeat: no-repeat !important;
        border: 2px solid #c54747;
        margin-right: 11px;
      }
      .prop-data {
        color: white;
        font-size: 14px;
        display: flex;
        flex-direction: column;
        .num {
          font-weight: bold;
          font-size: 20px;
        }
      }
    }
    .item-b {
      display: flex;
      justify-content: space-evenly;
      position: relative;
      background: #fff1f5;
      border-radius: 0 0 8px 8px;
      .sep {
        position: absolute;
        left: 50%;
        transform: translate(-50%, 0);
      }
      .l,
      .r {
        width: 50%;
        display: flex;
        align-items: center;
        flex-direction: column;
        justify-content: center;
        padding-top: 3px;
        padding-bottom: 4px;
        .title {
          font-size: 12px;
          color: #8a8c93;
        }
        .data {
          font-size: 16px;
          color: #222222;
          padding-top: 3px;
        }
      }
    }
  }
}
:deep(.el-table .el-table__body-wrapper tr:nth-child(odd) td) {
  //background-color: #f8f8f8; /* 奇数行背景颜色 */
}
:deep(.el-table__body-wrapper .success-row td) {
  background-color: #0597ff !important;
}
:deep(.el-tabs__nav-wrap) {
  width: 280px;
  display: flex;
  justify-content: center;
}
:deep(.el-table .el-table__header-wrapper tr th, .el-table .el-table__body-wrapper tr td) {
  border: none; /* 取消横向边框 */
}
:deep(.el-table td.el-table__cell) {
  border: none;
}

:deep(.el-table__inner-wrapper:before) {
  display: none;
}
.input-active {
  background: #409efe !important;
  color: white !important;
}
.in-active {
  background: #f3f5f8;
  color: #909399;
  border-color: #dfe2e8;
}
.flex {
  align-items: center;
  height: 44px;
}
.label {
  line-height: 44px;
  padding-bottom: 5px;
  width: 100px;
  text-align: right;
}
.wrap {
  position: relative;
  margin-top: 20px;
}
.action {
  top: 0;
  right: 18px;
  position: absolute;
  width: 288px;
  .btn {
    width: 288px;
    height: 76px;
    margin-bottom: 10px;
    padding-top: 18px;
    padding-left: 15px;
    background-position: center !important;
    background-size: cover !important;
    border-radius: 8px;
    & div:nth-child(1) {
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 10px;
      line-height: 19px;
    }
    & div:nth-child(2) {
      font-size: 10px;
      line-height: 10px;
    }
    &.b1 {
      background: url('@/assets/imgs/b1.png');
      color: #023e6b;
    }
    &.b2 {
      background: url('@/assets/imgs/b2.png');
      color: #ee9e29;
    }
    &.b3 {
      background: url('@/assets/imgs/b3.png');
      color: #6a0d89;
    }
    &.b4 {
      background: url('@/assets/imgs/b4.png');
      color: #ee6666;
    }
    &.b5 {
      background: url('@/assets/imgs/b5.png');
      color: #33a20b;
    }
    &.b6 {
      background: url('@/assets/imgs/b6.png');
      color: #5871d1;
    }
    &.b7 {
      background: url('@/assets/imgs/b7.png');
      color: #107075;
    }
  }
}
.pointer {
  .btn {
    cursor: pointer;
  }
}
</style>
