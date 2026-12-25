/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  Callout,
  ComparisonTable,
  CtaSlide,
  Slide,
  SlideHeading,
  TakahashiSlide,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <TakahashiSlide {...props} heading={'会社のAI\n配っただけに\nなってない？'} /> },
  { id: 'tk-stuck', render: (props) => <TakahashiSlide {...props} heading={'「聞く」だけで\n止まってる'} /> },
  { id: 'tk-answer', render: (props) => <TakahashiSlide {...props} heading={'変える業務を\n1つ決めて\n組み込む'} /> },
  { id: 'tk-own', render: (props) => <TakahashiSlide {...props} heading={'AIは買う\n情報と手順は\n自分で整える'} /> },
  { id: 'tk-program', render: (props) => <TakahashiSlide {...props} heading={'決まった処理は\nプログラムに\n任せる'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\n図で解説'} /> },
  { id: 'last-year', render: (props) => <LastYearSlide {...props} /> },
  { id: 'parts-1', render: (props) => <Parts1Slide {...props} /> },
  { id: 'parts-2', render: (props) => <Parts2Slide {...props} /> },
  { id: 'parts-3', render: (props) => <Parts3Slide {...props} /> },
  { id: 'parts-4', render: (props) => <Parts4Slide {...props} /> },
  { id: 'parts-5', render: (props) => <Parts5Slide {...props} /> },
  { id: 'build-or-buy', render: (props) => <BuildOrBuySlide {...props} /> },
  { id: 'read-1', render: (props) => <Read1Slide {...props} /> },
  { id: 'read-2', render: (props) => <Read2Slide {...props} /> },
  { id: 'read-3', render: (props) => <Read3Slide {...props} /> },
  { id: 'stage-1', render: (props) => <Stage1Slide {...props} /> },
  { id: 'stage-2', render: (props) => <Stage2Slide {...props} /> },
  { id: 'stage-3', render: (props) => <Stage3Slide {...props} /> },
  { id: 'stage-4', render: (props) => <Stage4Slide {...props} /> },
  { id: 'stage-5', render: (props) => <Stage5Slide {...props} /> },
  { id: 'entry-types', render: (props) => <EntryTypesSlide {...props} /> },
  { id: 'three-roles', render: (props) => <ThreeRolesSlide {...props} /> },
  { id: 'invoice-1', render: (props) => <Invoice1Slide {...props} /> },
  { id: 'invoice-2', render: (props) => <Invoice2Slide {...props} /> },
  { id: 'invoice-3', render: (props) => <Invoice3Slide {...props} /> },
  { id: 'invoice-4', render: (props) => <Invoice4Slide {...props} /> },
  { id: 'invoice-5', render: (props) => <Invoice5Slide {...props} /> },
  { id: 'foundations', render: (props) => <FoundationsSlide {...props} /> },
  { id: 'seven-ways', render: (props) => <SevenWaysSlide {...props} /> },
  { id: 'leaders', render: (props) => <LeadersSlide {...props} /> },
  { id: 'check-today', render: (props) => <CheckTodaySlide {...props} /> },
  { id: 'read-more', render: (props) => <ReadMoreSlide {...props} /> },
  { id: 'sources', render: (props) => <SourcesSlide {...props} /> },
  { id: 'cta', render: (props) => <CtaSlide {...props} /> },
]

function LastYearSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="2026年の年末版" heading={'去年の私と\n比べてみる'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '2025年の動画' }, { label: '2026年末の考え', accent: true }]}
        rows={[
          { label: '頼み方', cells: ['入力を工夫すれば、出力が変わる', '🔄 会社の情報と手順を整える'] },
          { label: '決まった処理', cells: ['仕組みを、AIに作らせる', '✅ 変わらない'] },
          { label: '会社の進め方', cells: ['業務の流れに正式に組み込む', '✅ 変わらない'] },
        ]}
      />
      <Callout frame={frame} icon="🙋" label="ここから先の「おすすめ」は、私の考えです">
        <p>事実には出典を付け、考えと分けて話します。</p>
      </Callout>
    </Slide>
  )
}

