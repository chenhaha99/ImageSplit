export type Locale = 'en' | 'zh'

export interface Messages {
  app: {
    title: string
    subtitle: string
  }
  upload: {
    title: string
    hint: string
  }
  mode: {
    label: string
    grid: string
    gridDesc: string
    custom: string
    customDesc: string
    fixed: string
    fixedDesc: string
  }
  grid: {
    label: string
    rows: string
    cols: string
  }
  fixed: {
    label: string
    width: string
    height: string
  }
  custom: {
    label: string
    hint: string
    addHorizontal: string
    addVertical: string
    lines: string
    clearAll: string
    horizontal: string
    vertical: string
  }
  export: {
    label: string
    quality: string
    sliceCount: string
    download: string
    downloadZip: string
    exporting: string
    resetImage: string
  }
  preview: {
    label: string
    count: string
    slice: string
  }
  footer: {
    text: string
  }
  canvas: {
    info: string
    customHint: string
  }
  theme: {
    light: string
    dark: string
  }
}

const zh: Messages = {
  app: {
    title: 'ImageSplit',
    subtitle: '图片切割工具',
  },
  upload: {
    title: '拖拽图片到此处，或点击选择',
    hint: '支持 PNG、JPG、WebP 等格式 · 也可以 Ctrl+V 粘贴',
  },
  mode: {
    label: '切割模式',
    grid: '等分网格',
    gridDesc: '按行×列均匀切割',
    custom: '自定义切割',
    customDesc: '双击画布添加切割线',
    fixed: '固定尺寸',
    fixedDesc: '按像素尺寸切割',
  },
  grid: {
    label: '网格设置',
    rows: '行数',
    cols: '列数',
  },
  fixed: {
    label: '尺寸设置',
    width: '宽度 (px)',
    height: '高度 (px)',
  },
  custom: {
    label: '自定义切割线',
    hint: '双击画布 = 纵线 · Alt+双击 = 横线 · 拖拽移动 · 右键删除',
    addHorizontal: '+ 横向切割线',
    addVertical: '+ 纵向切割线',
    lines: '条切割线',
    clearAll: '清除全部',
    horizontal: '横线',
    vertical: '纵线',
  },
  export: {
    label: '导出设置',
    quality: '质量',
    sliceCount: '将生成 {count} 张切片',
    download: '下载切片',
    downloadZip: '下载全部 (ZIP)',
    exporting: '导出中...',
    resetImage: '重新选择图片',
  },
  preview: {
    label: '切片预览',
    count: '{count} 张',
    slice: '切片',
  },
  footer: {
    text: 'ImageSplit — 纯前端图片切割工具 · 图片不会上传到服务器',
  },
  canvas: {
    info: '{width} × {height}px · {zoom}%',
    customHint: ' · 双击添加纵线 · Alt+双击添加横线 · 拖拽移动 · 右键删除',
  },
  theme: {
    light: '切换暗色主题',
    dark: '切换亮色主题',
  },
}

const en: Messages = {
  app: {
    title: 'ImageSplit',
    subtitle: 'Image Splitting Tool',
  },
  upload: {
    title: 'Drop image here, or click to select',
    hint: 'Supports PNG, JPG, WebP · Ctrl+V to paste',
  },
  mode: {
    label: 'Split Mode',
    grid: 'Grid Split',
    gridDesc: 'Split evenly by rows × columns',
    custom: 'Custom Lines',
    customDesc: 'Double-click canvas to add lines',
    fixed: 'Fixed Size',
    fixedDesc: 'Split by pixel dimensions',
  },
  grid: {
    label: 'Grid Settings',
    rows: 'Rows',
    cols: 'Columns',
  },
  fixed: {
    label: 'Size Settings',
    width: 'Width (px)',
    height: 'Height (px)',
  },
  custom: {
    label: 'Custom Split Lines',
    hint: 'Double-click = vertical · Alt+dblclick = horizontal · Drag to move · Right-click to delete',
    addHorizontal: '+ Horizontal Line',
    addVertical: '+ Vertical Line',
    lines: 'split lines',
    clearAll: 'Clear All',
    horizontal: 'H-Line',
    vertical: 'V-Line',
  },
  export: {
    label: 'Export Settings',
    quality: 'Quality',
    sliceCount: '{count} slices will be generated',
    download: 'Download Slice',
    downloadZip: 'Download All (ZIP)',
    exporting: 'Exporting...',
    resetImage: 'Choose Another Image',
  },
  preview: {
    label: 'Slice Preview',
    count: '{count} slices',
    slice: 'Slice',
  },
  footer: {
    text: 'ImageSplit — Client-side image splitter · Images never leave your browser',
  },
  canvas: {
    info: '{width} × {height}px · {zoom}%',
    customHint: ' · Dblclick = V-line · Alt+dblclick = H-line · Drag to move · Right-click to delete',
  },
  theme: {
    light: 'Switch to dark theme',
    dark: 'Switch to light theme',
  },
}

export const messages: Record<Locale, Messages> = { en, zh }
