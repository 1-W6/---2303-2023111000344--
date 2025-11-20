"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      news: [],
      title: "张佳雯"
    };
  },
  onLoad: function() {
    common_vendor.index.showLoading({
      title: "加载中..."
    });
    common_vendor.index.request({
      url: "https://unidemo.dcloud.net.cn/api/news",
      method: "GET",
      data: {},
      success: (res) => {
        var _a;
        common_vendor.index.__f__("log", "at pages/index/index.vue:42", res);
        this.news = ((_a = res.data) == null ? void 0 : _a.data) || res.data || [];
        common_vendor.index.hideLoading();
      },
      fail: (err) => {
        common_vendor.index.__f__("error", "at pages/index/index.vue:48", "新闻加载失败：", err);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      },
      complete: () => {
      }
    });
  },
  methods: {
    openinfo(e) {
      var newsid = e.currentTarget.dataset.newsid;
      common_vendor.index.navigateTo({
        url: "../info/info?newsid=" + newsid,
        // 补充：添加跳转结果提示，方便排查问题
        success: () => {
          common_vendor.index.__f__("log", "at pages/index/index.vue:61", "跳转详情页成功");
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/index.vue:64", "跳转详情页失败：", err);
          common_vendor.index.showToast({ title: "跳转失败", icon: "none" });
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.title),
    b: common_vendor.f($data.news, (item, index, i0) => {
      return {
        a: item.author_avatar || "/static/default-avatar.png",
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.created_at),
        d: index,
        e: common_vendor.o((...args) => $options.openinfo && $options.openinfo(...args), index),
        f: item.post_id
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
