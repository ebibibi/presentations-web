/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  AnswerSlide,
  Callout,
  ComparisonTable,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Timeline,
  useEnter,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <OpeningSlide {...props} /> },
  { id: 'answer', render: (props) => <AnswerOpeningSlide {...props} /> },
  { id: 'source', render: (props) => <SourceSlide {...props} /> },
  { id: 'confession', render: (props) => <ConfessionSlide {...props} /> },
  { id: 'timeline', render: (props) => <TimelineSlide {...props} /> },
  { id: 'old-clause', render: (props) => <OldClauseSlide {...props} /> },
  { id: 'new-clause', render: (props) => <NewClauseSlide {...props} /> },
  { id: 'compare', render: (props) => <CompareSlide {...props} /> },
  { id: 'flow-map', render: (props) => <FlowSlide {...props} route={0} /> },
  { id: 'flow-ok-1', render: (props) => <FlowSlide {...props} route={1} /> },
  { id: 'flow-ok-2', render: (props) => <FlowSlide {...props} route={2} /> },
  { id: 'flow-ok-3', render: (props) => <FlowSlide {...props} route={3} /> },
  { id: 'flow-ng-token', render: (props) => <FlowSlide {...props} route={4} /> },
  { id: 'flow-ng-proxy', render: (props) => <FlowSlide {...props} route={5} /> },
  { id: 'flow-ng-share', render: (props) => <FlowSlide {...props} route={6} /> },
  { id: 'still-banned', render: (props) => <StillBannedSlide {...props} /> },
  { id: 'misconception', render: (props) => <MisconceptionSlide {...props} /> },
  { id: 'checklist', render: (props) => <ChecklistSlide {...props} /> },
  { id: 'sources', render: (props) => <SourcesSlide {...props} /> },
]

const POST_URL = 'https://x.com/kabumaru555/status/2127704299308548396'

const SOURCES = [
  {
    label: 'Google Antigravity Additional Terms of Service（現行の規約）',
    url: 'https://antigravity.google/terms',
  },
  {
    label: 'Wayback Machine：改定前の保存版（2026-11-29 15:28 UTC）',
    url: 'https://web.archive.org/web/20261129152840/https://antigravity.google/terms',
  },
  {
    label: 'Wayback Machine：改定後の保存版（2026-12-01 05:05 UTC）',
    url: 'https://web.archive.org/web/20261201050552/https://antigravity.google/terms',
  },
  {
    label: 'かぶまるさんのポスト（2026-12-01）',
    url: POST_URL,
  },
]

function OpeningSlide({ frame }: SlideRenderContext) {
  return <TakahashiSlide frame={frame} heading={'Gemini呼んでも\nもうBANされない'} />
}

function AnswerOpeningSlide({ frame }: SlideRenderContext) {
  return (
    <AnswerSlide frame={frame} kicker="2026年12月1日 Google Antigravity 規約改定" heading="agy -p をツールとして呼ぶのは、規約で明文の「許可」に">
      <ComparisonTable
        frame={frame}
        columns={[{ label: '結論', accent: true }]}
        rows={[
          { label: '解禁', cells: ['改変しないAntigravityを、別のエージェントからツール・サブエージェントとして呼ぶ'] },
          { label: '止まる範囲', cells: ['違反してもAntigravityだけ。Googleアカウント全体には影響しない'] },
          { label: 'まだ禁止', cells: ['トークンの抜き出し／素のモデルプロキシ化／利用枠の共有・転売'] },
        ]}
      />
    </AnswerSlide>
  )
}

function SourceSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="きっかけ" heading={'「他社AIから呼べる」が\nXで一気に広まった'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'かぶまるさんのポスト（2026年12月1日 19:00）', accent: true }]}
        rows={[
          { label: '主張', cells: ['他社のAIエージェントからの呼び出しが正式に許可された'] },
          { label: '主張', cells: ['Googleアカウント全体には影響しない'] },
          { label: '反響', cells: ['5.1万表示・563いいね・434ブックマーク（12月2日時点）'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🔎" label="規約の原文で確かめた">
        <p>主張は一次情報で裏が取れた。ただし1か所、誤解されやすい言い回しがある（後半で補正）</p>
        <p className="agy-url">
          <a href={POST_URL} target="_blank" rel="noreferrer">
            x.com/kabumaru555/status/2127704299308548396
          </a>
        </p>
      </Callout>
    </Slide>
  )
}

function ConfessionSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="正直に言うと"
        heading={'私はもう、Claude Codeから\nagyを呼んでいた'}
        lead="改定前の規約では、正直グレーだった"
      />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '使い方', heading: 'Web検索・要約・別の視点を agy -p に任せる', body: 'Claude Codeは結果だけ受け取る（手元は agy v1.5.21）' },
          { label: '改定前', heading: '「第三者ツールからのアクセスは違反」と書いてあった', body: 'Claude Codeは、Googleから見れば第三者のツール' },
          { label: '改定後', heading: '「別のハーネスからツール・サブエージェントとして呼ぶ」は許可', body: 'この使い方が、明文で白になった', accent: true },
        ]}
      />
    </Slide>
  )
}

function TimelineSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="時系列" heading="何が起きたか" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '改定前', heading: '第三者ツールからのアクセスは「規約違反」', body: '例として「OpenClawでAntigravityのOAuthを使う」を名指し' },
          { label: '改定前', heading: '停止の対象は Antigravity と Gemini CLI のアカウント', body: 'Antigravityの使い方で、Gemini CLIまで止まりうる書き方' },
          { label: '11/29', heading: 'Web上の保存版では、まだ旧条文', body: 'Wayback Machine 2026-11-29 15:28 UTC' },
          { label: '12/1', heading: '保存版で新条文に変わっていた', body: 'Wayback Machine 2026-12-01 05:05 UTC', accent: true },
          { label: '12/1 夜', heading: 'Xのポストで一気に広まる', body: 'かぶまるさんのポスト（19:00）' },
        ]}
      />
    </Slide>
  )
}

function OldClauseSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="改定前（2026年11月29日の保存版）" heading={'第三者ツールからの\nアクセスは「違反」'} />
      <ClauseBlock
        frame={frame}
        body="Using third party software, tools, or services to access the Service (e.g. using OpenClaw with Antigravity OAuth) is a breach of this Agreement. Such actions may be grounds for suspension or termination of your Antigravity and/or Gemini CLI accounts."
        note="サービスへのアクセスに第三者のソフト・ツール・サービスを使うことは契約違反（例：OpenClawでAntigravityのOAuthを使う）。AntigravityやGemini CLIのアカウントの停止・解約の理由になりうる。"
      />
    </Slide>
  )
}

function NewClauseSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="改定後（2026年12月1日〜）" heading={'別のエージェントから\n呼ぶのは「許可」'} />
      <ClauseBlock
        frame={frame}
        body="However, running the unmodified Antigravity harness through its supported interfaces—such as wrapping it with a third-party UI (e.g., via agent client protocol), calling it as a tool or subagent from another harness, using the Antigravity CLI in headless mode, or configuring it through supported customization and extension mechanisms (such as custom agents, MCP servers, skills, rules, hooks, plugins, or supported prompt extensions)—is permitted."
        note="第三者UIで包む（ACP経由など）／別のハーネスからツール・サブエージェントとして呼ぶ／CLIのヘッドレスモード／カスタムエージェント・MCP・スキル・フック等で設定する ── いずれも許可。"
      />
    </Slide>
  )
}

function ClauseBlock({ frame, body, note }: { frame: number; body: string; note: string }) {
  const style = useEnter(frame, 16, 24)
  const noteStyle = useEnter(frame, 30, 24)
  return (
    <div className="agy-clause">
      <blockquote className="agy-clause-original" style={style}>
        {body}
      </blockquote>
      <Callout frame={frame} icon="📝" label="ざっくり訳">
        <p style={noteStyle}>{note}</p>
      </Callout>
    </div>
  )
}

function CompareSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="新旧比較" heading="何が変わったか" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '改定前' }, { label: '改定後（12/1〜）', accent: true }]}
        rows={[
          { label: '他社ツールから', cells: ['一律に違反', '改変しないハーネスを正規の入口から動かすならOK'] },
          { label: '別エージェントから呼ぶ', cells: ['書いていない', 'ツール・サブエージェントとして呼ぶのは明記でOK'] },
          { label: 'ヘッドレスCLI', cells: ['書いていない', 'agy -p のようなヘッドレスモードも明記でOK'] },
          { label: '違反したとき', cells: ['AntigravityとGemini CLIのアカウントを停止・解約しうる', 'Antigravityへのアクセス停止。再開を求める不服申し立ての道あり'] },
          { label: 'Googleアカウント', cells: ['書いていない', '「影響しない」と明記'] },
        ]}
      />
    </Slide>
  )
}

/* ── Call-flow map: one fixed layout, one route lit per slide ───────── */

type BoxId = 'harness' | 'agy' | 'runtime' | 'token' | 'gemini' | 'others'
type EdgeId = 'harness-agy' | 'agy-runtime' | 'runtime-gemini' | 'runtime-token' | 'result' | 'token-out' | 'bypass' | 'others-agy'

type FlowBox = { id: BoxId; x: number; y: number; w: number; h: number; heading: string; body: string }

const FLOW_BOXES: FlowBox[] = [
  { id: 'harness', x: 20, y: 200, w: 240, h: 120, heading: 'Claude Code など', body: 'あなたのハーネス' },
  { id: 'agy', x: 330, y: 200, w: 210, h: 120, heading: 'agy -p', body: 'CLIのヘッドレス' },
  { id: 'runtime', x: 600, y: 200, w: 250, h: 120, heading: 'Antigravity', body: 'ハーネス（改変なし）' },
  { id: 'token', x: 600, y: 380, w: 250, h: 90, heading: 'OAuthトークン', body: 'サービスの資格情報' },
  { id: 'gemini', x: 920, y: 200, w: 230, h: 120, heading: 'Gemini', body: 'モデル' },
  { id: 'others', x: 20, y: 380, w: 240, h: 90, heading: 'ほかの人', body: '共有・転売の相手' },
]

const FLOW_EDGES: Record<EdgeId, string> = {
  'harness-agy': 'M260 260 L330 260',
  'agy-runtime': 'M540 260 L600 260',
  'runtime-gemini': 'M850 260 L920 260',
  'runtime-token': 'M725 320 L725 380',
  result: 'M435 320 C435 362, 140 362, 140 320',
  'token-out': 'M600 425 L235 320',
  bypass: 'M140 200 C140 70, 1035 70, 1035 200',
  'others-agy': 'M260 425 L385 320',
}

type FlowRoute = {
  kicker: string
  heading: string
  verdict?: 'OK' | 'NG'
  on: BoxId[]
  ng: BoxId[]
  edgesOn: EdgeId[]
  edgesNg: EdgeId[]
  rename?: Partial<Record<BoxId, { heading: string; body: string }>>
  rows: { label: string; cells: string[] }[]
}

