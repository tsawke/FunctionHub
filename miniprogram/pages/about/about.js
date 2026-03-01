// pages/About/about.js

const app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    article:{} 
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // const md = require(`./md.json`);
    // var md;
    // var reader = wx.getFileSystemManager();
    // reader.readFile({
    //   filePath: './README.md',
    //   success(res) {
    //     console.log(res.data);
    //     md = res.data;
    //   },
    //   fail(res) {
    //     console.error(res)
    //   }
    // });
    // var reader = new FileReader();//这是核心,读取操作就是由它完成.
    // reader.readAsText("/README.md");//读取文件的内容,也可以读取文件的URL
    // var md;
    // reader.onload = function () {
    //   //当读取完成后回调这个函数,然后此时文件的内容存储到了result中,直接操作即可
    //   md = this.result;
    // }
    var md = "# 关于FunctionHub v1.1.1\n ## 联系作者\n 如需反馈，请联系当前小程序的维护者。\n ## 更新日志\n" + 
    "* 2024.11.18 - v1.1.1 - 调整UI细节\n * 2024.10.24 - v1.1.0 - 进行一些UI调整，支持查询历史宿舍评级\n * 2024.10.16 - v1.0.0 - 首个正式版本发布\n";
    let result = app.towxml(md, 'markdown',{
			base:'',				// 相对资源的base路径
			theme:'light',					// 主题，默认`light`
			events:{					// 为元素绑定的事件方法
				tap:(e)=>{
					console.log('tap',e);
				}
			}
		});

		// 更新解析数据
		this.setData({
			article:result,
			isLoading: false
    });
    
    // let content = "<h1>test</h1>";
    // let result = app.towxml(
    //   content,
    //   'markdown',
    //   {
    //     base:'www.xxx.com', // 相对资源的base路径
    //     theme:'light', // 主题，默认`light`
    //     events:{ // 为元素绑定的事件方法
    //       tap:(e)=>{
    //         console.log('h4',e);
    //       }
    //     }
    //   }
    // ); // 更新解析数据
    // app.getText(
    //   '../../../README.md',
    //   res => {
    //     let obj = app.towxml(
    //       res.data,
    //       'markdown',
    //       { 
    //         theme:'light', //主题 dark 黑色，light白色，不填默认是light
    //         base:"",
    //         events:{ //为元素绑定的事件方法
    //           tap:e => {
    //             console.log('tap',e); 
    //           }, 
    //           change:e => { 
    //             console.log('todo',e); 
    //           } 
    //         } 
    //       }
    //     ); //更新解析数据
    //     this.setData({
    //       article: obj
    //     });
    //   })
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