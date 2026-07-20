# 巨星国际集团专用翻译下载官网

## 1. 放入安装包

在网站目录中创建 `downloads` 文件夹，并把 DMG 文件放进去：

```text
downloads/巨星专用翻译-1.0.0-arm64.dmg
```

终端示例：

```bash
cd ~/Desktop/superstar-translator-download-site
mkdir -p downloads
cp ~/Desktop/巨星专用翻译-1.0.0-arm64.dmg downloads/
```

## 2. 本机预览

```bash
cd ~/Desktop/superstar-translator-download-site
python3 -m http.server 8080
```

浏览器打开：`http://localhost:8080`

## 3. 部署到 Cloudflare Pages（推荐）

1. 登录 Cloudflare。
2. 进入 Workers & Pages。
3. 创建 Pages 项目，选择 Direct Upload。
4. 将整个网站文件夹拖进去上传。
5. 部署完成后会得到一个公开网址。

注意：Cloudflare Pages 单个文件上传大小可能有限制；245MB DMG 更适合放在 Cloudflare R2、GitHub Releases、Google Drive 或对象存储中，然后把网页中的下载链接改成公开下载地址。

## 4. 更换下载链接

编辑 `index.html`，搜索：

```text
downloads/巨星专用翻译-1.0.0-arm64.dmg
```

替换为你的公开 DMG 下载地址即可。
