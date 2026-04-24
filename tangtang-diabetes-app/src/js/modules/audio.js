/**
 * 糖糖控糖 APP - 语音记录模块
 */

const AudioModule = {
    /**
     * 初始化语音模块
     */
    init() {
        this.bindEvents();
        this.loadRecords();
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 语音输入按钮
        const voiceInputBtn = document.getElementById('voiceInput');
        if (voiceInputBtn) {
            voiceInputBtn.addEventListener('click', () => this.toggleVoiceInput());
        }

        // 相机按钮
        const cameraBtn = document.getElementById('cameraBtn');
        if (cameraBtn) {
            cameraBtn.addEventListener('click', () => this.takePhoto());
        }

        // 隐藏语音识别结果
        document.getElementById('voiceResult')?.addEventListener('click', () => {
            this.hideVoiceResult();
        });
    },

    /**
     * 切换语音输入
     */
    toggleVoiceInput() {
        if (!Speech.isSupported()) {
            App.toast('您的浏览器不支持语音识别');
            return;
        }

        if (Speech.isRecognizing()) {
            Speech.stop();
            this.hideVoiceResult();
        } else {
            this.startVoiceInput();
        }
    },

    /**
     * 开始语音输入
     */
    startVoiceInput() {
        const voiceResult = document.getElementById('voiceResult');
        const voiceInputBtn = document.getElementById('voiceInput');
        
        if (voiceResult) voiceResult.classList.add('show');
        if (voiceInputBtn) voiceInputBtn.classList.add('recording');

        Speech.start({
            onResult: (text) => {
                if (voiceResult) {
                    voiceResult.querySelector('.voice-text').textContent = text;
                }
            },
            onEnd: () => {
                if (voiceInputBtn) voiceInputBtn.classList.remove('recording');
            },
            onError: (error) => {
                console.error('语音识别错误:', error);
                App.toast('语音识别失败，请重试');
                if (voiceInputBtn) voiceInputBtn.classList.remove('recording');
                this.hideVoiceResult();
            }
        });
    },

    /**
     * 隐藏语音结果
     */
    hideVoiceResult() {
        const voiceResult = document.getElementById('voiceResult');
        const voiceInputBtn = document.getElementById('voiceInput');
        
        if (voiceResult) voiceResult.classList.remove('show');
        if (voiceInputBtn) voiceInputBtn.classList.remove('recording');
        
        Speech.stop();
    },

    /**
     * 拍照
     */
    takePhoto() {
        const video = document.getElementById('video');
        const canvas = document.getElementById('canvas');
        const photo = document.getElementById('photo');
        const captureBtn = document.getElementById('captureBtn');

        if (!captureBtn) return;

        // 显示相机
        document.getElementById('cameraModal').classList.add('show');

        // 获取摄像头
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => {
                video.srcObject = stream;
                video.play();
            })
            .catch(error => {
                console.error('获取摄像头失败:', error);
                App.toast('无法访问摄像头');
                document.getElementById('cameraModal').classList.remove('show');
            });

        // 拍照按钮点击
        captureBtn.addEventListener('click', () => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext('2d').drawImage(video, 0, 0);

            const dataUrl = canvas.toDataURL('image/jpeg');
            photo.src = dataUrl;

            // 停止摄像头
            const stream = video.srcObject;
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }

            document.getElementById('cameraModal').classList.remove('show');
            document.getElementById('cameraModal').classList.add('captured');

            // 保存照片记录
            this.savePhotoRecord(dataUrl);
        });
    },

    /**
     * 保存照片记录
     * @param {string} dataUrl - 图片数据
     */
    savePhotoRecord(dataUrl) {
        const record = {
            id: Date.now().toString(),
            dataUrl: dataUrl,
            createdAt: new Date().toISOString()
        };

        // 注意：localStorage 有大小限制，实际应用中应考虑使用 IndexedDB
        const photos = Storage.getArray(Config.storage.photos);
        photos.push(record);
        
        // 限制照片数量
        if (photos.length > 20) {
            photos.shift();
        }
        
        Storage.set(Config.storage.photos, photos);
        
        App.toast('照片已保存');
        this.loadRecords();
    },

    /**
     * 加载记录
     */
    loadRecords() {
        this.loadPhotoRecords();
    },

    /**
     * 加载照片记录
     */
    loadPhotoRecords() {
        const photos = Storage.getArray(Config.storage.photos);
        const container = document.getElementById('photoRecordsList');
        
        if (!container) return;

        if (photos.length === 0) {
            container.innerHTML = '<div class="empty-state">暂无照片记录</div>';
            return;
        }

        container.innerHTML = photos.map(photo => `
            <div class="photo-item">
                <img src="${photo.dataUrl}" alt="照片">
                <div class="photo-time">${Format.date(photo.createdAt, 'MM-DD HH:mm')}</div>
                <button class="photo-delete" onclick="AudioModule.deletePhoto('${photo.id}')">×</button>
            </div>
        `).join('');
    },

    /**
     * 删除照片
     * @param {string} id - 照片 ID
     */
    deletePhoto(id) {
        if (!confirm('确定要删除这张照片吗？')) return;
        
        Storage.remove(Config.storage.photos);
        const photos = Storage.getArray(Config.storage.photos);
        const filtered = photos.filter(p => p.id !== id);
        Storage.set(Config.storage.photos, filtered);
        
        this.loadPhotoRecords();
        App.toast('照片已删除');
    }
};

// 导出（用于模块系统）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioModule;
}