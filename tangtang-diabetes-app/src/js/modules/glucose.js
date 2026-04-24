/**
 * 糖糖控糖 APP - 血糖记录模块
 */

const GlucoseModule = {
    /**
     * 初始化血糖模块
     */
    init() {
        this.bindEvents();
        this.loadRecords();
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 添加血糖记录表单提交
        document.getElementById('glucoseForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addRecord();
        });

        // 清空按钮
        document.getElementById('clearGlucoseForm')?.addEventListener('click', () => {
            this.clearForm();
        });
    },

    /**
     * 添加血糖记录
     */
    addRecord() {
        const value = parseFloat(document.getElementById('glucoseValue').value);
        const time = document.getElementById('glucoseTime').value;
        const note = document.getElementById('glucoseNote').value.trim();

        if (!value || value <= 0) {
            App.toast('请输入有效的血糖值');
            return;
        }

        if (!time) {
            App.toast('请选择测量时间');
            return;
        }

        const record = {
            id: Date.now().toString(),
            value: value,
            time: time,
            note: note,
            createdAt: new Date().toISOString()
        };

        Storage.addToArray(Config.storage.glucoseRecords, record);
        App.toast('血糖记录已保存');
        this.clearForm();
        this.loadRecords();
        App.updateStats();
    },

    /**
     * 加载血糖记录
     */
    loadRecords() {
        const records = Storage.getArray(Config.storage.glucoseRecords);
        const container = document.getElementById('glucoseRecordsList');
        
        if (!container) return;

        if (records.length === 0) {
            container.innerHTML = '<div class="empty-state">暂无血糖记录</div>';
            return;
        }

        // 按时间倒序排序
        records.sort((a, b) => new Date(b.time) - new Date(a.time));

        container.innerHTML = records.map(record => {
            const level = Format.glucoseLevel(record.value);
            return `
                <div class="record-item ${level.class}">
                    <div class="record-info">
                        <div class="record-value">${Format.glucose(record.value)}</div>
                        <div class="record-level">${level.label}</div>
                    </div>
                    <div class="record-meta">
                        <div class="record-time">${Format.date(record.time, 'MM-DD HH:mm')}</div>
                        ${record.note ? `<div class="record-note">${record.note}</div>` : ''}
                    </div>
                    <button class="record-delete" onclick="GlucoseModule.deleteRecord('${record.id}')">×</button>
                </div>
            `;
        }).join('');
    },

    /**
     * 删除血糖记录
     * @param {string} id - 记录 ID
     */
    deleteRecord(id) {
        if (!confirm('确定要删除这条记录吗？')) return;
        
        Storage.remove(Config.storage.glucoseRecords);
        const records = Storage.getArray(Config.storage.glucoseRecords);
        const filtered = records.filter(r => r.id !== id);
        Storage.set(Config.storage.glucoseRecords, filtered);
        
        this.loadRecords();
        App.updateStats();
        App.toast('记录已删除');
    },

    /**
     * 清空表单
     */
    clearForm() {
        document.getElementById('glucoseForm').reset();
    },

    /**
     * 获取统计数据
     * @param {number} days - 天数
     * @returns {object} 统计数据
     */
    getStats(days = 7) {
        const records = Storage.getArray(Config.storage.glucoseRecords);
        const now = new Date();
        const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

        const filtered = records.filter(r => new Date(r.time) >= cutoff);

        if (filtered.length === 0) {
            return {
                count: 0,
                avg: 0,
                min: 0,
                max: 0,
                normalRate: 0
            };
        }

        const values = filtered.map(r => r.value);
        const sum = values.reduce((a, b) => a + b, 0);
        const avg = sum / values.length;
        const min = Math.min(...values);
        const max = Math.max(...values);
        const normalCount = values.filter(v => v >= 3.9 && v <= 10.0).length;
        const normalRate = normalCount / values.length;

        return {
            count: filtered.length,
            avg: avg,
            min: min,
            max: max,
            normalRate: normalRate
        };
    },

    /**
     * 获取图表数据
     * @param {number} days - 天数
     * @returns {Array} 图表数据
     */
    getChartData(days = 7) {
        const records = Storage.getArray(Config.storage.glucoseRecords);
        const now = new Date();
        const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

        const filtered = records
            .filter(r => new Date(r.time) >= cutoff)
            .sort((a, b) => new Date(a.time) - new Date(b.time));

        return filtered.map(r => ({
            time: Format.date(r.time, 'MM-DD HH:mm'),
            value: r.value,
            level: Format.glucoseLevel(r.value)
        }));
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GlucoseModule;
}