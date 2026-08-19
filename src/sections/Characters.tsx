import Window from '../components/Window'
import { PixelHeart, PixelPill, SectionTag } from '../components/bits'
import angel from '../assets/angel.webp'
import ameDark from '../assets/ame-dark.webp'

function ProfileRow({ k, v, dark }: { k: string; v: string; dark?: boolean }) {
  return (
    <tr className={`border-b last:border-0 ${dark ? 'border-[#3a0a2c]' : 'border-[#e3a4cd]'}`}>
      <td
        className={`py-2 pr-3 font-pixel whitespace-nowrap align-top text-sm ${
          dark ? 'text-[#00fdcf]' : 'text-[#a85c8f]'
        }`}
      >
        {k}
      </td>
      <td className={`py-2 text-sm leading-6 ${dark ? 'text-[#ffd7ef]' : 'text-[#4b1e3d]'}`}>{v}</td>
    </tr>
  )
}

export default function Characters() {
  return (
    <section id="chara" className="relative bg-[#e9d9ff] py-20 md:py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionTag no="FILE.03" label="CHARACTER / 同一人物.exe" />
        <p className="mt-6 font-crt text-xl text-[#6b3a86]">
          ※ 以下两份档案，指向同一个灵魂。请注意区分营业形态与真实形态。
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {/* 超天酱 */}
          <Window
            id="kangel-profile"
            title="超絶最かわてんしちゃん.PROFILE"
            icon={<PixelHeart size={13} />}
            draggable={false}
            closable={false}
            className="w-full"
            bodyClassName="p-3"
          >
            <div className="inset-well relative overflow-hidden h-[300px] md:h-[340px]">
              <div className="absolute inset-0 bg-gradient-to-b from-[#ffe9f7] to-[#ffd0ea]" />
              <img
                src={angel}
                alt="超天酱"
                className="relative mx-auto h-full object-contain float-y"
              />
              <span className="absolute top-2 left-2 bg-[#fff200] px-2 py-[1px] font-pixel text-xs text-[#2b0a22]">
                营业形态 ON
              </span>
            </div>
            <table className="w-full mt-3">
              <tbody>
                <ProfileRow k="名称" v="超天酱（KAngel）— 互联网最可爱的天使" />
                <ProfileRow k="身份" v="新人主播。笑容 100% 营业用，爱心无限量供应" />
                <ProfileRow k="口癖" v="「宅宅们，最喜欢你们了哦 †」" />
                <ProfileRow k="目标" v="30 天内粉丝突破 100 万，成为互联网的传说" />
              </tbody>
            </table>
            <div className="mt-3 flex gap-2 flex-wrap">
              {['#可爱即正义', '#昇天', '#电子天使'].map((t) => (
                <span key={t} className="btn-chrome px-2 py-[2px] font-crt text-sm text-[#ff2ea6]">
                  {t}
                </span>
              ))}
            </div>
          </Window>

          {/* 糖糖 */}
          <Window
            id="ame-profile"
            title="AME.PROFILE — 访问受限"
            icon={<PixelPill size={13} />}
            draggable={false}
            closable={false}
            dark
            className="w-full"
            bodyClassName="p-3"
          >
            <div className="inset-well-dark relative overflow-hidden h-[300px] md:h-[340px] flicker">
              <img src={ameDark} alt="糖糖" className="h-full w-full object-cover" />
              <span className="absolute top-2 left-2 bg-black px-2 py-[1px] font-pixel text-xs text-[#ff2ea6] border border-[#ff2ea6]">
                真实形态 OFF-RECORD
              </span>
            </div>
            <table className="w-full mt-3">
              <tbody>
                <ProfileRow dark k="名称" v="糖糖（Ame）— 超天酱的本体" />
                <ProfileRow dark k="状态" v="家里蹲。渴望被爱，敏感，依赖药水与屏幕的光" />
                <ProfileRow dark k="真心话" v="「P酱，不要丢下我一个人……」" />
                <ProfileRow dark k="弱点" v="压力与阴暗度一旦爆表，笑容就会碎掉" />
              </tbody>
            </table>
            <div className="mt-3 flex gap-2 flex-wrap">
              {['#阴暗度上升中', '#已读不回', '#救救我'].map((t) => (
                <span
                  key={t}
                  className="px-2 py-[2px] font-crt text-sm text-[#00fdcf] border border-[#3a0a2c] bg-black"
                >
                  {t}
                </span>
              ))}
            </div>
          </Window>
        </div>
      </div>
    </section>
  )
}
