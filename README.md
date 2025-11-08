# Poster Flow

轻量的海报合集与详情页滑动预览示例站点。

特性
- 首页：诗意按钮文案，浅红系科技感渐变、霓虹光晕与玻璃态质感
- 详情：双图联动拖拽预览，左右滑动与箭头切换一致，边界禁用按钮
- 移动端友好：手势拖拽、阈值回弹、动画期间防重入

本地开发
- Python: `python -m http.server 5500`
- Node: `npx http-server -p 8080`

项目结构（关键文件）
- `index.html`：首页与 slogan
- `home.js`：首页按钮渲染与涟漪交互
- `styles.css`：全局样式与首页/详情 UI
- `poster.html`：详情页模板
- `poster2.js`：详情页联动滑动逻辑
- `images/`：示例图片资源

推送到 GitHub
1) 在 GitHub 新建仓库（推荐名称：`poster-flow`）
2) 在本地添加远程并推送：
   - `git remote add origin https://github.com/<你的用户名>/poster-flow.git`
   - `git branch -M main`
   - `git push -u origin main`

