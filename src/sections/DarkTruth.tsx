import { useState } from 'react'
import { GlitchText, Marquee, SectionTag } from '../components/bits'
import darkGlitch from '../assets/dark-glitch.webp'

const TRUTHS: [string, string][] = [
  ['屏幕里的笑容', '= 营业'],
  ['彩色的药片', '= 续命'],
  ['100 万粉丝', '≠ 1 个拥抱'],
  ['互联网天使', '= 不存在'],
]

export default function DarkTruth() {
  const [dose, setDose] = useState(0)
  const [burst, setBurst] = useState(false)

  const takePill = () => {
    setDose((v) => v + 1)
    setBurst(true)
    setTimeout(() => setBurst(false), 600)
  }

  return (
    <section id="truth" className="relative bg-[#08030a] overflow-hidden">
      {/* 背景图 */}
      <div className="absolute inset-0">
        <img
          src={darkGlitch}
          alt=""
          className={`h-full w-full object-cover opacity-60 flicker ${burst ? 'glitch-burst' : ''}`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08030a] via-transparent to-[#08030a]" />
        <div className="noise" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-24 md:py-36">
        <SectionTag no="FILE.02" label="TRUTH / 真相.bat" dark />

        <h2 className="mt-10 font-pixel font-black leading-tight text-[11vw] md:text-[84px] text-white">
          「<GlitchText text="天使是不存在的" />」
        </h2>
        <p className="font-crt mt-4 text-xl md:text-2xl text-[#00fdcf] tracking-[0.2em]">
          インターネット・エンジェルは、いない。
        </p>

        <div className="mt-12 grid gap-3 max-w-xl">
          {TRUTHS.map(([a, b], i) => (
            <div
              key={a}
              className="inset-well-dark flex items-center justify-between px-4 py-3 font-crt text-lg md:text-xl"
              style={{ transform: `translateX(${i * 14}px)` }}
            >
              <span className="text-[#ffd7ef]">{a}</span>
              <span className={i === 3 ? 'text-[#ff2ea6]' : 'text-[#b06bff]'}>{b}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <button
            onClick={takePill}
            className="btn-chrome px-6 py-2 font-pixel text-sm !bg-[#ff2ea6] !text-white border !border-black"
          >
            ▣ 服药（{dose} 次）
          </button>
          <p className="font-crt text-[#00fdcf]/80 text-lg">
            {dose === 0 && '副作用：现实感丧失。'}
            {dose > 0 && dose < 3 && '感觉……稍微平静一点了。'}
            {dose >= 3 && dose < 6 && '屏幕开始融化了。'}
            {dose >= 6 && '† 你已经离不开这里了 †'}
          </p>
        </div>
      </div>

      {/* 反向跑马灯 */}
      <div className="relative z-10 border-y border-[#ff2ea6]/40 bg-black/70">
        <Marquee reverse className="py-2" duration={30}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mx-6 font-crt text-lg text-[#ff2ea6]/80 tracking-[0.3em]">
              HELP ME · YOU ARE ALONE · NO SIGNAL · 404 ANGEL NOT FOUND · I'M NOT REAL ·
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
