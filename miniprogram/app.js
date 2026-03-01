// app.js

import zh from './utils/zh'
import en from './utils/en'

App({
  towxml:require('/towxml/index'),
  getText: (url, callback) => {
    wx.request({
      url: url,
      header: {
        'content-type': 'application/x-www-form-urlencoded'
      },
      success: (res) => {
        if (typeof callback === 'function') {
          callback(res); 
        };
      } 
    }); 
  },
  onLaunch: function () {
    // wx.hideTabBar();
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        // env 参数说明：
        //   env 参数决定接下来小程序发起的云开发调用（wx.cloud.xxx）会默认请求到哪个云环境的资源
        //   此处请填入环境 ID, 环境 ID 可打开云控制台查看
        //   如不填则使用默认环境（第一个创建的环境）
        env: require('./appEnv'),
        traceUser: true,
      });
    }

    this.globalData = {
      language: wx.getStorageSync('language')
    };
    this.updateContent();
  },

  updateContent() {
    let lastLanguage = wx.getStorageSync('language') //Get current language
    if (lastLanguage == 'en') {
      this.globalData.content = en.content
      wx.setStorageSync('language', 'en') //Set current language
    } else { //Set Chinese to default
      this.globalData.content = zh.content
      wx.setStorageSync('language', 'zh')
    }
  },
  
  changeLanguage() {
    let language = wx.getStorageSync('language') //Get current language
    if (language == "zh") {
      wx.setStorageSync('language', 'en') //Switch language
    } else {
      wx.setStorageSync('language', 'zh')
    }
    this.updateContent() //Update the content
  }
});
