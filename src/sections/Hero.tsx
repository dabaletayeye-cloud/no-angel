import { useEffect, useState } from 'react'
import Window from '../components/Window'
import { GlitchText, Marquee, PixelHeart, PixelPill, PixelStar, PixelWing } from '../components/bits'
import angel from '../assets/angel.webp'

function DeskIcon({ label, href, glyph }: { label: string; href: string; glyph: string }) {
  return (
    <a href={href} className="desk-icon">
      <span className="chrome w-11 h-11 grid place-items-center font-crt text-2xl text-[#ff2ea6]">
        {glyph}
      </span>
      <span className="font-pixel">{label}</span>
    </a>
  )
}

export default function Hero() {
  const [followers, setFollowers] = useState(1024576)
  const [burst, setBurst] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setFollowers((v) => v + Math.floor(Math.random() * 37)), 1400)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="desktop" className="relative min-h-screen wallpaper-day overflow-hidden pb-24">
      {/* 桌面图标列 */}
      <div className="absolute left-4 top-6 z-20 flex flex-col gap-5 md:left-8 md:top-10">
        <DeskIcon label="直播.exe" href="#stream" glyph="▶" />
        <DeskIcon label="糖糖日记.txt" href="#story" glyph="✎" />
        <DeskIcon label="真相.bat" href="#truth" glyph="!?" />
        <button className="desk-icon" onClick={() => setBurst((v) => v + 1)}>
          <span className="chrome w-11 h-11 grid place-items-center font-crt text-2xl text-[#a85c8f]">
            ♺
          </span>
          <span className="font-pixel">回收站</span>
        </button>
      </div>

      {/* 天使立绘 */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-[62vh] md:h-[82vh] md:right-[3vw]">
        <img
          src={angel}
          alt="互联网天使 超天酱"
          className="float-y h-full w-auto object-contain drop-shadow-[0_18px_30px_rgba(168,92,143,0.45)]"
        />
      </div>

      {/* 主窗口 */}
      <Window
        id="kangel"
        title="KANGEL.EXE — 実行中"
        icon={<PixelHeart size={14} />}
        defaultPos={{ x: '14%', y: '9%' }}
        width="min(600px, 88vw)"
        bodyClassName="p-5 md:p-7"
      >
        <div className="flex items-center gap-2 text-[#a85c8f] font-pixel text-sm tracking-[0.25em]">
          <PixelWing size={22} />
          INTERNET ANGEL 降臨
          <PixelWing size={22} />
        </div>
        <h1 className="mt-4 font-pixel font-black leading-[1.05] text-[13vw] md:text-[72px] text-[#2b0a22]">
          天使是
          <GlitchText text="不存在" className="text-[#ff2ea6]" />
          的
        </h1>
        <p className="font-crt mt-2 text-xl md:text-2xl text-[#b06bff] tracking-wider">
          NEEDY GIRL OVERDOSE — 超絶最かわてんしちゃん
        </p>
        <div className="inset-well mt-5 px-4 py-3 text-sm leading-7 text-[#4b1e3d]">
          宅宅们晚上好！这里是互联网天使・<b className="text-[#ff2ea6]">超天酱</b>的官方网站。
          主播女孩重度依赖主题站——承载笑容、药水与 100 万关注的电子天堂（暂定）。
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="#stream"
            className="btn-chrome px-5 py-2 font-pixel text-sm text-[#2b0a22] bg-[#fff200]"
          >
            ▶ 进入直播间
          </a>
          <a href="#truth" className="btn-chrome px-5 py-2 font-pixel text-sm text-[#2b0a22]">
            ？ 天使的真相
          </a>
          <span className="inset-well ml-auto px-3 py-2 font-crt text-lg text-[#ff2ea6]">
            关注 {followers.toLocaleString()}
          </span>
        </div>
      </Window>

      {/* 系统提示窗 */}
      <Window
        id="warning"
        title="系统提示"
        defaultPos={{ x: '58%', y: '58%' }}
        width="min(320px, 80vw)"
        className={burst ? 'glitch-burst' : ''}
        key={burst}
        bodyClassName="p-4"
      >
        <div className="flex gap-3 items-start">
          <span className="chrome w-10 h-10 shrink-0 grid place-items-center font-crt text-2xl text-[#fff200] bg-[#2b0a22]">
            !
          </span>
          <p className="text-sm leading-6 text-[#4b1e3d]">
            警告：你所寻找的天使，<b>并不存在于互联网的任何地方。</b>
            <br />
            是否继续注视屏幕？
          </p>
        </div>
        <div className="mt-3 flex justify-center gap-3">
          <button
            className="btn-chrome px-6 py-1 font-pixel text-xs text-[#2b0a22]"
            onClick={() => setBurst((v) => v + 1)}
          >
            继续注视
          </button>
        </div>
      </Window>

      {/* 配信通知窗 */}
      <Window
        id="notice"
        title="配信スケジュール"
        icon={<PixelStar size={13} />}
        defaultPos={{ x: '70%', y: '7%' }}
        width="min(280px, 76vw)"
        bodyClassName="p-4"
        className="hidden lg:block"
      >
        <div className="flex items-center gap-2">
          <span className="bg-[#ff2ea6] text-white font-crt px-2 py-[1px] text-sm blink-hard">LIVE</span>
          <span className="font-pixel text-sm text-[#2b0a22]">今日 21:00〜</span>
        </div>
        <p className="mt-2 text-sm leading-6 text-[#4b1e3d]">
          「读评论！宅宅们的爱，超天酱全部收下哦 †」
        </p>
        <div className="meter mt-3 inset-well">
          {Array.from({ length: 18 }).map((_, i) => (
            <i key={i} className={i < 14 ? 'on-pink' : ''} />
          ))}
        </div>
        <p className="font-crt text-sm text-[#a85c8f] mt-1">人气充电中… 78%</p>
      </Window>

      {/* 底部跑马灯 */}
      <div className="absolute bottom-12 left-0 right-0 z-20 border-y-2 border-[#2b0a22] bg-[#fff200]">
        <Marquee className="py-1" duration={22}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mx-4 flex items-center gap-4 font-pixel text-sm text-[#2b0a22]">
              †昇天† <PixelStar size={14} color="#ff2ea6" /> INTERNET ANGEL <PixelHeart size={14} />
              超絶最かわてんしちゃん <PixelPill size={14} /> 目指せ！フォロワー100万人
              <PixelStar size={14} color="#b06bff" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
