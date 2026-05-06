import { useEffect, useState, useCallback } from 'react'
import { useImageStore } from '../store/useImageStore'
import { computeGridSlices, computeFixedSlices, computeCustomSlices } from '../utils/splitImage'
import { sliceToBlob } from '../utils/exportSlices'
import type { SliceRect } from '../types'

interface PreviewItem {
  rect: SliceRect
  url: string
}

export function SlicePreview() {
  const { image, mode, gridConfig, fixedConfig, customLines, exportFormat, jpegQuality, t } = useImageStore()
  const [previews, setPreviews] = useState<PreviewItem[]>([])
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const getRects = useCallback((): SliceRect[] => {
    if (!image) return []
    switch (mode) {
      case 'grid':
        return computeGridSlices(image.width, image.height, gridConfig)
      case 'fixed':
        return computeFixedSlices(image.width, image.height, fixedConfig)
      case 'custom':
        return computeCustomSlices(image.width, image.height, customLines)
      default:
        return []
    }
  }, [image, mode, gridConfig, fixedConfig, customLines])

  useEffect(() => {
    if (!image) {
      setPreviews([])
      return
    }

    const rects = getRects()
    if (rects.length === 0 || rects.length > 100) {
      setPreviews([])
      return
    }

    let cancelled = false

    async function generatePreviews() {
      const items: PreviewItem[] = []
      for (const rect of rects) {
        if (cancelled) return
        try {
          const blob = await sliceToBlob(image!.element, rect, exportFormat, jpegQuality)
          items.push({ rect, url: URL.createObjectURL(blob) })
        } catch {
          /* skip failed slices */
        }
      }
      if (!cancelled) setPreviews(items)
    }

    generatePreviews()

    return () => {
      cancelled = true
      previews.forEach((p) => URL.revokeObjectURL(p.url))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [image, getRects, exportFormat, jpegQuality])

  useEffect(() => {
    setSelectedIndex(null)
  }, [previews])

  if (!image || previews.length === 0) return null

  const selected = selectedIndex !== null ? previews[selectedIndex] : null

  return (
    <div className="border-t border-border bg-surface p-4">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-sm font-semibold text-text-primary">{t.preview.label}</h3>
        <span className="text-xs text-text-muted">({t.preview.count.replace('{count}', String(previews.length))})</span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {previews.map((item, i) => (
          <div
            key={i}
            className="shrink-0 flex flex-col items-center gap-1 cursor-pointer"
            onClick={() => setSelectedIndex(i)}
          >
            <div
              className={`w-20 h-20 border rounded-lg overflow-hidden bg-surface-secondary flex items-center justify-center transition-colors ${
                selectedIndex === i ? 'border-accent ring-2 ring-accent/30' : 'border-border hover:border-accent/50'
              }`}
            >
              <img
                src={item.url}
                alt={`Slice ${item.rect.row}-${item.rect.col}`}
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <span className="text-[10px] text-text-muted">
              {item.rect.row},{item.rect.col}
            </span>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-[90vw] max-h-[85vh] bg-surface rounded-2xl border border-border shadow-2xl p-4 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between w-full mb-3">
              <span className="text-sm text-text-secondary">
                {t.preview.slice} [{selected.rect.row}, {selected.rect.col}] · {selected.rect.width}×{selected.rect.height}px
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedIndex(Math.max(0, (selectedIndex ?? 0) - 1))}
                  disabled={selectedIndex === 0}
                  className="px-2 py-1 text-xs rounded border border-border hover:bg-surface-hover text-text-secondary disabled:opacity-30"
                >
                  ←
                </button>
                <span className="text-xs text-text-muted">
                  {(selectedIndex ?? 0) + 1} / {previews.length}
                </span>
                <button
                  onClick={() => setSelectedIndex(Math.min(previews.length - 1, (selectedIndex ?? 0) + 1))}
                  disabled={selectedIndex === previews.length - 1}
                  className="px-2 py-1 text-xs rounded border border-border hover:bg-surface-hover text-text-secondary disabled:opacity-30"
                >
                  →
                </button>
                <button
                  onClick={() => setSelectedIndex(null)}
                  className="ml-2 px-2 py-1 text-xs rounded border border-border hover:bg-surface-hover text-text-secondary"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center overflow-auto">
              <img
                src={selected.url}
                alt={`Slice ${selected.rect.row}-${selected.rect.col}`}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
                style={{ imageRendering: selected.rect.width < 200 ? 'pixelated' : 'auto' }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
