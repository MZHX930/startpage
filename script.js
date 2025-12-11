// 全局变量
let currentSearchEngine = 'google';
let quickLinks = [];
let settings = {
    theme: 'light',
    timeFormat: '24',
    showSeconds: true,
    autoSave: true
};

// 默认快捷链接
const defaultQuickLinks = [
    { name: '谷歌搜索', url: 'https://www.google.com', icon: 'fas fa-search' },
    { name: '邮箱', url: 'https://mail.google.com', icon: 'fas fa-envelope' },
    { name: 'YouTube', url: 'https://www.youtube.com', icon: 'fas fa-video' },
    { name: 'GitHub', url: 'https://github.com', icon: 'fas fa-code' },
    { name: '知乎', url: 'https://www.zhihu.com', icon: 'fas fa-newspaper' },
    { name: '腾讯云', url: 'https://cloud.tencent.com', icon: 'fas fa-cloud' },
    { name: '哔哩哔哩', url: 'https://www.bilibili.com', icon: 'fas fa-tv' },
    { name: '淘宝', url: 'https://www.taobao.com', icon: 'fas fa-shopping-cart' },
    { name: '百度', url: 'https://www.baidu.com', icon: 'fas fa-search' },
    { name: '微信', url: 'https://wx.qq.com', icon: 'fas fa-comment' },
    { name: '微博', url: 'https://weibo.com', icon: 'fas fa-comment-alt' },
    { name: '豆瓣', url: 'https://www.douban.com', icon: 'fas fa-star' }
];

// 搜索引擎信息映射
const searchEngines = {
    google: { name: 'Google', url: 'https://www.google.com/search?q=', icon: 'fab fa-google' },
    bing: { name: 'Bing', url: 'https://www.bing.com/search?q=', icon: 'fab fa-microsoft' },
    baidu: { name: '百度', url: 'https://www.baidu.com/s?wd=', icon: 'fab fa-baidu' },
    youtube: { name: 'YouTube', url: 'https://www.youtube.com/results?search_query=', icon: 'fab fa-youtube' },
    github: { name: 'GitHub', url: 'https://github.com/search?q=', icon: 'fab fa-github' }
};

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initTimeWidget();
    initSearchEngineDropdown();
    initQuickLinks();
    initSearch();
    initSettings();
    loadSettings();
    loadQuickLinks();
    updateUI();
    setInterval(updateTime, 1000);
});

// 初始化时间显示（北京时间）
function initTimeWidget() {
    updateTime();
}

function updateTime() {
    // 获取当前时间（UTC+8 北京时间）
    const now = new Date();
    const beijingOffset = 8 * 60; // 北京时间 UTC+8
    const localOffset = now.getTimezoneOffset(); // 本地时区偏移（分钟）
    const beijingTime = new Date(now.getTime() + (beijingOffset + localOffset) * 60000);

    const timeElement = document.getElementById('current-time');
    const dateElement = document.getElementById('current-date');

    // 日期格式化
    const year = beijingTime.getFullYear();
    const month = beijingTime.getMonth() + 1;
    const day = beijingTime.getDate();
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const weekday = weekdays[beijingTime.getDay()];

    dateElement.textContent = `${year}年${month}月${day}日`;

    // 时间格式化
    let hours = beijingTime.getHours();
    let minutes = beijingTime.getMinutes();
    let seconds = beijingTime.getSeconds();

    if (settings.timeFormat === '12') {
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        timeElement.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}${settings.showSeconds ? ':' + seconds.toString().padStart(2, '0') : ''}`;
    } else {
        timeElement.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}${settings.showSeconds ? ':' + seconds.toString().padStart(2, '0') : ''}`;
    }
}

