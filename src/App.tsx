import { useState } from 'react'
import BootScreen from './components/BootScreen'
import Taskbar from './components/Taskbar'
import { PixelHeart, PixelPill, PixelStar } from './components/bits'
import Hero from './sections/Hero'
import Story from './sections/Story'
import DarkTruth from './sections/DarkTruth'
import Characters from './sections/Characters'
import Stream from './sections/Stream'
import Endings from './sections/Endings'

export default function App() {
  const [booted, setBooted] = useState(false)

  return (
    <div className="relative">
      {!booted && <BootScreen onEnter={() => setBooted(true)} />}

      {/* 全局 CRT 覆盖层 */}
      <div className="scanlines" />
      <div className="crt-vignette" />

      {/* 漂浮彩蛋元素（横穿视口的像素小物） */}
      {booted && (
        <>
          <div className="flier">
            <span>
              <PixelHeart size={26} />
            </span>
          </div>
          <div className="flier f2">
            <span>
              <PixelPill size={22} />
            </span>
          </div>
          <div className="flier f3">
            <span>
              <PixelStar size={18} color="#00fdcf" />
            </span>
          </div>
        </>
      )}

      <main className={booted ? '' : 'invisible h-screen overflow-hidden'}>
        <Hero />
        <Story />
        <DarkTruth />
        <Characters />
        <Stream />
        <Endings />
      </main>

      {booted && (
        <Taskbar
          onStart={() => document.getElementById('desktop')?.scrollIntoView({ behavior: 'smooth' })}
        />
      )}
    </div>
  )
}
