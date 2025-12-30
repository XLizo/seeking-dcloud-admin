import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import type { App } from 'vue'
// import { Layout, getParentLayout } from '@/utils/routerHelper'
import { Layout } from '@/utils/routerHelper'
import { useI18n } from '@/hooks/web/useI18n'
// import layout from '@/layout/Layout.vue'

const { t } = useI18n()

export const constantRouterMap: AppRouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    redirect: '/index',
    name: 'Root',
    meta: {
      hidden: true
    }
  },
  {
    path: '/redirect',
    component: Layout,
    name: 'Redirect',
    children: [
      {
        path: '/redirect/:path(.*)',
        name: 'Redirect',
        component: () => import('@/views/Redirect/Redirect.vue'),
        meta: {}
      }
    ],
    meta: {
      hidden: true,
      noTagsView: true
    }
  },
  {
    path: '/login',
    component: () => import('@/views/Login/Login.vue'),
    name: 'Login',
    meta: {
      hidden: true,
      title: t('router.login'),
      noTagsView: true
    }
  },
  {
    path: '/404',
    component: () => import('@/views/Error/404.vue'),
    name: 'NoFind',
    meta: {
      hidden: true,
      title: '404',
      noTagsView: true
    }
  }
]

export const asyncRouterMap: AppRouteRecordRaw[] = [
  {
    path: '/index',
    component: Layout,
    redirect: '/index/index',
    name: 'Index',
    meta: {
      icon: 'svg-icon:index',
      title: '首页'
    },
    children: [
      {
        path: 'index',
        name: 'IndexData',
        component: () => import('@/views/index/index/index.vue'),
        meta: {
          title: '首页'
        }
      },
      {
        path: 'noticeList',
        name: 'NoticeList',
        component: () => import('@/views/index/noticeList/index.vue'),
        meta: {
          title: '公告列表'
        }
      },
      {
        path: 'notice',
        name: 'Notice',
        component: () => import('@/views/index/notice/index.vue'),
        meta: {
          title: '发布公告'
        }
      }
    ]
  },
  {
    path: '/user',
    component: Layout,
    redirect: '/user/upRelation',
    name: 'user',
    meta: {
      title: '用户',
      icon: 'svg-icon:user'
    },
    children: [
      {
        path: 'userList',
        name: 'UserList',
        component: () => import('@/views/user/userList/index.vue'),
        meta: {
          title: '用户列表'
        }
      },
      {
        path: 'cheatList',
        name: 'CheatList',
        component: () => import('@/views/user/cheatList/index.vue'),
        meta: {
          title: '作弊用户列表'
        }
      },
      {
        path: 'whiteList',
        name: 'WhiteList',
        component: () => import('@/views/user/whiteList/index.vue'),
        meta: {
          title: '试炼白名单管理'
        }
      },
      // {
      //   path: 'banList',
      //   name: 'BanList',
      //   component: () => import('@/views/user/banList/index.vue'),
      //   meta: {
      //     title: '封禁列表'
      //   }
      // },
      {
        path: 'upRelation',
        name: 'UpRelation',
        component: () => import('@/views/user/upRelation/index.vue'),
        meta: {
          title: '上级查询'
        }
      },
      {
        path: 'prop',
        name: 'UserPropSetting',
        component: () => import('@/views/user/prop/index.vue'),
        meta: {
          title: '道具设置'
        }
      },
      {
        path: 'widthDraw',
        name: 'WidthDrawList',
        component: () => import('@/views/user/widthDraw/index.vue'),
        meta: {
          title: '提现申请列表'
        }
      }
      // {
      //   path: 'statistics',
      //   name: 'Statistics',
      //   component: () => import('@/views/user/statistics/index.vue'),
      //   meta: {
      //     title: '元宝统计'
      //   }
      // }
      // {
      //   path: 'setAlipay',
      //   name: 'SetAlipay',
      //   component: () => import('@/views/user/setAlipay/index.vue'),
      //   meta: {
      //     title: '设置支付宝账号'
      //   }
      // }
    ]
  },
  {
    name: 'businessman',
    path: '/businessman',
    component: Layout,
    redirect: '/businessman/list',
    meta: {
      title: '服务商管理',
      icon: 'svg-icon:businessman'
    },
    children: [
      {
        path: 'list',
        name: 'BusinessmanList',
        component: () => import('@/views/businessman/list/index.vue'),
        meta: {
          title: '服务商列表'
        }
      },
      {
        path: 'apply',
        name: 'BusinessmanApplyList',
        component: () => import('@/views/businessman/apply/index.vue'),
        meta: {
          title: '服务商申请列表'
        }
      },
      {
        path: 'statistics',
        name: 'BStatistics',
        component: () => import('@/views/businessman/statistics/index.vue'),
        meta: {
          title: '元宝统计'
        }
      }
    ]
  },
  {
    path: '/game',
    component: Layout,
    redirect: '/game/online',
    name: 'game',
    meta: {
      title: '游戏相关',
      icon: 'svg-icon:game'
    },
    children: [
      {
        path: 'online',
        name: 'Online',
        component: () => import('@/views/game/online/index.vue'),
        meta: {
          title: '在线礼包'
        }
      },
      {
        path: 'adDoubleConfig',
        name: 'AdDoubleConfig',
        component: () => import('@/views/game/adDoubleConfig/index.vue'),
        meta: {
          title: '广告翻倍奖励时间间隔'
        }
      },
      {
        path: 'treeLevel',
        name: 'TreeLevel',
        component: () => import('@/views/game/treeLevel/index.vue'),
        meta: {
          title: '仙树等级配置'
        }
      },
      {
        path: 'pool',
        name: 'Pool',
        component: () => import('@/views/game/pool/index.vue'),
        meta: {
          title: '奖金池配置'
        }
      },
      {
        path: 'land',
        name: 'LandSetting',
        component: () => import('@/views/game/land/index.vue'),
        meta: {
          title: '福地设置'
        }
      },
      {
        path: 'sign',
        name: 'SignSetting',
        component: () => import('@/views/game/sign/index.vue'),
        meta: {
          title: '签到设置'
        }
      }
    ]
  },
  {
    path: '/withdraw',
    component: Layout,
    redirect: '/withdraw/config',
    name: 'withdraw',
    meta: {
      title: '提现配置',
      icon: 'svg-icon:withdraw'
    },
    children: [
      {
        path: 'config',
        name: 'WithdrawConfig',
        component: () => import('@/views/withdraw/config/index.vue'),
        meta: {
          title: '提现配置'
        }
      },
      {
        path: 'handlingFee',
        name: 'HandlingFee',
        component: () => import('@/views/withdraw/handlingFee/index.vue'),
        meta: {
          title: '手续费配置'
        }
      }
    ]
  },
  {
    path: '/setting',
    component: Layout,
    redirect: '/setting/ad',
    name: 'setting',
    meta: {
      title: '应用相关',
      icon: 'svg-icon:config'
    },
    children: [
      {
        path: 'ad',
        name: 'AdSetting',
        component: () => import('@/views/setting/ad/index.vue'),
        meta: {
          title: '广告设置'
        }
      },
      {
        path: 'cheatSet',
        name: 'CheatSetCheatSet',
        component: () => import('@/views/setting/cheatSet/index.vue'),
        meta: {
          title: '防作弊设置'
        }
      },
      {
        path: 'clearToken',
        name: 'ClearToken',
        component: () => import('@/views/setting/clearToken/index.vue'),
        meta: {
          title: '重置token'
        }
      },
      {
        path: 'config',
        name: 'SettingConfig',
        component: () => import('@/views/setting/config/index.vue'),
        meta: {
          title: '应用配置'
        }
      },
      {
        path: 'smsLog',
        name: 'SmsLog',
        component: () => import('@/views/setting/smsLog/index.vue'),
        meta: {
          title: '短信日志'
        }
      },
      {
        path: 'smsConfig',
        name: 'SMSConfig',
        component: () => import('@/views/setting/smsConfig/index.vue'),
        meta: {
          title: '短信配置'
        }
      }
    ]
  },
  {
    path: '/notice',
    component: Layout,
    redirect: '/notice/list',
    name: 'Notice',
    meta: {
      title: '站内信息',
      icon: 'svg-icon:notice'
    },
    children: [
      {
        path: 'list',
        name: 'ListNotice',
        component: () => import('@/views/notice/list/index.vue'),
        meta: {
          title: '站内信息列表'
        }
      },
      {
        path: 'add',
        name: 'AddNotice',
        component: () => import('@/views/notice/add/index.vue'),
        meta: {
          title: '添加站内信息'
        }
      }
    ]
  },
  {
    path: '/log',
    component: Layout,
    redirect: '/log/fund',
    name: 'Log',
    meta: {
      title: '日志',
      icon: 'svg-icon:log'
    },
    children: [
      {
        path: 'fund',
        name: 'FundLog',
        component: () => import('@/views/log/fund/index.vue'),
        meta: {
          title: '物资日志'
        }
      },
      {
        path: 'requestLog',
        name: 'RequestLog',
        component: () => import('@/views/log/requestLog/index.vue'),
        meta: {
          title: '请求日志'
        }
      },
      {
        path: 'actionLog',
        name: 'ActionLog',
        component: () => import('@/views/log/actionLog/index.vue'),
        meta: {
          title: '活动日志'
        }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  strict: true,
  routes: constantRouterMap as RouteRecordRaw[],
  scrollBehavior: () => ({ left: 0, top: 0 })
})

export const resetRouter = (): void => {
  const resetWhiteNameList = ['Redirect', 'Login', 'NoFind', 'Root']
  router.getRoutes().forEach((route) => {
    const { name } = route
    if (name && !resetWhiteNameList.includes(name as string)) {
      router.hasRoute(name) && router.removeRoute(name)
    }
  })
}

export const setupRouter = (app: App<Element>) => {
  app.use(router)
}

export default router
