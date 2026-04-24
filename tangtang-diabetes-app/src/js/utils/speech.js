/**
 * 糖糖控糖 APP - 语音识别工具
 * 封装 Web Speech API，提供语音输入功能
 */

const Speech = {
    /**
     * 语音识别实例
     */
    recognition: null,

    /**
     * 是否支持语音识别
     */
    isSupported: function() {
        return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
    },

    /**
     * 初始化语音识别
     * @param {object} options - 配置选项
     * @returns {boolean} 是否成功初始化
     */
    init(options = {}) {
        if (!this.isSupported()) {
            console.warn('浏览器不支持语音识别');
            return false;
        }

        try {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();

            // 配置选项
            this.recognition.lang = options.lang || 'zh-CN';
            this.recognition.continuous = options.continuous !== false;
            this.recognition.interimResults = options.interimResults !== false;
            this.recognition.maxAlternatives = 1;

            return true;
        } catch (error) {
            console.error('语音识别初始化失败:', error);
            return false;
        }
    },

    /**
     * 开始识别
     * @param {object} callbacks - 回调函数
     * @param {function} callbacks.onResult - 识别结果回调
     * @param {function} callbacks.onEnd - 结束回调
     * @param {function} callbacks.onError - 错误回调
     */
    start(callbacks = {}) {
        if (!this.recognition) {
            if (!this.init()) {
                callbacks.onError?.('语音识别不可用');
                return;
            }
        }

        const { onResult, onEnd, onError } = callbacks;

        this.recognition.onresult = (event) => {
            const transcript = event.results[event.results.length - 1][0].transcript;
            onResult?.(transcript);
        };

        this.recognition.onerror = (event) => {
            console.error('语音识别错误:', event.error);
            onError?.(event.error);
        };

        this.recognition.onend = () => {
            onEnd?.();
        };

        try {
            this.recognition.start();
        } catch (error) {
            console.error('启动语音识别失败:', error);
        }
    },

    /**
     * 停止识别
     */
    stop() {
        if (this.recognition) {
            try {
                this.recognition.stop();
            } catch (error) {
                console.error('停止语音识别失败:', error);
            }
        }
    },

    /**
     * 检查是否正在识别
     * @returns {boolean} 是否正在识别
     */
    isRecognizing() {
        return this.recognition?.state === 'running';
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Speech;
}