// 初始化搜索引擎下拉菜单
function initSearchEngineDropdown() {
    const trigger = document.getElementById('search-engine-trigger');
    const menu = document.getElementById('search-engine-menu');
    const currentIcon = document.getElementById('current-engine-icon');
    const options = document.querySelectorAll('.search-engine-option');

    // 点击触发器显示/隐藏菜单
    trigger.addEventListener('click', function(e) {
        e.stopPropagation();
        menu.classList.toggle('show');
    });

    // 点击菜单选项
    options.forEach(option => {
        option.addEventListener('click', function() {
            const engine = this.dataset.engine;

            // 更新当前搜索引擎
            currentSearchEngine = engine;

            // 更新图标
            const engineInfo = searchEngines[engine];
            currentIcon.className = engineInfo.icon;

            // 更新选项激活状态
            options.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');

            // 隐藏菜单
            menu.classList.remove('show');

            showNotification(`已切换到${engineInfo.name}`);
        });
    });

    // 点击页面其他区域隐藏菜单
    document.addEventListener('click', function() {
        menu.classList.remove('show');
    });

    // 阻止菜单内部点击事件冒泡
    menu.addEventListener('click', function(e) {
        e.stopPropagation();
    });
}

// 初始化快捷链接功能
function initQuickLinks() {
    // 显示/隐藏添加表单
    document.getElementById('btn-add-link').addEventListener('click', function() {
        const form = document.getElementById('add-link-form');
        form.classList.toggle('show');
    });

    // 确认添加按钮
    document.getElementById('btn-add-link-confirm').addEventListener('click', addQuickLink);

    // 回车键添加
    document.getElementById('link-name').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addQuickLink();
    });

    document.getElementById('link-url').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addQuickLink();
    });

    // 重置链接
    document.getElementById('btn-reset-links').addEventListener('click', function() {
        if (confirm('确定要恢复默认快捷链接吗？这将清除所有自定义链接。')) {
            quickLinks = [...defaultQuickLinks];
            saveQuickLinks();
            renderQuickLinks();
            showNotification('已恢复默认快捷链接');
        }
    });
}

// 添加快捷链接
function addQuickLink() {
    const nameInput = document.getElementById('link-name');
    const urlInput = document.getElementById('link-url');
    const iconSelect = document.getElementById('link-icon');

    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    const icon = iconSelect.value;

    // 验证输入
    if (!name) {
        showNotification('请输入链接名称', 'error');
        nameInput.focus();
        return;
    }

    if (!url) {
        showNotification('请输入链接地址', 'error');
        urlInput.focus();
        return;
    }

    // 验证URL格式
    try {
        new URL(url);
    } catch (e) {
        showNotification('链接地址格式不正确，请以 http:// 或 https:// 开头', 'error');
        urlInput.focus();
        return;
    }

    // 添加快捷链接
    quickLinks.push({ name, url, icon });

    // 保存并重新渲染
    saveQuickLinks();
    renderQuickLinks();

    // 清空输入并隐藏表单
    nameInput.value = '';
    urlInput.value = '';
    document.getElementById('add-link-form').classList.remove('show');

    showNotification(`已添加"${name}"快捷链接`);
}

// 删除快捷链接
function removeQuickLink(index) {
    quickLinks.splice(index, 1);
    saveQuickLinks();
    renderQuickLinks();
    showNotification('快捷链接已删除');
}

// 渲染快捷链接
function renderQuickLinks() {
    const grid = document.getElementById('quick-links-grid');
    grid.innerHTML = '';

    quickLinks.forEach((link, index) => {
        const linkElement = document.createElement('a');
        linkElement.href = link.url;
        linkElement.target = '_blank';
        linkElement.className = 'quick-link';
        linkElement.innerHTML = `
            <div class="quick-link-icon">
                <i class="${link.icon}"></i>
            </div>
            <div class="quick-link-name">${link.name}</div>
            <button class="quick-link-remove" data-index="${index}">
                <i class="fas fa-times"></i>
            </button>
        `;

        // 添加删除按钮事件
        const removeBtn = linkElement.querySelector('.quick-link-remove');
        removeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            removeQuickLink(index);
        });

        grid.appendChild(linkElement);
    });
}

// 保存快捷链接到 localStorage
function saveQuickLinks() {
    localStorage.setItem('quickLinks', JSON.stringify(quickLinks));
}

// 从 localStorage 加载快捷链接
function loadQuickLinks() {
    const savedLinks = localStorage.getItem('quickLinks');
    if (savedLinks) {
        try {
            quickLinks = JSON.parse(savedLinks);
        } catch (e) {
            quickLinks = [...defaultQuickLinks];
        }
    } else {
        quickLinks = [...defaultQuickLinks];
    }
    renderQuickLinks();
}

