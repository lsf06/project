/**
 * 糖糖控糖 APP - 食物数据库
 * 常见食物的含糖量数据（每 100g）
 */

const FoodDB = {
    /**
     * 食物数据
     */
    foods: [
        // 蔬菜类（低糖）
        { name: '黄瓜', sugar: 1.6, category: '蔬菜' },
        { name: '西红柿', sugar: 2.6, category: '蔬菜' },
        { name: '生菜', sugar: 2.1, category: '蔬菜' },
        { name: '菠菜', sugar: 2.8, category: '蔬菜' },
        { name: '白菜', sugar: 2.1, category: '蔬菜' },
        { name: '油菜', sugar: 1.4, category: '蔬菜' },
        { name: '芹菜', sugar: 2.2, category: '蔬菜' },
        { name: '韭菜', sugar: 2.1, category: '蔬菜' },
        { name: '西兰花', sugar: 1.7, category: '蔬菜' },
        { name: '菜花', sugar: 4.1, category: '蔬菜' },
        { name: '茄子', sugar: 2.5, category: '蔬菜' },
        { name: '青椒', sugar: 3.1, category: '蔬菜' },
        { name: '冬瓜', sugar: 1.9, category: '蔬菜' },
        { name: '南瓜', sugar: 3.6, category: '蔬菜' },
        { name: '苦瓜', sugar: 2.5, category: '蔬菜' },
        { name: '豆芽', sugar: 1.7, category: '蔬菜' },
        { name: '洋葱', sugar: 4.5, category: '蔬菜' },
        { name: '胡萝卜', sugar: 5.0, category: '蔬菜' },
        { name: '白萝卜', sugar: 4.0, category: '蔬菜' },

        // 菌菇类
        { name: '香菇', sugar: 2.0, category: '菌菇' },
        { name: '金针菇', sugar: 2.4, category: '菌菇' },
        { name: '木耳', sugar: 3.0, category: '菌菇' },
        { name: '平菇', sugar: 2.7, category: '菌菇' },

        // 水果类 - 低糖
        { name: '草莓', sugar: 4.0, category: '水果' },
        { name: '樱桃', sugar: 5.0, category: '水果' },
        { name: '柚子', sugar: 4.1, category: '水果' },
        { name: '柠檬', sugar: 2.5, category: '水果' },
        { name: '猕猴桃', sugar: 5.0, category: '水果' },
        { name: '蓝莓', sugar: 5.0, category: '水果' },
        { name: '苹果', sugar: 6.0, category: '水果' },
        { name: '梨', sugar: 6.0, category: '水果' },
        { name: '橙子', sugar: 6.0, category: '水果' },
        { name: '桃子', sugar: 5.0, category: '水果' },
        { name: '李子', sugar: 5.0, category: '水果' },
        { name: '西瓜', sugar: 3.0, category: '水果' },
        { name: '哈密瓜', sugar: 5.0, category: '水果' },

        // 水果类 - 中糖
        { name: '葡萄', sugar: 10.0, category: '水果' },
        { name: '香蕉', sugar: 11.0, category: '水果' },
        { name: '芒果', sugar: 8.0, category: '水果' },
        { name: '菠萝', sugar: 8.0, category: '水果' },
        { name: '荔枝', sugar: 8.0, category: '水果' },
        { name: '龙眼', sugar: 8.0, category: '水果' },
        { name: '石榴', sugar: 8.0, category: '水果' },
        { name: '柿子', sugar: 11.0, category: '水果' },
        { name: '鲜枣', sugar: 12.0, category: '水果' },

        // 水果类 - 高糖
        { name: '红枣', sugar: 28.0, category: '水果' },
        { name: '葡萄干', sugar: 59.0, category: '水果' },
        { name: '桂圆干', sugar: 60.0, category: '水果' },

        // 主食类
        { name: '米饭', sugar: 0.4, category: '主食' },
        { name: '馒头', sugar: 2.0, category: '主食' },
        { name: '面条', sugar: 2.0, category: '主食' },
        { name: '面包', sugar: 8.0, category: '主食' },
        { name: '燕麦', sugar: 4.0, category: '主食' },
        { name: '玉米', sugar: 4.0, category: '主食' },
        { name: '红薯', sugar: 2.0, category: '主食' },
        { name: '土豆', sugar: 1.7, category: '主食' },
        { name: '山药', sugar: 6.0, category: '主食' },

        // 豆制品
        { name: '豆腐', sugar: 1.5, category: '豆制品' },
        { name: '豆浆', sugar: 1.0, category: '豆制品' },
        { name: '豆干', sugar: 2.0, category: '豆制品' },

        // 奶制品
        { name: '牛奶', sugar: 3.4, category: '奶制品' },
        { name: '酸奶', sugar: 3.0, category: '奶制品' },
        { name: '奶酪', sugar: 3.5, category: '奶制品' },

        // 坚果类
        { name: '核桃', sugar: 2.0, category: '坚果' },
        { name: '杏仁', sugar: 2.0, category: '坚果' },
        { name: '腰果', sugar: 5.0, category: '坚果' },
        { name: '花生', sugar: 2.0, category: '坚果' },

        // 饮料类
        { name: '白开水', sugar: 0, category: '饮料' },
        { name: '茶', sugar: 0, category: '饮料' },
        { name: '咖啡', sugar: 0, category: '饮料' },
        { name: '矿泉水', sugar: 0, category: '饮料' },
        { name: '可乐', sugar: 10.0, category: '饮料' },
        { name: '果汁', sugar: 10.0, category: '饮料' },
        { name: '奶茶', sugar: 8.0, category: '饮料' },

        // 零食类
        { name: '饼干', sugar: 20.0, category: '零食' },
        { name: '蛋糕', sugar: 25.0, category: '零食' },
        { name: '巧克力', sugar: 25.0, category: '零食' },
        { name: '冰淇淋', sugar: 20.0, category: '零食' },
        { name: '薯片', sugar: 1.0, category: '零食' }
    ],

    /**
     * 获取所有食物
     * @returns {Array} 食物列表
     */
    getAll() {
        return this.foods;
    },

    /**
     * 按类别获取食物
     * @param {string} category - 类别
     * @returns {Array} 食物列表
     */
    getByCategory(category) {
        return this.foods.filter(f => f.category === category);
    },

    /**
     * 搜索食物
     * @param {string} keyword - 关键词
     * @returns {Array} 食物列表
     */
    search(keyword) {
        const lowerKeyword = keyword.toLowerCase();
        return this.foods.filter(f => 
            f.name.toLowerCase().includes(lowerKeyword)
        ).slice(0, 10); // 最多返回 10 条
    },

    /**
     * 根据名称获取食物
     * @param {string} name - 食物名称
     * @returns {object|null} 食物信息
     */
    getByName(name) {
        const food = this.foods.find(f => f.name === name);
        return food || null;
    },

    /**
     * 获取低糖食物
     * @returns {Array} 食物列表
     */
    getLowSugarFoods() {
        return this.foods.filter(f => f.sugar <= 5);
    },

    /**
     * 获取所有类别
     * @returns {Array} 类别列表
     */
    getCategories() {
        const categories = [...new Set(this.foods.map(f => f.category))];
        return categories;
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FoodDB;
}