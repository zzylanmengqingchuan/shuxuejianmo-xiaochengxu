Page({
  data: {
    qrCodeImage: '../../assets/ima-qrcode.jpg'
  },
  onLoad() {
    wx.showShareMenu({
      menus: ['shareAppMessage', 'shareTimeline'],
      withShareTicket: true
    })
  },
  onShareAppMessage() {
    return {
      title: '数学建模 ima 知识库二维码',
      path: '/pages/index/index'
    }
  },
  onShareTimeline() {
    return {
      title: '数学建模 ima 知识库二维码',
      query: ''
    }
  }
})