/* ── The four parts ─────────────────────────────────────────────────── */

type Part = 'model' | 'harness' | 'info' | 'human'

const PARTS: { id: Part; heading: string; body: string }[] = [
  { id: 'model', heading: '🧠 モデル', body: '考える頭脳' },
  { id: 'harness', heading: '🦾 ハーネス', body: '頭脳に付ける手足' },
  { id: 'info', heading: '📚 会社の情報と道具', body: '資料・手順・接続' },
  { id: 'human', heading: '👤 人', body: '決める・確かめる' },
]

function nodeState(isNow: boolean, isDone: boolean) {
  if (isNow) return 'abw-now'
  return isDone ? 'abw-done' : 'abw-later'
}

/**
 * Positions and sizes are the same on every step and there is no entrance
 * motion, so the only thing that changes between slides is the highlight.
 */
function PartsMap({ now, done }: { now: Part[]; done: Part[] }) {
  return (
    <figure className="sk-diagram abw-figure">
      <div className="abw-parts">
        {PARTS.map((part) => (
          <div key={part.id} className={`abw-node ${nodeState(now.includes(part.id), done.includes(part.id))}`}>
            <strong>{part.heading}</strong>
            <p>{part.body}</p>
          </div>
        ))}
        <p className="abw-owner">← 主にAIの会社が作る</p>
        <p className="abw-owner abw-owner-us">← 自分の会社が用意する</p>
      </div>
    </figure>
  )
}

function Parts1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="AIの4つの部品 1/5" heading="モデルは頭脳" />
      <PartsMap now={['model']} done={[]} />
      <Callout frame={frame} icon="🧠" label="GPT、Claude、Gemini など">
        <p>答えを作る部品。数年前のAIは、ほぼこれだけだった。</p>
      </Callout>
    </Slide>
  )
}

function Parts2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="AIの4つの部品 2/5" heading="ハーネスは手足" />
      <PartsMap now={['harness']} done={['model']} />
      <Callout frame={frame} icon="🦾" label="探す、作る、動かす、失敗したらやり直す（例：Claude Code）">
        <p>自分で手順を考えて仕事を進めるAIが「AIエージェント」。</p>
      </Callout>
    </Slide>
  )
}

function Parts3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="AIの4つの部品 3/5" heading="会社の情報と道具" />
      <PartsMap now={['info']} done={['model', 'harness']} />
      <Callout frame={frame} icon="📚" label="社内の資料、過去のやり取り、仕事の手順">
        <p>業務システムへの接続もここ。AIの会社は、代わりに用意してくれない。</p>
      </Callout>
    </Slide>
  )
}

function Parts4Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="AIの4つの部品 4/5" heading="最後は人" />
      <PartsMap now={['human']} done={['model', 'harness', 'info']} />
      <Callout frame={frame} icon="👤" label="何をしたいかを決めて、伝える">
        <p>結果を確かめて、責任を持つのも人。</p>
      </Callout>
    </Slide>
  )
}

function Parts5Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="AIの4つの部品 5/5" heading="力を入れるのは下の2つ" />
      <PartsMap now={['info', 'human']} done={['model', 'harness']} />
      <Callout frame={frame} tone="good" icon="💡" label="私のおすすめ">
        <p>上の2つは優秀なものを借りて、下の2つに力を使う。</p>
      </Callout>
    </Slide>
  )
}

function BuildOrBuySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="よくある質問" heading={'自分たちで\n作れないの？'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '事実' }, { label: '私の考え', accent: true }]}
        rows={[
          {
            label: 'モデルを一から',
            cells: ['作れる。GPT-4の学習費は約7,800万ドルという推計がある ※1', 'AI開発が本業でなければ、現実的ではない'],
          },
          {
            label: '追加で学習させる',
            cells: ['口調や形式をそろえられる。効果は保証されない ※2', '先に会社の情報を整えるほうが、効果が出やすい'],
          },
          {
            label: 'ハーネスを自作',
            cells: ['作れる。技術が変わるたびに作り直しが要る', 'あまりおすすめしない。追いかけ続けるのは難しい'],
          },
        ]}
      />
    </Slide>
  )
}

