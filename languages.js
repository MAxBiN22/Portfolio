// 多语言配置
const translations = {
    zh: {
        // 导航栏
        nav_logo: '我的作品集',
        nav_home: '首页',
        nav_about: '关于我',
        nav_skills: '技能',
        nav_projects: '项目',
        nav_contact: '联系',
        
        // 主页部分
        hero_title: '你好，我是Python Developer',
        hero_subtitle: 'Python开发工程师',
        hero_description: '擅长消息中间件、实时数据处理、高可用架构设计。喜欢Rust、幸运星、孤独摇滚、摇曳露营。',
        btn_view_works: '查看我的作品',
        btn_contact_me: '联系我',
        
        // 关于我部分
        about_title: '关于我',
        about_text_1: '我是一名Python开发工程师，专注于消息中间件、实时数据处理和高可用架构设计。我拥有丰富的大型系统开发经验，擅长处理高并发、大数据量的技术挑战。',
        about_text_2: '我热爱学习新技术，并将其应用到实际项目中。在分布式系统、微服务架构、性能优化等方面有深入的理解和实践经验。',
        about_text_3: '在空闲时间，我喜欢参与开源项目，分享技术经验，并持续提升自己的技能。同时也是动漫爱好者，喜欢Rust、幸运星、孤独摇滚、摇曳露营等作品。',
        stat_projects: '完成项目',
        stat_articles: '技术文章',
        stat_experience: '开发经验',
        achievements_title: '个人成就',
        achievement_1: '清华大学优秀毕业生',
        achievement_2: '微软MVP',
        achievement_3: '华为开发者认证',
        experience_title: '专业经历',
        timeline_education: '清华大学',
        timeline_education_desc: '计算机科学与技术专业，本科',
        timeline_master: '斯坦福大学',
        timeline_master_desc: '计算机科学专业，硕士',
        timeline_google: 'Google',
        timeline_google_desc: '软件工程师，负责分布式系统开发',
        timeline_openai: 'OpenAI',
        timeline_openai_desc: '软件工程师，参与AI基础设施构建',
        
        // 技能部分
        skills_title: '我的技能',
        skill_python: 'Python',
        skill_python_desc: '精通Python开发，擅长消息中间件和实时数据处理',
        skill_mongodb: 'MongoDB',
        skill_mongodb_desc: '精通MongoDB数据库设计和优化',
        skill_nextjs: 'Next.js',
        skill_nextjs_desc: '熟练使用Next.js构建现代化Web应用',
        skill_javascript: 'JavaScript',
        skill_javascript_desc: '深入理解ES6+和现代JS框架',
        skill_elasticsearch: 'ElasticSearch',
        skill_elasticsearch_desc: '熟练使用ElasticSearch进行搜索和数据分析',
        skill_rust: 'Rust',
        skill_rust_desc: '熟悉Rust语言，关注系统编程和性能优化',
        
        // 项目部分
        projects_title: '我的项目',
        project_1_title: '实时数据处理平台',
        project_1_desc: '基于Python的高性能实时数据处理平台，支持百万级并发数据处理',
        project_2_title: '分布式消息中间件',
        project_2_desc: '自研的分布式消息中间件系统，支持高可用、高并发消息传输',
        project_3_title: 'AI驱动的数据分析平台',
        project_3_desc: '结合机器学习和大数据技术，为企业提供智能化数据分析解决方案',
        btn_view_demo: '查看演示',
        btn_view_code: '查看代码',
        
        // 联系部分
        contact_title: '联系我',
        contact_subtitle: '让我们一起创造精彩的项目',
        contact_name: '姓名',
        contact_email: '邮箱',
        contact_message: '留言',
        contact_send: '发送消息',
        
        // 页脚
        footer_copyright: '版权所有 © 2024 Python Developer. 保留所有权利。',
        
        // 语言切换
        lang_switch: 'EN',
        lang_current: '中文'
    },
    
    en: {
        // 导航栏
        nav_logo: 'My Portfolio',
        nav_home: 'Home',
        nav_about: 'About',
        nav_skills: 'Skills',
        nav_projects: 'Projects',
        nav_contact: 'Contact',
        
        // 主页部分
        hero_title: 'Hello, I\'m Python Developer',
        hero_subtitle: 'Python Development Engineer',
        hero_description: 'Specialized in message middleware, real-time data processing, and high-availability architecture design. Enjoy Rust, Lucky Star, Bocchi the Rock, Laid-Back Camp.',
        btn_view_works: 'View My Works',
        btn_contact_me: 'Contact Me',
        
        // 关于我部分
        about_title: 'About Me',
        about_text_1: 'I am a Python development engineer, focusing on message middleware, real-time data processing, and high-availability architecture design. I have extensive experience in large-scale system development and am good at handling high-concurrency and big data technical challenges.',
        about_text_2: 'I love learning new technologies and applying them to practical projects. I have in-depth understanding and practical experience in distributed systems, microservices architecture, and performance optimization.',
        about_text_3: 'In my free time, I enjoy participating in open-source projects, sharing technical experience, and continuously improving my skills. I am also an anime enthusiast, enjoying Rust, Lucky Star, Bocchi the Rock, Laid-Back Camp, and other works.',
        stat_projects: 'Completed Projects',
        stat_articles: 'Technical Articles',
        stat_experience: 'Years Experience',
        achievements_title: 'Achievements',
        achievement_1: 'Tsinghua University Outstanding Graduate',
        achievement_2: 'Microsoft MVP',
        achievement_3: 'Huawei Developer Certification',
        experience_title: 'Professional Experience',
        timeline_education: 'Tsinghua University',
        timeline_education_desc: 'Computer Science and Technology, Bachelor',
        timeline_master: 'Stanford University',
        timeline_master_desc: 'Computer Science, Master',
        timeline_google: 'Google',
        timeline_google_desc: 'Software Engineer, responsible for distributed system development',
        timeline_openai: 'OpenAI',
        timeline_openai_desc: 'Software Engineer, participated in AI infrastructure construction',
        
        // 技能部分
        skills_title: 'My Skills',
        skill_python: 'Python',
        skill_python_desc: 'Proficient in Python development, specialized in message middleware and real-time data processing',
        skill_mongodb: 'MongoDB',
        skill_mongodb_desc: 'Expert in MongoDB database design and optimization',
        skill_nextjs: 'Next.js',
        skill_nextjs_desc: 'Skilled in building modern web applications with Next.js',
        skill_javascript: 'JavaScript',
        skill_javascript_desc: 'Deep understanding of ES6+ and modern JS frameworks',
        skill_elasticsearch: 'ElasticSearch',
        skill_elasticsearch_desc: 'Proficient in using ElasticSearch for search and data analysis',
        skill_rust: 'Rust',
        skill_rust_desc: 'Familiar with Rust language, focusing on system programming and performance optimization',
        
        // 项目部分
        projects_title: 'My Projects',
        project_1_title: 'Real-time Data Processing Platform',
        project_1_desc: 'High-performance real-time data processing platform based on Python, supporting million-level concurrent data processing',
        project_2_title: 'Distributed Message Middleware',
        project_2_desc: 'Self-developed distributed message middleware system, supporting high-availability and high-concurrency message transmission',
        project_3_title: 'AI-driven Data Analysis Platform',
        project_3_desc: 'Combining machine learning and big data technology to provide intelligent data analysis solutions for enterprises',
        btn_view_demo: 'View Demo',
        btn_view_code: 'View Code',
        
        // 联系部分
        contact_title: 'Contact Me',
        contact_subtitle: 'Let\'s create amazing projects together',
        contact_name: 'Name',
        contact_email: 'Email',
        contact_message: 'Message',
        contact_send: 'Send Message',
        
        // 页脚
        footer_copyright: 'Copyright © 2024 Python Developer. All rights reserved.',
        
        // 语言切换
        lang_switch: '中文',
        lang_current: 'English'
    }
};

