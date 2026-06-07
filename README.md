# GitHub 推送练习项目

这是一个简单的网页项目，用来练习把 VS Code 里的代码上传到 GitHub。

## 文件说明

- `index.html`：网页结构
- `style.css`：页面样式
- `script.js`：点击按钮后的交互逻辑

## 推送到 GitHub

如果你已经创建好了 GitHub 仓库，可以在 VS Code 终端里执行：

```bash
git add .
git commit -m "add practice project"
git branch -M main
git push -u origin main
```

以后修改代码后，只需要：

```bash
git add .
git commit -m "update project"
git push
```
