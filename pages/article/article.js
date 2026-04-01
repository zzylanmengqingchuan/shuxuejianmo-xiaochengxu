const { articles } = require('../../content/articles/index.js')

Page({
  data: {
    article: null
  },
  onLoad(options) {
    const article = articles.find(item => item.id === options.id) || null

    this.setData({
      article
    })

    wx.showShareMenu({
      menus: ['shareAppMessage', 'shareTimeline'],
      withShareTicket: true
    })
  },
  onShareAppMessage() {
    const { article } = this.data

    return {
      title: article ? article.title : '我的文章',
      path: article ? `/pages/article/article?id=${article.id}` : '/pages/profile/profile'
    }
  },
  onShareTimeline() {
    const { article } = this.data

    return {
      title: article ? article.title : '我的文章',
      query: article ? `id=${article.id}` : ''
    }
  }
})
