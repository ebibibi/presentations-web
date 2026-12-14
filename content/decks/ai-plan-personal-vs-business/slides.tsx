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
  { id: 'opening', render: (props) => <TakahashiSlide {...props} heading={'個人プランから\n法人プランへ\n量は足りる？'} /> },
  { id: 'tk-claude', render: (props) => <TakahashiSlide {...props} heading={'足りなくなるのは\nClaude だけ'} /> },
  { id: 'tk-codex', render: (props) => <TakahashiSlide {...props} heading={'Codex は\n法人の席で\n足りる見込み'} /> },
  { id: 'tk-cost', render: (props) => <TakahashiSlide {...props} heading={'法人の定額席\n月10万〜20万円'} /> },
  { id: 'tk-payg', render: (props) => <TakahashiSlide {...props} heading={'全部従量なら\n月120万円前後'} /> },
  { id: 'tk-seat', render: (props) => <TakahashiSlide {...props} heading={'席は1人1つ\n2席目で\n量は増えない'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\n数字で解説'} /> },
  { id: 'premise', render: (props) => <PremiseSlide {...props} /> },
  { id: 'claude-plans', render: (props) => <ClaudePlansSlide {...props} /> },
  { id: 'multiplier', render: (props) => <MultiplierSlide {...props} /> },
  { id: 'codex-plans', render: (props) => <CodexPlansSlide {...props} /> },
  { id: 'overage', render: (props) => <OverageSlide {...props} /> },
  { id: 'seats', render: (props) => <SeatsSlide {...props} /> },
  { id: 'measured', render: (props) => <MeasuredSlide {...props} /> },
  { id: 'estimate', render: (props) => <EstimateSlide {...props} /> },
  { id: 'monthly', render: (props) => <MonthlySlide {...props} /> },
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

function PremiseSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="前提" heading="実測30日で比べる" lead="1ドル＝150円・税別。2026年12月14日時点の公式情報" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Claude Code' }, { label: 'Codex' }]}
        rows={[
          { label: '今のプラン', cells: ['Claude Ultra（$200）', 'ChatGPT Pro 100（$100）'] },
          { label: '30日の量', cells: ['API換算 約$7,142', 'API換算 約$714'] },
          { label: '中身', cells: ['Opus が97%', '—'] },
          { label: '枠に当たった？', cells: ['当たった記録なし', '週の枠を最大76%'] },
        ]}
      />
      <Callout frame={frame} icon="🏷️" label="推測には【推測】、公式でない情報には【第三者】と付ける">
        <p>倍率が公開されていない所は、仮定を置いて幅で示す。</p>
      </Callout>
    </Slide>
  )
}

function ClaudePlansSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="Claude（Claude Code で使う）" heading={'Team Premium の\n週の量は非公開'} lead="年払いは Team $20／$100。枠はトークン量で、Opus・Sonnet・Haiku が共有" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '月額' }, { label: '量（Pro＝1）', accent: true }, { label: '5時間枠' }]}
        rows={[
          { label: 'Pro', cells: ['$20', '1', 'あり'] },
          { label: 'Max', cells: ['$100', '5', 'あり'] },
          { label: 'Ultra', cells: ['$200', '週 10', 'なし'] },
          { label: 'Team Standard', cells: ['$25/席', 'セッション 1.25', 'あり'] },
          { label: 'Team Premium', cells: ['$125/席', 'セッション 6.25\n週は非公開', '明記なし'] },
          { label: 'Enterprise', cells: ['$20/席・20席〜', '席に量はない', '—'] },
        ]}
      />
      
    </Slide>
  )
}

function MultiplierSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="Claude の量を Pro＝1 で並べる" heading={'6.25 と 10 は\n単位が違う'} />
      <BarChart
        frame={frame}
        scale={10}
        items={[
          { label: 'Pro', value: 1, body: '1', note: '5時間・週' },
          { label: 'Team Standard', value: 1.25, body: '1.25', note: 'セッションあたり' },
          { label: 'Max', value: 5, body: '5', note: '5時間・週' },
          { label: 'Team Premium', value: 6.25, body: '6.25', note: 'セッションあたり。週は非公開', accent: true },
          { label: 'Ultra', value: 10, body: '10', note: '週あたり。5時間枠なし' },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🤔" label="【推測】週も 6.25 倍なら、Team Premium は Ultra の約6割">
        <p>同じ使い方だと、週の上限に時々当たる計算になる。</p>
      </Callout>
    </Slide>
  )
}

function CodexPlansSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="Codex（ChatGPT のアカウントで使う）" heading={'Business Premium は\n5時間枠なし'} lead="12月から ChatGPT と Codex で枠を共有。年払いは $20／$100（¥3,050／¥15,250）" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '月額' }, { label: '量', accent: true }, { label: '5時間枠' }]}
        rows={[
          { label: 'Plus', cells: ['$20', '基準（1）', 'あり'] },
          { label: 'Pro 100/200/500', cells: ['$100/$200/$500', '非公開\n【第三者】200 は約10倍', 'なし'] },
          { label: 'Business Standard', cells: ['$25/席', 'Plus と同じ', 'あり'] },
          { label: 'Business Premium', cells: ['$125/席\n¥19,250', 'Standard より多い\n倍率は非公開', 'なし'] },
          { label: 'Enterprise', cells: ['見積り', '従量なら上限なし', '—'] },
        ]}
      />
      
    </Slide>
  )
}

function OverageSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="枠を超えたら" heading={'超えた分は\nAPI と同じ単価'} lead="割引はない。上限を決めれば固定費にできる" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Claude（Team）' }, { label: 'Codex（Business）' }]}
        rows={[
          { label: '単価', cells: ['API と同じ\nOpus 5.5 入力$4・出力$20／百万', '1クレジット＝API の$0.04相当'] },
          { label: '払い方', cells: ['組織の利用クレジットを先に買う', 'ワークスペースのクレジットを先に買う'] },
          { label: '上限', cells: ['組織の月の支出上限', '利用アラート。尽きたら止まる'] },
          { label: '席の付録', cells: ['API クレジット\nPremium 1席 $100／月', 'API クレジット\nPremium 1席 $100／月'] },
          { label: '付録の使い道', cells: ['超過には使えない\nAPI キーでの実行には使える', 'API 用\nCodex CLI を API キーで【推測】'] },
        ]}
      />
      
    </Slide>
  )
}

function SeatsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="席の扱い" heading={'席を足しても\n1人の量は増えない'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '最低' }, { label: '1席は', accent: true }]}
        rows={[
          { label: 'Claude Team', cells: ['2人から', '名前の付いた1人だけが使う'] },
          { label: 'ChatGPT Business', cells: ['1席から', '1人ずつ。資格情報の共有は禁止'] },
          { label: '個人プラン', cells: ['—', '1アカウント＝1人'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🪑" label="1人で使うなら、Team の2席目は誰かに割り当てるか、使わずに払う">
        <p>枠も1人ずつ。席の間で融通できない。</p>
      </Callout>
    </Slide>
  )
}

function MeasuredSlide({ frame }: SlideRenderContext) {
  const tiles = [
    { label: 'Claude 週あたり', heading: '平均 $1,650', body: '最大 $1,903' },
    { label: 'Claude 5時間あたり', heading: '中央値 $39', body: '上位10% $126・最大 $423' },
    { label: 'Claude 1日あたり', heading: '中央値 $202', body: '最大 $851' },
    { label: 'Codex 週あたり', heading: '平均 $165', body: '週の枠の使用率 最大76%' },
  ]
  const styles = useStagger(frame, tiles.length, { start: 20, step: 10, distance: 16 })
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="実測：1人分の直近30日（API単価換算）" heading="週 $1,900 でも Ultra は当たらない" />
      <div className="appb-tiles">
        {tiles.map((tile, i) => (
          <div key={tile.label} className="appb-tile" style={styles[i]}>
            <span>{tile.label}</span>
            <strong>{tile.heading}</strong>
            <small>{tile.body}</small>
          </div>
        ))}
      </div>
      <Callout frame={frame} icon="📐" label="Ultra の週の上限は、この使い方で少なくとも約$1,900">
        <p>【第三者】の計測（週$1,200〜3,700）とも合う。</p>
      </Callout>
    </Slide>
  )
}

function EstimateSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="【推測】Team Premium の週＝Ultra の62.5%" heading={'Claude の超過は\n月2万〜45万円'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '楽観' }, { label: '中央', accent: true }, { label: '悲観' }]}
        rows={[
          { label: 'Ultra の週の上限', cells: ['$3,700', '$2,800', '$1,900'] },
          { label: 'Team Premium の週', cells: ['$2,310', '$1,750', '$1,190'] },
          { label: 'Team Premium の5時間', cells: ['約$300', '約$150〜200', '約$100'] },
          { label: '月の超過', cells: ['約$150\n約2万円', '約$600\n約9万円', '約$2,000〜3,000\n約30万〜45万円'] },
        ]}
      />
      <Callout frame={frame} icon="⏳" label="5時間枠は、払わずに待つこともできる">
        <p>そのぶん作業が止まる。</p>
      </Callout>
    </Slide>
  )
}

function MonthlySlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="今と同じ量をこなす月額" heading={'定額席は従量の\n約1/6〜1/10'} />
      <BarChart
        frame={frame}
        scale={140}
        items={[
          { label: '今（個人）', value: 4.5, body: '約4.5万円', note: 'Ultra＋Pro 100' },
          { label: '法人の定額席', value: 20, extent: 59, body: '10万〜20万円', note: '幅は7万〜59万円', accent: true },
          { label: 'Claude API', value: 107, body: '約107万円', note: 'Claude だけ' },
          { label: 'Claude Enterprise', value: 113, body: '約113万円', note: '20席＋API単価' },
          { label: '全部従量', value: 118, extent: 137, body: '118万〜137万円', note: 'Claude＋Codex' },
        ]}
      />
      <Callout frame={frame} icon="🧾" label="定額席＝Team Premium 2席＋Business Premium 1席（月¥56,750、年払い¥45,250）">
        <p>支出上限を月$1,000にすれば、最大でも約21万円で止まる。</p>
      </Callout>
    </Slide>
  )
}

function DecideSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="切り替える前に" heading="1か月だけ試して測る" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: 'STEP 1', heading: 'Team Premium を月払いで1か月使う', body: '/usage で週の消費率を見る。楽観か悲観かが分かる', accent: true },
          { label: 'STEP 2', heading: 'Codex は Business Premium にする', body: 'Standard は Plus と同じ量。足りない週がある' },
          { label: 'STEP 3', heading: '組織の支出上限を決める', body: '追加は月いくらまで、超えたら回復を待つ' },
          { label: 'STEP 4', heading: '無人実行は API キーへ【推測】', body: '席に付く API クレジットを使う。定型作業は Sonnet に' },
        ]}
      />
    </Slide>
  )
}

function UnknownsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="まだ分からないこと" heading="公開されたら試算を直す" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'いまの扱い', accent: true }]}
        rows={[
          { label: 'Team Premium の週の倍率', cells: ['非公開。6.25倍と仮定'] },
          { label: 'Team Premium の5時間枠', cells: ['明記なし。あるものとして試算'] },
          { label: 'Business Premium の倍率', cells: ['非公開。Pro 100 と同程度と仮定'] },
          { label: 'クレジットの購入価格', cells: ['アカウント・地域で変わる'] },
          { label: 'Business の最低席数', cells: ['ヘルプは1席、Codex の料金ページは2人以上'] },
        ]}
      />
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  const links = [
    { label: 'Claude 料金ページ', source: 'https://claude.com/pricing' },
    { label: 'Team プラン（倍率・最低2人）', source: 'https://support.claude.com/en/articles/9266767-what-is-the-team-plan' },
    { label: 'Ultra プラン（週10倍・5時間枠なし）', source: 'https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan' },
    { label: 'Team の席（1席＝1人）', source: 'https://support.claude.com/en/articles/12004354-purchase-and-manage-seats-on-team-plans' },
    { label: '月次の API クレジット', source: 'https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans' },
    { label: 'ChatGPT Business の料金', source: 'https://openai.com/business/pricing' },
    { label: 'Business の席（Premium）', source: 'https://help.openai.com/en/articles/8792536' },
    { label: 'Codex の料金と枠', source: 'https://learn.chatgpt.com/docs/pricing' },
    { label: 'ChatGPT Pro の各段', source: 'https://help.openai.com/en/articles/9793128-about-chatgpt-pro-plans' },
  ]
  const styles = useStagger(frame, links.length, { start: 16, step: 4, distance: 10 })
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="出典（2026年12月14日に確認）" heading={'料金と倍率は\n公式ページで確認'} />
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
