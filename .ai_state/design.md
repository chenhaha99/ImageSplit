# Design Document

## 需求理解

图片切割处理工具 — 用户上传图片，选择切割方式，预览并导出多张切片。

核心诉求: 用户体验好、易传播、支持离线。

## 技术决策

| 项 | 决策 |
|:---|:---|
| 产品形态 | Web 应用（纯前端，无后端） |
| 框架 | React 19 + TypeScript |
| 构建工具 | Vite |
| 样式 | Tailwind CSS 4 |
| 图片处理 | Canvas API（浏览器原生） |
| 打包下载 | JSZip + file-saver |
| 部署 | 静态托管（GitHub Pages / Vercel） |

## 切割模式

| 模式 | 描述 |
|:---|:---|
| 等分网格 | 指定行×列，均匀切割 |
| 自定义切割线 | 手动拖拽切割线位置 |
| 固定尺寸 | 指定每块的像素宽×高 |

## UI 布局

- 顶栏: Logo + 主题切换
- 主区域: 左侧图片预览(含切割线叠加) + 右侧控制面板
- 控制面板: 模式切换、参数输入、导出格式选择
- 底部: 切片缩略图预览 + 下载按钮

## 交互特性

- 上传: 拖拽 + 点击 + Ctrl+V 粘贴
- 预览: 实时切割线、缩放平移
- 导出: 单张直接下载 / 多张 ZIP 打包
- 命名: `原文件名_行_列.格式`
- 格式: PNG / JPEG(可调质量) / WebP
- 响应式: 桌面 + 移动端
- 主题: 深色/浅色切换

## 方案对比

| 方案 | 优点 | 缺点 | 选择 |
|:---|:---|:---|:---|
| Web 纯前端 | 零安装、跨平台、易传播 | 大文件性能受限 | ✅ |
| 桌面应用 | 离线、大文件 | 需安装、难传播 | ❌ |
| CLI 工具 | 批量处理 | 无 UI、不直观 | ❌ |

## 组件架构

```
App
├─ Header              # Logo + 主题切换
├─ ImageUploader       # 拖拽/点击/粘贴上传
├─ MainLayout          # 主工作区
│  ├─ CanvasPreview     # 图片预览 + 切割线叠加 + 缩放平移
│  └─ ControlPanel      # 模式切换、参数、导出配置
├─ SlicePreview        # 底部切片缩略图
└─ Footer              # 版本信息
```

## 核心状态 (Zustand)

```typescript
interface AppState {
  image: ImageData | null
  mode: 'grid' | 'custom' | 'fixed'
  gridConfig: { rows: number; cols: number }
  fixedConfig: { width: number; height: number }
  customLines: { axis: 'x'|'y'; position: number }[]
  exportFormat: 'png' | 'jpeg' | 'webp'
  jpegQuality: number
  slices: Blob[]
  theme: 'light' | 'dark'
}
```

## 算法流程

上传图片 → Canvas 绘制 → 计算切割坐标 → 叠加切割线预览 → 遍历切片区域 drawImage() 到子 Canvas → toBlob() → JSZip 打包 → 下载

## 项目结构

~15 个文件: src/ 下 components/ hooks/ utils/ store/ types/

## 确认状态
- [x] cunzhi [DESIGN_DIRECTION] — 2026-04-09 已确认
- [x] cunzhi [DESIGN_READY] — 2026-04-09 已确认
- [x] cunzhi [DELIVERY_CONFIRMED] — 2026-04-09 已确认
