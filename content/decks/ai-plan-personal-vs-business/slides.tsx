/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  Callout,
  ComparisonTable,
  CtaSlide,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Timeline,
  ease,
  progress,
  useStagger,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <TakahashiSlide {...props} heading={'法人プランは\n個人プランの\n何倍高い？'} /> },
  { id: 'tk-price', render: (props) => <TakahashiSlide {...props} heading={'席の値段は\n1.25倍'} /> },
  { id: 'tk-annual', render: (props) => <TakahashiSlide {...props} heading={'年払いなら\n個人の月払いと\n同じ値段'} /> },
  { id: 'tk-unit', render: (props) => <TakahashiSlide {...props} heading={'Claude は\n量も1.25倍'} /> },
  { id: 'tk-payg', render: (props) => <TakahashiSlide {...props} heading={'本当の差は\n定額か\n従量か'} /> },
  { id: 'tk-gap', render: (props) => <TakahashiSlide {...props} heading={'同じ量を\n従量で買うと\n約20〜80倍'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\n数字で解説'} /> },
  { id: 'seat-price', render: (props) => <SeatPriceSlide {...props} /> },
  { id: 'claude-unit', render: (props) => <ClaudeUnitSlide {...props} /> },
  { id: 'claude-ceiling', render: (props) => <ClaudeCeilingSlide {...props} /> },
  { id: 'codex-unit', render: (props) => <CodexUnitSlide {...props} /> },
  { id: 'codex-pro', render: (props) => <CodexProSlide {...props} /> },
  { id: 'payg-gap', render: (props) => <PaygGapSlide {...props} /> },
  { id: 'payg-where', render: (props) => <PaygWhereSlide {...props} /> },
  { id: 'break-even', render: (props) => <BreakEvenSlide {...props} /> },
  { id: 'minimum', render: (props) => <MinimumSlide {...props} /> },
  { id: 'premium-buys', render: (props) => <PremiumBuysSlide {...props} /> },
  { id: 'decide', render: (props) => <DecideSlide {...props} /> },
  { id: 'unknowns', render: (props) => <UnknownsSlide {...props} /> },
  { id: 'sources', render: (props) => <SourcesSlide {...props} /> },
  { id: 'closing', render: (props) => <CtaSlide {...props} /> },
]

type Bar = {
  label: string
  value: number
  extent?: number
  body: string
  note?: string
  accent?: boolean
}

function BarChart({ frame, items, scale }: { frame: number; items: Bar[]; scale: number }) {
  const rowStyles = useStagger(frame, items.length, { start: 20, step: 10, distance: 16 })
  return (
    <div className="appb-chart">
      {items.map((item, i) => {
        const grow = progress(frame, 30 + i * 10, 30, ease.expoOut)
        const solid = (Math.min(item.value, scale) / scale) * 100 * grow
        const faint = item.extent ? (Math.min(item.extent, scale) / scale) * 100 * grow : 0
        return (
          <div key={item.label} className={`appb-row${item.accent ? ' appb-row-accent' : ''}`} style={rowStyles[i]}>
            <span className="appb-label">{item.label}</span>
            <div className="appb-track">
              {faint > 0 ? <span className="appb-fill appb-fill-faint" style={{ width: `${faint}%` }} /> : null}
              <span className="appb-fill" style={{ width: `${solid}%` }} />
            </div>
            <span className="appb-value">
              <strong>{item.body}</strong>
              {item.note ? <small>{item.note}</small> : null}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function SeatPriceSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="席の値段（1人・月あたり・税別）" heading={'どの段でも\n月払いは1.25倍'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '個人（月払い）' }, { label: '法人（月払い）', accent: true }, { label: '法人（年払い）' }]}
        rows={[
          { label: 'Claude 標準', cells: ['Pro $20', 'Team Standard $25', '$20'] },
          { label: 'Claude 上位', cells: ['Max $100', 'Team Premium $125', '$100'] },
          { label: 'ChatGPT 標準', cells: ['Plus $20', 'Business Standard $25', '$20'] },
          { label: 'ChatGPT 上位', cells: ['Pro 100 $100', 'Business Premium $125', '$100'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="💡" label="法人の年払い ＝ 個人の月払い">
        <p>Claude Pro の年払い（月あたり約$17）と比べると約1.2倍。</p>
      </Callout>
    </Slide>
  )
}

function ClaudeUnitSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="Claude：月額 ÷ 量" heading={'同じ量あたりなら\nどれも $20'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '月額' }, { label: '量（Pro＝1）' }, { label: 'Pro 1つ分の値段', accent: true }]}
        rows={[
          { label: 'Pro', cells: ['$20', '1', '$20'] },
          { label: 'Max', cells: ['$100', '5', '$20'] },
          { label: 'Ultra', cells: ['$200', '10（週）', '$20'] },
          { label: 'Team Standard', cells: ['$25', '1.25（セッション）', '$20'] },
          { label: 'Team Premium', cells: ['$125', '6.25（セッション）', '$20'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="法人の「週の量」の倍率は非公開">
        <p>セッションの倍率で計算。年払いなら $16 で、2割安い。</p>
      </Callout>
    </Slide>
  )
}

function ClaudeCeilingSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="Claude：1席で選べる量（Pro＝1）" heading={'違うのは\n一番大きい席'} />
      <BarChart
        frame={frame}
        scale={10}
        items={[
          { label: 'Pro', value: 1, body: '1', note: '個人 $20' },
          { label: 'Team Standard', value: 1.25, body: '1.25', note: '法人 $25・セッション', accent: true },
          { label: 'Max', value: 5, body: '5', note: '個人 $100' },
          { label: 'Team Premium', value: 6.25, body: '6.25', note: '法人 $125・セッション', accent: true },
          { label: 'Ultra', value: 10, body: '10', note: '個人 $200・週' },
        ]}
      />
      <Callout frame={frame} tone="note" icon="🪑" label="法人に Ultra と同じ大きさの席はない">
        <p>6.25 はセッション、10 は週。単位が違うので長さは目安。</p>
      </Callout>
    </Slide>
  )
}

function CodexUnitSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="Codex：月額 ÷ 量" heading={'量は Plus と同じで\n値段が1.25倍'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '月額' }, { label: '量（Plus＝1）' }, { label: 'Plus 1つ分の値段', accent: true }]}
        rows={[
          { label: 'Plus', cells: ['$20', '1', '$20'] },
          { label: 'Business Standard', cells: ['$25', '1', '$25'] },
          { label: 'Business Premium', cells: ['$125', '5', '$25'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="📐" label="Premium は「Standard の5倍」（公式発表）">
        <p>週の量が5倍かは明記なし。年払いなら $20 で、Plus と同じ。</p>
      </Callout>
    </Slide>
  )
}

function CodexProSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="Codex：上位どうしの比較【推測】" heading={'個人の Pro 100 は\n量あたりが割安'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Pro 100（個人）' }, { label: 'Business Premium（法人）', accent: true }]}
        rows={[
          { label: '月額', cells: ['$100', '$125'] },
          { label: '量（Plus＝1）', cells: ['約7〜12\n【第三者】', '5\n公式発表'] },
          { label: 'Plus 1つ分の値段', cells: ['約$8〜14', '$25'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="📊" label="同じ量あたりで約2〜3倍の開き">
        <p>計測は週ごとの揺れが大きい。Pro の量は公式には非公開。</p>
      </Callout>
    </Slide>
  )
}

function PaygGapSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="枠を使い切った量を API で買うと【第三者】" heading={'月額の\n約20〜80倍'} />
      <BarChart
        frame={frame}
        scale={80}
        items={[
          { label: '定額の月額', value: 1, body: '1', note: '基準', accent: true },
          { label: 'ChatGPT Plus', value: 18, body: '約18倍', note: '$20 → 約$350' },
          { label: 'ChatGPT Pro 200', value: 26, body: '約26倍', note: '$200 → 約$5,100' },
          { label: 'ChatGPT Pro 100', value: 43, body: '約43倍', note: '$100 → 約$4,300' },
          { label: 'Claude Ultra', value: 26, extent: 80, body: '約26〜80倍', note: '$200 → $5,200〜16,000' },
        ]}
      />
      <Callout frame={frame} tone="note" icon="🔍" label="法人の席を測った数字は見つからなかった">
        <p>席が1.25倍高い分、同じ量なら開きは少し縮む【推測】。</p>
      </Callout>
    </Slide>
  )
}

function PaygWhereSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="どこから従量になる？" heading={'法人プランにも\n定額と従量がある'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '席の枠の中' }, { label: '枠を超えた分', accent: true }]}
        rows={[
          { label: 'Claude Team', cells: ['定額', 'API と同じ単価'] },
          { label: 'ChatGPT Business', cells: ['定額', 'クレジットを追加購入'] },
          { label: 'Claude Enterprise', cells: ['枠がない', '最初から API と同じ単価'] },
          { label: 'API を直接', cells: ['席がない', 'すべて従量'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="💸" label="「法人プラン」でも Team と Enterprise は別物">
        <p>Claude Enterprise の席料（$20）に利用量は含まれない。</p>
      </Callout>
    </Slide>
  )
}

function BreakEvenSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="席と従量の分かれ目（法人・月払い）" heading={'席料より少なければ\n従量が安い'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '従量が安い' }, { label: '席が安い', accent: true }]}
        rows={[
          { label: '標準の席（$25）', cells: ['API で月 $25 未満', '月 $25 以上'] },
          { label: '上位の席（$125）', cells: ['API で月 $125 未満', '月 $125 以上'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="⚖️" label="席は使わなくても同じ値段">
        <p>たまに触るだけの人まで上位の席にすると、割高になる。</p>
      </Callout>
    </Slide>
  )
}

function MinimumSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="最低の席数（月あたり）" heading={'1人で始めると\nClaude は2.5倍'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '最低' }, { label: '最低の月額', accent: true }, { label: '標準の個人比' }]}
        rows={[
          { label: 'ChatGPT Business', cells: ['1席', '$25', '1.25倍'] },
          { label: 'Claude Team', cells: ['2席', '$50', '2.5倍'] },
          { label: 'Claude Enterprise', cells: ['20席・年払い', '$400＋従量', '—'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="👥" label="2人以上なら、1人あたりは1.25倍に戻る">
        <p>ChatGPT Business は「2人以上」と書く公式ページもある。</p>
      </Callout>
    </Slide>
  )
}

function PremiumBuysSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="法人の上乗せで手に入るもの" heading={'法人で増えるのは\n「管理」の機能'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '個人' }, { label: 'Team・Business', accent: true }]}
        rows={[
          { label: '学習への利用', cells: ['自分でオフにする', '最初からオフ'] },
          { label: 'サインイン', cells: ['個人のアカウント', '会社の SSO'] },
          { label: '請求', cells: ['1人ずつ', '会社でまとめて'] },
          { label: '人の出入り', cells: ['本人まかせ', '管理者が席を管理'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🏢" label="会社で使うなら、量より先にここを見る">
        <p>年払いなら、個人の月払いと同じ値段で付いてくる。</p>
      </Callout>
    </Slide>
  )
}

function DecideSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="選び方" heading={'まず定額の席\n足りない分だけ従量'} />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '1', heading: '定額の席がある法人プランを選ぶ', body: 'Claude Team か ChatGPT Business', accent: true },
          { label: '2', heading: '人ごとに段を分ける', body: '毎日使う人は Premium、ほかは Standard' },
          { label: '3', heading: '超えた分の扱いを決める', body: '追加購入の上限を先に決めておく' },
          { label: '4', heading: '続けると決めたら年払いにする', body: '月払いより2割安い' },
        ]}
      />
    </Slide>
  )
}

function UnknownsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="まだ分からないこと" heading={'量の公開は\nそろっていない'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'この資料での扱い', accent: true }]}
        rows={[
          { label: 'Claude Team の週の倍率', cells: ['非公開。セッションの倍率で計算'] },
          { label: 'Business Premium の「5倍」', cells: ['対象は明記なし。全体の量と見なした'] },
          { label: 'ChatGPT Pro の量', cells: ['非公開。第三者の計測を使用'] },
          { label: '従量との差', cells: ['第三者の計測。使い方で大きく変わる'] },
        ]}
      />
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  const links = [
    { label: 'Claude 料金ページ', source: 'https://claude.com/pricing' },
    { label: 'Claude Team（倍率・最低2人）', source: 'https://support.claude.com/en/articles/9266767-what-is-the-team-plan' },
    { label: 'Claude Ultra（週10倍）', source: 'https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan' },
    { label: 'Claude Team の超過分の単価', source: 'https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans' },
    { label: 'Claude Enterprise の課金', source: 'https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan' },
    { label: 'ChatGPT Business の料金', source: 'https://openai.com/business/pricing' },
    { label: 'Business Premium（Standard の5倍）', source: 'https://openai.com/index/premium-seats-chatgpt-business' },
    { label: 'Codex の料金と枠', source: 'https://learn.chatgpt.com/docs/pricing' },
    { label: 'ChatGPT Pro の各段', source: 'https://help.openai.com/en/articles/9793128-about-chatgpt-pro-plans' },
    { label: '【第三者】Codex の枠の計測（Wokey・API の販売元）', source: 'https://wokey.ai/codex-usage-limits' },
    { label: '【第三者】Claude Ultra の枠の計測（1アカウント）', source: 'https://techbytes.app/posts/what-a-week-of-claude-code-holds-the-usage-meter/' },
  ]
  const styles = useStagger(frame, links.length, { start: 16, step: 4, distance: 10 })
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="出典（2026年12月27日に確認）" heading={'料金は公式\n従量との差は第三者'} />
      <ul className="appb-sources">
        {links.map((link, i) => (
          <li key={link.source} style={styles[i]}>
            <a href={link.source} target="_blank" rel="noreferrer">{link.label}</a>
          </li>
        ))}
      </ul>
    </Slide>
  )
}
