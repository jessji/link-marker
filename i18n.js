// 国际化字符串
const i18nStrings = {
  en: {
    appName: "Link Marker",
    subtitle: "Mark all links on the page",
    enableMarking: "Enable Marking",
    markColor: "Mark Color",
    blue: "Blue",
    green: "Green",
    purple: "Purple",
    orange: "Orange",
    red: "Red",
    customColor: "Custom Color",
    siteControl: "Site Control",
    whitelist: "Whitelist",
    blacklist: "Blacklist",
    inputDomain: "Enter domain...",
    inputBlacklistDomain: "Enter domain to exclude...",
    currentDomainPrefix: "Current domain",
    addToList: "Add to List",
    language: "Language"
  },
  zh: {
    appName: "Link Marker",
    subtitle: "标记网页上的所有链接",
    enableMarking: "启用标记",
    markColor: "标记颜色",
    blue: "蓝色",
    green: "绿色",
    purple: "紫色",
    orange: "橙色",
    red: "红色",
    customColor: "自定义颜色",
    siteControl: "网站控制",
    whitelist: "白名单",
    blacklist: "黑名单",
    inputDomain: "输入域名...",
    inputBlacklistDomain: "输入要排除的域名...",
    currentDomainPrefix: "当前域名",
    addToList: "添加到列表",
    language: "语言"
  }
};

// 获取当前语言
function getLanguage() {
  return chrome.storage.sync.get('language').then(result => {
    return result.language || 'en';
  });
}

// 设置语言
function setLanguage(lang) {
  return chrome.storage.sync.set({ language: lang });
}

// 翻译文本
function t(key, lang) {
  const strings = i18nStrings[lang] || i18nStrings.en;
  return strings[key] || key;
}

