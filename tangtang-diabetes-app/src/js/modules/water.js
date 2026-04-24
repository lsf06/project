/**
 * 糖糖控糖 APP - 饮水记录模块
 */

const WaterModule = {
    /**
     * 初始化饮水模块
     */
    init() {
        this.bindEvents();
        this.loadRecords();
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 添加饮水记录表单提交
        document.getElementById('waterForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addRecord();
        });

        // 快速添加按钮
        document.querySelectorAll('.quick-add-water').forEach(btn => {
            btn.addEventListener('click', () => {
                const amount = parseInt(btn.dataset.amount);
                this.quickAdd(amount);
            });
        });

        // 清空按钮
        document.getElementById('clearWaterForm')?.addEventListener('click', () => {
            this.clearForm();
        });
    },

    /**
     * 添加饮水记录
     */
    addRecord() {
        const amount = parseInt(document.getElementById('waterAmount').value);
        const time = document.getElementById('waterTime').value;
        const note = document.getElementById('waterNote').value.trim();

        if (!amount || amount <= 0) {
            App.toast('请输入有效的饮水量');
            return;
        }

        if (!time) {
            App.toast('请选择饮水时间');
            return;
        }

        const record = {
            id: Date.now().toString(),
            amount: amount,
            time: time,
            note: note,
            createdAt: new Date().toISOString()
        };

        Storage.addToArray(Config.storage.waterRecords, record);
        App.toast('饮水记录已保存');
        this.clearForm();
        this.loadRecords();
        App.updateStats();
    },

    /**
     * 快速添加饮水
     * @param {number} amount - 饮水量（ml）
     */
    quickAdd(amount) {
        const record = {
            id: Date.now().toString(),
            amount: amount,
            time: new Date().toISOString(),
            note: '',
            createdAt: new Date().toISOString()
        };

        Storage.addToArray(Config.storage.waterRecords, record);
        App.toast(`已添加 ${amount}ml 饮水`);
        this.loadRecords();
        App.updateStats();
    },

    /**
     * 加载饮水记录
     */
    loadRecords() {
        const records = Storage.getArray(Config.storage.waterRecords);
        const container = document.getElementById('waterRecordsList');
        
        if (!container) return;

        if (records.length === 0) {
            container.innerHTML = '<div class="empty-state">暂无饮水记录</div>';
            return;
        }

        // 按时间倒序排序
        records.sort((a, b) => new Date(b.time) - new Date(a.time));

        // 计算今日总饮水量
        const today = new Date().toDateString();
        const todayRecords = records.filter(r => new Date(r.time).toDateString() === today);
        const todayTotal = todayRecords.reduce((sum, r) => sum + r.amount, 0);

        container.innerHTML = `
            <div class="water-summary">
                <div class="water-progress">
                    <div class="water-progress-bar" style="width: ${Math.min(todayTotal / Config.dailyWaterGoal * 100, 100)}%"></div>
                </div>
                <div class="water-text">今日已饮 ${todayTotal}ml / ${Config.dailyWaterGoal}ml</div>
            </div>
        ` + records.map(record => `
            <div class="record-item">
                <div class="record-info">
                    <div class="record-amount">${record.amount}ml</div>
                </div>
                <div class="record-meta">
                    <div class="record-time">${Format.date(record.time, 'MM-DD HH:mm')}</div>
                    ${record.note ? `<div class="record-note">${record.note}</div>` : ''}
                </div>
                <button class="record-delete" onclick="WaterModule.deleteRecord('${record.id}')">×</button>
            </div>
        `).join('');
    },

    /**
     * 删除饮水记录
     * @param {string} id - 记录 ID
     */
    deleteRecord(id) {
        if (!confirm('确定要删除这条记录吗？')) return;
        
        Storage.remove(Config.storage.waterRecords);
        const records = Storage.getArray(Config.storage.waterRecords);
        const filtered = records.filter(r => r.id !== id);
        Storage.set(Config.storage.waterRecords, filtered);
        
        this.loadRecords();
        App.updateStats();
        App.toast('记录已删除');
    },

    /**
     * 清空表单
     */
    clearForm() {
        document.getElementById('waterForm').reset();
    },

    /**
     * 获取统计数据
     * @param {number} days - 天数
     * @returns {object} 统计数据
     */
    getStats(days = 7) {
        const records = Storage.getArray(Config.storage.waterRecords);
        const now = new Date();
        const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

        const filtered = records.filter(r => new Date(r.time) >= cutoff);

        if (filtered.length === 0) {
            return {
                count: 0,
                total: 0,
                avg: 0,
                rate: 0
            };
        }

        const total = filtered.reduce((sum, r) => sum + r.amount, 0);
        const avg = total / filtered.length;
        const expectedTotal = days * Config.dailyWaterGoal;
        const rate = total / expectedTotal;

        return {
            count: filtered.length,
            total: total,
            avg: avg,
            rate: rate
        };
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WaterModule;
}