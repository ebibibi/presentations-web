/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  Callout,
  CodeSlide,
  ComparisonTable,
  CtaSlide,
  DiagramFrame,
  FlowDiagram,
  Quote,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Timeline,
  TitleSlide,
  useEnter,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <TakahashiSlide {...props} heading={'AIへの仕事\n誰が配る？'} /> },
  { id: 'tk-confess', render: (props) => <TakahashiSlide {...props} heading={'私は毎日\n自作の仕組みで\n配らせていた'} /> },
  { id: 'tk-official', render: (props) => <TakahashiSlide {...props} heading={'公式が\n製品にした'} /> },
  { id: 'tk-name', render: (props) => <TakahashiSlide {...props} heading={'Claude Code\n新しい Projects'} /> },
  { id: 'tk-shape', render: (props) => <TakahashiSlide {...props} heading={'coordinator が\n配って\nスレッドが働く'} /> },
  { id: 'tk-away', render: (props) => <TakahashiSlide {...props} heading={'PCを閉じても\n進む'} /> },
  { id: 'tk-where', render: (props) => <TakahashiSlide {...props} heading={'CLIでは\n使えない'} /> },
  { id: 'tk-cost', render: (props) => <TakahashiSlide {...props} heading={'使用量は\n早く減る'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\n使い方を解説'} /> },
  { id: 'title', render: (props) => <TitleCardSlide {...props} /> },
  { id: 'cta-intro', render: (props) => <CtaSlide {...props} /> },
  { id: 'confession', render: (props) => <ConfessionSlide {...props} /> },
  { id: 'official', render: (props) => <OfficialSlide {...props} /> },
  { id: 'map', render: (props) => <FlowSlide {...props} step={0} /> },
  { id: 'flow-1', render: (props) => <FlowSlide {...props} step={1} /> },
  { id: 'flow-2', render: (props) => <FlowSlide {...props} step={2} /> },
  { id: 'flow-3', render: (props) => <FlowSlide {...props} step={3} /> },
  { id: 'flow-4', render: (props) => <FlowSlide {...props} step={4} /> },
  { id: 'flow-5', render: (props) => <FlowSlide {...props} step={5} /> },
  { id: 'flow-6', render: (props) => <FlowSlide {...props} step={6} /> },
  { id: 'starts-with', render: (props) => <StartsWithSlide {...props} /> },
  { id: 'settings', render: (props) => <SettingsSlide {...props} /> },
  { id: 'instructions', render: (props) => <InstructionsSlide {...props} /> },
  { id: 'tune', render: (props) => <TuneSlide {...props} /> },
  { id: 'overview', render: (props) => <OverviewSlide {...props} /> },
  { id: 'local-thread', render: (props) => <LocalThreadSlide {...props} /> },
  { id: 'when-to-use', render: (props) => <WhenToUseSlide {...props} /> },
  { id: 'limits', render: (props) => <LimitsSlide {...props} /> },
  { id: 'usage', render: (props) => <UsageSlide {...props} /> },
  { id: 'vs-relay', render: (props) => <VsRelaySlide {...props} /> },
  { id: 'demo', render: (props) => <DemoSlide {...props} /> },
  { id: 'check-today', render: (props) => <CheckTodaySlide {...props} /> },
  { id: 'recap', render: (props) => <RecapSlide {...props} /> },
  { id: 'cta-outro', render: (props) => <CtaSlide {...props} /> },
]

/* ---------- Opening ---------- */

function TitleCardSlide({ frame }: SlideRenderContext) {
  return (
    <TitleSlide
      frame={frame}
      kicker="Claude Codeの使い方コース ─ 追加回"
      heading={'新しい Projects'}
      lead="coordinator に仕事を配らせる"
      points={[
        { step: '01', heading: 'しくみ', body: '会話とスレッドの流れを図で追う' },
        { step: '02', heading: '設定と頼み方', body: 'coordinator にどう話すか' },
        { step: '03', heading: '使いどころと制限', body: '向く仕事・使用量・できないこと' },
      ]}
    />
  )
}

function ConfessionSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="告白" heading={'親が分けて、子に配る\nこの形を毎日使っていた'} />
      <DiagramFrame frame={frame} caption="自作リレーの「親モード」">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: '私', body: '親に頼むだけ' },
            { heading: '親スレッド', body: '仕事を分けて子を立てる', accent: true },
            { heading: '子スレッド', body: '作業して親に報告する' },
          ]}
        />
      </DiagramFrame>
      <Callout frame={frame} icon="🧑‍💻" label="Ebi Agent Chat Relay（旧称 CCDB）">
        <p>自分のPCで動かしている自作のOSS。第18回「どこからでもClaude Code」で入口の1つとして比べたので、今日は公式の使い方を深掘りする。</p>
      </Callout>
    </Slide>
  )
}

function OfficialSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="2026-09-17 公式ブログ" heading="公式の言葉で言うと" />
      <Quote
        frame={frame}
        quote="Projects have threads that do the work and a coordinator that directs them."
        source="Claude blog ─ Projects redesigned: from folder to conversation"
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '中身', accent: true }]}
        rows={[
          { label: 'プロジェクト', cells: ['1本の長く続く会話'] },
          { label: 'coordinator', cells: ['会話にいる Claude。仕事を分けて配り、全スレッドを追う'] },
          { label: 'スレッド', cells: ['実際に作業する。1本＝1つのセッション'] },
          { label: '状態', cells: ['公開ベータ'] },
        ]}
      />
    </Slide>
  )
}

/* ---------- Step-by-step flow ---------- */

type NodeId = 'you' | 'coord' | 'threadA' | 'threadB' | 'threadC' | 'github' | 'overview'

const NODES: { id: NodeId; x: number; y: number; w: number; h: number; heading: string; body: string }[] = [
  { id: 'you', x: 20, y: 170, w: 180, h: 100, heading: 'あなた', body: 'Web・PC・スマホ' },
  { id: 'coord', x: 290, y: 160, w: 250, h: 120, heading: 'coordinator', body: 'プロジェクトの会話' },
  { id: 'threadA', x: 640, y: 20, w: 230, h: 100, heading: 'スレッド A', body: 'クラウド・ブランチ' },
  { id: 'threadB', x: 640, y: 170, w: 230, h: 100, heading: 'スレッド B', body: 'クラウド・ブランチ' },
  { id: 'threadC', x: 640, y: 320, w: 230, h: 100, heading: 'スレッド C', body: 'クラウド・ブランチ' },
  { id: 'github', x: 970, y: 95, w: 180, h: 100, heading: 'GitHub', body: 'PR と CI' },
  { id: 'overview', x: 290, y: 340, w: 250, h: 90, heading: 'Overview', body: '状態ごとの一覧' },
]

type Edge = { step: number; path: string; label?: string; lx?: number; ly?: number; dashed?: boolean }

const EDGES: Edge[] = [
  { step: 1, path: 'M200 220 L284 220', label: '依頼', lx: 242, ly: 208 },
  { step: 2, path: 'M540 190 L634 80', label: '新しい仕事', lx: 560, ly: 112 },
  { step: 2, path: 'M540 220 L634 220' },
  { step: 2, path: 'M540 250 L634 360' },
  { step: 3, path: 'M870 70 L964 125', label: 'PR', lx: 935, ly: 80 },
  { step: 3, path: 'M870 220 L964 165' },
  { step: 3, path: 'M964 185 L876 238', dashed: true, label: 'CI が落ちたら直す', lx: 1020, ly: 240 },
  { step: 4, path: 'M640 100 L546 205', dashed: true, label: '報告', lx: 606, ly: 168 },
  { step: 4, path: 'M640 240 L546 240', dashed: true },
  { step: 5, path: 'M415 280 L415 334', label: '状態', lx: 455, ly: 314 },
  { step: 5, path: 'M290 385 L130 276', label: '要るものだけ', lx: 160, ly: 350 },
  { step: 6, path: 'M90 270 Q 120 470 634 400', label: 'スレッドに直接書く', lx: 420, ly: 462 },
]

const ACTIVE_NODES: Record<number, NodeId[]> = {
  0: [],
  1: ['you', 'coord'],
  2: ['coord', 'threadA', 'threadB', 'threadC'],
  3: ['threadA', 'threadB', 'github'],
  4: ['threadA', 'threadB', 'coord'],
  5: ['coord', 'overview', 'you'],
  6: ['you', 'threadC'],
}