/* ── "Training the AI on our company" ───────────────────────────────── */

type ReadSpot = 'ask' | 'find' | 'answer'

const READ_SPOTS: { id: ReadSpot; heading: string; body: string }[] = [
  { id: 'ask', heading: '👤 人が聞く', body: '「出張の宿泊費、上限は？」' },
  { id: 'find', heading: '📚 AIが資料を読む', body: '旅費の規程を探して開く' },
  { id: 'answer', heading: '💬 AIが答える', body: '読んだ内容をもとに書く' },
]

function ReadMap({ now, done }: { now: ReadSpot[]; done: ReadSpot[] }) {
  return (
    <figure className="sk-diagram abw-figure">
      <div className="abw-read">
        {READ_SPOTS.map((spot) => (
          <div key={spot.id} className={`abw-node ${nodeState(now.includes(spot.id), done.includes(spot.id))}`}>
            <strong>{spot.heading}</strong>
            <p>{spot.body}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

function Read1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="「AIに学習させる」の誤解 1/3" heading="人が質問する" />
      <ReadMap now={['ask']} done={[]} />
      <Callout frame={frame} icon="🤔" label="AIは、うちの会社の規程を覚えている？">
        <p>多くの場合、会社の資料でAIの頭脳を作り変えているわけではない。</p>
      </Callout>
    </Slide>
  )
}

function Read2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="「AIに学習させる」の誤解 2/3" heading="その場で資料を読む" />
      <ReadMap now={['find']} done={['ask']} />
      <Callout frame={frame} icon="📖" label="聞かれるたびに、探して読んでいる">
        <p>資料に無い社内の決まりには、答えられない。</p>
      </Callout>
    </Slide>
  )
}

function Read3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="「AIに学習させる」の誤解 3/3" heading="読んだものから答える" />
      <ReadMap now={['answer']} done={['ask', 'find']} />
      <Callout frame={frame} tone="good" icon="🌱" label="AIを育てるとは、会社の情報を整えること">
        <p>資料を直せば、答えも変わる。</p>
      </Callout>
    </Slide>
  )
}

/* ── The five stages, followed through one monthly sales report ─────── */

const STAGES: { step: string; heading: string }[] = [
  { step: '1', heading: '聞く' },
  { step: '2', heading: '会社の\n情報で' },
  { step: '3', heading: '任せる' },
  { step: '4', heading: '作らせる' },
  { step: '5', heading: '自動で\n回す' },
]

/** `current` is 1-based, matching the number printed on the stair. */
function StageStairs({ current }: { current: number }) {
  return (
    <figure className="sk-diagram abw-figure">
      <div className="abw-stairs">
        {STAGES.map((stage, index) => (
          <div
            key={stage.step}
            className={`abw-node abw-stair-${index + 1} ${nodeState(index + 1 === current, index + 1 < current)}`}
          >
            <span className="abw-step">{stage.step}</span>
            <strong>{stage.heading}</strong>
          </div>
        ))}
      </div>
    </figure>
  )
}

function Stage1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="使い方の5段階 ─ 毎月の売上報告で" heading="1 聞く" />
      <StageStairs current={1} />
      <Callout frame={frame} icon="💬" label="「報告書の構成を考えて」">
        <p>👤 人は、数字を集めて、答えを写して、報告書を作る。</p>
      </Callout>
    </Slide>
  )
}

function Stage2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="使い方の5段階 ─ 毎月の売上報告で" heading="2 会社の情報で答える" />
      <StageStairs current={2} />
      <Callout frame={frame} icon="📚" label="先月の報告書を読ませて、同じ書き方で下書き">
        <p>👤 人は、数字を渡して、体裁を整える。</p>
      </Callout>
    </Slide>
  )
}

