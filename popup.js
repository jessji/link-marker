// 弹出窗口逻辑
(function() {
  'use strict';
  
  const elements = {
    toggleEnabled: document.getElementById('toggleEnabled'),
    colorPicker: document.getElementById('colorPicker'),
    domainInput: document.getElementById('domainInput'),
    addDomain: document.getElementById('addDomain'),
    currentDomain: document.getElementById('currentDomain'),
    tabButtons: document.querySelectorAll('.tab-button'),
    presetColorBtns: document.querySelectorAll('.preset-color-btn'),
    langToggle: document.getElementById('langToggle')
  };
  
  let currentMode = 'whitelist';
  let whitelist = [];
  let blacklist = [];
  let currentLang = 'en';
  
  // 初始化
  async function init() {
    // 加载设置
    const result = await chrome.storage.sync.get(['enabled', 'color', 'whitelist', 'blacklist', 'language']);
    
    // 设置语言
    currentLang = result.language || 'en';
    await applyLanguage(currentLang);
    
    elements.toggleEnabled.checked = result.enabled !== false;
    elements.colorPicker.value = result.color || '#4285F4';
    
    // 设置预设颜色按钮的激活状态
    updatePresetColorButtons(result.color || '#4285F4');
    
    whitelist = result.whitelist || [];
    blacklist = result.blacklist || [];
    
    // 获取当前标签页的URL
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.url) {
      try {
        const url = new URL(tab.url);
        const domainPrefix = i18nStrings[currentLang].currentDomainPrefix;
        elements.currentDomain.textContent = `${domainPrefix}: ${url.hostname}`;
        elements.currentDomain.style.display = 'block';
      } catch (e) {
        console.error('Failed to parse URL:', e);
      }
    }
    
    // 事件监听
    setupEventListeners();
  }
  
  // 应用语言
  async function applyLanguage(lang) {
    currentLang = lang;
    
    // 更新语言按钮文本
    elements.langToggle.textContent = lang === 'zh' ? '中文' : 'English';
    
    // 更新所有文本
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = i18nStrings[lang][key] || i18nStrings.en[key];
    });
    
    // 更新自定义属性
    document.querySelectorAll('[data-i18n-att]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const attr = el.getAttribute('data-i18n-att');
      if (attr && key) {
        el.setAttribute(attr, i18nStrings[lang][key] || i18nStrings.en[key]);
      }
    });
    
    // 更新占位符
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      el.placeholder = i18nStrings[lang][key] || i18nStrings.en[key];
    });
    
    // 更新占位符（根据当前模式）
    updatePlaceholder();
  }
  
  // 更新占位符
  function updatePlaceholder() {
    const placeholder = currentMode === 'whitelist' ? 
      (currentLang === 'zh' ? i18nStrings.zh.inputDomain : i18nStrings.en.inputDomain) :
      (currentLang === 'zh' ? i18nStrings.zh.inputBlacklistDomain : i18nStrings.en.inputBlacklistDomain);
    elements.domainInput.placeholder = placeholder;
  }
  
  // 更新预设颜色按钮的激活状态
  function updatePresetColorButtons(color) {
    elements.presetColorBtns.forEach(btn => {
      if (btn.dataset.color === color) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }
  
  // 发送设置更新到当前标签页
  async function updateCurrentTab() {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.id) {
      const result = await chrome.storage.sync.get(['enabled', 'color', 'whitelist', 'blacklist']);
      chrome.tabs.sendMessage(tab.id, { 
        action: 'updateSettings',
        settings: {
          enabled: result.enabled !== false,
          color: result.color || '#4285F4',
          whitelist: result.whitelist || [],
          blacklist: result.blacklist || []
        }
      });
    }
  }
  
  // 设置事件监听器
  function setupEventListeners() {
    // 开关切换
    elements.toggleEnabled.addEventListener('change', async (e) => {
      await chrome.storage.sync.set({ enabled: e.target.checked });
      updateCurrentTab();
    });
    
    // 预设颜色按钮
    elements.presetColorBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const color = btn.dataset.color;
        await chrome.storage.sync.set({ color: color });
        updatePresetColorButtons(color);
        elements.colorPicker.value = color;
        updateCurrentTab();
      });
    });
    
    // 自定义颜色选择
    elements.colorPicker.addEventListener('change', async (e) => {
      const color = e.target.value;
      await chrome.storage.sync.set({ color: color });
      updatePresetColorButtons(color);
      updateCurrentTab();
    });
    
    // 添加域名
    elements.addDomain.addEventListener('click', async () => {
      const domain = elements.domainInput.value.trim();
      if (domain) {
        await addDomainToList(domain);
        elements.domainInput.value = '';
      }
    });
    
    // 回车添加域名
    elements.domainInput.addEventListener('keypress', async (e) => {
      if (e.key === 'Enter') {
        const domain = elements.domainInput.value.trim();
        if (domain) {
          await addDomainToList(domain);
          elements.domainInput.value = '';
        }
      }
    });
    
    // 切换白名单/黑名单
    elements.tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        elements.tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMode = btn.dataset.mode;
        updatePlaceholder();
      });
    });
    
    // 语言切换
    elements.langToggle.addEventListener('click', async () => {
      const newLang = currentLang === 'en' ? 'zh' : 'en';
      await setLanguage(newLang);
      await applyLanguage(newLang);
    });
  }
  
  // 添加域名到列表
  async function addDomainToList(domain) {
    const list = currentMode === 'whitelist' ? whitelist : blacklist;
    
    if (!list.includes(domain)) {
      list.push(domain);
      await chrome.storage.sync.set({ [currentMode]: list });
      
      if (currentMode === 'whitelist') {
        whitelist = list;
      } else {
        blacklist = list;
      }
      
      // 不刷新页面，直接更新当前标签页
      updateCurrentTab();
    }
  }
  
  // 启动
  init();
})();

