import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import type { ExportFormat, SliceRect } from '../types'

function getMimeType(format: ExportFormat): string {
  const map: Record<ExportFormat, string> = {
    png: 'image/png',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
  }
  return map[format]
}

export function sliceToBlob(
  img: HTMLImageElement,
  rect: SliceRect,
  format: ExportFormat,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    canvas.width = rect.width
    canvas.height = rect.height
    const ctx = canvas.getContext('2d')
    if (!ctx) return reject(new Error('Canvas context unavailable'))

    ctx.drawImage(
      img,
      rect.x,
      rect.y,
      rect.width,
      rect.height,
      0,
      0,
      rect.width,
      rect.height
    )

    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error('Failed to create blob'))
      },
      getMimeType(format),
      format === 'jpeg' || format === 'webp' ? quality / 100 : undefined
    )
  })
}

export async function exportAllSlices(
  img: HTMLImageElement,
  rects: SliceRect[],
  baseName: string,
  format: ExportFormat,
  quality: number
): Promise<void> {
  if (rects.length === 0) return

  if (rects.length === 1) {
    const blob = await sliceToBlob(img, rects[0], format, quality)
    saveAs(blob, `${baseName}_0_0.${format}`)
    return
  }

  const zip = new JSZip()
  const promises = rects.map(async (rect) => {
    const blob = await sliceToBlob(img, rect, format, quality)
    zip.file(`${baseName}_${rect.row}_${rect.col}.${format}`, blob)
  })

  await Promise.all(promises)
  const zipBlob = await zip.generateAsync({ type: 'blob' })
  saveAs(zipBlob, `${baseName}_slices.zip`)
}
