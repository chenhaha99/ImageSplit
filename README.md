<h1 align="center">ImageSplit</h1>

<p align="center">
  A client-side image splitting tool — no server, no upload, completely private.
  <br/>
  纯前端图片切割工具——无需服务器、无需上传、完全隐私。
</p>
<p align="center">
  Sincerity, Friendliness, Unity, and Professionalism—together, let us build a community we can all take pride in. 
  <br/>
  真诚、友善、团结、专业，共建你我引以为荣之社区。
  <br/>
  <a href="https://linux.do/">linux.do</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-✓-blue" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-blue" alt="Tailwind" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License" />
</p>

---

## Just Use It / 直接使用

**Don't want to deal with code?** Download [`ImageSplit.html`](./ImageSplit.html) — that's it. One single file, double-click to open in your browser, no installation needed.

**不想折腾代码？** 下载 [`ImageSplit.html`](./ImageSplit.html) 即可。一个文件，双击在浏览器中打开，无需安装任何东西。

---

## Preview / 预览

![Main Interface / 主界面](./screenshots/main.png)

![Custom Split / 自定义切割](./screenshots/custom-split.png)

![Slice Preview / 切片预览](./screenshots/slice-preview.png)

![Dark Theme / 深色主题](./screenshots/dark-theme.png)

---

## Features / 功能

| Feature | 功能 | Description / 描述 |
|:---|:---|:---|
| Grid Split | 等分网格 | Split by rows × columns / 按行×列均匀切割 |
| Custom Lines | 自定义切割 | Double-click to add lines, drag to adjust / 双击添加线，拖拽调整 |
| Fixed Size | 固定尺寸 | Split by pixel dimensions / 按像素尺寸切割 |
| Drag & Drop | 拖拽上传 | Drop, click, or Ctrl+V / 拖放、点击或粘贴 |
| Live Preview | 实时预览 | See split lines with zoom & pan / 缩放平移查看切割线 |
| Format Export | 格式导出 | PNG, JPEG (quality), WebP / 多格式可选 |
| ZIP Download | ZIP 下载 | All slices in one ZIP / 一键打包 |
| Slice Gallery | 切片画廊 | Click to view full-size / 点击查看大图 |
| Theme | 主题 | Light / Dark / 浅色深色 |
| Language | 语言 | English / 中文 |
| Single File | 单文件 | One HTML, double-click to use / 双击即用 |
| Privacy | 隐私 | Images stay in your browser / 图片不离开浏览器 |

---

## Tech Stack / 技术栈

| | Technology / 技术 |
|:---|:---|
| Framework | React 19 + TypeScript |
| Build | Vite + vite-plugin-singlefile |
| Styling | Tailwind CSS 4 |
| State | Zustand |
| Image | Canvas API |
| Export | JSZip + FileSaver |

---

## Quick Start / 快速开始

```bash
# Install / 安装依赖
pnpm install

# Dev / 开发模式
pnpm dev

# Build / 构建 (→ dist/index.html)
pnpm build
```

After build, open `dist/index.html` in your browser. No server needed.

构建后直接打开 `dist/index.html` 即可，无需服务器。

---

## Usage / 使用方法

**1. Upload / 上传**

Drag an image, click to select, or Ctrl+V to paste.

拖拽图片、点击选择，或 Ctrl+V 粘贴。

![Upload / 上传](./screenshots/upload.png)

**2. Choose Mode / 选择模式**

Pick from Grid, Custom Lines, or Fixed Size.

选择等分网格、自定义切割或固定尺寸。

**3. Adjust / 调整**

Set rows×cols, drag cut lines, or enter pixel dimensions.

设置行列数、拖动切割线，或输入像素尺寸。

**4. Export / 导出**

Choose format (PNG/JPEG/WebP), download as single file or ZIP.

选择格式，单张下载或 ZIP 打包。

---

## License / 许可证

MIT
