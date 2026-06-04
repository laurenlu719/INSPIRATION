# 木木三作品集网站

一个用于展示艺术留学作品集辅导案例的静态网页。网站以深色玻璃拟态为主视觉，包含首页遮罩动效、精选案例筛选、作品卡片 hover 动效、工作方式和联系信息。

## 内容定位

- 艺术留学作品集辅导
- 工业设计与跨学科设计方向
- 学生案例展示
- 作品集研究、制作、排版与最终呈现流程

## 项目结构

```text
.
├── index.html      # 页面结构
├── styles.css      # 样式与响应式布局
├── script.js       # 交互逻辑
├── pic/            # 图片素材
└── README.md
```

## 本地预览

在项目根目录运行：

```bash
python3 -m http.server 4176
```

然后在浏览器打开：

```text
http://127.0.0.1:4176
```

也可以直接打开 `index.html`，但使用本地服务器预览更接近正式发布效果。

## 发布方式

这是一个纯静态网站，可以直接部署到 Netlify、Vercel 或 GitHub Pages。

### Netlify

1. 打开 https://app.netlify.com/drop
2. 将整个项目文件夹拖入页面。
3. 上传完成后会自动生成访问链接。

### Vercel

1. 将项目上传到 GitHub。
2. 在 Vercel 中导入该仓库。
3. Framework 选择 Other 或保持默认。
4. Build Command 留空。
5. Output Directory 留空或填写 `.`。
6. 部署。

### GitHub Pages

1. 将项目上传到 GitHub 仓库。
2. 进入仓库 Settings。
3. 打开 Pages。
4. Source 选择 Deploy from a branch。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存并等待部署完成。

## 注意事项

- 发布时必须保留 `pic/` 文件夹，否则图片无法显示。
- 图片路径大小写需要保持一致，例如 `pic/1.PNG`。
- 当前网站不依赖构建工具，不需要安装 npm 包。
- 修改邮箱、标题或案例内容时，主要编辑 `index.html`。
- 修改视觉样式和移动端适配时，主要编辑 `styles.css`。
