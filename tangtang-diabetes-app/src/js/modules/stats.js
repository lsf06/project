/**
 * 糖糖控糖 APP - 统计模块
 */

const StatsModule = {
    /**
     * 当前显示天数
     */
    currentDays: 7,

    /**
     * 初始化统计模块
     */
    init() {
        this.bindEvents();
        this.render();
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 统计周期切换
        document.querySelectorAll('.stats-period-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const days = parseInt(btn.dataset.days);
                this.setPeriod(days);
            });
        });
    },

    /**
     * 设置统计周期
     * @param {number} days - 天数
     */
    setPeriod(days) {
        this.currentDays = days;
        
        // 更新按钮状态
        document.querySelectorAll('.stats-period-btn').forEach(btn => {
            btn.classList.toggle('active', parseInt(btn.dataset.days) === days);
        });

        // 重新渲染
        this.render();
    },

    /**
     * 渲染统计
     */
    render() {
        this.renderGlucoseStats();
        this.renderWaterStats();
        this.renderFoodStats();
        this.renderChart();
    },

    /**
     * 渲染血糖统计
     */
    renderGlucoseStats() {
        const stats = GlucoseModule.getStats(this.currentDays);
        
        const elements = {
            count: document.getElementById('glucoseStatsCount'),
            avg: document.getElementById('glucoseStatsAvg'),
            min: document.getElementById('glucoseStatsMin'),
            max: document.getElementById('glucoseStatsMax'),
            normalRate: document.getElementById('glucoseStatsNormalRate')
        };

        if (elements.count) elements.count.textContent = stats.count;
        if (elements.avg) elements.avg.textContent = Format.number(stats.avg);
        if (elements.min) elements.min.textContent = Format.number(stats.min);
        if (elements.max) elements.max.textContent = Format.number(stats.max);
        if (elements.normalRate) elements.normalRate.textContent = Format.percentage(stats.normalRate);
    },

    /**
     * 渲染饮水统计
     */
    renderWaterStats() {
        const stats = WaterModule.getStats(this.currentDays);
        
        const elements = {
            total: document.getElementById('waterStatsTotal'),
            avg: document.getElementById('waterStatsAvg'),
            rate: document.getElementById('waterStatsRate')
        };

        if (elements.total) elements.total.textContent = stats.total;
        if (elements.avg) elements.avg.textContent = Format.number(stats.avg);
        if (elements.rate) elements.rate.textContent = Format.percentage(stats.rate);
    },

    /**
     * 渲染食物统计
     */
    renderFoodStats() {
        const stats = FoodModule.getStats(this.currentDays);
        
        const elements = {
            count: document.getElementById('foodStatsCount'),
            totalSugar: document.getElementById('foodStatsTotalSugar'),
            avgSugar: document.getElementById('foodStatsAvgSugar')
        };

        if (elements.count) elements.count.textContent = stats.count;
        if (elements.totalSugar) elements.totalSugar.textContent = Format.number(stats.totalSugar);
        if (elements.avgSugar) elements.avgSugar.textContent = Format.number(stats.avgSugar);
    },

    /**
     * 渲染图表
     */
    renderChart() {
        const canvas = document.getElementById('glucoseChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const data = GlucoseModule.getChartData(this.currentDays);

        // 清空画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (data.length === 0) {
            ctx.fillStyle = '#6b7280';
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('暂无数据', canvas.width / 2, canvas.height / 2);
            return;
        }

        // 计算坐标
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;

        const values = data.map(d => d.value);
        const min = Math.min(...values, 3.9);
        const max = Math.max(...values, 10.0);
        const range = max - min || 1;

        // 绘制网格
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 1;

        // 水平网格线
        const gridLines = 5;
        for (let i = 0; i <= gridLines; i++) {
            const y = padding + (chartHeight / gridLines) * i;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(canvas.width - padding, y);
            ctx.stroke();

            // 标签
            const value = max - (range / gridLines) * i;
            ctx.fillStyle = '#6b7280';
            ctx.font = '12px sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(value.toFixed(1), padding - 5, y + 4);
        }

        // 绘制目标范围（3.9-10.0）
        const targetMinY = padding + chartHeight * (1 - (3.9 - min) / range);
        const targetMaxY = padding + chartHeight * (1 - (10.0 - min) / range);
        
        ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
        ctx.fillRect(padding, targetMaxY, chartWidth, targetMinY - targetMaxY);

        // 绘制折线
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.beginPath();

        data.forEach((point, index) => {
            const x = padding + (chartWidth / (data.length - 1 || 1)) * index;
            const y = padding + chartHeight * (1 - (point.value - min) / range);

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // 绘制数据点
        data.forEach((point, index) => {
            const x = padding + (chartWidth / (data.length - 1 || 1)) * index;
            const y = padding + chartHeight * (1 - (point.value - min) / range);

            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#10b981';
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();

            // 显示数值
            ctx.fillStyle = '#1f2937';
            ctx.font = '11px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(point.value.toFixed(1), x, y - 8);
        });

        // 绘制 X 轴标签
        ctx.fillStyle = '#6b7280';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'center';

        const labelInterval = Math.ceil(data.length / 7); // 最多显示 7 个标签
        data.forEach((point, index) => {
            if (index % labelInterval === 0 || index === data.length - 1) {
                const x = padding + (chartWidth / (data.length - 1 || 1)) * index;
                ctx.fillText(point.time, x, canvas.height - 15);
            }
        });
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StatsModule;
}