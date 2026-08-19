import { useEffect, useRef, useState } from 'react'
import Window from '../components/Window'
import { PixelHeart, SectionTag } from '../components/bits'
import angel from '../assets/angel.webp'

const CHAT_POOL = [
  ['宅宅_001', '超天酱今天也好可爱！！'],
  ['升天预备军', '†昇天† †昇天†'],
  ['匿名', '老婆看我一眼'],
  ['奶油泡芙', '这个笑容是真实存在的吗'],
  ['P酱保护协会', '今天的药水按时喝了吗？'],
  ['电波系少年', '互联网天使降临！！'],
  ['路过的anti', '假笑也太明显了吧'],
  ['宅宅_002', '楼上anti已拉黑^^'],
  ['甜甜圈', '超天酱的声音治愈我一整年'],
  ['404', '天使……真的存在吗'],
  ['老粉一枚', '从1000粉看到现在，哭了'],
  ['黑猫', '弹幕刷起来！目标100万！'],
  ['药丸专家', '那个瓶子里装的是糖对吧…对吧？'],
  ['互联网住民', '已截图，今晚的做梦素材有了'],
]

type MeterKey = 'love' | 'stress' | 'dark'

export default function Stream() {
  const [chat, setChat] = useState<[string, string][]>(CHAT_POOL.slice(0, 6) as [string, string][])
  const [viewers, setViewers] = useState(50312)
  const [meters, setMeters] = useState<Record<MeterKey, number>>({ love: 62, stress: 45, dark: 30 })
  const chatRef = useRef<HTMLDivElement>(null)
  const poolIdx = useRef(6)

  useEffect(() => {
    const t = setInterval(() => {
      setChat((prev) => {
        const next = [...prev, CHAT_POOL[poolIdx.current % CHAT_POOL.length] as [string, string]]
        poolIdx.current += 1
        return next.slice(-14)
      })
      setViewers((v) => v + Math.floor(Math.random() * 120))
      setMeters((m) => ({
        love: Math.min(100, Math.max(20, m.love + (Math.random() > 0.5 ? 1 : -1))),
        stress: Math.min(100, Math.max(10, m.stress + (Math.random() > 0.45 ? 2 : -1))),
        dark: Math.min(100, Math.max(5, m.dark + (Math.random() > 0.6 ? 1 : -0.5))),
      }))
    }, 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight })
  }, [chat])

  const meterRow = (label: string, key: MeterKey, color: string) => {
    const val = meters[key]
    const blocks = 20
    const on = Math.round((val / 100) * blocks)
    return (
      <div className="flex items-center gap-3">
        <span className="font-pixel text-sm text-[#ffd7ef] w-16">{label}</span>
        <div className="meter inset-well-dark flex-1">
          {Array.from({ length: blocks }).map((_, i) => (
            <i
              key={i}
              className={i < on ? color : 'on-dim'}
              style={{ transition: 'background 0.4s steps(2)' }}
            />
          ))}
        </div>
        <span className="font-crt text-lg text-[#00fdcf] w-12 text-right">{Math.round(val)}%</span>
      </div>
    )
  }

  return (
    <section id="stream" className="relative bg-[#0c020a] py-20 md:py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionTag no="FILE.04" label="STREAM / 直播.exe" dark />

        <Window
          id="live"
          title="KANGEL LIVE — 配信中（第 27 日目）"
          icon={<PixelHeart size={13} />}
          dark
          draggable={false}
          closable={false}
          className="mt-10 w-full"
          bodyClassName="p-3"
        >
          <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
            {/* 画面 */}
            <div className="inset-well-dark relative overflow-hidden h-[340px] md:h-[420px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#3a0a2c_0%,#05010a_70%)]" />
              <img
                src={angel}
                alt="超天酱直播中"
                className="relative mx-auto h-full object-contain flicker"
              />
              <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.25)_0_1px,transparent_1px_3px)]" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="bg-[#ff2ea6] px-2 py-[1px] font-crt text-base text-white blink-hard">
                  ● LIVE
                </span>
                <span className="bg-black/70 px-2 py-[1px] font-crt text-base text-[#00fdcf]">
                  {viewers.toLocaleString()} 人正在观看
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 font-crt text-lg text-[#ffd7ef] drop-shadow-[1px_1px_0_#000]">
                「宅宅们的爱，超天酱全部收下了哦——今天的目标是，冲进热门榜第一 †」
              </div>
            </div>

            {/* 弹幕 */}
            <div className="flex flex-col gap-3">
              <div ref={chatRef} className="inset-well-dark h-[252px] md:h-[300px] overflow-y-auto chat-scroll p-3">
                {chat.map(([name, msg], i) => (
                  <p key={i} className="chat-line font-crt text-base leading-6">
                    <span className="text-[#b06bff]">{name}：</span>
                    <span className={msg.includes('anti') ? 'text-[#ff2ea6]' : 'text-[#ffd7ef]'}>
                      {msg}
                    </span>
                  </p>
                ))}
              </div>
              <div className="inset-well-dark p-3 space-y-3">
                {meterRow('好感度', 'love', 'on-pink')}
                {meterRow('压力', 'stress', 'on-violet')}
                {meterRow('阴暗度', 'dark', 'on-cyan')}
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-3 items-center">
            <button className="btn-chrome px-5 py-2 font-pixel text-sm !bg-[#ff2ea6] !text-white border !border-black">
              ♥ 投喂爱心
            </button>
            <button className="btn-chrome px-5 py-2 font-pixel text-sm !bg-[#16060f] !text-[#00fdcf] border !border-black">
              ▣ 递上药水
            </button>
            <span className="font-crt text-[#ffd7ef]/60 text-base ml-auto">
              ※ 按钮实际效果请在自己的心里确认
            </span>
          </div>
        </Window>
      </div>
    </section>
  )
}
