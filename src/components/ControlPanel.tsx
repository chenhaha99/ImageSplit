import { useCallback, useState } from 'react'
import { useImageStore } from '../store/useImageStore'
import { computeGridSlices, computeFixedSlices, computeCustomSlices } from '../utils/splitImage'
import { exportAllSlices } from '../utils/exportSlices'
import type { SplitMode, ExportFormat, SliceRect } from '../types'

const FORMAT_OPTIONS: { value: ExportFormat; label: string }[] = [
  { value: 'png', label: 'PNG' },
  { value: 'jpeg', label: 'JPEG' },
  { value: 'webp', label: 'WebP' },
]

export function ControlPanel() {
  const {
    image,
    mode,
    setMode,
    gridConfig,
    setGridConfig,
    fixedConfig,
    setFixedConfig,
    customLines,
    addCustomLine,
    removeCustomLine,
    clearCustomLines,
    exportFormat,
    setExportFormat,
    jpegQuality,
    setJpegQuality,
    reset,
    t,
  } = useImageStore()

  const [exporting, setExporting] = useState(false)

  const getSliceCount = useCallback((): number => {
    if (!image) return 0
    switch (mode) {
      case 'grid':
        return computeGridSlices(image.width, image.height, gridConfig).length
      case 'fixed':
        return computeFixedSlices(image.width, image.height, fixedConfig).length
      case 'custom':
        return computeCustomSlices(image.width, image.height, customLines).length
      default:
        return 0
    }
  }, [image, mode, gridConfig, fixedConfig, customLines])

  const handleExport = useCallback(async () => {
    if (!image) return
    setExporting(true)
    try {
      let rects: SliceRect[]
      switch (mode) {
        case 'grid':
          rects = computeGridSlices(image.width, image.height, gridConfig)
          break
        case 'fixed':
          rects = computeFixedSlices(image.width, image.height, fixedConfig)
          break
        case 'custom':
          rects = computeCustomSlices(image.width, image.height, customLines)
          break
      }
      await exportAllSlices(image.element, rects, image.name, exportFormat, jpegQuality)
    } finally {
      setExporting(false)
    }
  }, [image, mode, gridConfig, fixedConfig, customLines, exportFormat, jpegQuality])

  if (!image) return null

  const sliceCount = getSliceCount()

  return (
    <aside className="w-72 shrink-0 border-l border-border bg-surface p-5 overflow-y-auto flex flex-col gap-5">
      <section>
        <h3 className="text-sm font-semibold text-text-primary mb-3">{t.mode.label}</h3>
        <div className="flex flex-col gap-2">
          {([
            { value: 'grid' as SplitMode, label: t.mode.grid, desc: t.mode.gridDesc },
            { value: 'custom' as SplitMode, label: t.mode.custom, desc: t.mode.customDesc },
            { value: 'fixed' as SplitMode, label: t.mode.fixed, desc: t.mode.fixedDesc },
          ]).map((opt) => (
            <button
              key={opt.value}
              onClick={() => setMode(opt.value)}
              className={`text-left px-3 py-2.5 rounded-lg border transition-colors ${
                mode === opt.value
                  ? 'border-accent bg-accent-light text-accent'
                  : 'border-border hover:border-text-muted text-text-secondary'
              }`}
            >
              <div className="text-sm font-medium">{opt.label}</div>
              <div className="text-xs mt-0.5 opacity-70">{opt.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {mode === 'grid' && (
        <section>
          <h3 className="text-sm font-semibold text-text-primary mb-3">{t.grid.label}</h3>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-text-muted">{t.grid.rows}</span>
              <input
                type="number"
                min={1}
                max={50}
                value={gridConfig.rows}
                onChange={(e) => setGridConfig({ rows: Math.max(1, parseInt(e.target.value) || 1) })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-surface-secondary text-text-primary text-sm focus:outline-none focus:border-accent"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs text-text-muted">{t.grid.cols}</span>
              <input
                type="number"
                min={1}
                max={50}
                value={gridConfig.cols}
                onChange={(e) => setGridConfig({ cols: Math.max(1, parseInt(e.target.value) || 1) })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-surface-secondary text-text-primary text-sm focus:outline-none focus:border-accent"
              />
            </label>
          </div>
        </section>
      )}

      {mode === 'fixed' && (
        <section>
          <h3 className="text-sm font-semibold text-text-primary mb-3">{t.fixed.label}</h3>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-text-muted">{t.fixed.width}</span>
              <input
                type="number"
                min={1}
                value={fixedConfig.width}
                onChange={(e) => setFixedConfig({ width: Math.max(1, parseInt(e.target.value) || 1) })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-surface-secondary text-text-primary text-sm focus:outline-none focus:border-accent"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs text-text-muted">{t.fixed.height}</span>
              <input
                type="number"
                min={1}
                value={fixedConfig.height}
                onChange={(e) => setFixedConfig({ height: Math.max(1, parseInt(e.target.value) || 1) })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-surface-secondary text-text-primary text-sm focus:outline-none focus:border-accent"
              />
            </label>
          </div>
        </section>
      )}

      {mode === 'custom' && (
        <section>
          <h3 className="text-sm font-semibold text-text-primary mb-3">{t.custom.label}</h3>
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => {
                if (!image) return
                addCustomLine({
                  id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                  axis: 'y',
                  position: image.height / 2,
                })
              }}
              className="flex-1 px-2 py-2 rounded-lg text-xs font-medium border border-border hover:border-accent hover:bg-accent-light text-text-secondary transition-colors"
            >
              {t.custom.addHorizontal}
            </button>
            <button
              onClick={() => {
                if (!image) return
                addCustomLine({
                  id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                  axis: 'x',
                  position: image.width / 2,
                })
              }}
              className="flex-1 px-2 py-2 rounded-lg text-xs font-medium border border-border hover:border-accent hover:bg-accent-light text-text-secondary transition-colors"
            >
              {t.custom.addVertical}
            </button>
          </div>
          <p className="text-xs text-text-muted mb-2">
            {t.custom.hint}
          </p>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">{customLines.length} {t.custom.lines}</span>
            {customLines.length > 0 && (
              <button
                onClick={clearCustomLines}
                className="text-xs text-danger hover:underline"
              >
                {t.custom.clearAll}
              </button>
            )}
          </div>
          {customLines.length > 0 && (
            <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
              {customLines.map((line) => (
                <div
                  key={line.id}
                  className="flex items-center justify-between px-2 py-1 rounded bg-surface-secondary text-xs"
                >
                  <span className="text-text-secondary">
                    {line.axis === 'y' ? t.custom.horizontal : t.custom.vertical} · {Math.round(line.position)}px
                  </span>
                  <button
                    onClick={() => removeCustomLine(line.id)}
                    className="text-text-muted hover:text-danger transition-colors ml-2"
                    title=""
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section>
        <h3 className="text-sm font-semibold text-text-primary mb-3">{t.export.label}</h3>
        <div className="flex gap-2 mb-3">
          {FORMAT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setExportFormat(opt.value)}
              className={`flex-1 px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                exportFormat === opt.value
                  ? 'border-accent bg-accent-light text-accent'
                  : 'border-border hover:border-text-muted text-text-secondary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {(exportFormat === 'jpeg' || exportFormat === 'webp') && (
          <label className="flex flex-col gap-1">
            <div className="flex justify-between text-xs">
              <span className="text-text-muted">{t.export.quality}</span>
              <span className="text-text-secondary">{jpegQuality}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={jpegQuality}
              onChange={(e) => setJpegQuality(parseInt(e.target.value))}
              className="w-full accent-accent"
            />
          </label>
        )}
      </section>

      <div className="mt-auto flex flex-col gap-2">
        <div className="text-center text-sm text-text-muted mb-1">
          {t.export.sliceCount.replace('{count}', String(sliceCount))}
        </div>
        <button
          onClick={handleExport}
          disabled={exporting || sliceCount === 0}
          className="w-full py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {exporting ? t.export.exporting : sliceCount <= 1 ? t.export.download : t.export.downloadZip}
        </button>
        <button
          onClick={reset}
          className="w-full py-2 rounded-xl border border-border text-text-secondary text-sm hover:bg-surface-hover transition-colors"
        >
          {t.export.resetImage}
        </button>
      </div>
    </aside>
  )
}
