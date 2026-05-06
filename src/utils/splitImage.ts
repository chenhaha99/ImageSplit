import type { GridConfig, FixedSizeConfig, CustomLine, SliceRect } from '../types'

export function computeGridSlices(
  imgWidth: number,
  imgHeight: number,
  config: GridConfig
): SliceRect[] {
  const { rows, cols } = config
  const sliceW = Math.floor(imgWidth / cols)
  const sliceH = Math.floor(imgHeight / rows)
  const rects: SliceRect[] = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isLastCol = c === cols - 1
      const isLastRow = r === rows - 1
      rects.push({
        x: c * sliceW,
        y: r * sliceH,
        width: isLastCol ? imgWidth - c * sliceW : sliceW,
        height: isLastRow ? imgHeight - r * sliceH : sliceH,
        row: r,
        col: c,
      })
    }
  }
  return rects
}

export function computeFixedSlices(
  imgWidth: number,
  imgHeight: number,
  config: FixedSizeConfig
): SliceRect[] {
  const { width, height } = config
  if (width <= 0 || height <= 0) return []

  const cols = Math.ceil(imgWidth / width)
  const rows = Math.ceil(imgHeight / height)
  const rects: SliceRect[] = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * width
      const y = r * height
      rects.push({
        x,
        y,
        width: Math.min(width, imgWidth - x),
        height: Math.min(height, imgHeight - y),
        row: r,
        col: c,
      })
    }
  }
  return rects
}

export function computeCustomSlices(
  imgWidth: number,
  imgHeight: number,
  lines: CustomLine[]
): SliceRect[] {
  const xPositions = [
    0,
    ...lines
      .filter((l) => l.axis === 'x')
      .map((l) => Math.round(l.position))
      .sort((a, b) => a - b),
    imgWidth,
  ]
  const yPositions = [
    0,
    ...lines
      .filter((l) => l.axis === 'y')
      .map((l) => Math.round(l.position))
      .sort((a, b) => a - b),
    imgHeight,
  ]

  const uniqueX = [...new Set(xPositions)]
  const uniqueY = [...new Set(yPositions)]
  const rects: SliceRect[] = []

  for (let r = 0; r < uniqueY.length - 1; r++) {
    for (let c = 0; c < uniqueX.length - 1; c++) {
      const x = uniqueX[c]
      const y = uniqueY[r]
      const w = uniqueX[c + 1] - x
      const h = uniqueY[r + 1] - y
      if (w > 0 && h > 0) {
        rects.push({ x, y, width: w, height: h, row: r, col: c })
      }
    }
  }
  return rects
}