// 初始化搜索功能
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('btn-search');

    // 搜索按钮点击事件
    searchButton.addEventListener('click', performSearch);

    // 回车键搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// 执行搜索
function performSearch() {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.trim();

    if (!query) {
        showNotification('请输入搜索内容', 'error');
        searchInput.focus();
        return;
    }

    // 使用当前选定的搜索引擎
    const searchEngine = searchEngines[currentSearchEngine];
    const searchUrl = searchEngine.url + encodeURIComponent(query);
    window.open(searchUrl, '_blank');

    // 清空搜索框
    searchInput.value = '';
    showNotification(`正在使用${searchEngine.name}搜索...`);
}

// 初始化设置功能
function initSettings() {
    // 设置按钮
    document.getElementById('btn-settings').addEventListener('click', function(e) {
        e.preventDefault();
        openSettingsModal();
    });

    // 设置模态框
    const settingsModal = document.getElementById('settings-modal');
    const closeSettingsBtn = document.getElementById('btn-close-settings');
    const saveSettingsBtn = document.getElementById('btn-save-settings');

    // 关闭模态框
    closeSettingsBtn.addEventListener('click', function() {
        settingsModal.style.display = 'none';
    });

    // 保存设置
    saveSettingsBtn.addEventListener('click', function() {
        saveSettings();
        settingsModal.style.display = 'none';
        showNotification('设置已保存');
    });

    // 点击模态框外部关闭
    window.addEventListener('click', function(e) {
        if (e.target === settingsModal) {
            settingsModal.style.display = 'none';
        }
    });
}

// 打开设置模态框
function openSettingsModal() {
    const settingsModal = document.getElementById('settings-modal');
    const themeSelect = document.getElementById('theme-select');
    const timeFormatSelect = document.getElementById('time-format');
    const showSecondsCheckbox = document.getElementById('show-seconds');
    const autoSaveCheckbox = document.getElementById('auto-save');

    // 加载当前设置到表单
    themeSelect.value = settings.theme;
    timeFormatSelect.value = settings.timeFormat;
    showSecondsCheckbox.checked = settings.showSeconds;
    autoSaveCheckbox.checked = settings.autoSave;

    settingsModal.style.display = 'flex';
}

// 保存设置
function saveSettings() {
    const themeSelect = document.getElementById('theme-select');
    const timeFormatSelect = document.getElementById('time-format');
    const showSecondsCheckbox = document.getElementById('show-seconds');
    const autoSaveCheckbox = document.getElementById('auto-save');

    settings.theme = themeSelect.value;
    settings.timeFormat = timeFormatSelect.value;
    settings.showSeconds = showSecondsCheckbox.checked;
    settings.autoSave = autoSaveCheckbox.checked;

    localStorage.setItem('settings', JSON.stringify(settings));
    updateUI();
}

// 加载设置
function loadSettings() {
    const savedSettings = localStorage.getItem('settings');
    if (savedSettings) {
        try {
            settings = JSON.parse(savedSettings);
        } catch (e) {
            console.log('使用默认设置');
        }
    }
}

// 更新UI根据设置
function updateUI() {
    // 应用主题
    document.body.classList.remove('theme-light', 'theme-dark', 'theme-blue', 'theme-green');
    document.body.classList.add(`theme-${settings.theme}`);

    // 更新其他UI元素
    updateTime();
}

// 显示通知
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');

    // 设置消息和颜色
    notificationText.textContent = message;

    // 根据类型设置颜色
    notification.style.background = type === 'error' ? '#e53e3e' :
                                  type === 'info' ? '#3182ce' : '#38a169';

    // 显示通知
    notification.classList.add('show');

    // 3秒后隐藏
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// 添加主题样式到CSS（如果不存在）
if (!document.querySelector('#theme-styles')) {
    const style = document.createElement('style');
    style.id = 'theme-styles';
    style.textContent = `
        .theme-light { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important; }
        .theme-dark { background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%) !important; }
        .theme-blue { background: linear-gradient(135deg, #4299e1 0%, #3182ce 100%) !important; }
        .theme-green { background: linear-gradient(135deg, #48bb78 0%, #38a169 100%) !important; }
    `;
    document.head.appendChild(style);
}