Page({
  data: {
    qrCodeImage: '../../assets/ima-qrcode.jpg',
    focusList: [
      'MATLAB、算法程序包、论文资料优先整理',
      '知识库持续补充比赛资料和经验笔记',
      '常用内容置顶，减少反复翻找成本'
    ],
    featuredResources: [
      {
        title: 'MATLAB 安装包',
        label: '高频必备'
      },
      {
        title: '41 种常用算法程序包',
        label: '高频必备'
      },
      {
        title: '30 个常用算法 Python 代码',
        label: '算法资料'
      },
      {
        title: '大学数模论文合集',
        label: '论文资料'
      }
    ],
    contestList: [
      {
        title: '高教社杯全国大学生数学建模竞赛',
        subtitle: '每年 9 月，国内最核心的数学建模赛事之一',
        tag: '国赛'
      },
      {
        title: '美国大学生数学建模竞赛',
        subtitle: '每年 1 至 2 月，英文写作与建模表达要求较高',
        tag: '美赛'
      },
      {
        title: '统计建模大赛',
        subtitle: '偏数据分析与统计应用，适合训练实证与论文表达',
        tag: '统计'
      },
      {
        title: '华数杯数学建模挑战赛',
        subtitle: '题型灵活，适合积累建模方法与团队协作经验',
        tag: '地方赛'
      },
      {
        title: '华中杯大学生数学建模挑战赛',
        subtitle: '关注建模思路与论文完成度，适合以赛促练',
        tag: '地方赛'
      },
      {
        title: '深圳杯数学建模挑战赛',
        subtitle: '更贴近实际问题，适合训练问题抽象与方案表达',
        tag: '地方赛'
      },
      {
        title: '五一数学建模联赛',
        subtitle: '参赛周期紧凑，适合团队磨合和冲刺训练',
        tag: '联赛'
      },
      {
        title: '亚太地区大学生数学建模竞赛',
        subtitle: '覆盖范围更广，适合拓展国际化竞赛视野',
        tag: '亚太赛'
      },
      {
        title: '电工杯数学建模竞赛',
        subtitle: '偏工程应用与专业场景，适合工科方向同学深入实践',
        tag: '专项赛'
      }
    ]
  },
  onLoad() {
    this.enableShareMenus()
  },
  enableShareMenus() {
    wx.showShareMenu({
      menus: ['shareAppMessage', 'shareTimeline'],
      withShareTicket: true
    })
  },
  previewQrCode() {
    wx.navigateTo({
      url: '/pages/qrcode/qrcode'
    })
  },
  handleQrCodeError() {
    wx.showToast({
      title: '二维码加载失败',
      icon: 'none'
    })
  },
  goToSoftware() {
    wx.redirectTo({
      url: '/pages/software/software'
    })
  },
  goToProfile() {
    wx.redirectTo({
      url: '/pages/profile/profile'
    })
  },
  onShareAppMessage() {
    return {
      title: '数学建模资料整理：知识库、软件和论文资料都在这里',
      path: '/pages/index/index'
    }
  },
  onShareTimeline() {
    return {
      title: '数学建模资料整理：知识库、软件和论文资料都在这里',
      query: ''
    }
  }
})
