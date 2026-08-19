import { useEffect, useState } from 'react'
import { PixelHeart } from './bits'

const NAV = [
  { href: '#desktop', label: '桌面' },
  { href: '#story', label: '故事' },
  { href: '#truth', label: '真相' },
  { href: '#chara', label: '角色' },
  { href: '#stream', label: '直播' },
  { href: '#endings', label: '结局' },
]

export default function Taskbar({ onStart }: { onStart: () => void }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')
  const ss = String(now.getSeconds()).padStart(2, '0')

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] chrome !shadow-none border-t-2 border-t-white">
      <div className="flex items-center gap-2 px-2 py-[5px]">
        <button
          className="btn-chrome flex items-center gap-2 px-3 py-1 font-pixel text-sm text-[#2b0a22]"
          onClick={onStart}
        >
          <PixelHeart size={16} />
          开始
        </button>
        <span className="w-[2px] self-stretch bg-[#e3a4cd] shadow-[1px_0_0_#fff]" />
        <nav className="hidden md:flex gap-1">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="btn-chrome px-3 py-1 font-pixel text-xs text-[#4b1e3d] hover:bg-[#ffd0ea]"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex-1" />
        <div className="inset-well px-3 py-[3px] font-crt text-lg text-[#2b0a22] flex items-center gap-2">
          <span className="text-[#ff2ea6]">†昇天†</span>
          <span>
            {hh}:{mm}
            <span className="blink-hard">:</span>
            {ss}
          </span>
        </div>
      </div>
    </div>
  )
}
