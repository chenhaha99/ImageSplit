export type SplitMode = 'grid' | 'custom' | 'fixed'

export type ExportFormat = 'png' | 'jpeg' | 'webp'

export interface GridConfig {
  rows: number
  cols: number
}

export interface FixedSizeConfig {
  width: number
  height: number
}

export interface CustomLine {
  id: string
  axis: 'x' | 'y'
  position: number
}

export interface SliceRect {
  x: number
  y: number
  width: number
  height: number
  row: number
  col: number
}

export interface SliceData {
  rect: SliceRect
  blob: Blob | null
  previewUrl: string | null
}

export interface ImageInfo {
  file: File
  element: HTMLImageElement
  width: number
  height: number
  name: string
}
