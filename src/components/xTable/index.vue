<script lang="ts" setup>
import { ContentWrap } from '@/components/ContentWrap'
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { formatTime } from '@/utils'
import { userCancelSMS, userGold, userReal } from '@/api/user'
import userCurd from '@/crud/user'
import { fundConfig } from '@/api/log'
import userForm from '@/form/user'
import { useRouter } from 'vue-router'
import { userUnban, changeDirect, whiteAdd, whiteDelete } from '../../api/user/index'
import { userAlipay } from '../../api/user/index'
import { ElMessageBox } from 'element-plus'
import { useAdConfig } from '@/store/modules/adConfig'
import { adForm } from '@/form/setting/ad'
import { CopyDocument, Edit } from '@element-plus/icons-vue'
import { addAdType, editAdInfo } from '@/api/ad'
import setting from '@/api/setting'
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
  },
  page: {
    type: Boolean,
    default: true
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
  if (props.title === '仙树等级配置') {
    data.page.total = 0
  }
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
const saveAction = async (form, loading, done) => {
  console.log('-------', props.title)
  console.log(form)
  if (props.title === '仙树配置') {
    const _form = {
      bonus_odds: Number(form.bonus_odds),
      spar_sum: Number(form.spar_sum),
      up_spar_sum: Number(form.up_spar_sum),
      yb_sum: Number(form.yb_sum)
    }
    console.log(_form, 'form')
    setting.saveTreeLevel({ id: form.id, ..._form }).then((res) => {
      loading()
      if (res.code === 0) {
        ElMessage.success('保存成功')
        getData()
      } else {
        ElMessage.error(res.msg)
      }
      done()
    })
  } else if (props.title === '奖金池配置') {
    loading()
    let _form
    _form = {
      ...form,
      prop_id: form.prop_name.split(':')[0],
      prop_name: form.prop_name.split(':')[1]
    }
    console.log(form, _form, '|||')
    const res = await setting.addPool(_form)
    if (res.code === 0) {
      ElMessage.success('添加成功')
      await getData()
    } else {
      console.error(res.msg)
    }
    done(form)
  } else {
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
}
const getUserStatistic = async (userId) => {
  const res = await userGold({ userId: userId })
  if (res.code === 0) {
    userStatistic.propNum = res.data.propNum
    userStatistic.list = res.data.list
  }
}
const handleDel = async () => {
  console.log('这个')
  if (elText.value === '封禁' || props.title === '广告设置' || props.title === '奖金池配置') {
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
    console.log('这个')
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
const handleReal = async (id) => {
  const res = await userReal({ id: id })
  if (res.code === 0) {
    ElMessage.success('实名成功')
  } else {
    ElMessage.error(res.msg)
  }
}
const handleUserCancelSMS = async (id, is_sms) => {
  const res = await userCancelSMS({ id: id, is_sms: String(Number(is_sms)) })
  if (res.code === 0) {
    if (!is_sms) {
      ElMessage.success('取消成功')
    } else {
      ElMessage.success('还原成功')
    }
    await getData()
  } else {
    ElMessage.error(res.msg)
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
const addAd = ref(false)
// 道具充值
const propForm: { userId; propId; propNum } = reactive({
  userId: '',
  propId: '',
  propNum: ''
})
// 添加广告
const adForms: ReqAddAType = ref({
  id: undefined,
  secret: undefined,
  app_id: undefined,
  type: undefined,
  channel: undefined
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
  if (props.title === '广告设置' || props.title === '奖金池配置') {
    ElMessageBox.confirm('确认要删除该数据吗?', '删除提示', {
      type: 'warning'
    }).then(() => {
      console.log(props.delAction)
      props.delAction({ id: form.id }).then((res) => {
        if (res.code === 0) {
          ElMessage.success('删除成功')
          getData()
        } else {
          ElMessage.error(res.msg)
        }
      })
    })
  } else {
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
}
const adConfig = useAdConfig()
// 复制内容
async function copyToClipboard(text) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text)
    ElMessage.success('复制成功')
  }
}
const adFormEl = ref()
// 广告位弹框名称
const adDialogTitle = ref('')
// 添加广告位
const addAdConfirm = async (form, done) => {
  const res = await addAdType(form)
  if (res.code === 0) {
    ElMessage.success('添加成功')
    adFormEl.value.resetFields()
    addAd.value = false
    await getData()
    setAliShow.value = false
  } else {
    console.error(res.msg)
  }
  done()
}
// 修改仙树 - 修改奖金池
const editTree = async (form, done, loading) => {
  if (props.title === '奖金池配置') {
    loading()
    let _form
    console.log(form, '++++++')
    if (/:/.test(form.prop_name)) {
      _form = {
        ...form,
        get_num: form.get_num,
        prop_id: form.prop_name.split(':')[0],
        prop_name: form.prop_name.split(':')[1]
      }
    } else {
      _form = { ...form }
    }
    const res = await setting.editPool(_form)
    if (res.code === 0) {
      ElMessage.success('修改成功')
      adFormEl.value.resetFields()
      delete adForms.value.id
      addAd.value = false
      done()
      setAliShow.value = false
    } else {
      await getData()
      console.error(res.msg)
      done()
    }
  } else {
    const _form = {
      id: form.id,
      bonus_odds: Number(form.bonus_odds),
      spar_sum: Number(form.spar_sum),
      up_spar_sum: Number(form.up_spar_sum),
      yb_sum: Number(form.yb_sum)
    }
    loading()
    const res = await setting.saveTreeLevel(_form)
    if (res.code === 0) {
      ElMessage.success('修改成功')
      delete adForms.value.id
      addAd.value = false
      done()
      setAliShow.value = false
      adFormEl.value.resetFields()
    } else {
      await getData()
      console.error(res.msg)
    }
    done()
  }
}
// 详情
const handleAdEdit = (row) => {
  console.log(row, 'row')
  addAd.value = true
  adForms.value.id = row.id
  adForms.value.channel = row.channel
  adForms.value.type = row.type
  adForms.value.app_id = row.app_id
  adForms.value.secret = row.secret
  adDialogTitle.value = '广告位编辑'
}
</script>

<template>
  <ContentWrap :title="title">
    <div style="display: flex; width: 100%; justify-content: space-between">
      <avue-crud
        :option="crudFrom"
        :data="data?.list"
        v-model:page="data.page"
        @row-save="saveAction"
        @row-update="editTree"
        @on-load="getData"
        @search-change="getData"
        @selection-change="selectionChange"
        @row-del="rowDel"
        :pagination="page"
        ref="crud"
        style="margin: 0"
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
            v-if="title !== '试炼白名单列表' && title !== '广告设置' && title !== '奖金池配置'"
          >
            {{ props.delText }}
          </el-button>
          <el-button
            type="primary"
            icon="el-icon-plus"
            :size="size"
            @click="
              () => {
                addAd = true
                adDialogTitle = '增加广告位'
              }
            "
            v-if="title === '广告设置'"
          >
            {{ '添加' }}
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
          <el-tag :type="row.alipayValid ? 'success' : 'danger'"
            >{{ ['否', '是'][row.alipayValid] }}{{ row.state }}</el-tag
          >
        </template>
        <template #newbie_task="{ row }">
          <el-tag :type="row.newbie_task ? 'success' : 'danger'">{{
            ['否', '是'][row.newbie_task]
          }}</el-tag>
        </template>
        <template #lastLoginTime="{ row }">{{
          formatTime(row.lastLoginTime * 1000, 'yyyy-MM-dd HH:mm:ss')
        }}</template>
        <template #menu="{ size, row }">
          <!--        <div class="action" v-show="title === '用户列表'">-->
          <!--          <div style="display: flex; justify-content: center; flex-direction: column">-->
          <!--            <el-button-->
          <!--              text-->
          <!--              type="danger"-->
          <!--              :size="size"-->
          <!--              v-if="row.state === 0"-->
          <!--              @click="-->
          <!--                (dialogVisible = true) &&-->
          <!--                  (elText = '封禁') &&-->
          <!--                  (selectform.userId = String(row.id)) &&-->
          <!--                  (nickname = row.nickname)-->
          <!--              "-->
          <!--              >用户封禁</el-button-->
          <!--            >-->
          <!--            <el-button-->
          <!--              text-->
          <!--              type="success"-->
          <!--              :size="size"-->
          <!--              v-if="row.state === 1"-->
          <!--              @click="-->
          <!--                (dialogVisible = true) &&-->
          <!--                  (elText = '解封') &&-->
          <!--                  (selectform.userId = String(row.id)) &&-->
          <!--                  (nickname = row.nickname)-->
          <!--              "-->
          <!--              >解除封禁</el-button-->
          <!--            >-->
          <!--            <el-button-->
          <!--              text-->
          <!--              type="primary"-->
          <!--              :size="size"-->
          <!--              v-if="!row.alipayValid"-->
          <!--              @click="handleReal(row.id)"-->
          <!--              >一键实名</el-button-->
          <!--            >-->
          <!--            <el-button-->
          <!--              text-->
          <!--              type="primary"-->
          <!--              :size="size"-->
          <!--              v-if="!row.is_sms"-->
          <!--              @click="handleUserCancelSMS(row.id, true)"-->
          <!--              >取消短信限制</el-button-->
          <!--            >-->
          <!--            <el-button-->
          <!--              text-->
          <!--              type="primary"-->
          <!--              :size="size"-->
          <!--              v-if="row.is_sms"-->
          <!--              @click="handleUserCancelSMS(row.id, false)"-->
          <!--              >还原短信限制</el-button-->
          <!--            >-->
          <!--            <el-button-->
          <!--              text-->
          <!--              type="primary"-->
          <!--              :size="size"-->
          <!--              @click="(showDetail = true) && (dTitle = '元宝统计') && getUserStatistic(row.userId)"-->
          <!--              >元宝统计</el-button-->
          <!--            >-->
          <!--            <el-button-->
          <!--              text-->
          <!--              type="primary"-->
          <!--              :size="size"-->
          <!--              @click="-->
          <!--                (userInfo.alipayAccount = row.alipayAccount) &&-->
          <!--                  (userInfo.userId = row.userId) &&-->
          <!--                  (setAliShow = true)-->
          <!--              "-->
          <!--              >支付宝账号设置</el-button-->
          <!--            >-->
          <!--            <el-button-->
          <!--              text-->
          <!--              type="primary"-->
          <!--              :size="size"-->
          <!--              @click="(userInfo.userId = row.userId) && (changeD = true)"-->
          <!--              >直推人变更</el-button-->
          <!--            >-->
          <!--            <el-button text type="primary" :size="size" @click="toProp(row)">充值</el-button>-->
          <!--          </div>-->
          <!--        </div>-->
          <div class="action" v-show="title === '试炼白名单管理'">
            <el-button text type="danger" :size="size" @click="delAction">删除</el-button></div
          >
          <div class="action" style="display: inline-block">
            <el-button
              type="primary"
              text
              v-show="title === '广告设置'"
              @click="handleAdEdit(row)"
              :icon="Edit"
              >编辑</el-button
            >
          </div>
        </template>
      </avue-crud>
    </div>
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
    <el-dialog
      v-model="addAd"
      :title="adDialogTitle"
      width="500"
      @close="
        () => {
          addAd = false
          adFormEl.resetFields()
        }
      "
    >
      <avue-form
        ref="adFormEl"
        :option="adForm.addAdForm"
        v-model="adForms"
        @submit="addAdConfirm"
        @reset-form="resetAdForm"
      >
        <template #channel>
          <div style="display: flex; align-items: center; flex-direction: column">
            <el-select v-model="adForms.channel" style="display: inline-block">
              <el-option
                v-for="(item, index) in adConfig.getAdChannel"
                :label="item.title"
                :value="item.type"
                :key="index"
              />
            </el-select>
            <div v-if="adForms.channel" style="display: flex; align-items: center">
              <div style="color: red">{{
                adConfig.getAdChannel.filter((item) => item.type === adForms.channel)[0].href
              }}</div>
              <el-icon style="margin-left: 20px; cursor: pointer"
                ><CopyDocument
                  :size="30"
                  @click="
                    copyToClipboard(
                      adConfig.getAdChannel.filter((item) => item.type === adForms.channel)[0].href
                    )
                  "
              /></el-icon>
            </div>
          </div>
        </template>
      </avue-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button
            @click="
              () => {
                addAd = false
                adFormEl.resetFields()
              }
            "
            >关闭</el-button
          >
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
