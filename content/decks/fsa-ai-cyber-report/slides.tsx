/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  Callout,
  ComparisonTable,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Timeline,
  useEnter,
} from '../../../src/slide-kit'

const ASSET = '/decks/fsa-ai-cyber-report'
const REPORT_URL = 'https://www.fsa.go.jp/news/r8/sonota/20261215_2/01.pdf'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <TakahashiSlide {...props} heading={'金曜の夕方に\n脆弱性\nいつ直せる？'} /> },
  { id: 'tk-cicd', render: (props) => <TakahashiSlide {...props} heading={'金融庁が\n公表した資料に\nCI/CD'} /> },
  { id: 'tk-fast', render: (props) => <TakahashiSlide {...props} heading={'AIで\n攻撃が\n速くなる'} /> },
  { id: 'tk-patch', render: (props) => <TakahashiSlide {...props} heading={'パッチだけ\nでは\n足りない'} /> },
  { id: 'tk-dev', render: (props) => <TakahashiSlide {...props} heading={'だから\n開発と運用も\n見直す'} /> },
  { id: 'tk-scope', render: (props) => <TakahashiSlide {...props} heading={'ただし\n一律の義務\nではない'} /> },
  { id: 'tk-wait', render: (props) => <TakahashiSlide {...props} heading={'最初に\n調べるのは\n待ち時間'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\n原文を読む'} /> },
  { id: 'source', render: (props) => <SourceSlide {...props} /> },
  { id: 'scope', render: (props) => <ScopeSlide {...props} /> },
  { id: 'time', render: (props) => <TimeSlide {...props} /> },
  { id: 'queue-source', render: (props) => <QueueSourceSlide {...props} /> },
  { id: 'queue-map', render: (props) => <QueueMapSlide {...props} /> },
  { id: 'patch', render: (props) => <PatchSlide {...props} /> },
  { id: 'approve-1', render: (props) => <Approve1Slide {...props} /> },
  { id: 'approve-2', render: (props) => <Approve2Slide {...props} /> },
  { id: 'approve-3', render: (props) => <Approve3Slide {...props} /> },
  { id: 'sast', render: (props) => <SastSlide {...props} /> },
  { id: 'detect', render: (props) => <DetectSlide {...props} /> },
  { id: 'who-stops', render: (props) => <WhoStopsSlide {...props} /> },
  { id: 'cicd', render: (props) => <CicdSlide {...props} /> },
  { id: 'release-1', render: (props) => <Release1Slide {...props} /> },
  { id: 'release-2', render: (props) => <Release2Slide {...props} /> },
  { id: 'release-3', render: (props) => <Release3Slide {...props} /> },
  { id: 'release-4', render: (props) => <Release4Slide {...props} /> },
  { id: 'iac', render: (props) => <IacSlide {...props} /> },
  { id: 'legacy', render: (props) => <LegacySlide {...props} /> },
  { id: 'restore-1', render: (props) => <Restore1Slide {...props} /> },
  { id: 'restore-2', render: (props) => <Restore2Slide {...props} /> },
  { id: 'restore-3', render: (props) => <Restore3Slide {...props} /> },
  { id: 'rpo', render: (props) => <RpoSlide {...props} /> },
  { id: 'forward', render: (props) => <ForwardSlide {...props} /> },
  { id: 'restore-4', render: (props) => <Restore4Slide {...props} /> },
  { id: 'agent-id', render: (props) => <AgentIdSlide {...props} /> },
  { id: 'agent-roles', render: (props) => <AgentRolesSlide {...props} /> },
  { id: 'agent-list', render: (props) => <AgentListSlide {...props} /> },
  { id: 'measure', render: (props) => <MeasureSlide {...props} /> },
  { id: 'today', render: (props) => <TodaySlide {...props} /> },
  { id: 'links', render: (props) => <LinksSlide {...props} /> },
]

/**
 * A passage of the report as printed. The images are cropped from the PDF with
 * the quoted phrases marked, so `page` is the PDF page and the printed page
 * number is two less.
 */
function Excerpt({ frame, src, page, alt }: { frame: number; src: string; page: number; alt: string }) {
  const style = useEnter(frame, 10, 20)
  return (
    <figure style={{ ...style, margin: '0 -42px 26px' }}>
      <img
        src={`${ASSET}/${src}.webp`}
        alt={alt}
        style={{ background: '#fff', borderRadius: 12, boxSizing: 'border-box', display: 'block', padding: '14px 0', width: '100%' }}
      />
      <figcaption style={{ fontSize: 24, marginTop: 10, textAlign: 'right' }}>
        <a href={`${REPORT_URL}#page=${page}`} target="_blank" rel="noreferrer" style={{ color: 'var(--mustard)' }}>
          {page === 1 ? 'PDFの表紙を開く' : `PDF ${page}枚目（本文${page - 2}頁）を開く`}
        </a>
      </figcaption>
    </figure>
  )
}

type MapNode = { id: string; heading: string; body: string; column: number; row: string }

/**
 * One diagram shown over several slides. Positions and sizes never change and
 * nothing animates in, so the only thing that moves is the highlight.
 */
function StepMap({ nodes, now, done = [], rows = 1 }: { nodes: MapNode[]; now: string[]; done?: string[]; rows?: number }) {
  const columns = Math.max(...nodes.map((node) => node.column))
  return (
    <figure className="sk-diagram" style={{ flex: rows > 1 ? '0 0 470px' : '0 0 400px', margin: '12px 0 32px' }}>
      <div
        style={{
          display: 'grid',
          flex: '1 1 auto',
          gap: '18px 40px',
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {nodes.map((node) => {
          const active = now.includes(node.id)
          return (
            <div
              key={node.id}
              className={active ? 'sk-flow-node sk-flow-on' : 'sk-flow-node'}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gridColumn: node.column,
                gridRow: node.row,
                justifyContent: 'center',
                opacity: active ? 1 : done.includes(node.id) ? 0.8 : 0.5,
                padding: '12px 4px',
                position: 'relative',
              }}
            >
              <strong style={{ fontSize: 32, whiteSpace: 'nowrap' }}>{node.heading}</strong>
              <p style={{ fontSize: 25, margin: '8px 0 0' }}>{node.body}</p>
              {node.column < columns ? (
                <span aria-hidden="true" style={{ fontSize: 30, position: 'absolute', right: -36, top: 'calc(50% - 22px)' }}>
                  ▸
                </span>
              ) : null}
            </div>
          )
        })}
      </div>
    </figure>
  )
}


function SourceSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="今日読む資料" heading="12月15日公表" />
      <Excerpt frame={frame} src="cover" page={1} alt="レポートの表紙。AI時代における金融機関等のサイバーセキュリティ対策の高度化、2026年12月15日、官民連携会議 作業部会" />
    </Slide>
  )
}

function ScopeSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 1. はじめに" heading={'最初に読む\n大事な一文'} />
      <Excerpt frame={frame} src="p03-scope" page={3} alt="金融機関等に一律の対応を求めるものではなく、必要な対応を主体的かつ計画的に検討・実施する際の参考となることを意図している" />
      <Callout frame={frame} tone="warn" icon="📌" label="「全部やれ」という資料ではない">
        <p>自分たちのサービスでは、どこに手を入れると効くか。その目で読む。</p>
      </Callout>
    </Slide>
  )
}

function TimeSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 2. 脅威の変化" heading={'減るのは\nこちらの持ち時間'} />
      <Excerpt frame={frame} src="p05-time" page={5} alt="脆弱性の公表から悪用までの期間が一層短縮されるリスクが高まる" />
      <Callout frame={frame} icon="⏱️" label="修正パッチの差分も、AIで解析できる">
        <p>弱点が公表されてから悪用されるまでが、さらに短くなるおそれがある。</p>
      </Callout>
    </Slide>
  )
}

function QueueSourceSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 2.（1）対応業務の増大" heading={'委託先も\n手いっぱいになる'} />
      <Excerpt frame={frame} src="p05-queue" page={5} alt="金融機関等や委託先等の対応リソースがひっ迫する可能性にも留意する必要がある" />
      <Callout frame={frame} tone="warn" icon="📞" label="急ぐのは、うちだけではない">
        <p>影響の調査と対応が、短い期間に集中する。</p>
      </Callout>
    </Slide>
  )
}

