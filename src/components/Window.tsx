import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export interface WindowProps {
  id: string
  title: string
  icon?: ReactNode
  children: ReactNode
  defaultPos?: { x: number | string; y: number | string }
  width?: number | string
  dark?: boolean
  draggable?: boolean
  closable?: boolean
  onClose?: () => void
  className?: string
  style?: React.CSSProperties
  zStart?: number
  bodyClassName?: string
}

let zCounter = 40

/** Retro draggable window. Motion is instant (no physics) — period-accurate. */
export default function Window({
  title,
  icon,
  children,
  defaultPos,
  width,
  dark = false,
  draggable = true,
  closable = true,
  onClose,
  className = '',
  style,
  bodyClassName = '',
}: WindowProps) {
  const [pos, setPos] = useState<{ x: number | string; y: number | string }>(
    defaultPos ?? { x: 0, y: 0 },
  )
  const [z, setZ] = useState(() => ++zCounter)
  const dragRef = useRef<{ dx: number; dy: number } | null>(null)
  const winRef = useRef<HTMLDivElement>(null)

  const bringToFront = useCallback(() => setZ(++zCounter), [])

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (!draggable) return
      bringToFront()
      const rect = winRef.current?.getBoundingClientRect()
      if (!rect) return
      dragRef.current = { dx: e.clientX - rect.left, dy: e.clientY - rect.top }
      ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    },
    [draggable, bringToFront],
  )

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    const d = dragRef.current
    if (!d) return
    const parent = winRef.current?.offsetParent as HTMLElement | null
    const pr = parent?.getBoundingClientRect()
    const nx = e.clientX - (pr?.left ?? 0) - d.dx
    const ny = e.clientY - (pr?.top ?? 0) - d.dy
    setPos({ x: nx, y: Math.max(0, ny) })
  }, [])

  const onPointerUp = useCallback(() => {
    dragRef.current = null
  }, [])

  useEffect(() => {
    const up = () => (dragRef.current = null)
    window.addEventListener('pointerup', up)
    return () => window.removeEventListener('pointerup', up)
  }, [])

  const positioned = defaultPos !== undefined

  return (
    <div
      ref={winRef}
      className={`${dark ? 'chrome-dark' : 'chrome'} p-[3px] ${positioned ? 'absolute' : 'relative'} ${className}`}
      style={{
        width: width ?? '100%',
        ...(positioned ? { left: pos.x, top: pos.y } : {}),
        zIndex: z,
        ...style,
      }}
      onPointerDown={bringToFront}
    >
      <div
        className={`titlebar ${dark ? 'titlebar-dark' : ''} select-none`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {icon && <span className="shrink-0 flex items-center">{icon}</span>}
        <span className="truncate flex-1">{title}</span>
        <span className="flex gap-[2px]">
          <button className="btn-chrome titlebar-btn" aria-label="最小化" tabIndex={-1}>
            ▁
          </button>
          <button className="btn-chrome titlebar-btn" aria-label="最大化" tabIndex={-1}>
            □
          </button>
          {closable && (
            <button
              className="btn-chrome titlebar-btn !text-[#b20610] font-bold"
              aria-label="关闭"
              onClick={(e) => {
                e.stopPropagation()
                onClose?.()
              }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              ✕
            </button>
          )}
        </span>
      </div>
      <div className={`${bodyClassName}`}>{children}</div>
    </div>
  )
}
