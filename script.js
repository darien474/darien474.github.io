// script.js
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.uiverse-btn-1, .uiverse-btn-2, .uiverse-btn-3, .uiverse-btn-4, .uiverse-btn-5, .uiverse-btn-6, .uiverse-btn-7, .uiverse-btn-8, .uiverse-btn-9, .uiverse-btn-10');
    const cards = document.querySelectorAll('.glassmorphic-card, .neomorphic-card, .border-card, .minimal-card');
    const loaders = document.querySelectorAll('.loader, .loader-2, .loader-3, .loader-4, .uiverse-loader, .uiverse-loader-2, .uiverse-loader-3, .uiverse-loader-4');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const buttonClass = this.className;
            let cssCode = '';
            
            if (buttonClass.includes('uiverse-btn-1')) {
                cssCode = `.uiverse-btn-1 {
    padding: 15px 30px;
    border: none;
    border-radius: 50px;
    background: linear-gradient(145deg, #ff6b6b, #ff4757);
    color: white;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: all 0.3s;
}

.uiverse-btn-1:hover {
    transform: scale(1.05);
    box-shadow: 0 10px 25px rgba(255, 71, 87, 0.4);
}

.uiverse-btn-1::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
}

.uiverse-btn-1:hover::before {
    width: 300px;
    height: 300px;
}`;
            } else if (buttonClass.includes('uiverse-btn-2')) {
                cssCode = `.uiverse-btn-2 {
    padding: 15px 30px;
    border: 2px solid #4ecdc4;
    background: transparent;
    color: #4ecdc4;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: color 0.3s;
    z-index: 1;
}

.uiverse-btn-2::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: #4ecdc4;
    transition: left 0.3s;
    z-index: -1;
}

.uiverse-btn-2:hover {
    color: white;
}

.uiverse-btn-2:hover::before {
    left: 0;
}`;
            } else if (buttonClass.includes('uiverse-btn-3')) {
                cssCode = `.uiverse-btn-3 {
    padding: 15px 30px;
    border: none;
    border-radius: 10px;
    background: linear-gradient(45deg, #a8e6cf, #d4edf5);
    color: #2c3e50;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    animation: float 3s ease-in-out infinite;
}

@keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

.uiverse-btn-3:hover {
    animation: none;
    transform: scale(0.95);
    background: linear-gradient(45deg, #d4edf5, #a8e6cf);
}`;
            } else if (buttonClass.includes('uiverse-btn-4')) {
                cssCode = `.uiverse-btn-4 {
    padding: 15px 30px;
    border: none;
    border-radius: 8px;
    background: #2c3e50;
    color: #ecf0f1;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    position: relative;
    overflow: hidden;
}

.uiverse-btn-4::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    bottom: -50%;
    left: -50%;
    background: linear-gradient(to bottom, rgba(229, 172, 142, 0), rgba(255, 255, 255, 0.5) 50%, rgba(229, 172, 142, 0));
    transform: rotateZ(60deg) translate(-5em, 7.5em);
    animation: shine 3s infinite;
}

@keyframes shine {
    100% { transform: rotateZ(60deg) translate(1em, -9em); }
}`;
            } else if (buttonClass.includes('uiverse-btn-5')) {
                cssCode = `.uiverse-btn-5 {
    padding: 15px 30px;
    border: none;
    border-radius: 30px;
    background: #9b59b6;
    color: white;
    font-weight: 600;
    cursor: pointer;
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); box-shadow: 0 0 20px #9b59b6; }
}`;
            } else if (buttonClass.includes('uiverse-btn-6')) {
                cssCode = `.uiverse-btn-6 {
    padding: 15px 30px;
    border: none;
    border-radius: 5px;
    background: #f39c12;
    color: white;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    box-shadow: 0 0 10px #f39c12;
    animation: glow 1.5s ease-in-out infinite alternate;
}

@keyframes glow {
    from { box-shadow: 0 0 5px #f39c12, 0 0 10px #f39c12; }
    to { box-shadow: 0 0 15px #f39c12, 0 0 25px #f39c12; }
}`;
            } else if (buttonClass.includes('uiverse-btn-7')) {
                cssCode = `.uiverse-btn-7 {
    padding: 15px 30px;
    border: 2px solid #e74c3c;
    background: transparent;
    color: #e74c3c;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: color 0.4s;
    z-index: 1;
}

.uiverse-btn-7::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: #e74c3c;
    transition: left 0.4s;
    z-index: -1;
}

.uiverse-btn-7:hover {
    color: white;
}

.uiverse-btn-7:hover::before {
    left: 0;
}`;
            } else if (buttonClass.includes('uiverse-btn-8')) {
                cssCode = `.uiverse-btn-8 {
    padding: 15px 30px;
    border: none;
    border-radius: 20px;
    background: #3498db;
    color: white;
    font-weight: 600;
    cursor: pointer;
    animation: bounce 2s infinite;
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
}`;
            } else if (buttonClass.includes('uiverse-btn-9')) {
                cssCode = `.uiverse-btn-9 {
    padding: 15px 30px;
    border: none;
    border-radius: 25px;
    background: #1abc9c;
    color: white;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: all 0.3s;
}

.uiverse-btn-9::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 5px;
    height: 5px;
    background: rgba(255, 255, 255, 0.5);
    opacity: 0;
    border-radius: 100%;
    transform: scale(1, 1) translate(-50%);
    transform-origin: 50% 50%;
}

.uiverse-btn-9:hover::after {
    animation: ripple 1s ease-out;
}

@keyframes ripple {
    0% { transform: scale(0, 0); opacity: 0.5; }
    100% { transform: scale(20, 20); opacity: 0; }
}`;
            } else if (buttonClass.includes('uiverse-btn-10')) {
                cssCode = `.uiverse-btn-10 {
    padding: 15px 30px;
    border: none;
    border-radius: 5px;
    background: #34495e;
    color: white;
    font-weight: 600;
    cursor: pointer;
    transform-style: preserve-3d;
    transform: perspective(500px) rotateX(0deg);
    transition: all 0.3s;
}

.uiverse-btn-10:hover {
    transform: perspective(500px) rotateX(15deg);
    box-shadow: 0 -10px 20px rgba(0, 0, 0, 0.3);
}`;
            }
            
            copyToClipboard(cssCode);
            showNotification('Button CSS copied to clipboard!');
        });
    });
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const cardClass = this.className;
            let cssCode = '';
            
            if (cardClass.includes('glassmorphic-card')) {
                cssCode = `.glassmorphic-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 25px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: white;
}`;
            } else if (cardClass.includes('neomorphic-card')) {
                cssCode = `.neomorphic-card {
    background: #2d3748;
    border-radius: 20px;
    padding: 25px;
    box-shadow: 20px 20px 60px #1e2532, -20px -20px 60px #3c495e;
    color: white;
}`;
            } else if (cardClass.includes('border-card')) {
                cssCode = `.border-card {
    background: #1e293b;
    border-radius: 20px;
    padding: 25px;
    position: relative;
    border: 2px solid transparent;
    background-clip: padding-box;
    color: white;
}

.border-card::before {
    content: '';
    position: absolute;
    top: -2px;
    right: -2px;
    bottom: -2px;
    left: -2px;
    background: linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899);
    border-radius: 22px;
    z-index: -1;
}`;
            } else if (cardClass.includes('minimal-card')) {
                cssCode = `.minimal-card {
    background: #0f172a;
    border-radius: 20px;
    padding: 25px;
    border: 1px solid #334155;
    color: white;
}`;
            }
            
            copyToClipboard(cssCode);
            showNotification('Card CSS copied to clipboard!');
        });
    });
    
    loaders.forEach(loader => {
        loader.addEventListener('click', function(e) {
            e.preventDefault();
            const loaderClass = this.className;
            let cssCode = '';
            
            if (loaderClass.includes('loader') && !loaderClass.includes('uiverse-loader')) {
                if (loaderClass.includes('loader-2')) {
                    cssCode = `.loader-2 {
    width: 40px;
    height: 40px;
    border: 4px solid #f43f5e;
    border-bottom-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}`;
                } else if (loaderClass.includes('loader-3')) {
                    cssCode = `.loader-3 {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #8b5cf6, #ec4899);
    border-radius: 50%;
    animation: pulse 1.2s ease-in-out infinite;
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
}`;
                } else if (loaderClass.includes('loader-4')) {
                    cssCode = `.loader-4 {
    width: 40px;
    height: 40px;
    border: 3px solid transparent;
    border-top: 3px solid #10b981;
    border-right: 3px solid #10b981;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}`;
                } else {
                    cssCode = `.loader {
    width: 40px;
    height: 40px;
    border: 4px solid rgba(59, 130, 246, 0.3);
    border-top: 4px solid #3b82f6;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}`;
                }
            } else if (loaderClass.includes('uiverse-loader')) {
                if (loaderClass.includes('uiverse-loader-2')) {
                    cssCode = `.uiverse-loader-2 {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 4px dotted #f59e0b;
    animation: spin 2s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}`;
                } else if (loaderClass.includes('uiverse-loader-3')) {
                    cssCode = `.uiverse-loader-3 {
    width: 40px;
    height: 40px;
    background: #ef4444;
    border-radius: 50% 50% 0 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}`;
                } else if (loaderClass.includes('uiverse-loader-4')) {
                    cssCode = `.uiverse-loader-4 {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #06b6d4, #3b82f6);
    border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
    animation: morph 2s ease-in-out infinite;
}

@keyframes morph {
    0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
    50% { border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%; }
}`;
                } else {
                    cssCode = `.uiverse-loader {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6);
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}`;
                }
            }
            
            copyToClipboard(cssCode);
            showNotification('Loader CSS copied to clipboard!');
        });
    });
    
    function copyToClipboard(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }
    
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.backgroundColor = '#3b82f6';
        notification.style.color = 'white';
        notification.style.padding = '12px 24px';
        notification.style.borderRadius = '8px';
        notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
        notification.style.zIndex = '9999';
        notification.style.fontFamily = 'Segoe UI, sans-serif';
        notification.style.animation = 'fadeInOut 2s ease-in-out';
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateY(20px); }
            15% { opacity: 1; transform: translateY(0); }
            85% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-20px); }
        }
    `;
    document.head.appendChild(style);
});