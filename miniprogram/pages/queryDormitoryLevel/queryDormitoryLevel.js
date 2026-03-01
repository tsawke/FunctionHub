// pages/queryDormitoryLevel/queryDormitoryLevel.js

const db = wx.cloud.database({
  env: require('../../envList').envList[0].envId
});
const levels = db.collection('dorm_level');
const app = getApp();

Page({
  changeLanguage() {
    app.changeLanguage();
    wx.reLaunch({
      url: './queryDormitoryLevel'
    });
  },
  gotoAbout() {
    // console.log('test');
    wx.navigateTo({
      url: '../about/about',
    })
  },

  /**
   * 页面的初始数据
   */
  data: {
    Name: "",
    ID: 0,
    Level: 'Please press query!',
    Dormitory: 'Please press query!',
    levels: ''
  },
  submitQuery(e) {
    let language = wx.getStorageSync('language');
    function hasInvalidChar(str) {
      return /[^a-zA-Z0-9\u4e00-\u9fa5]/.test(str);
    }
    function hasChinese(str){ 
      return /.*[\u4e00-\u9fa5]+.*$/.test(str);
    }
    if((hasInvalidChar(e.detail.value.Name)) || hasInvalidChar(e.detail.value.ID)) {
      wx.showModal({
        title: language == "zh" ? '输入非法' : 'Input Invalid',
        content: language == "zh" ? '您的名字或学号中存在非法字符！' : 'Your name or student ID contains invalid characters!',
        showCancel: false
      })
      return;
    }

    this.Name = e.detail.value.Name;
    this.ID = Number(e.detail.value.ID);

    if(this.Name == "" || this.Name == undefined || this.ID == 0 || this.ID == undefined) {
      wx.showModal({
        title: language == "zh" ? '输入非法' : 'Input Invalid',
        content: language == "zh" ? '您的名字或学号为空！' : 'Your name or student ID is empty!',
        showCancel: false
      })
      return;
    }

    // console.log(this.Name, this.ID);

    levels.where({
      ID: this.ID,
      Name: this.Name
    }).get().then(res => {
      if(res.data.length == 0) {
        wx.showModal({
          title: language == "zh" ? '查询错误' : 'Query Error',
          content: language == "zh" ? '您的名字与学号不匹配或不存在！' : 'Your name and student ID don\'t match or unexist!',
          showCancel: false
        })
        return;
      }
      // Removed
      // if(res.data.length > 1) {
      //   wx.showModal({
      //     title: language == "zh" ? '查询错误' : 'Query Error',
      //     content: language == "zh" ? '查询到多于一条记录，请联系管理员进行检查！' : 'Find more than 1 results, please contact the administrator to check!',
      //     showCancel: false
      //   })
      //   return;
      // }
      res.data.sort(function(a, b){return b['Date'] - a['Date']});
      for (var i = 0; i < res.data.length; ++i) {
        res.data[i]['Date'] = res.data[i]['Date'].toString().slice(0, 4) + '.' + res.data[i]['Date'].toString().slice(4);
      }
      this.setData({
        levels: res.data,
        Level: res.data[0]['Level'],
        Dormitory: res.data[0]['Dorm']
      });
      //TODO Remove the modal when update
      wx.showModal({
        title: language == "zh" ? '查询成功' : 'Query Success',
        content: language == "zh" ? '您宿舍的最新一次评级为' + res.data[0]['Level'] + '。' : 'Your level is ' + res.data[0]['Level'] + '.',
        showCancel: false
      })
      // console.log('Result', res.data[0]['Level'])
    })

    // console.log(this.Name, this.ID);
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let language = wx.getStorageSync('language');
    if(language == "zh")this.setData({
      Level: '请点击查询',
      Dormitory: '请点击查询'
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.setData({
      content: app.globalData.content
    })
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})