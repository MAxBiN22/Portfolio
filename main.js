// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM加载完成，初始化网站功能...');
    
    // 初始化移动端菜单
    initMobileMenu();
    
    // 初始化滚动效果
    initScrollEffects();
    
    // 初始化表单验证
    initFormValidation();
    
    // 初始化技能条动画
    initSkillBars();
    
    // 添加页面加载动画
    addPageLoadAnimations();
    
    console.log('网站初始化完成！');
});

// 移动端菜单切换
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            console.log('移动端菜单切换');
        });
        
        // 点击导航链接后关闭菜单
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }
}

// 平滑滚动效果
function initScrollEffects() {
    // 平滑滚动到锚点
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // 减去导航栏高度
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                console.log(`滚动到: ${targetId}`);
            }
        });
    });
    
    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
            } else {
                navbar.style.backgroundColor = '#fff';
                navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }
        });
    }
}

// 技能条动画
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const level = bar.getAttribute('data-level');
                
                setTimeout(() => {
                    bar.style.width = level + '%';
                }, 200);
                
                observer.unobserve(bar);
                console.log(`技能条动画: ${level}%`);
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// 表单验证和处理
function initFormValidation() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        // 绑定提交事件
        form.addEventListener('submit', handleSubmit);
        
        // 实时验证
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                clearError(this);
            });
        });
    }
}

// 处理表单提交
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // 验证所有字段
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (isValid) {
        // 模拟提交过程
        const submitButton = form.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = '发送中...';
        submitButton.disabled = true;
        
        // 模拟异步提交
        setTimeout(() => {
            alert('消息发送成功！感谢您的联系，我会尽快回复您。');
            form.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    }
}

// 验证单个字段
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    // 清除之前的错误
    clearError(field);
    
    // 验证规则
    if (value === '') {
        showError(field, `${getFieldLabel(fieldName)}不能为空`);
        return false;
    }
    
    if (fieldName === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(field, '请输入有效的邮箱地址');
            return false;
        }
    }
    
    if (fieldName === 'name' && value.length < 2) {
        showError(field, '姓名至少需要2个字符');
        return false;
    }
    
    if (fieldName === 'message' && value.length < 10) {
        showError(field, '留言内容至少需要10个字符');
        return false;
    }
    
    return true;
}

// 显示错误信息
function showError(field, message) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '0.25rem';
        
        formGroup.appendChild(errorDiv);
        field.style.borderColor = '#e74c3c';
    }
}

// 清除错误信息
function clearError(field) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        const errorDiv = formGroup.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.remove();
        }
        field.style.borderColor = '#ddd';
    }
}

// 获取字段标签
function getFieldLabel(fieldName) {
    const labels = {
        'name': '姓名',
        'email': '邮箱',
        'subject': '主题',
        'message': '留言'
    };
    return labels[fieldName] || fieldName;
}

// 显示项目详情
function showProjectDetails(projectId) {
    const projectDetails = {
        'project1': {
            title: '电商网站详情',
            description: '这是一个功能完整的电商网站，采用React和Node.js技术栈开发。包含商品展示、购物车、用户认证、支付集成等核心功能。项目采用响应式设计，支持移动端和桌面端访问。',
            technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
            features: ['用户注册登录', '商品搜索和筛选', '购物车功能', '订单管理', '支付集成']
        },
        'project2': {
            title: '任务管理系统详情',
            description: '一个专为团队协作设计的任务管理工具。支持任务分配、进度跟踪、团队沟通等功能。采用Vue.js前端框架和Express后端框架，数据库使用MySQL。',
            technologies: ['Vue.js', 'Express', 'MySQL', 'Socket.io', 'Bootstrap'],
            features: ['任务创建和分配', '进度跟踪', '团队聊天', '文件上传', '通知提醒']
        },
        'project3': {
            title: '个人博客详情',
            description: '一个简洁优雅的个人博客系统。支持文章发布、分类管理、评论功能、标签云等。采用原生HTML、CSS和JavaScript开发，注重性能和用户体验。',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Markdown', 'LocalStorage'],
            features: ['文章管理', '评论系统', '标签分类', '搜索功能', '响应式设计']
        }
    };
    
    const project = projectDetails[projectId];
    if (project) {
        const detailsHtml = `
            <div style="max-width: 600px; margin: 0 auto; text-align: left;">
                <h3>${project.title}</h3>
                <p style="margin: 1rem 0; line-height: 1.6;">${project.description}</p>
                <div style="margin: 1rem 0;">
                    <strong>使用技术：</strong>
                    <ul style="margin: 0.5rem 0; padding-left: 1.5rem;">
                        ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
                    </ul>
                </div>
                <div style="margin: 1rem 0;">
                    <strong>主要功能：</strong>
                    <ul style="margin: 0.5rem 0; padding-left: 1.5rem;">
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div style="text-align: center; margin-top: 1.5rem;">
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" style="background-color: #95a5a6; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 5px; cursor: pointer;">关闭</button>
                </div>
            </div>
        `;
        
        // 创建模态框
        const modal = document.createElement('div');
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0,0,0,0.8)';
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        modal.style.zIndex = '2000';
        modal.innerHTML = detailsHtml;
        
        document.body.appendChild(modal);
        
        // 点击背景关闭
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        console.log(`显示项目详情: ${projectId}`);
    }
}

// 社交媒体链接
function openSocialLink(platform) {
    const links = {
        'github': 'https://github.com',
        'linkedin': 'https://linkedin.com',
        'twitter': 'https://twitter.com',
        'website': 'https://kirineko.github.io',
        'email': 'mailto:kirineko@qq.com'
    };
    
    const url = links[platform];
    if (url) {
        if (platform === 'email') {
            window.location.href = url;
        } else {
            window.open(url, '_blank');
        }
        console.log(`打开社交媒体: ${platform}`);
    }
}

// 添加页面加载动画
function addPageLoadAnimations() {
    const elements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-buttons');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    console.log('页面加载动画已添加');
}

// 工具函数：防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 添加CSS动画关键帧
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .nav-links.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background-color: white;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        padding: 1rem;
        z-index: 1001;
    }
`;
document.head.appendChild(style);