function Stage3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="使い方の5段階 ─ 毎月の売上報告で" heading="3 仕事を任せる" />
      <StageStairs current={3} />
      <Callout frame={frame} tone="good" icon="📦" label="「今月の報告書を作って」で、完成品が返る">
        <p>👤 人は、確かめて直しを頼む。いまのAIの力が出るのは、ここから先。</p>
      </Callout>
    </Slide>
  )
}

function Stage4Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="使い方の5段階 ─ 毎月の売上報告で" heading="4 仕組みを作らせる" />
      <StageStairs current={4} />
      <Callout frame={frame} icon="🛠️" label="集計して表とグラフにするプログラムを作らせる">
        <p>👤 人は、最初に正しく動くかを確かめる。その後はプログラムが働く。</p>
      </Callout>
    </Slide>
  )
}

function Stage5Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="使い方の5段階 ─ 毎月の売上報告で" heading="5 自動で回し続ける" />
      <StageStairs current={5} />
      <Callout frame={frame} icon="⏰" label="月初に集計が動き、AIが変化の理由を下書きする">
        <p>👤 人は、読んで判断する。全部の仕事を5にする必要はない。</p>
      </Callout>
    </Slide>
  )
}

function EntryTypesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="会社への入れ方" heading="大きく5種類" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '向いていること', accent: true }, { label: '気をつけること' }]}
        rows={[
          { label: '① 全員向けチャット', cells: ['人によって違う、いろいろな仕事', '配っただけでは「聞く」で止まる'] },
          { label: '② AIエージェント', cells: ['資料づくり、調査、集計', '触れてよい範囲を先に決める'] },
          { label: '③ 役割を決めた窓口', cells: ['よくある質問、決まった下書き', '資料を直し続ける担当が要る'] },
          { label: '④ 業務システム付属', cells: ['そのシステムの中で終わる仕事', 'システムをまたげない'] },
          { label: '⑤ 自社専用', cells: ['件数が多く、手順が固まった業務', '作った後の手入れが続く'] },
        ]}
      />
      <Callout frame={frame} icon="🧩" label="1つに決めなくていい">
        <p>①を全員に、得意な人が②、よく使う用途は③に。</p>
      </Callout>
    </Slide>
  )
}

function ThreeRolesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="何でもAIに頼まない" heading="任せ先は3つ" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'どんな仕事か', accent: true }, { label: '例' }]}
        rows={[
          { label: '⚙️ プログラム', cells: ['答えが1つに決まる', '計算、集計、転記、照合'] },
          { label: '🤖 AI', cells: ['読んで、考えて、書く', '要約、分類、読み取り、推測'] },
          { label: '👤 人', cells: ['責任を持って決める', '承認、お客様への約束、例外'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="💸" label="決まった処理を毎回AIに頼むと">
        <p>毎回お金と時間がかかり、結果がそろわず、確認の手間も消えない。</p>
      </Callout>
    </Slide>
  )
}

/* ── One invoice, five steps, three lanes ───────────────────────────── */

type Lane = 'ai' | 'program' | 'human'

const LANES: { id: Lane; label: string }[] = [
  { id: 'ai', label: '🤖 AI' },
  { id: 'program', label: '⚙️ プログラム' },
  { id: 'human', label: '👤 人' },
]

const INVOICE_STEPS: { lane: Lane; heading: string }[] = [
  { lane: 'ai', heading: '読み取る' },
  { lane: 'program', heading: '照合する' },
  { lane: 'ai', heading: '理由を\n推測' },
  { lane: 'human', heading: '確かめて\n承認' },
  { lane: 'program', heading: '登録する' },
]

/** `current` is 1-based, matching the n/5 in the kicker. */
function InvoiceLanes({ current }: { current: number }) {
  return (
    <figure className="sk-diagram abw-figure">
      <div className="abw-lanes">
        {LANES.map((lane, row) => (
          <span key={lane.id} className="abw-lane-label" style={{ gridColumn: 1, gridRow: row + 1 }}>
            {lane.label}
          </span>
        ))}
        {LANES.map((lane, row) => (
          <i key={lane.id} className="abw-lane-line" style={{ gridColumn: '2 / -1', gridRow: row + 1 }} />
        ))}
        {INVOICE_STEPS.map((item, index) => (
          <div
            key={item.heading}
            className={`abw-node ${nodeState(index + 1 === current, index + 1 < current)}`}
            style={{ gridColumn: index + 2, gridRow: LANES.findIndex((lane) => lane.id === item.lane) + 1 }}
          >
            <strong>{item.heading}</strong>
          </div>
        ))}
      </div>
    </figure>
  )
}

function Invoice1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="請求書の処理を追う 1/5" heading="AIが読み取る" />
      <InvoiceLanes current={1} />
      <Callout frame={frame} icon="🧾" label="書式がばらばらの請求書から、金額と日付を拾う">
        <p>「読む」仕事だから、AIの出番。</p>
      </Callout>
    </Slide>
  )
}

