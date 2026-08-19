import type { ReactNode } from 'react'

/* ---------- pixel SVG assets (code-drawn, crisp at any size) ---------- */

export function PixelHeart({ size = 24, color = '#ff2ea6' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 11" shapeRendering="crispEdges" aria-hidden>
      <path
        d="M2 0h3v1h1V0h4v2h1v4h-1v1h-1v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V2h1V0z"
        fill={color}
      />
      <rect x="2" y="2" width="2" height="2" fill="#fff" opacity="0.75" />
    </svg>
  )
}

export function PixelPill({ size = 24, a = '#ff2ea6', b = '#ffffff' }: { size?: number; a?: string; b?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden transform="rotate(45 7 7)">
      <path d="M4 1h6v1h2v2h1v6h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2V1z" fill={b} />
      <path d="M4 1h3v12H4v-1H2v-2H1V4h1V2h2V1z" fill={a} />
      <rect x="4" y="3" width="2" height="2" fill="#fff" opacity="0.6" />
    </svg>
  )
}

export function PixelWing({ size = 28, color = '#ffffff' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 10" shapeRendering="crispEdges" aria-hidden>
      <path
        d="M0 0h6v1h3v1h2v1h2v1h1v2h-2v1h-3v1H6v1H3v1H0V8h2V7H1V6H0V0z"
        fill={color}
        stroke="#e3a4cd"
        strokeWidth="0.6"
      />
    </svg>
  )
}

export function PixelStar({ size = 20, color = '#fff200' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden>
      <path
        d="M5 0h1v3h3V2h1v1h1v1H9v1h2v1H9v1h2v1h-1v1H9v1H8V8H6v3H5V8H3v1H2V9H1V8H0V7h2V6H0V5h2V4H1V3h1V2h1v1h2V0z"
        fill={color}
      />
    </svg>
  )
}

/* ---------- glitch text ---------- */

export function GlitchText({
  text,
  className = '',
  as: Tag = 'span',
}: {
  text: string
  className?: string
  as?: 'span' | 'h1' | 'h2' | 'div' | 'p'
}) {
  return (
    <Tag className={`glitch ${className}`} data-text={text}>
      {text}
    </Tag>
  )
}

/* ---------- marquee ---------- */

export function Marquee({
  children,
  reverse = false,
  className = '',
  duration = 26,
}: {
  children: ReactNode
  reverse?: boolean
  className?: string
  duration?: number
}) {
  return (
    <div className={`marquee ${className}`}>
      <div
        className={`marquee-track ${reverse ? 'reverse' : ''}`}
        style={{ animationDuration: `${duration}s` }}
      >
        <span className="flex shrink-0 items-center">{children}</span>
        <span className="flex shrink-0 items-center" aria-hidden>
          {children}
        </span>
      </div>
    </div>
  )
}

/* ---------- section heading styled as a system dialog strip ---------- */

export function SectionTag({
  no,
  label,
  dark = false,
}: {
  no: string
  label: string
  dark?: boolean
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`font-crt text-lg px-2 py-[1px] ${
          dark ? 'bg-[#ff2ea6] text-black' : 'bg-[#2b0a22] text-[#ffe0f1]'
        }`}
      >
        {no}
      </span>
      <span
        className={`font-pixel text-sm tracking-[0.3em] ${dark ? 'text-[#00fdcf]' : 'text-[#a85c8f]'}`}
      >
        {label}
      </span>
      <span className={`h-[2px] flex-1 ${dark ? 'bg-[#3a0a2c]' : 'bg-[#e3a4cd]'}`} />
    </div>
  )
}
