/**
 * 糖糖控糖 APP - 本地存储工具
 * 封装 localStorage 操作，提供类型安全的存取方法
 */

const Storage = {
    /**
     * 从 localStorage 获取数据
     * @param {string} key - 存储键名
     * @returns {any} 存储的数据
     */
    get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Storage.get error for key "${key}":`, error);
            return null;
        }
    },

    /**
     * 向 localStorage 存储数据
     * @param {string} key - 存储键名
     * @param {any} value - 要存储的数据
     * @returns {boolean} 是否成功
     */
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Storage.set error for key "${key}":`, error);
            return false;
        }
    },

    /**
     * 从 localStorage 删除数据
     * @param {string} key - 存储键名
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error(`Storage.remove error for key "${key}":`, error);
        }
    },

    /**
     * 清空所有存储
     */
    clear() {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Storage.clear error:', error);
        }
    },

    /**
     * 获取数组类型数据
     * @param {string} key - 存储键名
     * @returns {Array} 数组数据
     */
    getArray(key) {
        const data = this.get(key);
        return Array.isArray(data) ? data : [];
    },

    /**
     * 向数组添加数据
     * @param {string} key - 存储键名
     * @param {any} item - 要添加的数据
     * @returns {boolean} 是否成功
     */
    addToArray(key, item) {
        const array = this.getArray(key);
        array.push(item);
        return this.set(key, array);
    },

    /**
     * 从数组中删除数据
     * @param {string} key - 存储键名
     * @param {function} predicate - 判断函数
     * @returns {boolean} 是否成功
     */
    removeFromArray(key, predicate) {
        const array = this.getArray(key);
        const index = array.findIndex(predicate);
        if (index !== -1) {
            array.splice(index, 1);
            return this.set(key, array);
        }
        return false;
    },

    /**
     * 更新数组中的数据
     * @param {string} key - 存储键名
     * @param {function} predicate - 判断函数
     * @param {function} updater - 更新函数
     * @returns {boolean} 是否成功
     */
    updateInArray(key, predicate, updater) {
        const array = this.getArray(key);
        const index = array.findIndex(predicate);
        if (index !== -1) {
            array[index] = updater(array[index]);
            return this.set(key, array);
        }
        return false;
    },

    /**
     * 获取所有存储键
     * @returns {Array} 键名数组
     */
    getAllKeys() {
        return Object.keys(localStorage);
    },

    /**
     * 获取存储大小（字节）
     * @returns {number} 存储大小
     */
    getStorageSize() {
        let size = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                size += localStorage[key].length + key.length;
            }
        }
        return size;
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Storage;
}