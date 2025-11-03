// 链接标记的核心逻辑
(function() {
  'use strict';

  // 配置
  const HIGHLIGHT_CLASS = 'link-marker-highlight';
  const DEFAULT_COLOR = '#4285F4';  // 默认蓝色
  
  // 链接状态
  let isEnabled = false;
  let highlightColor = DEFAULT_COLOR;
  let observer = null;
  let currentWhitelist = [];
  let currentBlacklist = [];
  
  // 初始化
  async function init() {
    // 从存储中读取设置
    const result = await chrome.storage.sync.get(['enabled', 'color', 'whitelist', 'blacklist']);
    
    isEnabled = result.enabled !== false; // 默认启用
    highlightColor = result.color || DEFAULT_COLOR;
    
    // 检查当前域名是否在白名单或黑名单中
    const hostname = window.location.hostname;
    currentWhitelist = result.whitelist || [];
    currentBlacklist = result.blacklist || [];
    const whitelist = currentWhitelist;
    const blacklist = currentBlacklist;
    
    // 黑名单优先级最高
    if (blacklist.some(pattern => hostname.includes(pattern))) {
      isEnabled = false;
    } else if (whitelist.length > 0 && !whitelist.some(pattern => hostname.includes(pattern))) {
      // 如果设置了白名单，但当前域名不在白名单中，则禁用
      isEnabled = false;
    }
    
    // 应用样式
    updateHighlightColor(highlightColor);
    
    // 如果启用，开始标记链接
    if (isEnabled) {
      markAllLinks();
      
      // 监听DOM变化，处理动态添加的链接
      observeDOMChanges();
    }
    
    // 监听存储变化，实时更新设置
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'sync') {
        handleStorageChange(changes);
      }
    });
    
    // 监听来自 popup 的消息
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      if (request.action === 'updateColor') {
        updateHighlightColor(request.color);
        highlightColor = request.color;
        sendResponse({ success: true });
      } else if (request.action === 'updateSettings') {
        handleSettingsUpdate(request.settings);
        sendResponse({ success: true });
      }
      return true; // 保持消息通道开放
    });
  }
  
  // 更新高亮颜色
  function updateHighlightColor(color) {
    document.documentElement.style.setProperty('--link-marker-color', color);
  }
  
  // 标记所有链接
  function markAllLinks() {
    // 获取所有 <a> 元素（包括没有 href 的）
    const allLinks = document.querySelectorAll('a');
    
    allLinks.forEach(link => {
      // 检查是否有 href 属性
      if (link.hasAttribute('href')) {
        // 有 href 的链接直接标记
        if (!link.classList.contains(HIGHLIGHT_CLASS)) {
          link.classList.add(HIGHLIGHT_CLASS);
        }
      } else {
        // 没有 href 的链接，检查文本内容是否包含URL
        const text = link.textContent.trim();
        // 使用新的正则表达式实例，避免全局标志导致的lastIndex问题
        // 匹配: http/https协议开头 或 www.开头 或 域名格式 (如 stitch.withgoogle.com)
        const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\.[a-zA-Z]{2,}[^\s]*)/i;
        if (urlRegex.test(text)) {
          if (!link.classList.contains(HIGHLIGHT_CLASS)) {
            link.classList.add(HIGHLIGHT_CLASS);
          }
        }
      }
    });
  }
  
  // 移除所有标记
  function removeAllMarks() {
    const links = document.querySelectorAll(`a.${HIGHLIGHT_CLASS}`);
    links.forEach(link => {
      link.classList.remove(HIGHLIGHT_CLASS);
    });
  }
  
  // 监听DOM变化
  function observeDOMChanges() {
    // 如果已有 observer，先停止它
    if (observer) {
      observer.disconnect();
    }
    
    observer = new MutationObserver((mutations) => {
      if (isEnabled) {
        let shouldRecheck = false;
        
        mutations.forEach((mutation) => {
          // 检查是否有新增的节点
          if (mutation.addedNodes.length > 0) {
            mutation.addedNodes.forEach((node) => {
              if (node.nodeType === Node.ELEMENT_NODE) {
                if (node.tagName === 'A' || node.querySelector('a')) {
                  shouldRecheck = true;
                }
              }
            });
          }
        });
        
        if (shouldRecheck) {
          markAllLinks();
        }
      }
    });
    
    // 开始观察
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
  
  // 检查域名是否应该启用标记
  function checkDomainSettings(whitelist, blacklist) {
    const hostname = window.location.hostname;
    
    // 黑名单优先级最高
    if (blacklist.some(pattern => hostname.includes(pattern))) {
      return false;
    }
    
    // 如果设置了白名单，只有白名单中的域名才启用
    if (whitelist.length > 0 && !whitelist.some(pattern => hostname.includes(pattern))) {
      return false;
    }
    
    return true;
  }
  
  // 处理设置更新
  function handleSettingsUpdate(settings) {
    const { enabled, color, whitelist, blacklist } = settings;
    
    // 更新列表
    currentWhitelist = whitelist || [];
    currentBlacklist = blacklist || [];
    
    // 更新颜色
    if (color && color !== highlightColor) {
      highlightColor = color;
      updateHighlightColor(color);
    }
    
    // 更新启用状态
    const shouldEnable = enabled && checkDomainSettings(
      currentWhitelist, 
      currentBlacklist
    );
    
    if (shouldEnable !== isEnabled) {
      isEnabled = shouldEnable;
      
      if (isEnabled) {
        markAllLinks();
        observeDOMChanges();
      } else {
        removeAllMarks();
        if (observer) {
          observer.disconnect();
        }
      }
    } else if (isEnabled) {
      // 如果已经是启用状态，重新标记以应用新设置
      markAllLinks();
    }
  }
  
  // 处理存储变化
  function handleStorageChange(changes) {
    if (changes.enabled) {
      isEnabled = changes.enabled.newValue;
      if (isEnabled) {
        markAllLinks();
        observeDOMChanges();
      } else {
        removeAllMarks();
        if (observer) {
          observer.disconnect();
        }
      }
    }
    
    if (changes.color) {
      highlightColor = changes.color.newValue;
      updateHighlightColor(highlightColor);
    }
    
    if (changes.whitelist || changes.blacklist) {
      // 更新当前列表
      if (changes.whitelist) {
        currentWhitelist = changes.whitelist.newValue || [];
      }
      if (changes.blacklist) {
        currentBlacklist = changes.blacklist.newValue || [];
      }
      
      // 不刷新页面，直接重新检查域名设置
      const shouldEnable = checkDomainSettings(currentWhitelist, currentBlacklist);
      
      if (shouldEnable !== isEnabled) {
        isEnabled = shouldEnable;
        if (isEnabled) {
          markAllLinks();
          observeDOMChanges();
        } else {
          removeAllMarks();
          if (observer) {
            observer.disconnect();
          }
        }
      }
    }
  }
  
  // 启动
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

