/**
 * 糖糖控糖 APP - 用药记录模块
 */

const MedicationModule = {
    /**
     * 初始化用药模块
     */
    init() {
        this.bindEvents();
        this.loadRecords();
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 添加用药记录表单提交
        document.getElementById('medicationForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addRecord();
        });

        // 清空按钮
        document.getElementById('clearMedicationForm')?.addEventListener('click', () => {
            this.clearForm();
        });
    },

    /**
     * 添加用药记录
     */
    addRecord() {
        const name = document.getElementById('medicationName').value.trim();
        const dosage = document.getElementById('medicationDosage').value.trim();
        const time = document.getElementById('medicationTime').value;
        const note = document.getElementById('medicationNote').value.trim();

        if (!name) {
            App.toast('请输入药品名称');
            return;
        }

        if (!time) {
            App.toast('请选择服药时间');
            return;
        }

        const record = {
            id: Date.now().toString(),
            name: name,
            dosage: dosage,
            time: time,
            note: note,
            createdAt: new Date().toISOString()
        };

        Storage.addToArray(Config.storage.medicationRecords, record);
        App.toast('用药记录已保存');
        this.clearForm();
        this.loadRecords();
        App.updateStats();
    },

    /**
     * 加载用药记录
     */
    loadRecords() {
        const records = Storage.getArray(Config.storage.medicationRecords);
        const container = document.getElementById('medicationRecordsList');
        
        if (!container) return;

        if (records.length === 0) {
            container.innerHTML = '<div class="empty-state">暂无用药记录</div>';
            return;
        }

        // 按时间倒序排序
        records.sort((a, b) => new Date(b.time) - new Date(a.time));

        container.innerHTML = records.map(record => `
            <div class="record-item">
                <div class="record-info">
                    <div class="record-name">${record.name}</div>
                    ${record.dosage ? `<div class="record-dosage">${record.dosage}</div>` : ''}
                </div>
                <div class="record-meta">
                    <div class="record-time">${Format.date(record.time, 'MM-DD HH:mm')}</div>
                    ${record.note ? `<div class="record-note">${record.note}</div>` : ''}
                </div>
                <button class="record-delete" onclick="MedicationModule.deleteRecord('${record.id}')">×</button>
            </div>
        `).join('');
    },

    /**
     * 删除用药记录
     * @param {string} id - 记录 ID
     */
    deleteRecord(id) {
        if (!confirm('确定要删除这条记录吗？')) return;
        
        Storage.remove(Config.storage.medicationRecords);
        const records = Storage.getArray(Config.storage.medicationRecords);
        const filtered = records.filter(r => r.id !== id);
        Storage.set(Config.storage.medicationRecords, filtered);
        
        this.loadRecords();
        App.updateStats();
        App.toast('记录已删除');
    },

    /**
     * 清空表单
     */
    clearForm() {
        document.getElementById('medicationForm').reset();
    },

    /**
     * 获取统计数据
     * @param {number} days - 天数
     * @returns {object} 统计数据
     */
    getStats(days = 7) {
        const records = Storage.getArray(Config.storage.medicationRecords);
        const now = new Date();
        const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

        const filtered = records.filter(r => new Date(r.time) >= cutoff);

        return {
            count: filtered.length
        };
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MedicationModule;
}