const QUEUE_NODES: MapNode[] = [
  { id: 'a', heading: '🏦 A社', body: '「影響は？」', column: 1, row: '1' },
  { id: 'b', heading: '🏦 B社', body: '「影響は？」', column: 1, row: '2' },
  { id: 'us', heading: '🏦 うち', body: '「影響は？」', column: 1, row: '3' },
  { id: 'vendor', heading: '🛠️ 同じ委託先', body: '1件ずつ調べて回答', column: 2, row: '1 / span 3' },
  { id: 'wait', heading: '⏳ 回答待ち', body: '列ができる', column: 3, row: '1 / span 3' },
]

function QueueMapSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="金曜の夕方だったら（架空の例）" heading={'同じ委託先に\n一斉に聞く'} />
      <StepMap nodes={QUEUE_NODES} rows={3} now={['us', 'wait']} done={['a', 'b', 'vendor']} />
      <Callout frame={frame} icon="🔍" label="まず自分たちに聞きたいこと">
        <p>この部品を使っている本番サービスはどれか。いま、自分たちでどこまで答えられる？</p>
      </Callout>
    </Slide>
  )
}

function PatchSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 4.1 弱点の把握と対処" heading={'パッチの一覧に\n載らない弱点'} />
      <Excerpt frame={frame} src="p11-patch" page={11} alt="自社開発のアプリケーションに内在する脆弱性なども攻撃経路として悪用され得る。パッチ適用にとどまらず、弱点を継続的に把握する" />
      <Callout frame={frame} icon="🧩" label="自分たちで作った振込アプリの穴は？">
        <p>部品のメーカーから、修正版は届かない。</p>
      </Callout>
    </Slide>
  )
}

const APPROVE_NODES: MapNode[] = [
  { id: 'person', heading: '👤 申請者', body: '振込を申請した', column: 1, row: '1' },
  { id: 'screen', heading: '🖥️ 画面', body: '承認ボタンなし', column: 2, row: '1' },
  { id: 'api', heading: '🔌 承認API', body: '裏で受け付ける', column: 3, row: '1' },
  { id: 'pay', heading: '💸 振込', body: '承認後に実行', column: 4, row: '1' },
]

function Approve1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="自分の申請を承認できる？ 1/3（架空の例）" heading={'画面には\nボタンが出ない'} />
      <StepMap nodes={APPROVE_NODES} now={['person', 'screen']} />
      <Callout frame={frame} tone="good" icon="✅" label="ここまではテストした">
        <p>申請する人と承認する人を分けている。申請者の画面に、承認ボタンは出ない。</p>
      </Callout>
    </Slide>
  )
}

function Approve2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="自分の申請を承認できる？ 2/3（架空の例）" heading={'では、裏のAPIは\n断ってくれる？'} />
      <StepMap nodes={APPROVE_NODES} now={['person', 'api']} done={['screen']} />
      <Callout frame={frame} tone="warn" icon="❓" label="申請した本人からの承認が、APIに届いたら">
        <p>画面で隠しただけなら、そのまま通ってしまうかもしれない。</p>
      </Callout>
    </Slide>
  )
}

function Approve3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="自分の申請を承認できる？ 3/3（架空の例）" heading={'APIが\n業務ルールで断る'} />
      <StepMap nodes={APPROVE_NODES} now={['api']} done={['person', 'screen']} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '確かめること', accent: true }]}
        rows={[
          { label: '認証', cells: ['この人は誰か'] },
          { label: '認可', cells: ['この人が、この振込を承認してよいか'] },
        ]}
      />
    </Slide>
  )
}

function SastSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 4.1 対策例" heading="開発に検査を入れる" />
      <Excerpt frame={frame} src="p11-sast" page={11} alt="ソフトウェア開発プロセスにSAST／DAST等のセキュリティテストを組み込み、設計・開発段階から脆弱性の低減を図る" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '何をする検査か', accent: true }]}
        rows={[
          { label: 'SAST', cells: ['コードなどを、動かさずに調べる'] },
          { label: 'DAST', cells: ['アプリを動かして、外から挙動を調べる'] },
          { label: '＋業務のテスト', cells: ['「自分の申請は自分で承認できない」を残す'] },
        ]}
      />
    </Slide>
  )
}

function DetectSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 4.2 検知・対応" heading={'気付く、の次に\n「止める」がある'} />
      <Excerpt frame={frame} src="p12-detect" page={12} alt="ログの日次処理からリアルタイム処理への移行と、端末・アカウント等を迅速に隔離・遮断できるようにすること" />
      <Callout frame={frame} icon="👇" label="1つ目だけで読み終えない">
        <p>監視を速くする話と、止める話が続けて書いてある。</p>
      </Callout>
    </Slide>
  )
}

function WhoStopsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="金曜の夕方だったら（架空の例）" heading={'誰が\n止めていい？'} />
      <Timeline
        frame={frame}
        steps={[
          { label: '金曜 夕方', heading: 'アラートが出る', body: '監視は速くなった' },
          { label: '金曜 夜', heading: '判断者が不在', body: '止めてよいか決まらない', accent: true },
          { label: '月曜 朝', heading: 'やっと止める', body: '速くした分が消えた' },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🧯" label="平時に決めておくこと">
        <p>誰が判断するか。どこまで絞って止められるか。共通のアカウントを止めると、ほかのお客さんも巻き込む。</p>
      </Callout>
    </Slide>
  )
}

function CicdSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 4.4 モダンIT開発" heading={'略語ではなく\n仕事の順番で読む'} />
      <Excerpt frame={frame} src="p13-cicd" page={13} alt="SBOMの自動作成、SAST／DASTの実施、脆弱性の対処及びその後のテスト等を迅速かつ継続的に実施するため、CI/CDパイプラインとInfrastructure as Codeへ移行する" />
    </Slide>
  )
}

const RELEASE_NODES: MapNode[] = [
  { id: 'sbom', heading: '📋 部品表', body: 'SBOM', column: 1, row: '1' },
  { id: 'fix', heading: '🔧 直す', body: '版を上げる', column: 2, row: '1' },
  { id: 'test', heading: '🧪 テスト', body: '自動で実行', column: 3, row: '1' },
  { id: 'review', heading: '👀 確認', body: '人が見る', column: 4, row: '1' },
  { id: 'prod', heading: '🚀 本番', body: '反映', column: 5, row: '1' },
]

function Release1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="金曜に直すなら 1/4（胡田のイメージ）" heading={'使っている所が\nすぐ分かる'} />
      <StepMap nodes={RELEASE_NODES} now={['sbom']} />
      <Callout frame={frame} icon="📋" label="SBOM は、ソフトウェアの部品表">
        <p>何を使っているかの一覧があれば、影響を受けるサービスを探せる。</p>
      </Callout>
    </Slide>
  )
}

function Release2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="金曜に直すなら 2/4（胡田のイメージ）" heading={'ライブラリを\n1つ上げる'} />
      <StepMap nodes={RELEASE_NODES} now={['fix']} done={['sbom']} />
      <Callout frame={frame} icon="🔧" label="変更を出すと、アプリが自動で組み上がる">
        <p>ここから先は、人が手順書を見ながら進めるのではない。</p>
      </Callout>
    </Slide>
  )
}

function Release3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="金曜に直すなら 3/4（胡田のイメージ）" heading={'振込のテストが\n自動で走る'} />
      <StepMap nodes={RELEASE_NODES} now={['test']} done={['sbom', 'fix']} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '合格の条件', accent: true }]}
        rows={[
          { label: '正しい承認者', cells: ['振り込める'] },
          { label: '申請した本人', cells: ['拒否される'] },
        ]}
      />
    </Slide>
  )
}

function Release4Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="金曜に直すなら 4/4（胡田のイメージ）" heading={'結果を見て\n人が決める'} />
      <StepMap nodes={RELEASE_NODES} now={['review', 'prod']} done={['sbom', 'fix', 'test']} />
      <Callout frame={frame} tone="good" icon="✅" label="テストできる人を、月曜まで待たない">
        <p>確認する人の手元に、両方のテスト結果が届いている。</p>
      </Callout>
    </Slide>
  )
}

function IacSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="検証と本番の差をなくす" heading={'環境の設定も\nコードで管理'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '手で設定' }, { label: 'コードで管理（IaC）', accent: true }]}
        rows={[
          { label: '検証と本番の差', cells: ['見比べないと分からない', '差分として確認できる'] },
          { label: '変更の記録', cells: ['手順書と記憶', 'コードの履歴'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="検証環境だけ設定が違っていたら">
        <p>テストに合格しても、本番で同じように動くかは分からない。</p>
      </Callout>
    </Slide>
  )
}

function LegacySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 4.4 ページをまたぐ所" heading={'全部入れ替えろ\nとは書いていない'} />
      <Excerpt frame={frame} src="p13-legacy" page={13} alt="メインフレーム等のレガシー環境につ（次のページへ続く）" />
      <Excerpt frame={frame} src="p14-legacy" page={14} alt="いても、業務要件や移行リスク、現行環境の強みを総合的に評価し、継続利用、段階的な更改、周辺機能のモダナイゼーション又は移行を選択することが望ましい" />
      <Callout frame={frame} icon="🕰️" label="先に、金曜から月曜まで何を待ったか調べる">
        <p>テスト環境の用意に2日かかっているなら、そこから直せる。</p>
      </Callout>
    </Slide>
  )
}

const RESTORE_NODES: MapNode[] = [
  { id: 'backup', heading: '15:00', body: 'バックアップ', column: 1, row: '1' },
  { id: 'transfer', heading: '15:05', body: '振込の受付', column: 2, row: '1' },
  { id: 'down', heading: '15:10', body: 'システム停止', column: 3, row: '1' },
  { id: 'back', heading: '復旧後', body: 'ログイン画面', column: 4, row: '1' },
]

function Restore1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="あの振込はどうなった？ 1/4（架空の例）" heading={'15:05に\n振り込んだ'} />
      <StepMap nodes={RESTORE_NODES} now={['transfer']} done={['backup']} />
      <Callout frame={frame} icon="💸" label="お客さんの画面には「受付完了」">
        <p>最後のバックアップは、その5分前の15:00。</p>
      </Callout>
    </Slide>
  )
}

function Restore2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="あの振込はどうなった？ 2/4（架空の例）" heading={'15:10に\n止まった'} />
      <StepMap nodes={RESTORE_NODES} now={['down']} done={['backup', 'transfer']} />
      <Callout frame={frame} tone="warn" icon="💥" label="15:00のバックアップから戻すことにした">
        <p>戻せるデータは、振込の前のもの。</p>
      </Callout>
    </Slide>
  )
}

function Restore3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="あの振込はどうなった？ 3/4（架空の例）" heading={'画面が出た\n復旧完了？'} />
      <StepMap nodes={RESTORE_NODES} now={['backup', 'back']} done={['down']} />
      <Callout frame={frame} tone="warn" icon="❓" label="「私の15:05の振込、どうなりました？」">
        <p>もう一度お願いして、実は届いていたら二重になりかねない。</p>
      </Callout>
    </Slide>
  )
}

function RpoSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 4.6 復旧力の強化" heading="2つの目標" />
      <Excerpt frame={frame} src="p15-rpo" page={15} alt="目標復旧時点（RPO）までデータを復元し、目標復旧時間（RTO）以内にサービスを再開できるように手順書を用意しておく" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '決めておくこと', accent: true }]}
        rows={[
          { label: 'RPO', cells: ['どの時点のデータまで戻すか'] },
          { label: 'RTO', cells: ['どれだけの時間で再開するか'] },
        ]}
      />
    </Slide>
  )
}

function ForwardSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 4.6 対策例と注11" heading={'戻した後の\n続きがある'} />
      <Excerpt frame={frame} src="p16-forward" page={16} alt="バックアップリカバリ後のフォワードリカバリについて、方法・手順を整備し、復旧の訓練や演習を定期的に実施する" />
      <Excerpt frame={frame} src="p16-note" page={16} alt="注11。復元したデータに更新履歴（ログ等）を適用し、障害発生直前又は指定した時点の状態まで復旧する処理" />
      <Callout frame={frame} icon="⏩" label="フォワードリカバリ">
        <p>バックアップの時点から先の更新を、ログなどを使って反映する。</p>
      </Callout>
    </Slide>
  )
}

function Restore4Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="あの振込はどうなった？ 4/4（架空の例）" heading={'演習では\n15:05の1件を追う'} />
      <StepMap nodes={RESTORE_NODES} now={['transfer', 'back']} done={['backup', 'down']} />
      <Callout frame={frame} tone="good" icon="🔎" label="どの記録で確かめ、何と照合し、どう答えるか">
        <p>お客さんに返事ができて、はじめて「復旧できた」と言える。</p>
      </Callout>
    </Slide>
  )
}

function AgentIdSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 5.3 AIエージェントの制御" heading={'そのAI\nどのIDで動く？'} />
      <Excerpt frame={frame} src="p19-id" page={19} alt="AIエージェント等を個別に識別できるようIDを管理し、APIキーやアクセストークン等の認証情報を適切に管理する" />
      <Callout frame={frame} icon="🤖" label="影響を調べて、修正案まで出してくれたら助かる">
        <p>では、それは誰の権限で動いている？</p>
      </Callout>
    </Slide>
  )
}

function AgentRolesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="さっきの振込と同じ話" heading={'AIが1人で\n全部できる？'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '全部同じ権限' }, { label: '分けておく', accent: true }]}
        rows={[
          { label: '修正案を書く', cells: ['🤖 AI', '🤖 AI'] },
          { label: '承認する', cells: ['🤖 AI', '👤 人'] },
          { label: '本番に反映', cells: ['🤖 AI', '⚙️ 承認後だけ動く仕組み'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🪞" label="振込は、申請者と承認者を分けた">
        <p>開発のほうで1人が全部できたら、同じ穴が開く。</p>
      </Callout>
    </Slide>
  )
}

function AgentListSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 5.3 具体的な取組" heading={'絞る・人が見る\n止められる'} />
      <Excerpt frame={frame} src="p19-list" page={19} alt="権限と範囲を必要最小限とする。影響が大きい処理は人による確認・承認を求める。想定外の動作が生じた場合に処理を停止・切戻しできるようにする" />
      <Callout frame={frame} icon="🧾" label="まず、AIの修正案を1件たどる">
        <p>誰の権限で何が動き、どこで人が承認したか。ログで追えるか。</p>
      </Callout>
    </Slide>
  )
}

function MeasureSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="原文 6.2 実務責任者" heading={'進み具合を\n測る指標を決める'} />
      <Excerpt frame={frame} src="p20-measure" page={20} alt="優先的に実施する施策、実施時期、対策の進捗及び達成状況を測るための指標、経営陣への報告方法などを明確にすべきである" />
      <Callout frame={frame} icon="🔗" label="攻撃の速さの話が、普段の仕事につながった">
        <p>開発のやり方。金曜の夕方に、誰が判断できるか。</p>
      </Callout>
    </Slide>
  )
}

function TodaySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="直近の緊急対応を1件だけ" heading={'4つの時刻を\n並べてみる'} />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '① 何時何分', heading: '問題を知った' },
          { label: '② 何時何分', heading: '影響が分かった' },
          { label: '③ 何時何分', heading: '修正のテストが終わった' },
          { label: '④ 何時何分', heading: '本番に反映した' },
        ]}
      />
      <Callout frame={frame} tone="good" icon="💬" label="どこが一番長かった？">
        <p>何を待っていたか、差し支えない範囲でコメントで教えてください。</p>
      </Callout>
    </Slide>
  )
}

function LinksSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="出典" heading="元の資料" />
      <Callout frame={frame} icon="📄" label="金融庁ウェブサイト（2026年12月15日公表）">
        <p>
          <a href="https://www.fsa.go.jp/news/r8/sonota/20261215_2/20261215_2.html" target="_blank" rel="noreferrer">公表ページ</a>
          {' ／ '}
          <a href={REPORT_URL} target="_blank" rel="noreferrer">レポート全文（PDF）</a>
          {' ／ '}
          <a href="https://www.fsa.go.jp/news/r8/sonota/20261215_2/02.pdf" target="_blank" rel="noreferrer">概要（PDF）</a>
        </p>
      </Callout>
      <div style={{ height: 24 }} />
      <Callout frame={frame} icon="💡" label="この動画のきっかけ">
        <p>
          <a href="https://x.com/ockeghem/status/2133078008571510945" target="_blank" rel="noreferrer">徳丸浩さんの投稿（X）</a>
        </p>
      </Callout>
      <div style={{ height: 24 }} />
      <Callout frame={frame} icon="✂️" label="原文の画像について">
        <p>「AI時代における金融機関等のサイバーセキュリティ対策の高度化」レポート（金融庁ウェブサイト）を加工して作成。必要な部分を切り抜き、黄色の印を付けた。振込サービスの例は、解説のための架空の話。</p>
      </Callout>
    </Slide>
  )
}