const FLOW_ROUTES: FlowRoute[] = [
  {
    kicker: '呼び出しの流れ',
    heading: 'どこに何があるか',
    on: [],
    ng: [],
    edgesOn: [],
    edgesNg: [],
    rows: [
      { label: '点線の中', cells: ['Antigravityの公式ランタイム。agy -p・ハーネス本体・資格情報はここにある'] },
      { label: '見どころ', cells: ['線がランタイムの外に出るか。外に出たら、そこがNGの分かれ目'] },
    ],
  },
  {
    kicker: 'OK ① 仕事を丸ごと渡す',
    heading: 'agy -p に仕事を渡す',
    verdict: 'OK',
    on: ['harness', 'agy'],
    ng: [],
    edgesOn: ['harness-agy'],
    edgesNg: [],
    rows: [
      { label: '渡すもの', cells: ['「これを調べて」というお願いの文章だけ。トークンは渡さない'] },
      { label: '規約', cells: ['calling it as a tool or subagent from another harness（許可）'] },
    ],
  },
  {
    kicker: 'OK ② Antigravityが自分で動く',
    heading: 'ランタイムの中で動く',
    verdict: 'OK',
    on: ['agy', 'runtime', 'token', 'gemini'],
    ng: [],
    edgesOn: ['agy-runtime', 'runtime-token', 'runtime-gemini'],
    edgesNg: [],
    rows: [
      { label: '中で起きる', cells: ['改変しないハーネスが、自分で考え、検索やツールを使ってGeminiを呼ぶ'] },
      { label: '資格情報', cells: ['公式ランタイムの中から出ない'] },
    ],
  },
  {
    kicker: 'OK ③ 結果だけが返る',
    heading: '結果だけが返ってくる',
    verdict: 'OK',
    on: ['harness', 'agy', 'runtime', 'token', 'gemini'],
    ng: [],
    edgesOn: ['harness-agy', 'agy-runtime', 'runtime-token', 'runtime-gemini', 'result'],
    edgesNg: [],
    rows: [
      { label: '返るもの', cells: ['調べた結果・要約・意見。エージェントとしての仕事の成果'] },
      { label: '規約', cells: ['using the Antigravity CLI in headless mode（許可）'] },
    ],
  },
  {
    kicker: 'NG (a) 資格情報を外で使う',
    heading: 'トークンを外で使う',
    verdict: 'NG',
    on: [],
    ng: ['token', 'harness', 'gemini'],
    edgesOn: [],
    edgesNg: ['token-out', 'bypass'],
    rows: [
      { label: 'やっていること', cells: ['トークンを公式ランタイムの外に持ち出し、他社ツールから直接Geminiを呼ぶ'] },
      { label: '規約', cells: ['using … credentials (such as OAuth tokens) … outside the official Antigravity runtime（禁止）'] },
    ],
  },
  {
    kicker: 'NG (b) 素のモデルプロキシ',
    heading: '素のモデル中継にする',
    verdict: 'NG',
    on: [],
    ng: ['harness', 'agy', 'runtime', 'gemini'],
    edgesOn: [],
    edgesNg: ['harness-agy', 'agy-runtime', 'runtime-gemini'],
    rename: {
      harness: { heading: '外のループ', body: '自前のエージェント' },
      runtime: { heading: '素通しの中継', body: '推論だけ吸い出す' },
    },
    rows: [
      { label: 'やっていること', cells: ['考えるループは外で回し、Antigravityはモデルを呼ぶ中継としてだけ使う'] },
      { label: '規約', cells: ['repurposing the Antigravity harness to act as a raw model proxy（禁止）'] },
    ],
  },
  {
    kicker: 'NG (c) 利用枠の共有・転売',
    heading: '枠をほかの人に使わせる',
    verdict: 'NG',
    on: ['harness'],
    ng: ['others', 'agy'],
    edgesOn: ['harness-agy'],
    edgesNg: ['others-agy'],
    rows: [
      { label: 'OK', cells: ['自分のハーネスから、自分の枠を使う'] },
      { label: 'NG', cells: ['個人の枠を複数人で共有・プール・転売する（sharing, pooling, or reselling）'] },
    ],
  },
]

function FlowMap({ frame, route }: { frame: number; route: number }) {
  const current = FLOW_ROUTES[route]
  const overview = current.on.length === 0 && current.ng.length === 0
  const style = useEnter(frame, 10, 20)
  const boxState = (id: BoxId) => {
    if (overview) return id === 'others' ? 'is-off' : 'is-plain'
    if (current.ng.includes(id)) return 'is-ng'
    return current.on.includes(id) ? 'is-on' : 'is-off'
  }
  const edgeState = (id: EdgeId) => {
    if (overview) return ['harness-agy', 'agy-runtime', 'runtime-gemini', 'runtime-token'].includes(id) ? 'is-plain' : 'is-hidden'
    if (current.edgesNg.includes(id)) return 'is-ng'
    return current.edgesOn.includes(id) ? 'is-on' : 'is-hidden'
  }

  return (
    <svg className="agy-flow" viewBox="0 60 1170 440" style={style} role="img" aria-label={current.heading}>
      <rect className="agy-flow-runtime" x="300" y="150" width="580" height="340" rx="20" />
      <text className="agy-flow-runtime-label" x="320" y="178">
        Antigravity 公式ランタイム
      </text>
      {(Object.keys(FLOW_EDGES) as EdgeId[]).map((id) => (
        <path key={id} d={FLOW_EDGES[id]} className={`agy-flow-edge ${edgeState(id)}`} />
      ))}
      {FLOW_BOXES.map((box) => {
        const copy = current.rename?.[box.id] ?? box
        return (
          <g key={box.id} className={`agy-flow-box ${boxState(box.id)}`}>
            <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="14" />
            <text x={box.x + box.w / 2} y={box.y + box.h / 2 - 6} textAnchor="middle" className="agy-flow-heading">
              {copy.heading}
            </text>
            <text x={box.x + box.w / 2} y={box.y + box.h / 2 + 24} textAnchor="middle" className="agy-flow-body">
              {copy.body}
            </text>
          </g>
        )
      })}
      {current.verdict ? (
        <text className={`agy-flow-verdict is-${current.verdict.toLowerCase()}`} x="1150" y="470" textAnchor="end">
          {current.verdict === 'OK' ? '✓ OK' : '✕ NG'}
        </text>
      ) : null}
    </svg>
  )
}

