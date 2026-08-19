import Window from '../components/Window'
import { PixelHeart, PixelPill, SectionTag } from '../components/bits'

const SPECS: [string, string][] = [
  ['标题', '主播女孩重度依赖 / NEEDY STREAMER OVERLOAD'],
  ['类型', '直播模拟 × 多重结局 ADV'],
  ['主角', '糖糖（あめ）／ 超天酱（KAngel）'],
  ['你', '制作人「P酱」——她唯一的依靠'],
  ['期限', '30 天。目标：粉丝 1,000,000 人'],
  ['管理指标', '好感度 · 压力 · 阴暗度'],
]

export default function Story() {
  return (
    <section id="story" className="relative bg-[#ffd9ef] py-20 md:py-28 px-4 overflow-hidden">
      <div className="tape absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-5xl">
        <SectionTag no="FILE.01" label="STORY / 糖糖日记.txt" />
        <div className="mt-8 flex flex-col lg:flex-row gap-8 items-start">
          <Window
            id="diary"
            title="AME_DIARY.TXT — メモ帳"
            icon={<span className="font-crt text-xs">✎</span>}
            draggable={false}
            closable={false}
            className="flex-1 w-full"
            bodyClassName="p-0"
          >
            <div className="inset-well m-3 p-5 md:p-7 text-[15px] leading-8 text-[#33202c] max-h-[520px] overflow-y-auto chat-scroll">
              <p className="font-pixel text-[#ff2ea6] mb-4">■ 这是一个关于「互联网天使」的故事。</p>
              <p>
                糖糖是一个渴望被爱的女孩。白天，她窝在昏暗的房间里盯着屏幕；
                夜晚，她戴上粉色的假发，化身<b>「超天酱」</b>——互联网最可爱的天使主播。
              </p>
              <p className="mt-4">
                而你，「P酱」，是她的制作人，也是她唯一的依靠。
                你要在 <b>30 天</b>里安排她的每一天：直播、休息、外出、吃药、刷手机。
                粉丝数一路上涨，弹幕刷满「昇天」，可屏幕那头的她，
                笑容背后是一点一点逼近临界值的压力与阴暗。
              </p>
              <p className="mt-4">
                好感度、压力、阴暗度——三根仪表，牵着她的命运。
                百万粉丝达成的那天，等待你们的结局，是天堂，还是坠落？
              </p>
              <p className="mt-4 font-pixel text-[#a85c8f]">
                ■ 「P酱，你会一直看着我的，对吧？」
              </p>
              <p className="mt-6 text-xs text-[#a85c8f]">
                ―― 日记的最后几页被撕掉了。剩下的只有一片漆黑的屏幕。
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 pb-3 font-crt text-sm text-[#a85c8f]">
              <PixelPill size={14} />
              <span>auto_save: enabled</span>
              <span className="ml-auto">行 42 / 列 13</span>
            </div>
          </Window>

          <Window
            id="spec"
            title="SYSTEM_INFO"
            icon={<PixelHeart size={13} color="#fff" />}
            draggable={false}
            closable={false}
            className="w-full lg:w-[380px] shrink-0"
            bodyClassName="p-3"
          >
            <table className="w-full text-sm">
              <tbody>
                {SPECS.map(([k, v]) => (
                  <tr key={k} className="border-b border-[#e3a4cd] last:border-0">
                    <td className="py-2 pr-3 font-pixel text-[#a85c8f] whitespace-nowrap align-top">
                      {k}
                    </td>
                    <td className="py-2 text-[#4b1e3d] leading-6">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="inset-well mt-3 px-3 py-2 font-crt text-[#ff2ea6] text-base">
              CAUTION: 过度依赖已被检测
            </div>
          </Window>
        </div>
      </div>
      <div className="tape-pink absolute bottom-0 left-0 right-0" />
    </section>
  )
}
