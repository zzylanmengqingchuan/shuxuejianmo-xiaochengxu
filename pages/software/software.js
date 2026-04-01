Page({
  data: {
    featuredResources: [
      {
        title: 'MATLAB',
        tag: '高频必备',
        desc: '很多建模同学的首选工具，数值计算、画图、算法验证都很常用。',
        code: 'j6vn',
        link: 'https://pan.baidu.com/s/1pTKAC-AE4JQC1zV2CncVlw?pwd=j6vn'
      },
      {
        title: 'Matlab 41 种常用算法程序包',
        tag: '高频必备',
        desc: '免调试的常用算法程序包，适合快速找思路、验证模型和二次改写。',
        code: 'mky5',
        link: 'https://pan.baidu.com/s/1UtUHEiEx5bqsvHAU9zPqiQ?pwd=mky5'
      },
      {
        title: '数学建模常用的 30 个算法（Python 代码）',
        tag: '算法资料',
        desc: '适合 Python 方向同学快速补算法，做代码参考和建模实现。',
        code: 'ramz',
        link: 'https://pan.baidu.com/s/1NV1VIlN9bBQEfan9ad1QXQ?pwd=ramz'
      },
      {
        title: '大学数模论文合集',
        tag: '论文资料',
        desc: '历年论文范例和整理资料，适合参考写作结构、建模表达和图表呈现。',
        code: '92p8',
        link: 'https://pan.baidu.com/s/1DOINFJr_iZMZySDVkyWq5g?pwd=92p8'
      }
    ],
    softwareResources: [
      {
        title: '数学建模 19 款实用软件安装包',
        tag: '安装包合集',
        desc: '把常见建模软件和安装资料做了打包整理，适合一次性补齐环境。',
        code: '794m',
        link: 'https://pan.baidu.com/s/1HBMOC--TZli35V9Fr1K05g?pwd=794m'
      },
      {
        title: 'LaTeX 软件安装包、安装教程、学习资料',
        tag: '论文排版',
        desc: '适合想提升论文排版质量的同学，尤其适合正式论文和公式较多的场景。',
        code: 'cif3',
        link: 'https://pan.baidu.com/s/1WpT0JfM-ehl3yGZt6dgKLA?pwd=cif3'
      },
      {
        title: 'Origin 2024',
        tag: '作图工具',
        desc: '数据可视化和图表美化常用软件，做论文图表时很常见。',
        code: '57kn',
        link: 'https://pan.baidu.com/s/1zqNtk5_zJStax7rZ8n1qnQ?pwd=57kn'
      },
      {
        title: 'SPSS 27 64bit',
        tag: '统计分析',
        desc: '适合做统计分析、回归和问卷数据处理，统计建模时会用到。',
        code: 'er8u',
        link: 'https://pan.baidu.com/s/17DpWQLj9DxeXjXUY6tlgZA?pwd=er8u'
      },
      {
        title: 'Microsoft Visio 2024',
        tag: '流程图工具',
        desc: '适合画技术路线图、系统流程图和结构示意图。',
        code: '8mbw',
        link: 'https://pan.baidu.com/s/1x7c3ih0YdhQQQ-wVCLRtMg?pwd=8mbw'
      }
    ],
    studyResources: [
      {
        title: '数学建模获奖必看书籍大全',
        tag: '书籍资料',
        desc: '适合赛前系统补基础，整理建模书目和常见学习方向。',
        code: 'vmwb',
        link: 'https://pan.baidu.com/s/1YO2_iDrWbWnY5U0ovd7KhA?pwd=vmwb'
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
  goHome() {
    wx.redirectTo({
      url: '/pages/index/index'
    })
  },
  goProfile() {
    wx.redirectTo({
      url: '/pages/profile/profile'
    })
  },
  copyResource(event) {
    const { title, link, code } = event.currentTarget.dataset
    const text = `${title}\n链接: ${link}\n提取码: ${code}`

    wx.setClipboardData({
      data: text,
      success: () => {
        wx.showToast({
          title: '已复制网盘信息',
          icon: 'success'
        })
      }
    })
  },
  onShareAppMessage() {
    return {
      title: '数学建模软件和资料整理：MATLAB、算法包、论文资料优先推荐',
      path: '/pages/software/software'
    }
  },
  onShareTimeline() {
    return {
      title: '数学建模软件和资料整理：MATLAB、算法包、论文资料优先推荐',
      query: ''
    }
  }
})
