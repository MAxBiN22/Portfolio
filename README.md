# 个人作品集网站

这是一个现代化的个人作品集网站，用于展示个人技能、项目经验和联系方式。

## 项目特点

- **响应式设计**：适配各种设备尺寸，从手机到桌面端
- **现代化UI**：采用渐变色彩和卡片式布局
- **交互功能**：包含平滑滚动、动画效果、表单验证等
- **性能优化**：使用CSS动画和优化的图片加载
- **SEO友好**：包含完整的meta标签和语义化HTML

## 技术栈

- **HTML5**：语义化标签和现代Web标准
- **CSS3**：Flexbox、Grid布局、动画和过渡效果
- **JavaScript**：原生JS实现交互功能，无依赖框架
- **响应式设计**：移动优先的设计理念

## 文件结构

```
lab03/
├── index.html          # 主页面文件
├── styles.css          # 样式文件
├── main.js            # JavaScript交互文件
├── images/            # 图片资源文件夹
│   ├── logo.png       # 网站Logo
│   ├── profile.jpg    # 个人头像
│   ├── project1.jpg   # 项目1图片
│   ├── project2.jpg   # 项目2图片
│   ├── project3.jpg   # 项目3图片
│   ├── html-icon.png  # HTML技能图标
│   ├── css-icon.png   # CSS技能图标
│   ├── js-icon.png    # JavaScript技能图标
│   ├── react-icon.png # React技能图标
│   ├── github-icon.png    # GitHub图标
│   ├── linkedin-icon.png  # LinkedIn图标
│   ├── twitter-icon.png   # Twitter图标
│   ├── email-icon.png     # 邮箱图标
│   ├── phone-icon.png     # 电话图标
│   └── location-icon.png  # 位置图标
└── README.md          # 项目说明文档
```

## 功能特性

### 1. 导航功能
- 固定顶部导航栏
- 平滑滚动到各个部分
- 移动端响应式菜单

### 2. 英雄区域
- 个人头像展示
- 渐变背景效果
- 动画加载效果

### 3. 关于我部分
- 个人简介
- 统计数据展示
- 响应式布局

### 4. 技能展示
- 技能卡片布局
- 进度条动画
- 图标展示

### 5. 项目展示
- 项目卡片网格
- 悬停效果
- 项目详情弹窗

### 6. 联系方式
- 联系信息展示
- 功能完整的联系表单
- 表单验证

### 7. 社交媒体
- 社交媒体图标链接
- 页脚版权信息

## 运行说明

### 本地运行

1. **克隆或下载项目**
   ```bash
   git clone <repository-url>
   cd lab03
   ```

2. **使用本地服务器运行**（推荐）
   
   **Python方法**（最简单）：
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   **Node.js方法**：
   ```bash
   # 安装http-server
   npm install -g http-server
   
   # 运行服务器
   http-server -p 8000
   ```
   
   **PHP方法**：
   ```bash
   php -S localhost:8000
   ```

3. **访问网站**
   打开浏览器访问：http://localhost:8000

### 直接打开文件

也可以直接在浏览器中打开 `index.html` 文件，但某些功能（如跨域请求）可能会受限。

## 自定义说明

### 修改个人信息

1. **基本信息**：编辑 `index.html` 中的个人信息
2. **样式调整**：修改 `styles.css` 中的颜色、字体等
3. **功能扩展**：在 `main.js` 中添加新的交互功能

### 添加新项目

在 `index.html` 的项目部分添加新的项目卡片：

```html
<div class="project-card">
    <div class="project-image">
        <img src="images/your-project.jpg" alt="项目">
        <div class="project-overlay">
            <button onclick="showProjectDetails('your-project')" class="btn-view">查看详情</button>
        </div>
    </div>
    <div class="project-info">
        <h3>项目名称</h3>
        <p>项目描述</p>
        <div class="project-tech">
            <span>技术1</span>
            <span>技术2</span>
        </div>
        <div class="project-links">
            <a href="#" class="project-link">在线演示</a>
            <a href="#" class="project-link">源代码</a>
        </div>
    </div>
</div>
```

然后在 `main.js` 中添加对应的项目详情：

```javascript
'your-project': {
    title: '你的项目详情',
    description: '项目详细描述...',
    technologies: ['技术1', '技术2', '技术3'],
    features: ['功能1', '功能2', '功能3']
}
```

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- 移动端浏览器

## 性能优化

- 图片懒加载
- CSS动画硬件加速
- 代码压缩和优化
- 缓存策略

## 许可证

MIT License - 详见 LICENSE 文件

## 联系方式

如有问题或建议，请联系：zhangsan@example.com

## 更新日志

### v1.0.0 (2024-01-01)
- 初始版本发布
- 基础功能实现
- 响应式设计
- 交互功能完成