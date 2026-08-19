import { useEffect, useState } from 'react'
import { PixelHeart } from './bits'

const BOOT_LINES = [
  'TENSHI BIOS v2.03 — 自检中……',
  '内存检测: 65536KB OK',
  '互联网连接: 已连接 (无限大)',
  '加载模块: KANGEL.SYS ............ OK',
  '加载模块: AME.SYS .............. OK',
  '加载模块: P_CHAN.DRV ........... OK',
  '好感度: ?? / 压力: ?? / 阴暗度: ??',
  '',
  '正在启动 INTERNET ANGEL OS …',
]

export default function BootScreen({ onEnter }: { onEnter: () => void }) {
  const [lines, setLines] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (lines < BOOT_LINES.length) {
      const t = setTimeout(() => setLines((v) => v + 1), 230)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setReady(true), 420)
    return () => clearTimeout(t)
  }, [lines])

  return (
    <div
      className="fixed inset-0 z-[200] bg-[#08030a] flex items-center justify-center p-6"
      onClick={() => ready && onEnter()}
    >
      <div className="w-full max-w-2xl font-crt text-xl md:text-2xl leading-relaxed">
        <div className="flex items-center gap-3 mb-8">
          <PixelHeart size={28} />
          <span className="text-[#ff2ea6] tracking-widest">INTERNET ANGEL OS</span>
        </div>
        {BOOT_LINES.slice(0, lines).map((l, i) => (
          <p key={i} className="text-[#ffd7ef]/90 whitespace-pre">
            {l || ' '}
          </p>
        ))}
        {!ready && <span className="text-[#00fdcf] blink-hard">▊</span>}
        {ready && (
          <div className="mt-10 text-center">
            <p className="text-[#fff200] text-2xl md:text-3xl tracking-[0.4em] blink-hard">
              点 击 任 意 处 进 入
            </p>
            <p className="text-[#ff2ea6]/70 mt-3 text-lg">PRESS ANY KEY †</p>
          </div>
        )}
      </div>
    </div>
  )
}
