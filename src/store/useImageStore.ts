import { create, type StateCreator } from 'zustand'
import type {
  SplitMode,
  ExportFormat,
  GridConfig,
  FixedSizeConfig,
  CustomLine,
  SliceData,
  ImageInfo,
} from '../types'
import { type Locale, messages, type Messages } from '../i18n'

interface ImageStore {
  image: ImageInfo | null
  mode: SplitMode
  gridConfig: GridConfig
  fixedConfig: FixedSizeConfig
  customLines: CustomLine[]
  exportFormat: ExportFormat
  jpegQuality: number
  slices: SliceData[]
  theme: 'light' | 'dark'
  locale: Locale
  t: Messages

  setImage: (image: ImageInfo | null) => void
  setMode: (mode: SplitMode) => void
  setGridConfig: (config: Partial<GridConfig>) => void
  setFixedConfig: (config: Partial<FixedSizeConfig>) => void
  addCustomLine: (line: CustomLine) => void
  removeCustomLine: (id: string) => void
  updateCustomLine: (id: string, position: number) => void
  clearCustomLines: () => void
  setExportFormat: (format: ExportFormat) => void
  setJpegQuality: (quality: number) => void
  setSlices: (slices: SliceData[]) => void
  toggleTheme: () => void
  toggleLocale: () => void
  reset: () => void
}

const getInitialLocale = (): Locale => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('image-split-locale')
    if (saved === 'en' || saved === 'zh') return saved
    return navigator.language.startsWith('zh') ? 'zh' : 'en'
  }
  return 'en'
}

const getInitialTheme = (): 'light' | 'dark' => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('image-split-theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

const storeCreator: StateCreator<ImageStore> = (set) => ({
  image: null,
  mode: 'grid',
  gridConfig: { rows: 2, cols: 2 },
  fixedConfig: { width: 200, height: 200 },
  customLines: [],
  exportFormat: 'png',
  jpegQuality: 90,
  slices: [],
  theme: getInitialTheme(),
  locale: getInitialLocale(),
  t: messages[getInitialLocale()],

  setImage: (image: ImageInfo | null) => set({ image, slices: [], customLines: [] }),
  setMode: (mode: SplitMode) => set({ mode, slices: [] }),
  setGridConfig: (config: Partial<GridConfig>) =>
    set((state: ImageStore) => ({
      gridConfig: { ...state.gridConfig, ...config },
      slices: [],
    })),
  setFixedConfig: (config: Partial<FixedSizeConfig>) =>
    set((state: ImageStore) => ({
      fixedConfig: { ...state.fixedConfig, ...config },
      slices: [],
    })),
  addCustomLine: (line: CustomLine) =>
    set((state: ImageStore) => ({
      customLines: [...state.customLines, line],
      slices: [],
    })),
  removeCustomLine: (id: string) =>
    set((state: ImageStore) => ({
      customLines: state.customLines.filter((l: CustomLine) => l.id !== id),
      slices: [],
    })),
  updateCustomLine: (id: string, position: number) =>
    set((state: ImageStore) => ({
      customLines: state.customLines.map((l: CustomLine) =>
        l.id === id ? { ...l, position } : l
      ),
      slices: [],
    })),
  clearCustomLines: () => set({ customLines: [], slices: [] }),
  setExportFormat: (exportFormat: ExportFormat) => set({ exportFormat }),
  setJpegQuality: (jpegQuality: number) => set({ jpegQuality }),
  setSlices: (slices: SliceData[]) => set({ slices }),
  toggleTheme: () =>
    set((state: ImageStore) => {
      const next = state.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('image-split-theme', next)
      return { theme: next }
    }),
  toggleLocale: () =>
    set((state: ImageStore) => {
      const next: Locale = state.locale === 'en' ? 'zh' : 'en'
      localStorage.setItem('image-split-locale', next)
      return { locale: next, t: messages[next] }
    }),
  reset: () =>
    set({
      image: null,
      mode: 'grid' as SplitMode,
      gridConfig: { rows: 2, cols: 2 },
      fixedConfig: { width: 200, height: 200 },
      customLines: [],
      slices: [],
    }),
})

export const useImageStore = create<ImageStore>(storeCreator)
