// 后台服务工作器
(function() {
  'use strict';
  
  // 安装时的初始化
  chrome.runtime.onInstalled.addListener(() => {
    console.log('Link Marker extension installed');
    
    // 设置默认值
    chrome.storage.sync.set({
      enabled: true,
      color: '#4285F4',
      whitelist: [],
      blacklist: []
    });
  });
  
  // 处理消息
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getSettings') {
      chrome.storage.sync.get(['enabled', 'color', 'whitelist', 'blacklist'], (result) => {
        sendResponse(result);
      });
      return true; // 保持消息通道开放
    }
  });
  
})();

