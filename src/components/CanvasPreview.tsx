import { useRef, useEffect, useState, useCallback } from 'react'
import { useImageStore } from '../store/useImageStore'
import { computeGridSlices, computeFixedSlices, computeCustomSlices } from '../utils/splitImage'
import type { SliceRect, CustomLine } from '../types'

export function CanvasPreview() {
  const {
    image,
    mode,
    gridConfig,
    fixedConfig,
    customLines,
    addCustomLine,
    removeCustomLine,
    updateCustomLine,
    t,
  } = useImageStore()

  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [draggingLine, setDraggingLine] = useState<string | null>(null)
  const [containerSize, setContainerSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    if (!containerRef.current) return
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      setContainerSize({ w: width, h: height })
    })
    ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!image || !containerSize.w || !containerSize.h) return
    const scaleX = (containerSize.w - 40) / image.width
    const scaleY = (containerSize.h - 40) / image.height
    const fitScale = Math.min(scaleX, scaleY, 1)
    setScale(fitScale)
    setOffset({
      x: (containerSize.w - image.width * fitScale) / 2,
      y: (containerSize.h - image.height * fitScale) / 2,
    })
  }, [image, containerSize])

  const getSliceRects = useCallback((): SliceRect[] => {
    if (!image) return []
    switch (mode) {
      case 'grid':
        return computeGridSlices(image.width, image.height, gridConfig)
      case 'fixed':
        return computeFixedSlices(image.width, image.height, fixedConfig)
      case 'custom':
        return computeCustomSlices(image.width, image.height, customLines)
    }
    return []
  }, [image, mode, gridConfig, fixedConfig, customLines])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !image) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = containerSize.w * window.devicePixelRatio
    canvas.height = containerSize.h * window.devicePixelRatio
    canvas.style.width = `${containerSize.w}px`
    canvas.style.height = `${containerSize.h}px`
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    ctx.clearRect(0, 0, containerSize.w, containerSize.h)

    ctx.save()
    ctx.translate(offset.x, offset.y)
    ctx.scale(scale, scale)
    ctx.drawImage(image.element, 0, 0)

    const rects = getSliceRects()
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.8)'
    ctx.lineWidth = 2 / scale
    ctx.setLineDash([6 / scale, 4 / scale])

    rects.forEach((rect) => {
      ctx.strokeRect(rect.x, rect.y, rect.width, rect.height)
    })

    ctx.setLineDash([])

    if (mode === 'custom') {
      customLines.forEach((line: CustomLine) => {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.9)'
        ctx.lineWidth = 2 / scale
        ctx.beginPath()
        if (line.axis === 'x') {
          ctx.moveTo(line.position, 0)
          ctx.lineTo(line.position, image.height)
        } else {
          ctx.moveTo(0, line.position)
          ctx.lineTo(image.width, line.position)
        }
        ctx.stroke()
      })
    }

    ctx.restore()
  }, [image, scale, offset, containerSize, getSliceRects, mode, customLines])

  const toImageCoords = useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current) return { ix: 0, iy: 0 }
      const rect = containerRef.current.getBoundingClientRect()
      const cx = clientX - rect.left
      const cy = clientY - rect.top
      return {
        ix: (cx - offset.x) / scale,
        iy: (cy - offset.y) / scale,
      }
    },
    [offset, scale]
  )

  const onWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault()
      const factor = e.deltaY > 0 ? 0.9 : 1.1
      const rect = containerRef.current!.getBoundingClientRect()
      const cx = e.clientX - rect.left
      const cy = e.clientY - rect.top
      setScale((s) => Math.max(0.1, Math.min(10, s * factor)))
      setOffset((o) => ({
        x: cx - (cx - o.x) * factor,
        y: cy - (cy - o.y) * factor,
      }))
    },
    []
  )

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (mode === 'custom' && e.button === 0 && !e.shiftKey) {
        const { ix, iy } = toImageCoords(e.clientX, e.clientY)
        if (image && ix >= 0 && ix <= image.width && iy >= 0 && iy <= image.height) {
          const nearLine = customLines.find((line: CustomLine) => {
            if (line.axis === 'x') return Math.abs(line.position - ix) < 8 / scale
            return Math.abs(line.position - iy) < 8 / scale
          })
          if (nearLine) {
            setDraggingLine(nearLine.id)
            ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
            return
          }
        }
      }

      if (e.button === 1 || (e.button === 0 && e.shiftKey)) {
        setIsPanning(true)
        setPanStart({ x: e.clientX - offset.x, y: e.clientY - offset.y })
        ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
      }
    },
    [mode, customLines, toImageCoords, image, scale, offset]
  )

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (draggingLine && image) {
        const { ix, iy } = toImageCoords(e.clientX, e.clientY)
        const line = customLines.find((l: CustomLine) => l.id === draggingLine)
        if (line) {
          const pos = line.axis === 'x'
            ? Math.max(0, Math.min(image.width, ix))
            : Math.max(0, Math.min(image.height, iy))
          updateCustomLine(draggingLine, pos)
        }
        return
      }
      if (isPanning) {
        setOffset({ x: e.clientX - panStart.x, y: e.clientY - panStart.y })
      }
    },
    [draggingLine, isPanning, panStart, toImageCoords, image, customLines, updateCustomLine]
  )

  const onPointerUp = useCallback(() => {
    setIsPanning(false)
    setDraggingLine(null)
  }, [])

  const onDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      if (mode !== 'custom' || !image) return
      const { ix, iy } = toImageCoords(e.clientX, e.clientY)
      if (ix < 0 || ix > image.width || iy < 0 || iy > image.height) return

      const axis: 'x' | 'y' = e.altKey ? 'y' : 'x'
      const position = axis === 'x' ? ix : iy

      addCustomLine({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        axis,
        position,
      })
    },
    [mode, image, toImageCoords, addCustomLine]
  )

  const onContextMenu = useCallback(
    (e: React.MouseEvent) => {
      if (mode !== 'custom' || !image) return
      const { ix, iy } = toImageCoords(e.clientX, e.clientY)
      const nearLine = customLines.find((line: CustomLine) => {
        if (line.axis === 'x') return Math.abs(line.position - ix) < 8 / scale
        return Math.abs(line.position - iy) < 8 / scale
      })
      if (nearLine) {
        e.preventDefault()
        removeCustomLine(nearLine.id)
      }
    },
    [mode, image, customLines, toImageCoords, scale, removeCustomLine]
  )

  if (!image) return null

  return (
    <div
      ref={containerRef}
      className="flex-1 relative overflow-hidden bg-surface-secondary rounded-xl border border-border"
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onDoubleClick={onDoubleClick}
      onContextMenu={onContextMenu}
      style={{ cursor: isPanning ? 'grabbing' : draggingLine ? 'col-resize' : 'crosshair' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute bottom-3 left-3 bg-surface/80 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs text-text-secondary border border-border">
        {t.canvas.info.replace('{width}', String(image.width)).replace('{height}', String(image.height)).replace('{zoom}', String(Math.round(scale * 100)))}
        {mode === 'custom' && t.canvas.customHint}
      </div>
    </div>
  )
}
