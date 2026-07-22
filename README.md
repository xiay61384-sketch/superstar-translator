# 巨星专用翻译下载网站

这是可直接部署到 GitHub Pages 的静态网站。

## 上传方法

将以下文件上传并覆盖到仓库根目录：

- `index.html`
- `styles.css`
- `script.js`

网站会通过 GitHub Releases API 自动获取 `xiay61384-sketch/superstar-translator` 的最新正式 Release，并自动选择 `.dmg` 文件。

## 重要说明

网站只能负责分发文件，不能修复 macOS 提示“应用已损坏”。要解决该提示，DMG 内的 App 必须完成 Apple Developer ID 签名和 Apple Notarization（公证），然后重新上传为新的 Release。
