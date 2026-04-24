/**
 * 糖糖控糖 APP - 主应用文件
 * 版本：v1.0.0
 */

const App = {
    /**
     * 应用是否已初始化
     */
    initialized: false,

    /**
     * 当前激活的标签
     */
    activeTab: 'home',

    /**
     * 初始化应用
     */
    async init() {
        if (this.initialized) return;

        // 检查浏览器兼容性
        this.checkBrowserSupport();

        // 初始化欢迎页
        this.initWelcome();

        // 初始化设置
        this.initSettings();

        // 绑定导航事件
        this.bindNavEvents();

        // 绑定全局事件
        this.bindGlobalEvents();

        // 初始化各模块
        this.initModules();

        // 更新统计数据
        this.updateStats();

        // 标记已初始化
        this.initialized = true;

        console.log('糖糖控糖 APP 已启动 v' + Config.app.version);
    },

    /**
     * 检查浏览器支持
     */
    checkBrowserSupport() {
        const warnings = [];

        // 检查 localStorage
        if (!window.localStorage) {
            warnings.push('您的浏览器不支持本地存储，数据将无法保存');
        }

        // 检查语音识别
        if (!Speech.isSupported()) {
            console.log('浏览器不支持语音识别功能');
        }

        // 检查相机
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            console.log('浏览器不支持相机功能');
        }

        if (warnings.length > 0) {
            console.warn(warnings.join('\n'));
        }
    },

    /**
     * 初始化欢迎页
     */
    initWelcome() {
        const firstVisit = Storage.get(Config.storage.firstVisit);
        
        if (!firstVisit) {
            // 首次访问
            Storage.set(Config.storage.firstVisit, false);
            this.showWelcomeModal();
        }
    },

    /**
     * 显示欢迎模态框
     */
    showWelcomeModal() {
        const modal = document.getElementById('welcomeModal');
        if (modal) {
            modal.classList.add('show');
        }
    },

    /**
     * 关闭欢迎模态框
     */
    closeWelcomeModal() {
        const modal = document.getElementById('welcomeModal');
        if (modal) {
            modal.classList.remove('show');
        }
    },

    /**
     * 初始化设置
     */
    initSettings() {
        // 加载目标设置
        const goal = Storage.get(Config.storage.goal);
        if (goal) {
            document.getElementById('goalMin').value = goal.min;
            document.getElementById('goalMax').value = goal.max;
        }

        // 绑定目标设置表单
        document.getElementById('goalForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveGoal();
        });
    },

    /**
     * 保存目标设置
     */
    saveGoal() {
        const min = parseFloat(document.getElementById('goalMin').value);
        const max = parseFloat(document.getElementById('goalMax').value);

        if (min >= max) {
            this.toast('目标范围设置不正确');
            return;
        }

        const goal = { min, max };
        Storage.set(Config.storage.goal, goal);
        this.toast('目标设置已保存');
        this.updateStats();
    },

    /**
     * 绑定导航事件
     */
    bindNavEvents() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                const tab = item.dataset.tab;
                this.switchTab(tab);
            });
        });
    },

    /**
     * 切换标签
     * @param {string} tab - 标签 ID
     */
    switchTab(tab) {
        // 更新导航状态
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.tab === tab);
        });

        // 切换页面
        document.querySelectorAll('.page').forEach(page => {
            page.classList.toggle('active', page.id === tab);
        });

        this.activeTab = tab;

        // 刷新页面内容
        this.refreshPage(tab);
    },

    /**
     * 刷新页面内容
     * @param {string} tab - 标签 ID
     */
    refreshPage(tab) {
        switch (tab) {
            case 'home':
                this.updateStats();
                break;
            case 'glucose':
                GlucoseModule.loadRecords();
                break;
            case 'food':
                FoodModule.loadRecords();
                break;
            case 'water':
                WaterModule.loadRecords();
                break;
            case 'medication':
                MedicationModule.loadRecords();
                break;
            case 'audio':
                AudioModule.loadRecords();
                break;
            case 'stats':
                StatsModule.render();
                break;
        }
    },

    /**
     * 绑定全局事件
     */
    bindGlobalEvents() {
        // 点击外部关闭下拉列表
        document.addEventListener('click', (e) => {
            const foodList = document.getElementById('foodList');
            const foodSearch = document.getElementById('foodSearch');
            
            if (foodList && foodSearch) {
                if (!foodList.contains(e.target) && !foodSearch.contains(e.target)) {
                    foodList.classList.remove('show');
                }
            }
        });

        // 欢迎模态框按钮
        document.getElementById('startBtn')?.addEventListener('click', () => {
            this.closeWelcomeModal();
        });
    },

    /**
     * 初始化模块
     */
    initModules() {
        GlucoseModule.init();
        FoodModule.init();
        WaterModule.init();
        MedicationModule.init();
        AudioModule.init();
        StatsModule.init();
    },

    /**
     * 更新统计数据
     */
    updateStats() {
        this.updateHomeStats();
    },

    /**
     * 更新首页统计
     */
    updateHomeStats() {
        const glucoseStats = GlucoseModule.getStats(1);
        const waterStats = WaterModule.getStats(1);
        const foodStats = FoodModule.getStats(1);

        // 更新今日数据
        const todayEl = document.getElementById('todayStats');
        if (todayEl) {
            todayEl.innerHTML = `
                <div class="stat-card">
                    <div class="stat-icon glucose-icon">📊</div>
                    <div class="stat-info">
                        <div class="stat-value">${glucoseStats.count}</div>
                        <div class="stat-label">今日测糖</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon water-icon">💧</div>
                    <div class="stat-info">
                        <div class="stat-value">${waterStats.total}ml</div>
                        <div class="stat-label">今日饮水</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon food-icon">🍎</div>
                    <div class="stat-info">
                        <div class="stat-value">${foodStats.count}</div>
                        <div class="stat-label">今日饮食</div>
                    </div>
                </div>
            `;
        }

        // 获取最近血糖值
        const records = Storage.getArray(Config.storage.glucoseRecords);
        if (records.length > 0) {
            records.sort((a, b) => new Date(b.time) - new Date(a.time));
            const latest = records[0];
            const level = Format.glucoseLevel(latest.value);
            
            const latestGlucoseEl = document.getElementById('latestGlucose');
            if (latestGlucoseEl) {
                latestGlucoseEl.innerHTML = `
                    <div class="glucose-display ${level.class}">
                        <div class="glucose-value">${Format.glucose(latest.value)}</div>
                        <div class="glucose-level">${level.label}</div>
                        <div class="glucose-time">${Format.relativeTime(latest.time)}</div>
                    </div>
                `;
            }
        }
    },

    /**
     * 显示提示消息
     * @param {string} message - 消息内容
     * @param {number} duration - 显示时间（毫秒）
     */
    toast(message, duration = Config.ui.toastDuration) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        
        document.body.appendChild(toast);

        // 动画显示
        setTimeout(() => toast.classList.add('show'), 10);

        // 自动隐藏
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },

    /**
     * 导出数据
     */
    exportData() {
        const data = {
            version: Config.app.version,
            exportTime: new Date().toISOString(),
            glucoseRecords: Storage.getArray(Config.storage.glucoseRecords),
            foodRecords: Storage.getArray(Config.storage.foodRecords),
            waterRecords: Storage.getArray(Config.storage.waterRecords),
            medicationRecords: Storage.getArray(Config.storage.medicationRecords)
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tangtang-export-${Format.date(new Date(), 'YYYYMMDD')}.json`;
        a.click();
        URL.revokeObjectURL(url);

        this.toast('数据导出成功');
    },

    /**
     * 导入数据
     * @param {File} file - JSON 文件
     */
    importData(file) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.glucoseRecords) Storage.set(Config.storage.glucoseRecords, data.glucoseRecords);
                if (data.foodRecords) Storage.set(Config.storage.foodRecords, data.foodRecords);
                if (data.waterRecords) Storage.set(Config.storage.waterRecords, data.waterRecords);
                if (data.medicationRecords) Storage.set(Config.storage.medicationRecords, data.medicationRecords);

                this.toast('数据导入成功');
                this.updateStats();
                this.refreshPage(this.activeTab);
            } catch (error) {
                console.error('导入数据失败:', error);
                this.toast('数据文件格式不正确');
            }
        };

        reader.readAsText(file);
    },

    /**
     * 清空所有数据
     */
    clearAllData() {
        if (!confirm('确定要清空所有数据吗？此操作不可恢复！')) return;
        
        Storage.clear();
        this.toast('所有数据已清空');
        this.updateStats();
        this.refreshPage(this.activeTab);
    }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}