function FlowSlide({ frame, route }: SlideRenderContext & { route: number }) {
  const current = FLOW_ROUTES[route]
  return (
    <Slide className="agy-flow-slide">
      <SlideHeading frame={frame} kicker={current.kicker} heading={current.heading} />
      <FlowMap frame={frame} route={route} />
      <ComparisonTable frame={frame} columns={[{ label: 'ポイント', accent: true }]} rows={current.rows} />
    </Slide>
  )
}

function StillBannedSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="何でもOKではない" heading="まだ禁止の3つ" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '(a)', heading: 'OAuthトークンなどを公式ランタイムの外で直接使う', body: '他社ツールに資格情報を設定して、Geminiを直接呼ぶ' },
          { label: '(b)', heading: 'ランタイムを改変・回避する／素のモデルプロキシにする', body: '外のエージェントループの推論バックエンドとして使う' },
          { label: '(c)', heading: '個人の利用枠を複数人で共有・プール・転売する', body: '自分の枠は、自分のハーネスから使う' },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🧭" label="覚え方">
        <p>agy -p に仕事を丸ごと任せるのはOK。agyをGeminiの安い中継にしてトークンだけ吸うのはNG。</p>
      </Callout>
    </Slide>
  )
}

function MisconceptionSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="誤解を補正" heading={'「各社のサブスク枠で\n使い放題」ではない'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Xで出回る言い方' }, { label: '規約の原文では', accent: true }]}
        rows={[
          { label: '呼び出し', cells: ['他社AIからの呼び出しが正式に許可', '✓ そのとおり（ツール・サブエージェント、ヘッドレスCLI、ACP経由の第三者UI）'] },
          { label: 'アカウント', cells: ['Googleアカウント全体には影響しない', '✓ 明記されている'] },
          { label: '利用枠', cells: ['各社のサブスク利用枠で使える', '△ 自分の枠を自分のハーネスから、なら。共有・転売・トークン抜き出し・素のプロキシ化は禁止のまま'] },
          { label: '他社の規約', cells: ['（ひとまとめに語られがち）', '⚠ Claude・Codex側の条件はそれぞれの規約次第。今回の改定の対象外'] },
        ]}
      />
    </Slide>
  )
}

function ChecklistSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="チェックリスト" heading="今日確認する3つ" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '1', heading: '使い方が「agy -p に仕事を丸ごと任せる」形か', body: 'お願いを渡して、結果を受け取るだけになっているか', accent: true },
          { label: '2', heading: 'Antigravityのトークンを他のツールに設定していないか', body: 'Geminiの中継として使うツール・プロキシを入れていないか' },
          { label: '3', heading: '1つの契約を複数人で使い回していないか', body: '利用枠の共有・プール・転売は禁止のまま' },
        ]}
      />
      <Callout frame={frame} icon="📘" label="あわせて">
        <p>Claude Code・Codex CLI側の利用条件は、それぞれの規約で確認する</p>
      </Callout>
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="まだ分からないこと・出典" heading="2026年12月2日時点" />
      <Callout frame={frame} tone="warn" icon="❓" label="まだ分からないこと">
        <ul className="agy-list">
          <li>Google側の公式アナウンス（ブログ・Changelog）で改定理由が説明されているか</li>
          <li>規約ページに改定日の表記は無い。日付はWeb上の保存版（Wayback Machine）から推定</li>
        </ul>
      </Callout>
      <Callout frame={frame} icon="📎" label="出典">
        <ul className="agy-list agy-sources">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Callout>
    </Slide>
  )
}
