/**
 * 糖糖控糖 APP - 配置文件
 * 版本：v1.0.0
 */

const AppConfig = {
    // 应用信息
    app: {
        name: '糖糖控糖',
        version: '1.0.0',
        description: '糖尿病健康管理助手'
    },

    // 存储键名
    storage: {
        glucoseRecords: 'tangtang_glucose_records',
        foodRecords: 'tangtang_food_records',
        waterRecords: 'tangtang_water_records',
        medicationRecords: 'tangtang_medication_records',
        audioRecords: 'tangtang_audio_records',
        photos: 'tangtang_photos',
        settings: 'tangtang_settings',
        goal: 'tangtang_goal',
        streak: 'tangtang_streak',
        firstVisit: 'tangtang_first_visit'
    },

    // 血糖目标默认值
    defaultGoal: {
        min: 3.9,
        max: 10.0
    },

    // 血糖等级阈值
    glucoseLevels: {
        low: { max: 3.9, label: '偏低', class: 'low' },
        normal: { min: 3.9, max: 10.0, label: '正常', class: 'normal' },
        high: { min: 10.0, max: 13.9, label: '偏高', class: 'high' },
        veryHigh: { min: 13.9, label: '很高', class: 'very-high' }
    },

    // 食物糖类等级阈值（每 100g）
    foodSugarLevels: {
        low: { max: 5, label: '低糖', class: 'low' },
        medium: { min: 5, max: 15, label: '中糖', class: 'medium' },
        high: { min: 15, label: '高糖', class: 'high' }
    },

    // GI 值分类
    giLevels: {
        low: { max: 55, label: '低 GI' },
        medium: { min: 55, max: 70, label: '中 GI' },
        high: { min: 70, label: '高 GI' }
    },

    // 饮水推荐量（ml/天）
    dailyWaterGoal: 1500,

    // 时间配置
    time: {
        // 记录保留天数
        recordRetentionDays: 90,
        // 语音识别超时（毫秒）
        speechTimeout: 30000
    },

    // UI 配置
    ui: {
        // Toast 显示时间（毫秒）
        toastDuration: 3000,
        // 模态框动画时间（毫秒）
        modalAnimationDuration: 300
    },

    // 图表配置
    chart: {
        // 默认显示天数
        defaultDays: 7,
        // 可选显示天数
        periodOptions: [7, 30, 90],
        // 图表颜色
        colors: {
            line: '#10b981',
            fill: 'rgba(16, 185, 129, 0.1)',
            grid: '#e5e7eb',
            text: '#6b7280'
        }
    },

    // 语音配置
    speech: {
        // 语音识别语言
        lang: 'zh-CN',
        // 连续识别
        continuous: true,
        // 返回部分结果
        interimResults: true
    },

    // 相机配置
    camera: {
        // 图片质量 (0-1)
        quality: 0.8,
        // 最大图片宽度
        maxWidth: 1920
    }
};

// 导出配置（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppConfig;
}