const FLOW: { kicker: string; heading: string; rows: { label: string; cells: string[] }[] }[] = [
  {
    kicker: 'まず地図',
    heading: '登場人物は5つ',
    rows: [
      { label: 'スレッド', cells: ['1本＝1つのクラウドセッション。自分のブランチとリポジトリの複製を持つ'] },
      { label: 'coordinator', cells: ['報告だけを見る。スレッドの1手1手は見ない'] },
    ],
  },
  {
    kicker: '① 投げる',
    heading: '思いついたら\n会話に貼るだけ',
    rows: [
      { label: '貼るもの', cells: ['バグ報告、スタックトレース、やることのリスト'] },
      { label: '1通に複数', cells: ['関係ない仕事は別々のスレッドになる'] },
    ],
  },
  {
    kicker: '② 配る',
    heading: 'coordinator が\n行き先を決める',
    rows: [
      { label: '小さい質問', cells: ['その場で答える'] },
      { label: '新しい仕事', cells: ['新しいスレッド。同じ分野のスレッドがあればそこへ回す'] },
    ],
  },
  {
    kicker: '③ 作業する',
    heading: 'ブランチで作業して\nPR を出す',
    rows: [
      { label: 'ブランチ', cells: ['既定ブランチから新しく切る'] },
      { label: 'PR のあと', cells: ['見張り続け、CI が落ちたら直し、レビューに答える'] },
    ],
  },
  {
    kicker: '④ 戻る',
    heading: '結果は\n会話に報告される',
    rows: [
      { label: '会話に来る', cells: ['終わったという報告'] },
      { label: '全文', cells: ['スレッドの中。作ったファイルは Context タブ'] },
    ],
  },
  {
    kicker: '⑤ 見る',
    heading: 'Overview で\n要るものだけ見る',
    rows: [
      { label: '通知', cells: ['デスクトップアプリ：会話への投稿・エラー・入力待ちで出る'] },
      { label: 'ブラウザ', cells: ['サイドパネルのボタンに点が付く'] },
    ],
  },
  {
    kicker: '⑥ かじを取る',
    heading: 'スレッドを開いて\n直接書く',
    rows: [
      { label: '確実に届く', cells: ['スレッドの入力欄に書いたこと'] },
      { label: '承認', cells: ['スレッドの中で答える。会話で「進めて」では通らない'] },
    ],
  },
]

function edgeState(step: number, edgeStep: number) {
  if (step === 0 || edgeStep > step) return 'is-hidden'
  return edgeStep === step ? 'is-on' : 'is-done'
}

function ProjectMap({ frame, step }: { frame: number; step: number }) {
  const style = useEnter(frame, 10, 20)
  const active = new Set(ACTIVE_NODES[step])
  const nodeState = (id: NodeId) => (step === 0 ? 'is-plain' : active.has(id) ? 'is-on' : 'is-off')

  return (
    <svg className="cp-map" viewBox="0 0 1170 480" style={style} role="img" aria-label={FLOW[step].heading}>
      <defs>
        <marker id="cp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="cp-map-head" />
        </marker>
      </defs>
      <rect x={600} y={4} width={310} height={432} rx={18} className="cp-map-cloud" />
      <text x={755} y={466} textAnchor="middle" className="cp-map-zone">
        ☁️ クラウド
      </text>
      {EDGES.map((edge, index) => (
        <g key={index} className={`cp-map-edge ${edgeState(step, edge.step)}${edge.dashed ? ' is-dashed' : ''}`}>
          <path d={edge.path} markerEnd="url(#cp-arrow)" fill="none" />
          {edge.label ? (
            <text x={edge.lx} y={edge.ly} textAnchor="middle">
              {edge.label}
            </text>
          ) : null}
        </g>
      ))}
      {NODES.map((node) => (
        <g key={node.id} className={`cp-map-node ${nodeState(node.id)}`}>
          <rect x={node.x} y={node.y} width={node.w} height={node.h} rx={14} />
          <text x={node.x + node.w / 2} y={node.y + node.h / 2 - 4} textAnchor="middle" className="cp-map-heading">
            {node.heading}
          </text>
          <text x={node.x + node.w / 2} y={node.y + node.h / 2 + 26} textAnchor="middle" className="cp-map-body">
            {node.body}
          </text>
        </g>
      ))}
    </svg>
  )
}