// 语言管理器类
class LanguageManager {
    constructor() {
        this.currentLang = this.getStoredLanguage() || this.detectBrowserLanguage() || 'zh';
        this.elements = {};
        this.init();
    }
    
    // 初始化
    init() {
        this.collectElements();
        this.bindLanguageSwitch();
        this.applyLanguage();
        this.addLanguageStyles();
    }
    
    // 获取存储的语言
    getStoredLanguage() {
        return localStorage.getItem('preferred-language');
    }
    
    // 检测浏览器语言
    detectBrowserLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        return browserLang.startsWith('zh') ? 'zh' : 'en';
    }
    
    // 收集所有需要翻译的元素
    collectElements() {
        // 导航栏
        this.elements.navLogo = document.querySelector('.nav-logo span');
        this.elements.navLinks = document.querySelectorAll('.nav-links a');
        
        // 主页部分
        this.elements.heroTitle = document.querySelector('.hero-title');
        this.elements.heroSubtitle = document.querySelector('.hero-subtitle');
        this.elements.heroDescription = document.querySelector('.hero-description');
        this.elements.heroButtons = document.querySelectorAll('.hero-buttons a');
        
        // 关于我部分
        this.elements.aboutTitle = document.querySelector('.about .section-title');
        this.elements.aboutTexts = document.querySelectorAll('.about-text p');
        this.elements.statItems = document.querySelectorAll('.stat-item p');
        this.elements.achievementsTitle = document.querySelector('.achievements .section-subtitle');
        this.elements.achievementItems = document.querySelectorAll('.achievement-item h4');
        this.elements.experienceTitle = document.querySelector('.timeline .section-subtitle');
        this.elements.timelineContent = document.querySelectorAll('.timeline-content');
        
        // 技能部分
        this.elements.skillsTitle = document.querySelector('.skills .section-title');
        this.elements.skillCards = document.querySelectorAll('.skill-card');
        
        // 项目部分
        this.elements.projectsTitle = document.querySelector('.projects .section-title');
        this.elements.projectCards = document.querySelectorAll('.project-card');
        
        // 联系部分
        this.elements.contactTitle = document.querySelector('.contact .section-title');
        this.elements.contactSubtitle = document.querySelector('.contact-subtitle');
        this.elements.formLabels = document.querySelectorAll('.form-group label');
        this.elements.contactButton = document.querySelector('.contact-form button');
        this.elements.contactInfoTitle = document.querySelector('.contact-info h3');
        this.elements.contactItems = document.querySelectorAll('.contact-info .contact-item p');
        this.elements.socialLinksVertical = document.querySelectorAll('.social-links a span');
        
        // 页脚元素
        this.elements.footer = document.querySelector('.footer-bottom p');
        this.elements.footerSocialLinks = document.querySelectorAll('.footer .social-link');
    }
    
    // 绑定语言切换事件
    bindLanguageSwitch() {
        // 创建语言切换按钮
        this.createLanguageToggle();
    }
    
    // 创建语言切换按钮
    createLanguageToggle() {
        const toggleButton = document.createElement('button');
        toggleButton.className = 'language-toggle';
        toggleButton.innerHTML = `
            <span class="lang-text">${translations[this.currentLang].lang_switch}</span>
            <div class="lang-indicator"></div>
        `;
        
        // 添加到导航栏
        const navContainer = document.querySelector('.nav-container');
        if (navContainer) {
            navContainer.appendChild(toggleButton);
        }
        
        // 绑定点击事件
        toggleButton.addEventListener('click', () => {
            this.switchLanguage();
        });
        
        this.toggleButton = toggleButton;
    }
    
    // 切换语言
    switchLanguage() {
        this.currentLang = this.currentLang === 'zh' ? 'en' : 'zh';
        localStorage.setItem('preferred-language', this.currentLang);
        this.applyLanguage();
        this.updateToggleButton();
        
        // 更新HTML lang属性
        document.documentElement.lang = this.currentLang === 'zh' ? 'zh-CN' : 'en-US';
    }
    
    // 应用语言
    applyLanguage() {
        const t = translations[this.currentLang];
        
        // 导航栏
        if (this.elements.navLogo) this.elements.navLogo.textContent = t.nav_logo;
        if (this.elements.navLinks && this.elements.navLinks.length >= 5) {
            this.elements.navLinks[0].textContent = t.nav_home;
            this.elements.navLinks[1].textContent = t.nav_about;
            this.elements.navLinks[2].textContent = t.nav_skills;
            this.elements.navLinks[3].textContent = t.nav_projects;
            this.elements.navLinks[4].textContent = t.nav_contact;
        }
        
        // 主页部分
        if (this.elements.heroTitle) this.elements.heroTitle.textContent = t.hero_title;
        if (this.elements.heroSubtitle) this.elements.heroSubtitle.textContent = t.hero_subtitle;
        if (this.elements.heroDescription) this.elements.heroDescription.textContent = t.hero_description;
        if (this.elements.heroButtons && this.elements.heroButtons.length >= 2) {
            this.elements.heroButtons[0].textContent = t.btn_view_works;
            this.elements.heroButtons[1].textContent = t.btn_contact_me;
        }
        
        // 关于我部分
        if (this.elements.aboutTitle) this.elements.aboutTitle.textContent = t.about_title;
        if (this.elements.aboutTexts && this.elements.aboutTexts.length >= 3) {
            this.elements.aboutTexts[0].textContent = t.about_text_1;
            this.elements.aboutTexts[1].textContent = t.about_text_2;
            this.elements.aboutTexts[2].textContent = t.about_text_3;
        }
        if (this.elements.statItems && this.elements.statItems.length >= 3) {
            this.elements.statItems[0].textContent = t.stat_projects;
            this.elements.statItems[1].textContent = t.stat_articles;
            this.elements.statItems[2].textContent = t.stat_experience;
        }
        if (this.elements.achievementsTitle) this.elements.achievementsTitle.textContent = t.achievements_title;
        if (this.elements.achievementItems && this.elements.achievementItems.length >= 3) {
            this.elements.achievementItems[0].textContent = t.achievement_1;
            this.elements.achievementItems[1].textContent = t.achievement_2;
            this.elements.achievementItems[2].textContent = t.achievement_3;
        }
        if (this.elements.experienceTitle) this.elements.experienceTitle.textContent = t.experience_title;
        if (this.elements.timelineContent && this.elements.timelineContent.length >= 4) {
            const timelineElements = this.elements.timelineContent;
            timelineElements[0].querySelector('h4').textContent = t.timeline_education;
            timelineElements[0].querySelector('p').textContent = t.timeline_education_desc;
            timelineElements[1].querySelector('h4').textContent = t.timeline_master;
            timelineElements[1].querySelector('p').textContent = t.timeline_master_desc;
            timelineElements[2].querySelector('h4').textContent = t.timeline_google;
            timelineElements[2].querySelector('p').textContent = t.timeline_google_desc;
            timelineElements[3].querySelector('h4').textContent = t.timeline_openai;
            timelineElements[3].querySelector('p').textContent = t.timeline_openai_desc;
        }
        
        // 技能部分
        if (this.elements.skillsTitle) this.elements.skillsTitle.textContent = t.skills_title;
        if (this.elements.skillCards && this.elements.skillCards.length >= 6) {
            const skillCards = this.elements.skillCards;
            skillCards[0].querySelector('h3').textContent = t.skill_python;
            skillCards[0].querySelector('p').textContent = t.skill_python_desc;
            skillCards[1].querySelector('h3').textContent = t.skill_mongodb;
            skillCards[1].querySelector('p').textContent = t.skill_mongodb_desc;
            skillCards[2].querySelector('h3').textContent = t.skill_nextjs;
            skillCards[2].querySelector('p').textContent = t.skill_nextjs_desc;
            skillCards[3].querySelector('h3').textContent = t.skill_javascript;
            skillCards[3].querySelector('p').textContent = t.skill_javascript_desc;
            skillCards[4].querySelector('h3').textContent = t.skill_elasticsearch;
            skillCards[4].querySelector('p').textContent = t.skill_elasticsearch_desc;
            skillCards[5].querySelector('h3').textContent = t.skill_rust;
            skillCards[5].querySelector('p').textContent = t.skill_rust_desc;
        }
        
        // 项目部分
        if (this.elements.projectsTitle) this.elements.projectsTitle.textContent = t.projects_title;
        if (this.elements.projectCards && this.elements.projectCards.length >= 3) {
            const projectCards = this.elements.projectCards;
            // 项目1
            const project1 = projectCards[0];
            const title1 = project1.querySelector('h3');
            const desc1 = project1.querySelector('p');
            const btnView1 = project1.querySelector('.btn-view');
            const projectLinks1 = project1.querySelectorAll('.project-link');
            
            if (title1) title1.textContent = t.project_1_title;
            if (desc1) desc1.textContent = t.project_1_desc;
            if (btnView1) btnView1.textContent = '查看详情';
            if (projectLinks1.length >= 2) {
                projectLinks1[0].textContent = t.btn_view_demo;
                projectLinks1[1].textContent = t.btn_view_code;
            }
            
            // 项目2
            const project2 = projectCards[1];
            const title2 = project2.querySelector('h3');
            const desc2 = project2.querySelector('p');
            const btnView2 = project2.querySelector('.btn-view');
            const projectLinks2 = project2.querySelectorAll('.project-link');
            
            if (title2) title2.textContent = t.project_2_title;
            if (desc2) desc2.textContent = t.project_2_desc;
            if (btnView2) btnView2.textContent = '查看详情';
            if (projectLinks2.length >= 2) {
                projectLinks2[0].textContent = t.btn_view_demo;
                projectLinks2[1].textContent = t.btn_view_code;
            }
            
            // 项目3
            const project3 = projectCards[2];
            const title3 = project3.querySelector('h3');
            const desc3 = project3.querySelector('p');
            const btnView3 = project3.querySelector('.btn-view');
            const projectLinks3 = project3.querySelectorAll('.project-link');
            
            if (title3) title3.textContent = t.project_3_title;
            if (desc3) desc3.textContent = t.project_3_desc;
            if (btnView3) btnView3.textContent = '查看详情';
            if (projectLinks3.length >= 2) {
                projectLinks3[0].textContent = t.btn_view_demo;
                projectLinks3[1].textContent = t.btn_view_code;
            }
        }
        
        // 联系部分
        if (this.elements.contactTitle) this.elements.contactTitle.textContent = t.contact_title;
        if (this.elements.contactSubtitle) this.elements.contactSubtitle.textContent = t.contact_subtitle;
        if (this.elements.contactInfoTitle) this.elements.contactInfoTitle.textContent = t.contact_title;
        if (this.elements.contactItems && this.elements.contactItems.length >= 2) {
            this.elements.contactItems[0].textContent = 'kirineko@qq.com';
            this.elements.contactItems[1].textContent = 'https://kirineko.github.io';
        }
        if (this.elements.formLabels && this.elements.formLabels.length >= 4) {
            this.elements.formLabels[0].textContent = t.contact_name;
            this.elements.formLabels[1].textContent = t.contact_email;
            this.elements.formLabels[2].textContent = 'Subject'; // 主题
            this.elements.formLabels[3].textContent = t.contact_message;
        }
        if (this.elements.contactButton) this.elements.contactButton.textContent = t.contact_send;
        if (this.elements.socialLinksVertical && this.elements.socialLinksVertical.length >= 2) {
            this.elements.socialLinksVertical[0].textContent = 'Personal Website';
            this.elements.socialLinksVertical[1].textContent = 'kirineko@qq.com';
        }
        
        // 页脚版权信息
        if (this.elements.footer) this.elements.footer.textContent = t.footer_copyright;
        
        // 页脚
        if (this.elements.footer) this.elements.footer.textContent = t.footer_copyright;
        if (this.elements.footerSocialLinks && this.elements.footerSocialLinks.length >= 3) {
            // 设置社交链接的title属性
            this.elements.footerSocialLinks[0].title = 'Personal Website';
            this.elements.footerSocialLinks[1].title = 'Email';
            this.elements.footerSocialLinks[2].title = 'GitHub';
        }
    }
    
    // 更新切换按钮
    updateToggleButton() {
        if (this.toggleButton) {
            const langText = this.toggleButton.querySelector('.lang-text');
            if (langText) {
                langText.textContent = translations[this.currentLang].lang_switch;
            }
        }
    }
    
    // 添加语言切换样式
    addLanguageStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .language-toggle {
                position: relative;
                background: rgba(var(--card-bg-rgb), 0.8);
                border: 1px solid var(--border-color);
                border-radius: 50px;
                padding: 8px 16px;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 14px;
                font-weight: 500;
                color: var(--text-primary);
                backdrop-filter: blur(10px);
                transition: all 0.3s ease;
                margin-left: 20px;
            }
            
            .language-toggle:hover {
                background: rgba(var(--card-bg-rgb), 0.9);
                border-color: var(--accent-color);
                transform: translateY(-1px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            
            .language-toggle:active {
                transform: translateY(0);
            }
            
            .lang-indicator {
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
                position: relative;
                transition: all 0.3s ease;
            }
            
            .lang-indicator::before {
                content: '🌍';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                font-size: 10px;
            }
            
            /* 深色模式下的特殊样式 */
            [data-theme="dark"] .language-toggle {
                background: linear-gradient(135deg, rgba(30, 30, 30, 0.8), rgba(45, 45, 45, 0.8));
                border: 1px solid rgba(100, 181, 246, 0.3);
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            }
            
            [data-theme="dark"] .language-toggle:hover {
                border-color: rgba(100, 181, 246, 0.6);
                box-shadow: 0 6px 24px rgba(100, 181, 246, 0.2);
            }
            
            /* 响应式设计 */
            @media (max-width: 768px) {
                .language-toggle {
                    margin-left: auto;
                    margin-right: 10px;
                    padding: 6px 12px;
                    font-size: 12px;
                }
                
                .nav-container {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// 初始化语言管理器
document.addEventListener('DOMContentLoaded', () => {
    new LanguageManager();
});