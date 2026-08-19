import Window from '../components/Window'
import { GlitchText, Marquee, PixelHeart, PixelPill, PixelStar, SectionTag } from '../components/bits'

const ENDINGS = [
  {
    no: 'END 01',
    title: '百万粉丝的天堂',
    desc: '关注数定格在 1,000,000。她站在数据的顶点微笑，而屏幕这边的你，已经是第 100 万零 1 个陌生人。',
    tone: 'light',
  },
  {
    no: 'END ??',
    title: '断线',
    desc: '直播在第 28 天毫无预兆地中断。房间空了，假发还挂在椅背上，只有屏幕的待机画面一闪一闪。',
    tone: 'dark',
  },
  {
    no: 'END ??',
    title: '普通的早晨',
    desc: '她删掉了直播软件，把药瓶丢进垃圾桶，拉开窗帘。没有天使，没有百万粉丝——只有一个女孩，决定重新做人。',
    tone: 'light',
  },
  {
    no: 'TRUE END?',
    title: '天使是不存在的',
    desc: '你终于明白：互联网上没有天使。有的只是一个用尽全力微笑的、普通的人类。而这，或许比天使更值得被爱。',
    tone: 'dark',
  },
]

export default function Endings() {
  return (
    <section id="endings" className="relative bg-[#ffd9ef] pt-20 md:pt-28 px-4 overflow-hidden">
      <div className="tape absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-6xl pb-24">
        <SectionTag no="FILE.05" label="ENDINGS / 结局收集册" />
        <p className="mt-6 font-crt text-xl text-[#a85c8f]">
          ※ 30 天的每一个选择，都会把她推向不同的明天。全部结局，由你见证。
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {ENDINGS.map((e) => (
            <Window
              key={e.no}
              id={e.no}
              title={`${e.no}.log`}
              icon={e.tone === 'dark' ? <PixelPill size={13} /> : <PixelStar size={13} />}
              dark={e.tone === 'dark'}
              draggable={false}
              className="w-full"
              bodyClassName="p-4"
            >
              <h3
                className={`font-pixel text-xl md:text-2xl ${
                  e.tone === 'dark' ? 'text-[#ff2ea6]' : 'text-[#2b0a22]'
                }`}
              >
                {e.title}
              </h3>
              <p
                className={`mt-3 text-sm leading-7 ${
                  e.tone === 'dark' ? 'text-[#ffd7ef]/85' : 'text-[#4b1e3d]'
                }`}
              >
                {e.desc}
              </p>
              <div
                className={`mt-4 font-crt text-base ${
                  e.tone === 'dark' ? 'text-[#00fdcf]' : 'text-[#a85c8f]'
                }`}
              >
                {e.no.includes('?') ? '达成条件：未知' : '达成条件：已确认'}
              </div>
            </Window>
          ))}
        </div>

        {/* 结语 */}
        <div className="mt-20 text-center">
          <p className="font-crt text-[#b06bff] text-xl tracking-[0.3em]">所以，请记住——</p>
          <p className="mt-4 font-pixel font-black text-[9vw] md:text-[64px] text-[#2b0a22] leading-tight">
            互联网没有天使，
            <br />
            <GlitchText text="只有她。" className="text-[#ff2ea6]" />
          </p>
          <a
            href="#desktop"
            className="btn-chrome inline-block mt-8 px-8 py-3 font-pixel text-base text-[#2b0a22] bg-[#fff200]"
          >
            ↑ 回到桌面，再看她一眼
          </a>
        </div>

        {/* 声明 */}
        <div className="inset-well mt-16 mx-auto max-w-2xl px-5 py-4 text-xs leading-6 text-[#a85c8f] text-center">
          本站为《主播女孩重度依赖 / NEEDY STREAMER OVERLOAD》主题同人致敬页面，与原作方无关。
          原作 © WSS playground / 相关权利归原权利方所有。页面内图像为 AI 生成的原创二次创作插画。
        </div>
      </div>

      {/* 页脚跑马灯 */}
      <div className="border-t-2 border-[#2b0a22] bg-[#2b0a22]">
        <Marquee className="py-2" duration={24}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mx-4 flex items-center gap-4 font-pixel text-sm text-[#ffd7ef]">
              †昇天† <PixelHeart size={13} /> 天使是不存在的 <PixelPill size={13} />
              INTERNET ANGEL FOREVER <PixelStar size={13} color="#fff200" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
