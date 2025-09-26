// 深色/浅色主题切换功能
(function() {
    'use strict';

    // 主题配置
    const themeConfig = {
        light: {
            '--bg-primary': '#ffffff',
            '--bg-secondary': '#f8f9fa',
            '--bg-tertiary': '#e9ecef',
            '--text-primary': '#333333',
            '--text-secondary': '#666666',
            '--text-tertiary': '#999999',
            '--border-color': '#e0e0e0',
            '--shadow-color': 'rgba(0, 0, 0, 0.1)',
            '--card-bg': '#ffffff',
            '--card-shadow': '0 4px 6px rgba(0, 0, 0, 0.1)',
            '--hover-bg': '#f8f9fa',
            '--accent-color': '#007bff',
            '--accent-hover': '#0056b3'
        },
        dark: {
            '--bg-primary': '#0f0f0f',
            '--bg-secondary': '#1a1a1a',
            '--bg-tertiary': '#252525',
            '--text-primary': '#ffffff',
            '--text-secondary': '#e0e0e0',
            '--text-tertiary': '#b0b0b0',
            '--border-color': '#333333',
            '--shadow-color': 'rgba(0, 0, 0, 0.4)',
            '--card-bg': '#1e1e1e',
            '--card-shadow': '0 4px 12px rgba(0, 0, 0, 0.4)',
            '--hover-bg': '#2a2a2a',
            '--accent-color': '#64b5f6',
            '--accent-hover': '#42a5f5'
        }
    };

    // 主题管理器
    class ThemeManager {
        constructor() {
            this.currentTheme = this.getStoredTheme() || this.getSystemTheme();
            this.init();
        }

        init() {
            this.applyTheme(this.currentTheme);
            this.createThemeToggle();
            this.watchSystemTheme();
        }

        // 获取系统主题
        getSystemTheme() {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }

        // 获取存储的主题
        getStoredTheme() {
            return localStorage.getItem('theme');
        }

        // 保存主题
        saveTheme(theme) {
            localStorage.setItem('theme', theme);
        }

        // 应用主题
        applyTheme(theme) {
            const root = document.documentElement;
            const themeColors = themeConfig[theme];
            
            if (themeColors) {
                Object.keys(themeColors).forEach(key => {
                    root.style.setProperty(key, themeColors[key]);
                });
                
                this.currentTheme = theme;
                this.saveTheme(theme);
                this.updateToggleButton(theme);
                
                // 添加主题切换动画类
                document.body.classList.add('theme-transitioning');
                setTimeout(() => {
                    document.body.classList.remove('theme-transitioning');
                }, 300);
            }
        }

        // 切换主题
        toggleTheme() {
            const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
            this.applyTheme(newTheme);
        }

        // 创建主题切换按钮
        createThemeToggle() {
            const toggle = document.createElement('div');
            toggle.className = 'theme-toggle';
            toggle.innerHTML = this.getThemeIcon(this.currentTheme);
            toggle.addEventListener('click', () => this.toggleTheme());
            document.body.appendChild(toggle);
            
            // 添加按钮样式
            this.addToggleStyles();
        }

        // 获取主题图标
        getThemeIcon(theme) {
            return theme === 'light' 
                ? `<svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                   </svg>`
                : `<svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
                   </svg>`;
        }

        // 更新切换按钮
        updateToggleButton(theme) {
            const toggle = document.querySelector('.theme-toggle');
            if (toggle) {
                toggle.innerHTML = this.getThemeIcon(theme);
            }
        }

        // 监听系统主题变化
        watchSystemTheme() {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addEventListener('change', (e) => {
                if (!this.getStoredTheme()) {
                    this.applyTheme(e.matches ? 'dark' : 'light');
                }
            });
        }

        // 添加切换按钮样式
    addToggleStyles() {
        const style = document.createElement('style');
        style.textContent = `
                /* 主题切换按钮样式 */
                .theme-toggle {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 1000;
                    background-color: var(--card-bg);
                    border: 2px solid var(--border-color);
                    border-radius: 50%;
                    width: 50px;
                    height: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    box-shadow: var(--card-shadow);
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                }

                .theme-toggle:hover {
                    transform: scale(1.1) rotate(180deg);
                    box-shadow: 0 6px 12px var(--shadow-color);
                    border-color: var(--accent-color);
                }

                .theme-toggle svg {
                    width: 24px;
                    height: 24px;
                    color: var(--text-primary);
                    transition: all 0.3s ease;
                }

                /* 主题过渡动画 */
                .theme-transitioning * {
                    transition: background-color 0.3s ease, 
                                color 0.3s ease, 
                                border-color 0.3s ease,
                                box-shadow 0.3s ease !important;
                }

                /* 深色模式下的特殊样式 */
                [data-theme="dark"] .theme-toggle {
                    background: linear-gradient(135deg, var(--card-bg) 0%, var(--bg-tertiary) 100%);
                    box-shadow: 0 4px 15px rgba(100, 181, 246, 0.2);
                }

                [data-theme="dark"] .theme-toggle:hover {
                    box-shadow: 0 6px 20px rgba(100, 181, 246, 0.3);
                }

                /* 移动端适配 */
                @media (max-width: 768px) {
                    .theme-toggle {
                        top: 15px;
                        right: 15px;
                        width: 45px;
                        height: 45px;
                    }

                    .theme-toggle svg {
                        width: 20px;
                        height: 20px;
                    }
                }
            `;
        document.head.appendChild(style);
    }
    }

    // 添加基础主题样式
    function addBaseThemeStyles() {
        const style = document.createElement('style');
        style.textContent = `
            /* 基础主题样式 */
            body {
                background-color: var(--bg-primary);
                color: var(--text-primary);
                transition: background-color 0.3s ease, color 0.3s ease;
            }

            .navbar {
                background-color: var(--bg-primary);
                border-bottom: 1px solid var(--border-color);
            }

            .nav-links a {
                color: var(--text-primary);
            }

            .nav-links a:hover {
                color: var(--accent-color);
            }

            .hero {
                background-color: var(--bg-secondary);
            }

            .about {
                background-color: var(--bg-primary);
            }

            .skills {
                background-color: var(--bg-secondary);
            }

            .skill-card {
                background-color: var(--card-bg);
                box-shadow: var(--card-shadow);
                border: 1px solid var(--border-color);
            }

            .skill-card:hover {
                background-color: var(--hover-bg);
            }

            .projects {
                background-color: var(--bg-primary);
            }

            .project-card {
                background-color: var(--card-bg);
                box-shadow: var(--card-shadow);
                border: 1px solid var(--border-color);
            }

            .project-card:hover {
                background-color: var(--hover-bg);
            }

            .contact {
                background-color: var(--bg-secondary);
            }

            .contact-form {
                background-color: var(--card-bg);
                box-shadow: var(--card-shadow);
            }

            .form-group input,
            .form-group textarea {
                background-color: var(--bg-primary);
                color: var(--text-primary);
                border: 1px solid var(--border-color);
            }

            .form-group input:focus,
            .form-group textarea:focus {
                border-color: var(--accent-color);
                box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
            }

            .btn-primary {
                background-color: var(--accent-color);
                border-color: var(--accent-color);
            }

            .btn-primary:hover {
                background-color: var(--accent-hover);
                border-color: var(--accent-hover);
            }

            .btn-secondary {
                background-color: transparent;
                color: var(--accent-color);
                border: 2px solid var(--accent-color);
            }

            .btn-secondary:hover {
                background-color: var(--accent-color);
                color: white;
            }

            .footer {
                background-color: var(--bg-tertiary);
                color: var(--text-secondary);
            }

            /* 时间线样式 */
            .timeline-item {
                background-color: var(--card-bg);
                border: 1px solid var(--border-color);
            }

            .timeline-item::before {
                background-color: var(--accent-color);
            }

            /* 成就卡片 */
            .achievement-item {
                background-color: var(--card-bg);
                border: 1px solid var(--border-color);
            }

            .achievement-item:hover {
                background-color: var(--hover-bg);
            }

            /* 统计数字 */
            .stat-item {
                background-color: var(--card-bg);
                border: 1px solid var(--border-color);
            }

            /* 联系信息卡片 */
            .contact-info {
                background-color: var(--card-bg);
                border: 1px solid var(--border-color);
            }

            /* 社交媒体链接 */
            .social-links-vertical a {
                background-color: var(--bg-tertiary);
                color: var(--text-primary);
                border: 1px solid var(--border-color);
            }

            .social-links-vertical a:hover {
                background-color: var(--accent-color);
                color: white;
            }

            /* 深色模式下的特殊样式优化 */
            [data-theme="dark"] .skill-card {
                background: linear-gradient(135deg, var(--card-bg) 0%, var(--bg-tertiary) 100%);
                border: 1px solid rgba(100, 181, 246, 0.2);
            }

            [data-theme="dark"] .skill-card:hover {
                border-color: rgba(100, 181, 246, 0.4);
                box-shadow: 0 6px 20px rgba(100, 181, 246, 0.15);
            }

            [data-theme="dark"] .timeline-item {
                background: linear-gradient(135deg, var(--card-bg) 0%, var(--bg-tertiary) 100%);
                border-left: 3px solid var(--accent-color);
            }

            [data-theme="dark"] .achievement-item {
                background: linear-gradient(135deg, var(--card-bg) 0%, var(--bg-tertiary) 100%);
                border: 1px solid rgba(100, 181, 246, 0.2);
            }

            [data-theme="dark"] .achievement-item:hover {
                border-color: rgba(100, 181, 246, 0.4);
                transform: translateY(-2px);
            }

            [data-theme="dark"] .stat-item {
                background: linear-gradient(135deg, var(--card-bg) 0%, var(--bg-tertiary) 100%);
                border: 1px solid rgba(100, 181, 246, 0.2);
            }

            [data-theme="dark"] .project-card {
                background: linear-gradient(135deg, var(--card-bg) 0%, var(--bg-tertiary) 100%);
                border: 1px solid rgba(100, 181, 246, 0.2);
            }

            [data-theme="dark"] .project-card:hover {
                border-color: rgba(100, 181, 246, 0.4);
                box-shadow: 0 6px 20px rgba(100, 181, 246, 0.15);
            }

            [data-theme="dark"] .form-group input,
            [data-theme="dark"] .form-group textarea {
                background-color: var(--card-bg);
                border: 2px solid var(--border-color);
            }

            [data-theme="dark"] .form-group input:focus,
            [data-theme="dark"] .form-group textarea:focus {
                border-color: var(--accent-color);
                box-shadow: 0 0 0 3px rgba(100, 181, 246, 0.3);
            }

            [data-theme="dark"] .section-title,
            [data-theme="dark"] .section-subtitle {
                color: var(--text-primary);
                text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
            }

            [data-theme="dark"] .hero-title {
                color: var(--text-primary);
                text-shadow: 0 2px 8px rgba(100, 181, 246, 0.3);
            }

            [data-theme="dark"] .hero-subtitle {
                color: var(--accent-color);
                text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
            }
        `;
        document.head.appendChild(style);
    }

    // 初始化主题功能
    function initTheme() {
        addBaseThemeStyles();
        new ThemeManager();
    }

    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme);
    } else {
        initTheme();
    }

})();