function Invoice2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="請求書の処理を追う 2/5" heading="プログラムが照合" />
      <InvoiceLanes current={2} />
      <Callout frame={frame} icon="⚙️" label="発注の記録と、金額が合うかを比べる">
        <p>答えは「合う」か「合わない」だけ。AIに考えさせる所はない。</p>
      </Callout>
    </Slide>
  )
}

function Invoice3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="請求書の処理を追う 3/5" heading="AIが理由を推測" />
      <InvoiceLanes current={3} />
      <Callout frame={frame} icon="🔎" label="合わなかったものだけ、AIに戻す">
        <p>なぜ合わないのかを考えて、文章にする。</p>
      </Callout>
    </Slide>
  )
}

function Invoice4Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="請求書の処理を追う 4/5" heading="人が承認する" />
      <InvoiceLanes current={4} />
      <Callout frame={frame} icon="✋" label="合わないものを確かめて、支払いを決める">
        <p>お金を払う責任は、人が持つ。</p>
      </Callout>
    </Slide>
  )
}

function Invoice5Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="請求書の処理を追う 5/5" heading="プログラムが登録" />
      <InvoiceLanes current={5} />
      <Callout frame={frame} tone="good" icon="🛠️" label="このプログラムを、AIに作らせる">
        <p>AIを使うのは、作るときと直すとき。毎日の処理はプログラムが動かす。</p>
      </Callout>
    </Slide>
  )
}

function FoundationsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="成果が出ない原因は、性能より土台" heading="会社側の3つの土台" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '整っている' }, { label: 'つまずきやすい' }]}
        rows={[
          { label: '① 使わせられる', cells: ['会社の契約と、入れてよい情報の決まりがある', '個人のAIが、こっそり使われている'] },
          { label: '② 情報がたまる', cells: ['仕事の記録が、同じ場所に残る', 'メール、口頭、頭の中にしかない'] },
          { label: '③ 流れがつながる', cells: ['システム同士がAPIでつながっている', '人が画面から画面へ写している'] },
        ]}
      />
      <Callout frame={frame} icon="🔌" label="APIは、AIやプログラムがシステムを操作する接続口">
        <p>これからシステムを選ぶときは、APIがあるかを確かめておきたい。</p>
      </Callout>
    </Slide>
  )
}

const SEVEN_WAYS: { step: string; heading: string; body: string }[] = [
  { step: '1', heading: '全員に配って、利用率を追う', body: '変わった業務を見る' },
  { step: '2', heading: 'プロンプトを共有する ※3', body: '情報と手順を共有する' },
  { step: '3', heading: 'ハーネスを自作する', body: '優秀な既製品に乗る' },
  { step: '4', heading: '決まった処理を毎回AIに', body: 'プログラムを作らせる' },
  { step: '5', heading: '人の画面操作をまねさせる', body: '要る作業かを先に考える' },
  { step: '6', heading: 'AIを1つに決めて固定する', body: '乗り換える前提で使う' },
  { step: '7', heading: '事例待ち、または全部禁止', body: '小さな業務で試す' },
]

function SevenWaysSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="私が、もうやめたいと思う7つ" heading="いくつ当てはまる？" />
      <div className="abw-seven">
        {SEVEN_WAYS.map((way) => (
          <div key={way.step} className="abw-seven-row">
            <span className="abw-step">{way.step}</span>
            <strong>{way.heading}</strong>
            <p>{way.body}</p>
          </div>
        ))}
      </div>
    </Slide>
  )
}

function LeadersSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="現場の工夫だけでは進みにくい" heading={'業務の流れは\n経営者が変える'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '期待を大きく上回った', accent: true }, { label: '期待に届かなかった' }]}
        rows={[
          { label: '社長の直轄で進めた', cells: ['61%', '8%'] },
          { label: '正式に組み込んだ', cells: ['72%', '14%'] },
        ]}
      />
      <Callout frame={frame} icon="📊" label="PwC 生成AIに関する実態調査2025春（日本企業）※4">
        <p>売上高500億円以上の企業の課長職以上。上回った層74人、届かなかった層180人の回答。</p>
      </Callout>
    </Slide>
  )
}

function CheckTodaySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="製品選びの前に" heading="今日確かめる4つ" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '確かめること', accent: true }]}
        rows={[
          { label: '☐ 段階', cells: ['みんなが思う「AIを使う」は、1〜5のどれ？'] },
          { label: '☐ 契約', cells: ['誰が、どのAIを、個人と会社どちらの契約で使っている？'] },
          { label: '☐ 情報', cells: ['大事な情報は、AIが読める場所にある？'] },
          { label: '☐ 業務', cells: ['一番変えたい業務を、1つだけ言える？'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🎯" label="4つ目が言えたら、そこから始める">
        <p>その業務のうち、AI・プログラム・人は、それぞれどこを受け持つ？</p>
      </Callout>
    </Slide>
  )
}

function ReadMoreSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="続きは文章で" heading="もっと詳しく読む" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Ebi Study（無料）' }, { label: 'note（有料）' }]}
        rows={[
          { label: '中身', cells: ['会社でAIを使う前の、一般的な前提知識', '7章すべて。やめたい7つの理由と代わりの方法も'] },
          { label: '更新', cells: ['これからも更新する最新版', '2026年末時点の完全版'] },
          { label: '向いている人', cells: ['まず全体を知りたい', '社内で話し合う材料にしたい'] },
        ]}
      />
      <Callout frame={frame} icon="🔗" label="リンクは動画の概要欄にあります">
        <p>社内の人と一緒に読んで、「AIを使う」の意味をそろえてください。</p>
      </Callout>
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="2026年12月25日確認" heading="出典" />
      <div className="abw-sources">
        <p>
          ※1 Stanford HAI{' '}
          <a href="https://hai.stanford.edu/news/inside-new-ai-index-expensive-new-models-targeted-investments-and-more">
            AI Index 2024 の解説記事
          </a>
          （学習費は推計）
        </p>
        <p>
          ※2 Microsoft{' '}
          <a href="https://learn.microsoft.com/ja-jp/azure/foundry/fine-tuning/overview">
            Microsoft Foundry のファインチューニングの概要
          </a>
        </p>
        <p>
          ※3 Anthropic{' '}
          <a href="https://platform.claude.com/docs/ja/build-with-claude/prompt-engineering/prompting-claude-opus-5-5">
            Claude Opus 5.5 へのプロンプティング
          </a>
          （「慎重に考えて」といった指示を消すことを検討するよう勧めている。チャットのアプリに組み込む指示の話）
        </p>
        <p>
          ※4 PwC{' '}
          <a href="https://www.pwc.com/jp/ja/knowledge/thoughtleadership/generative-ai-survey2025.html">
            生成AIに関する実態調査2025春 5カ国比較
          </a>
        </p>
        <p>
          関連するスライド：<a href="/decks/system-levels-and-ai">業務レベル論</a>、
          <a href="/decks/harness-tax">ハーネスで費用が2倍</a>、
          <a href="/decks/copilot-without-m365">Copilotが活きる会社</a>
        </p>
      </div>
    </Slide>
  )
}