function FlowSlide({ frame, step }: SlideRenderContext & { step: number }) {
  const current = FLOW[step]
  return (
    <Slide className="cp-flow-slide">
      <SlideHeading frame={frame} kicker={current.kicker} heading={current.heading} />
      <ProjectMap frame={frame} step={step} />
      <ComparisonTable frame={frame} columns={[{ label: 'ポイント', accent: true }]} rows={current.rows} />
    </Slide>
  )
}

/* ---------- Settings and talking to the coordinator ---------- */

function StartsWithSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="一番つまずく所" heading={'クラウドのスレッドが\n持って生まれるもの'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '持っている', accent: true }, { label: '持っていない' }]}
        rows={[
          { label: 'コード', cells: ['プロジェクトのリポジトリとファイル', '自分のPCの作業中のファイル'] },
          { label: '指示', cells: ['プロジェクトの指示とメモリ、各リポジトリの CLAUDE.md', '自分のPCの Claude Code の設定'] },
          { label: 'ツール', cells: ['claude.ai のコネクタ、クラウド環境', 'リポジトリの .mcp.json のサーバー'] },
          { label: '決まりごと', cells: ['クラウド環境の通信・環境変数・秘密', '.claude/settings.json のフック・権限ルール・env'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="手元で効いていたフックは、クラウドのスレッドでは効かない">
        <p>権限は自動モードとスレッドの中での承認が頼り。止めたいことはプロジェクトの指示に書く。</p>
      </Callout>
    </Slide>
  )
}

function SettingsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Project settings" heading="設定は画面で変える" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '決めること', accent: true }, { label: '場所' }]}
        rows={[
          { label: 'Coordinator', cells: ['会話の Claude のモデル', 'General'] },
          { label: 'Threads', cells: ['新しいスレッドのモデルと effort', 'General'] },
          { label: '指示', cells: ['全スレッドの前提。16,000文字まで', 'General'] },
          { label: 'リポジトリ・環境', cells: ['毎回クローンするもの、通信と秘密', 'Environment'] },
          { label: 'メモリ', cells: ['Claude が書くメモ（MEMORY.md が目次）', 'Memory'] },
          { label: '上限後の再開', cells: ['使用量の上限が戻ったら自動で続ける（既定オン）', 'General'] },
        ]}
      />
      <Callout frame={frame} icon="💡" label="変更が届くのは新しいスレッドから">
        <p>走っているスレッドには届かない。coordinator は賢いモデル、スレッドは仕事に合わせて、と分けられる。</p>
      </Callout>
    </Slide>
  )
}

function InstructionsSlide({ frame }: SlideRenderContext) {
  return (
    <CodeSlide
      frame={frame}
      kicker="プロジェクトの指示"
      heading="全スレッドへの指示書"
      caption="Project settings > General > Project instructions"
      lines={[
        { kind: 'comment', body: '何のためのプロジェクトか' },
        { body: '決済APIの p95 を 200ms 未満に保つ' },
        { kind: 'comment', body: 'どこで、どう出すか' },
        { body: '- main から切り、draft PR を1本' },
        { kind: 'comment', body: '終わりと言う前の確かめ方' },
        { body: '- make test と lint を通し結果を貼る' },
        { kind: 'comment', body: '足りないとき' },
        { body: '- 何が無いか書いて止まる。推測しない' },
        { kind: 'comment', body: '私の OK が要ること' },
        { body: '- マージ・force-push・CI変更は聞く' },
      ]}
    >
      <Callout frame={frame} icon="📄" label="リポジトリの決まりは CLAUDE.md へ">
        <p>ビルド方法などリポジトリ固有のことは CLAUDE.md。プロジェクト全体の話はここ。直したことは「覚えて」でメモリへ。</p>
      </Callout>
    </CodeSlide>
  )
}

function TuneSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="運び方は言葉で変える" heading="coordinator への頼み方" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '会話でこう言う', accent: true }]}
        rows={[
          { label: '始め方', cells: ['「スレッドは提案だけして、私の OK を待って」'] },
          { label: '本数', cells: ['「同時に走らせるのは2本まで」'] },
          { label: '報告', cells: ['「終わったときと詰まったときだけ書いて」'] },
          { label: '棚卸し', cells: ['「全スレッドの状況を教えて」'] },
          { label: 'PR', cells: ['「計画を私が見るまで PR は開かないで」'] },
          { label: '軽い仕事', cells: ['「これは小さいモデルでやって」'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="📝" label="メモリに残る約束であって、設定ではない">
        <p>「2本まで」はハードな上限ではない。言い回しまで固定したいことは、プロジェクトの指示に書く。</p>
      </Callout>
    </Slide>
  )
}

function OverviewSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Overview の Threads タブ" heading={'状態は6つ\n毎回見るのは上の2つ'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '入っているスレッド', accent: true }]}
        rows={[
          { label: 'Ready for review', cells: ['PR が開いてレビュー待ち'] },
          { label: 'Waiting on you', cells: ['返事か承認を待っている。失敗したもの'] },
          { label: 'Working', cells: ['実行中'] },
          { label: 'Landing', cells: ['マージ待ち、または auto-merge で承認済み'] },
          { label: 'Idle', cells: ['終わって何も待っていない'] },
          { label: 'Resolved', cells: ['完了扱い。マージすれば自動、1週間動きがなくても自動'] },
        ]}
      />
    </Slide>
  )
}

/* ---------- Where it fits ---------- */

function LocalThreadSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="手元が要る仕事だけ" heading={'スレッドは\n自分のPCでも動かせる'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'クラウドのスレッド' }, { label: '自分のPCのスレッド', accent: true }]}
        rows={[
          { label: '向く仕事', cells: ['GitHub のリポジトリと上げたファイルで足りる', 'ローカルの DB、エミュレータ、VPN の先の API'] },
          { label: '使えるもの', cells: ['プロジェクトのクラウド環境', 'そのPCのファイル・MCP・フック・権限ルール'] },
          { label: 'つなぎ方', cells: ['何もしなくてよい', 'Remote Control（Claude Code v2.1.302 以降）'] },
          { label: '動く間', cells: ['PCを閉じても動く', 'PCが起きている間だけ'] },
        ]}
      />
      <Callout frame={frame} icon="🔌" label="会話で「このタスクは私のPCで」と頼む">
        <p>自分のPCのスレッドは、プロジェクトの指示は持っていくが、メモリのファイルは読み込まない。</p>
      </Callout>
    </Slide>
  )
}

function WhenToUseSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="使いどころ" heading={'1回で終わらず\n仕事が出続ける目標に'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Projects が向く', accent: true }, { label: '別の道具が向く' }]}
        rows={[
          { label: '例 1', cells: ['全サービスを新しい lint 設定に揃える', '1回で終わる修正 → クラウドセッション'] },
          { label: '例 2', cells: ['1つのサービスのバグを貼り続ける', '全部が手元依存 → ローカルのセッション'] },
          { label: '例 3', cells: ['仕様書どおりに作る・移行する', '会話の要らない定期作業 → スケジュールタスク'] },
          { label: '例 4', cells: ['契約書やチケットの山を調べる', 'Slack でチームで頼む → Claude Tag'] },
        ]}
      />
      <Callout frame={frame} icon="📚" label="コードでなくてもよい">
        <p>リポジトリを付けずに資料を上げれば、スレッドは調べた結果をファイルにして Context タブに置く。</p>
      </Callout>
    </Slide>
  )
}

function LimitsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="公式ドキュメントで確認" heading="できないこと・条件" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '中身', accent: true }]}
        rows={[
          { label: 'プラン', cells: ['Pro・Max・Ultra は順次配布（waitlist あり）。Team・Enterprise は Owner がオンにする'] },
          { label: '画面', cells: ['claude.ai/code、デスクトップの Code タブ、モバイル。CLI・VS Code・JetBrains は不可'] },
          { label: '共有', cells: ['1人用。ほかの人とは共有できない'] },
          { label: '移動', cells: ['スレッドを別プロジェクトへ移せない。プロジェクトの統合もできない'] },
          { label: 'GitHub', cells: ['github.com のみ。push 権限と Claude GitHub App が要る'] },
          { label: '途中経過', cells: ['サンドボックスが戻せないと未コミットの変更が消える。長い仕事はこまめに push'] },
        ]}
      />
    </Slide>
  )
}

function UsageSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="使用量" heading={'1本ずつが丸ごと\nセッション'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '使用量を使うもの' }, { label: '減らし方', accent: true }]}
        rows={[
          { label: 'スレッド', cells: ['実行中の1本1本', '同時に走らせる本数を減らす'] },
          { label: '会話', cells: ['coordinator が報告を読んで決める分', '小さい質問はその場で答えさせる'] },
          { label: 'PR の見張り', cells: ['CI 失敗やレビューで起きる', '要らなければ見張りをやめさせる'] },
          { label: '長い休み', cells: ['続きを頼むと全文を読み直す', '新しいスレッドで始め直す'] },
        ]}
      />
      <Callout frame={frame} icon="📊" label="Project settings > Usage でスレッドごとに見える">
        <p>上限で止まったスレッドは、既定では上限が戻ると自動で続く。止めたいなら General で切る。</p>
      </Callout>
    </Slide>
  )
}

function VsRelaySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="第18回の比較を親モードで更新" heading={'形は同じ\n違うのは動く場所'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '公式 Projects', accent: true }, { label: '自作リレーの親モード' }]}
        rows={[
          { label: '配る役', cells: ['coordinator', '親スレッド'] },
          { label: '動く場所', cells: ['クラウド（手元も選べる）', '自分のPC'] },
          { label: '働き手', cells: ['Claude のスレッド', 'Claude・Codex などを混ぜられる'] },
          { label: '入口', cells: ['Web・デスクトップ・スマホ', 'チャットや自作の画面'] },
          { label: '作る手間', cells: ['なし', '自分で作って直し続ける'] },
        ]}
      />
      <Callout frame={frame} icon="🤝" label="どちらか一方ではない">
        <p>手元の認証やファイルが要る仕事はリレー、GitHub で閉じる仕事は Projects、と分けて使える。</p>
      </Callout>
    </Slide>
  )
}

/* ---------- Demo and close ---------- */

function DemoSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="ここで画面に切り替える" heading="実演の流れ" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: 'STEP 1', heading: 'プロジェクトを作る', body: '名前・目標・リポジトリ' },
          { label: 'STEP 2', heading: '指示を書く', body: 'ブランチ、確かめ方、OK が要ること' },
          { label: 'STEP 3', heading: '小さい仕事を1つ', body: '戻り方とブランチの中身を開いて見る', accent: true },
          { label: 'STEP 4', heading: '3つまとめて投げる', body: '振り分けと Overview を見る' },
          { label: 'STEP 5', heading: 'かじを取ってレビュー', body: 'スレッドに直接書き、PR を見る' },
        ]}
      />
    </Slide>
  )
}

function CheckTodaySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="今日やること" heading="小さく始める" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '確かめること', accent: true }]}
        rows={[
          { label: '1', cells: ['サイドバーに Projects があるか（無ければ More、それでも無ければ waitlist）'] },
          { label: '2', cells: ['リポジトリに Claude GitHub App が入り、push できるか'] },
          { label: '3', cells: ['プロジェクトの指示に「確かめ方」と「OK が要ること」を書いたか'] },
          { label: '4', cells: ['最初は「提案してから」「同時に2本まで」と頼んだか'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="✅" label="思いどおりに戻ってくるようになったら、制限を外す">
        <p>公式ドキュメントの「Your first batch」と同じ順番。</p>
      </Callout>
    </Slide>
  )
}

function RecapSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="まとめ" heading="今日のまとめ" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '覚えておくこと', accent: true }]}
        rows={[
          { label: 'しくみ', cells: ['coordinator が配り、スレッドがブランチで働いて PR を出す'] },
          { label: '設定', cells: ['Project settings。運び方は coordinator に言葉で頼む'] },
          { label: '見る所', cells: ['Overview の Ready for review と Waiting on you'] },
          { label: '気をつける', cells: ['手元のフックは効かない。使用量は早く減る'] },
        ]}
      />
    </Slide>
  )
}
