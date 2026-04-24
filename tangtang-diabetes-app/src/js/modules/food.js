/**
 * 糖糖控糖 APP - 食物记录模块
 */

const FoodModule = {
    /**
     * 初始化食物模块
     */
    init() {
        this.bindEvents();
        this.loadRecords();
        this.loadFoodDatabase();
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 添加食物记录表单提交
        document.getElementById('foodForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addRecord();
        });

        // 清空按钮
        document.getElementById('clearFoodForm')?.addEventListener('click', () => {
            this.clearForm();
        });

        // 搜索食物
        document.getElementById('foodSearch')?.addEventListener('input', (e) => {
            this.searchFood(e.target.value);
        });

        // 选择食物
        document.getElementById('foodList')?.addEventListener('click', (e) => {
            const item = e.target.closest('.food-item');
            if (item) {
                const name = item.dataset.name;
                const sugar = item.dataset.sugar;
                document.getElementById('foodName').value = name;
                document.getElementById('foodSugar').value = sugar;
                document.getElementById('foodList').classList.remove('show');
            }
        });
    },

    /**
     * 添加食物记录
     */
    addRecord() {
        const name = document.getElementById('foodName').value.trim();
        const sugar = parseFloat(document.getElementById('foodSugar').value);
        const weight = parseFloat(document.getElementById('foodWeight').value);
        const time = document.getElementById('foodTime').value;
        const note = document.getElementById('foodNote').value.trim();

        if (!name) {
            App.toast('请输入食物名称');
            return;
        }

        if (sugar === null || sugar < 0) {
            App.toast('请输入有效的含糖量');
            return;
        }

        if (!weight || weight <= 0) {
            App.toast('请输入有效的重量');
            return;
        }

        if (!time) {
            App.toast('请选择进食时间');
            return;
        }

        // 计算总含糖量
        const totalSugar = (sugar * weight / 100).toFixed(1);

        const record = {
            id: Date.now().toString(),
            name: name,
            sugar: sugar,
            weight: weight,
            totalSugar: totalSugar,
            time: time,
            note: note,
            createdAt: new Date().toISOString()
        };

        Storage.addToArray(Config.storage.foodRecords, record);
        App.toast('食物记录已保存');
        this.clearForm();
        this.loadRecords();
        App.updateStats();
    },

    /**
     * 加载食物记录
     */
    loadRecords() {
        const records = Storage.getArray(Config.storage.foodRecords);
        const container = document.getElementById('foodRecordsList');
        
        if (!container) return;

        if (records.length === 0) {
            container.innerHTML = '<div class="empty-state">暂无食物记录</div>';
            return;
        }

        // 按时间倒序排序
        records.sort((a, b) => new Date(b.time) - new Date(a.time));

        container.innerHTML = records.map(record => {
            const level = this.getSugarLevel(record.sugar);
            return `
                <div class="record-item ${level.class}">
                    <div class="record-info">
                        <div class="record-name">${record.name}</div>
                        <div class="record-detail">${record.weight}g · 含糖 ${record.totalSugar}g (${record.sugar}g/100g)</div>
                    </div>
                    <div class="record-meta">
                        <div class="record-time">${Format.date(record.time, 'MM-DD HH:mm')}</div>
                        ${record.note ? `<div class="record-note">${record.note}</div>` : ''}
                    </div>
                    <button class="record-delete" onclick="FoodModule.deleteRecord('${record.id}')">×</button>
                </div>
            `;
        }).join('');
    },

    /**
     * 删除食物记录
     * @param {string} id - 记录 ID
     */
    deleteRecord(id) {
        if (!confirm('确定要删除这条记录吗？')) return;
        
        Storage.remove(Config.storage.foodRecords);
        const records = Storage.getArray(Config.storage.foodRecords);
        const filtered = records.filter(r => r.id !== id);
        Storage.set(Config.storage.foodRecords, filtered);
        
        this.loadRecords();
        App.updateStats();
        App.toast('记录已删除');
    },

    /**
     * 清空表单
     */
    clearForm() {
        document.getElementById('foodForm').reset();
        document.getElementById('foodList').innerHTML = '';
    },

    /**
     * 获取含糖量等级
     * @param {number} sugar - 含糖量（每 100g）
     * @returns {object} 等级信息
     */
    getSugarLevel(sugar) {
        if (sugar <= 5) {
            return { label: '低糖', class: 'low' };
        } else if (sugar <= 15) {
            return { label: '中糖', class: 'medium' };
        } else {
            return { label: '高糖', class: 'high' };
        }
    },

    /**
     * 加载食物数据库
     */
    loadFoodDatabase() {
        const container = document.getElementById('foodList');
        if (!container) return;

        const foods = FoodDB.getAll();
        container.innerHTML = foods.map(food => `
            <div class="food-item" data-name="${food.name}" data-sugar="${food.sugar}">
                <div class="food-name">${food.name}</div>
                <div class="food-sugar">${food.sugar}g/100g · ${this.getSugarLevel(food.sugar).label}</div>
            </div>
        `).join('');
    },

    /**
     * 搜索食物
     * @param {string} keyword - 关键词
     */
    searchFood(keyword) {
        const container = document.getElementById('foodList');
        if (!container) return;

        if (!keyword) {
            container.innerHTML = '';
            return;
        }

        const foods = FoodDB.search(keyword);
        
        if (foods.length === 0) {
            container.innerHTML = '<div class="no-result">未找到匹配的食物</div>';
            return;
        }

        container.innerHTML = foods.map(food => `
            <div class="food-item" data-name="${food.name}" data-sugar="${food.sugar}">
                <div class="food-name">${food.name}</div>
                <div class="food-sugar">${food.sugar}g/100g · ${this.getSugarLevel(food.sugar).label}</div>
            </div>
        `).join('');

        container.classList.add('show');
    },

    /**
     * 获取统计数据
     * @param {number} days - 天数
     * @returns {object} 统计数据
     */
    getStats(days = 7) {
        const records = Storage.getArray(Config.storage.foodRecords);
        const now = new Date();
        const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

        const filtered = records.filter(r => new Date(r.time) >= cutoff);

        if (filtered.length === 0) {
            return {
                count: 0,
                totalSugar: 0,
                avgSugar: 0
            };
        }

        const totalSugar = filtered.reduce((sum, r) => sum + r.totalSugar, 0);
        return {
            count: filtered.length,
            totalSugar: totalSugar,
            avgSugar: totalSugar / filtered.length
        };
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FoodModule;
}