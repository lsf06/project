/**
 * 糖糖控糖 APP - 格式化工具
 * 提供日期、数字等格式化功能
 */

const Format = {
    /**
     * 格式化日期
     * @param {Date|string|number} date - 日期
     * @param {string} format - 格式字符串
     * @returns {string} 格式化后的日期
     */
    date(date, format = 'YYYY-MM-DD HH:mm') {
        const d = new Date(date);
        if (isNaN(d.getTime())) return '';

        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        const seconds = String(d.getSeconds()).padStart(2, '0');

        return format
            .replace('YYYY', year)
            .replace('MM', month)
            .replace('DD', day)
            .replace('HH', hours)
            .replace('mm', minutes)
            .replace('ss', seconds);
    },

    /**
     * 格式化相对时间
     * @param {Date|string|number} date - 日期
     * @returns {string} 相对时间描述
     */
    relativeTime(date) {
        const now = new Date();
        const d = new Date(date);
        const diff = now - d;

        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (seconds < 60) {
            return '刚刚';
        } else if (minutes < 60) {
            return `${minutes} 分钟前`;
        } else if (hours < 24) {
            return `${hours} 小时前`;
        } else if (days < 7) {
            return `${days} 天前`;
        } else {
            return this.date(date, 'MM-DD');
        }
    },

    /**
     * 格式化血糖值
     * @param {number} value - 血糖值
     * @returns {string} 格式化后的血糖值
     */
    glucose(value) {
        if (value === null || value === undefined || isNaN(value)) return '--';
        return value.toFixed(1) + ' mmol/L';
    },

    /**
     * 获取血糖等级
     * @param {number} value - 血糖值
     * @returns {object} 等级信息
     */
    glucoseLevel(value) {
        if (value === null || value === undefined || isNaN(value)) {
            return { label: '--', class: 'unknown' };
        }

        if (value < 3.9) {
            return { label: '偏低', class: 'low' };
        } else if (value <= 10.0) {
            return { label: '正常', class: 'normal' };
        } else if (value <= 13.9) {
            return { label: '偏高', class: 'high' };
        } else {
            return { label: '很高', class: 'very-high' };
        }
    },

    /**
     * 格式化数字
     * @param {number} value - 数值
     * @param {number} decimals - 小数位数
     * @returns {string} 格式化后的数字
     */
    number(value, decimals = 1) {
        if (value === null || value === undefined || isNaN(value)) return '--';
        return Number(value).toFixed(decimals);
    },

    /**
     * 格式化百分比
     * @param {number} value - 数值
     * @returns {string} 格式化后的百分比
     */
    percentage(value) {
        if (value === null || value === undefined || isNaN(value)) return '--';
        return Math.round(value * 100) + '%';
    },

    /**
     * 格式化重量（克转斤）
     * @param {number} grams - 克数
     * @returns {string} 格式化后的重量
     */
    weight(grams) {
        if (grams === null || grams === undefined || isNaN(grams)) return '--';
        if (grams >= 500) {
            return (grams / 500).toFixed(2) + ' 斤';
        }
        return grams + ' 克';
    },

    /**
     * 格式化时间（分钟转小时）
     * @param {number} minutes - 分钟数
     * @returns {string} 格式化后的时间
     */
    duration(minutes) {
        if (minutes === null || minutes === undefined || isNaN(minutes)) return '--';
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hours > 0) {
            return `${hours}小时${mins}分钟`;
        }
        return `${mins}分钟`;
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Format;
}