const { articles } = require('../../content/articles/index.js')

Page({
  data: {
    introParagraphs: [
      '博主本人是计算机专业本科的一名在读学生，从大一开始就参加数学建模相关的比赛。曾获 2025 年统计建模竞赛本科组二等奖，2025 年高教社杯数学建模竞赛省赛一等奖。',
      '在 2025 年 8 月，我决定把自己参加比赛的经验以及用到的一些资料进行收集和整理，创建了一个数学建模 ima 知识库并进行开源。',
      '全部的内容都在知识库里面。ima 知识库是腾讯旗下的一款免费的知识库产品，我已经使用了大半年的时间，非常好用，我也非常推荐给大家。'
    ],
    articleList: articles
  },
  onLoad() {
    wx.showShareMenu({
      menus: ['shareAppMessage', 'shareTimeline'],
      withShareTicket: true
    })
  },
  goHome() {
    wx.redirectTo({
      url: '/pages/index/index'
    })
  },
  goToSoftware() {
    wx.redirectTo({
      url: '/pages/software/software'
    })
  },
  openArticle(event) {
    const { id } = event.currentTarget.dataset

    wx.navigateTo({
      url: `/pages/article/article?id=${id}`
    })
  },
  onShareAppMessage() {
    return {
      title: '我的数学建模介绍与文章整理',
      path: '/pages/profile/profile'
    }
  },
  onShareTimeline() {
    return {
      title: '我的数学建模介绍与文章整理',
      query: ''
    }
  }
})
