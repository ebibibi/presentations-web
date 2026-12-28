/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  Callout,
  ComparisonTable,
  CtaSlide,
  Slide,
  SlideHeading,
  TakahashiSlide,
  ease,
  progress,
  useStagger,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <TakahashiSlide {...props} heading={'固定と従量\n同じ量で\n何倍違う？'} /> },
  { id: 'tk-gap', render: (props) => <TakahashiSlide {...props} heading={'使い切ると\n約20〜80倍'} /> },
  { id: 'tk-fixed', render: (props) => <TakahashiSlide {...props} heading={'固定は\n枠の中なら\n同じ値段'} /> },
  { id: 'tk-payg', render: (props) => <TakahashiSlide {...props} heading={'従量は\n使うほど\n増える'} /> },
  { id: 'tk-cloud', render: (props) => <TakahashiSlide {...props} heading={'Azure・AWS\nGoogle Cloud\nこれも従量'} /> },
  { id: 'tk-cloud-price', render: (props) => <TakahashiSlide {...props} heading={'クラウドでも\n標準の単価は\n同じ'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\n数字で解説'} /> },
  { id: 'which', render: (props) => <WhichSlide {...props} /> },
  { id: 'fixed-plans', render: (props) => <FixedPlansSlide {...props} /> },
  { id: 'fixed-business', render: (props) => <FixedBusinessSlide {...props} /> },
  { id: 'payg-gap', render: (props) => <PaygGapSlide {...props} /> },
  { id: 'payg-actual', render: (props) => <PaygActualSlide {...props} /> },
  { id: 'payg-unit', render: (props) => <PaygUnitSlide {...props} /> },
  { id: 'cloud-who', render: (props) => <CloudWhoSlide {...props} /> },
  { id: 'cloud-price', render: (props) => <CloudPriceSlide {...props} /> },
  { id: 'cloud-region', render: (props) => <CloudRegionSlide {...props} /> },
  { id: 'cloud-why', render: (props) => <CloudWhySlide {...props} /> },
  { id: 'overflow', render: (props) => <OverflowSlide {...props} /> },
  { id: 'break-even', render: (props) => <BreakEvenSlide {...props} /> },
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

function WhichSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="どれが固定で、どれが従量？" heading={'法人プランにも\n従量がある'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '固定', accent: true }, { label: '従量' }]}
        rows={[
          { label: 'Claude', cells: ['Pro・Max・Ultra\nTeam', 'Enterprise（席料＋従量）\nClaude API'] },
          { label: 'ChatGPT・Codex', cells: ['Plus・Pro\nBusiness', 'OpenAI API'] },
          { label: 'クラウド経由', cells: ['—', 'Foundry・Bedrock\nGoogle Cloud'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="🏢" label="ChatGPT Enterprise は個別見積もり">
        <p>固定の枠か従量かは契約による。</p>
      </Callout>
    </Slide>
  )
}

function FixedPlansSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="固定プランの値段（1人・月払い・税別）" heading={'いまの固定プランは\nこの11種類'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Claude' }, { label: 'ChatGPT・Codex' }]}
        rows={[
          { label: '個人 $20', cells: ['Pro', 'Plus'] },
          { label: '個人 $100', cells: ['Max', 'Pro 100'] },
          { label: '個人 $200', cells: ['Ultra', 'Pro 200'] },
          { label: '個人 $500', cells: ['—', 'Pro 500'] },
          { label: '法人 $25', cells: ['Team Standard', 'Business Standard'] },
          { label: '法人 $125', cells: ['Team Premium', 'Business Premium'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="📅" label="2026年12月28日に公式ページで確認">
        <p>無料プランと ChatGPT Go（$8）は省略。</p>
      </Callout>
    </Slide>
  )
}

function FixedBusinessSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="個人と法人の差" heading={'固定どうしなら\nほぼ同じ値段'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '個人（月払い）' }, { label: '法人（月払い）' }, { label: '法人（年払い）', accent: true }]}
        rows={[
          { label: '標準の席', cells: ['$20', '$25', '$20'] },
          { label: '上位の席', cells: ['$100', '$125', '$100'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="💡" label="差が大きいのは「固定か従量か」">
        <p>法人の固定席には、会社での請求・SSO・管理機能が付く。</p>
      </Callout>
    </Slide>
  )
}

function PaygGapSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="枠を使い切った量を API で買うと【第三者】" heading={'固定の月額の\n約20〜80倍'} />
      <BarChart
        frame={frame}
        scale={80}
        items={[
          { label: '固定の月額', value: 1, body: '1', note: '基準', accent: true },
          { label: 'ChatGPT Plus', value: 18, body: '約18倍', note: '$20 → 約$350' },
          { label: 'ChatGPT Pro 200', value: 26, body: '約26倍', note: '$200 → 約$5,100' },
          { label: 'ChatGPT Pro 100', value: 43, body: '約43倍', note: '$100 → 約$4,300' },
          { label: 'Claude Ultra', value: 26, extent: 80, body: '約26〜80倍', note: '$200 → $5,200〜16,000' },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="📊" label="週や使い方で大きく変わる">
        <p>Plus は週により約10〜30倍。法人の席は計測なし。</p>
      </Callout>
    </Slide>
  )
}

function PaygActualSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="Claude Code の企業での実績（公式）" heading={'平均的な使い方なら\n差は約1.2〜2倍'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '1人あたり・月', accent: true }]}
        rows={[
          { label: '従量の平均', cells: ['$150〜250'] },
          { label: 'Team Premium（固定）', cells: ['$125'] },
          { label: 'Team Standard（固定）', cells: ['$25'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="🔍" label="使った日は1日平均 約$13、9割の人は$30未満">
        <p>平均の人が Premium の枠に収まるかは公表されていない。</p>
      </Callout>
    </Slide>
  )
}

function PaygUnitSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="従量の単価（100万トークンあたり）" heading={'同じ従量でも\nモデルで4倍違う'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '入力' }, { label: '出力', accent: true }, { label: '再利用（キャッシュ）' }]}
        rows={[
          { label: 'Fable 5.2', cells: ['$8', '$40', '$0.20'] },
          { label: 'Opus 5.6', cells: ['$4', '$20', '$0.20'] },
          { label: 'Sonnet 5.6', cells: ['$2', '$10', '$0.10'] },
          { label: 'GPT-6.3 Astra', cells: ['$8', '$40', '$0.40'] },
          { label: 'GPT-6.2 Sol', cells: ['$2', '$10', '$0.10'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="📏" label="GPT は長い入力だと高くなる">
        <p>27万2千トークンを超えると、入力2倍・出力1.5倍。</p>
      </Callout>
    </Slide>
  )
}

function CloudWhoSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="クラウド経由で使えるもの" heading={'3社とも従量\n固定の席はない'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Claude Code' }, { label: 'Codex' }, { label: '請求' }]}
        rows={[
          { label: 'Microsoft Foundry', cells: ['○', '○', 'Azure にまとまる'] },
          { label: 'Amazon Bedrock', cells: ['○', '○', 'AWS にまとまる'] },
          { label: 'Google Cloud', cells: ['○', 'GPT は申請制', 'Google Cloud に\nまとまる'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="🔑" label="○ は公式の設定手順があるもの">
        <p>Google Cloud の Codex は、公式手順を確認できなかった。</p>
      </Callout>
    </Slide>
  )
}

function CloudPriceSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="標準（世界共通）の単価：入力 / 出力" heading={'直接契約と\n同じ値段'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Claude Opus 5.6' }, { label: 'GPT-6.3 Astra' }]}
        rows={[
          { label: 'API を直接', cells: ['$4 / $20', '$8 / $40'] },
          { label: 'Microsoft Foundry', cells: ['$4 / $20', '$8 / $40'] },
          { label: 'Amazon Bedrock', cells: ['$4 / $20', '$8 / $40'] },
          { label: 'Google Cloud', cells: ['$4 / $20', '$8 / $40'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🧾" label="Foundry の Claude は「CCU」で請求">
        <p>1 CCU ＝ $0.01。元の単価は Anthropic と同じ。</p>
      </Callout>
    </Slide>
  )
}

function CloudRegionSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="処理する地域を絞ると" heading={'地域の指定で\n1〜2割高い'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '標準との差', accent: true }, { label: '対象の例' }]}
        rows={[
          { label: 'Foundry GPT', cells: ['＋10%', '米国データゾーン'] },
          { label: '同（東日本）', cells: ['＋20%', '東日本のデータゾーン'] },
          { label: 'Foundry Claude', cells: ['＋10%', '米国データゾーン'] },
          { label: 'Bedrock', cells: ['＋10%', '地域内で処理'] },
          { label: 'Google Cloud', cells: ['＋10%', '米国・EU で処理'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🗾" label="最新モデルは地域を絞れないことがある">
        <p>Opus 5.6 は、Foundry と Bedrock 東京では世界共通だけ。</p>
      </Callout>
    </Slide>
  )
}

function CloudWhySlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="なぜクラウド経由にするのか" heading={'安さではなく\n管理のため'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '固定の席' }, { label: 'クラウド経由（従量）', accent: true }]}
        rows={[
          { label: '値段', cells: ['毎月同じ', '使った分だけ'] },
          { label: '請求', cells: ['AI の会社から', 'いつものクラウドに\nまとめる'] },
          { label: '権限', cells: ['各サービスの管理画面', 'クラウドの権限管理'] },
          { label: '処理する地域', cells: ['プランによる', '地域を選べる\nモデルがある'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="📑" label="Azure の利用契約（MACC）の消化にも使える">
        <p>Foundry の Claude も対象。</p>
      </Callout>
    </Slide>
  )
}

function OverflowSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="枠を超えたら？" heading={'固定でも\n超えた分は従量'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '枠の中' }, { label: '枠を超えた分', accent: true }]}
        rows={[
          { label: 'Claude Team', cells: ['固定', 'API と同じ単価'] },
          { label: 'ChatGPT Business', cells: ['固定', 'クレジットを追加購入'] },
          { label: 'Claude Enterprise', cells: ['枠がない', '最初から API と同じ単価'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🎁" label="上位の固定には毎月の API クレジットも付く">
        <p>Max $100・Ultra $200・Team は全体で最大$500。</p>
      </Callout>
    </Slide>
  )
}

function BreakEvenSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="固定と従量の分かれ目（法人・月払い）" heading={'席料より少なければ\n従量が安い'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '従量が安い' }, { label: '固定が安い', accent: true }]}
        rows={[
          { label: 'Standard（$25）', cells: ['従量で月 $25 未満', '月 $25 以上'] },
          { label: 'Premium（$125）', cells: ['従量で月 $125 未満', '月 $125 以上'] },
        ]}
      />
      <Callout frame={frame} tone="note" icon="⚖️" label="固定は使わなくても同じ値段">
        <p>枠を超えずに使える人だけの目安。</p>
      </Callout>
    </Slide>
  )
}

function DecideSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="選び方" heading={'毎日使う人は固定\nたまになら従量'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '選ぶもの', accent: true }, { label: '先に決めること' }]}
        rows={[
          { label: '毎日使う人', cells: ['固定の上位の席', '超えた分の上限'] },
          { label: 'ときどき使う人', cells: ['固定の標準の席', '足りない人だけ上位へ'] },
          { label: '月に数回の人', cells: ['従量', '1人ごとの上限'] },
          { label: '自動処理・組み込み', cells: ['従量', '全体の上限と通知'] },
          { label: '地域や請求の条件あり', cells: ['クラウド経由', '使えるモデルと地域'] },
        ]}
      />
    </Slide>
  )
}

function UnknownsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="まだ分からないこと" heading={'枠の大きさは\n公表されていない'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'この資料での扱い', accent: true }]}
        rows={[
          { label: '固定の枠のトークン数', cells: ['非公開。第三者の計測を使用'] },
          { label: '法人の席の倍率', cells: ['計測が見つからず、載せていない'] },
          { label: 'Pro 500 の倍率', cells: ['10月の増量後の計測が見つからない'] },
          { label: 'ChatGPT Enterprise', cells: ['個別見積もりのため比較から除外'] },
          { label: 'クラウドの割引', cells: ['契約ごとに違うため、定価で比較'] },
        ]}
      />
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  const links = [
    { label: 'Claude の料金', source: 'https://claude.com/pricing' },
    { label: 'Claude API とクラウドの単価', source: 'https://platform.claude.com/docs/en/about-claude/pricing' },
    { label: 'Claude Enterprise の課金', source: 'https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan' },
    { label: 'Claude Team の超過分', source: 'https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans' },
    { label: 'Claude Code の企業での平均費用', source: 'https://code.claude.com/docs/en/costs' },
    { label: 'ChatGPT Pro の3段', source: 'https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers' },
    { label: 'ChatGPT Business の席', source: 'https://openai.com/index/premium-seats-chatgpt-business' },
    { label: 'Codex の料金と枠', source: 'https://learn.chatgpt.com/docs/pricing' },
    { label: 'OpenAI API の単価', source: 'https://developers.openai.com/api/docs/pricing' },
    { label: 'Azure の価格 API', source: 'https://learn.microsoft.com/en-us/rest/api/cost-management/retail-prices/azure-retail-prices' },
    { label: 'Foundry の Claude の請求（CCU）', source: 'https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models-billing' },
    { label: 'Amazon Bedrock の料金', source: 'https://aws.amazon.com/bedrock/pricing/' },
    { label: 'Google Cloud の提携モデルの料金', source: 'https://cloud.google.com/model-garden/partner-models/pricing' },
    { label: '【第三者】Codex の枠の計測（Wokey・API の販売元）', source: 'https://wokey.ai/codex-usage-limits' },
    { label: '【第三者】Claude Ultra の枠の計測（1アカウント）', source: 'https://techbytes.app/posts/what-a-week-of-claude-code-holds-the-usage-meter/' },
  ]
  const styles = useStagger(frame, links.length, { start: 16, step: 4, distance: 10 })
  return (
    <Slide className="appb-slide">
      <SlideHeading frame={frame} kicker="出典（2026年12月28日に確認）" heading={'料金は公式\n使い切りの倍率は第三者'} />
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
