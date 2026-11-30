# QuickEFI 文档

QuickEFI 官方文档站，使用 [VitePress](https://vitepress.dev/) 构建，通过 GitHub Actions 部署到 GitHub Pages。

- 线上地址：https://quickefi.github.io/QuickEFI-DOC/
- 主项目：https://github.com/QuickEFI/QuickEFI

## 本地开发

要求 Node.js 20 或更高版本。

```bash
npm install
npm run docs:dev
```

默认在 `http://localhost:5173/QuickEFI-DOC/` 预览。

## 构建

```bash
npm run docs:build
npm run docs:preview
```

构建产物位于 `docs/.vitepress/dist`。

## 目录结构

```text
docs/
├─ .vitepress/         站点配置与主题
│  ├─ config.mts
│  └─ theme/
├─ guide/              使用指南
├─ reference/          资源格式、源码构建与注意事项
├─ public/             Logo 与截图
├─ index.md            首页
├─ showcase.md         成功案例
├─ changelog.md        更新日志
└─ about.md            关于项目
```

## 部署

推送到 `main` 会触发 `.github/workflows/deploy.yml`：

1. 安装依赖并执行 `npm run docs:build`；
2. 上传 Pages 产物；
3. 部署到 GitHub Pages。

首次部署前，仓库需要在 **Settings → Pages → Build and deployment** 中把 Source 设为 **GitHub Actions**。`GITHUB_TOKEN` 无权创建 Pages 站点，这一步需要管理员在仓库设置中完成；启用后重新运行工作流即可发布。

## 内容约定

- 页面标题使用一级标题，正文从二级标题开始；
- 内部链接使用 Markdown 相对路径，例如 `[设置向导](./guide/wizard.md)`；
- 截图放在 `docs/public/images`，引用时使用 `/images/文件名`；
- 涉及写入磁盘、删除 EFI 等风险操作时使用 `warning` / `danger` 容器提示。
