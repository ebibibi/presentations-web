/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import { Slide, SlideHeading, TakahashiSlide, useEnter, useStagger } from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <TakahashiSlide {...props} heading={'M365の管理\nAIに\n任せられる'} /> },
  { id: 'ask-ai', render: (props) => <AskAiSlide {...props} /> },
  { id: 'app-scope', render: (props) => <AppScopeSlide {...props} /> },
  { id: 'pim', render: (props) => <PimSlide {...props} /> },
  { id: 'summary', render: (props) => <SummarySlide {...props} /> },
]

type NodeCopy = { icon: string; heading: string; body?: string; accent?: boolean }

function Node({ icon, heading, body, accent }: NodeCopy) {
  return (
    <div className={`aom-node${accent ? ' aom-node-accent' : ''}`}>
      <span className="aom-icon">{icon}</span>
      <strong>{heading}</strong>
      {body ? <span className="aom-node-body">{body}</span> : null}
    </div>
  )
}

function Arrow() {
  return (
    <span className="aom-arrow" aria-hidden="true">
      →
    </span>
  )
}

function AskAiSlide({ frame }: SlideRenderContext) {
  const [ask, flow, targets] = useStagger(frame, 3, { start: 14, step: 14 })
  return (
    <Slide>
      <SlideHeading frame={frame} heading={'頼むだけで\nAI が設定する'} />
      <div className="aom-stage">
        <p className="aom-ask" style={ask}>
          「新しい PC に BitLocker を配って」
        </p>
        <div className="aom-flow" style={flow}>
          <Node icon="🙋" heading="あなた" body="日本語で頼む" />
          <Arrow />
          <Node icon="🤖" heading="AI" body="調べて実行する" accent />
          <Arrow />
          <Node icon="🏢" heading="M365" body="設定が変わる" />
        </div>
        <ul className="aom-targets" style={targets}>
          <li>ユーザー</li>
          <li>PC・スマホ</li>
          <li>条件付きアクセス</li>
          <li>Teams</li>
        </ul>
      </div>
    </Slide>
  )
}

type Lane = { label: string; items: NodeCopy[]; points: { ok: boolean; label: string }[] }

/** Two rows on one grid: only the cell that decides the outcome differs between them. */
function Lanes({ frame, lanes }: { frame: number; lanes: Lane[] }) {
  const laneStyles = useStagger(frame, lanes.length, { start: 16, step: 24 })
  return (
    <div className="aom-stage">
      {lanes.map((lane, index) => (
        <section key={lane.label} className="aom-lane" style={laneStyles[index]}>
          <h3>{lane.label}</h3>
          <div className="aom-flow">
            {lane.items.map((item) => (
              <div key={item.heading} className="aom-step">
                <Node {...item} />
                <Arrow />
              </div>
            ))}
            <ul className="aom-results">
              {lane.points.map((point) => (
                <li key={point.label} className={point.ok ? 'aom-ok' : 'aom-ng'}>
                  <span aria-hidden="true">{point.ok ? '○' : '×'}</span>
                  {point.label}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  )
}

function AppScopeSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} heading={'AI にできることは\nアプリで決まる'} />
      <Lanes
        frame={frame}
        lanes={[
          {
            label: '読み取りだけのアプリを渡す',
            items: [
              { icon: '🤖', heading: 'AI' },
              { icon: '👀', heading: 'アプリA', body: '読み取りだけ', accent: true },
            ],
            points: [
              { ok: true, label: '設定を見る' },
              { ok: false, label: '設定を変える' },
            ],
          },
          {
            label: '変更もできるアプリを渡す',
            items: [
              { icon: '🤖', heading: 'AI' },
              { icon: '✍️', heading: 'アプリB', body: '変更もできる', accent: true },
            ],
            points: [
              { ok: true, label: '設定を見る' },
              { ok: true, label: '設定を変える' },
            ],
          },
        ]}
      />
      <Foot frame={frame} body="アプリ＝Entra ID に登録する、AI 用の入口" />
    </Slide>
  )
}

function PimSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} heading={'PIM を足すと\n時間も絞れる'} />
      <Lanes
        frame={frame}
        lanes={[
          {
            label: 'ふだん',
            items: [
              { icon: '🙋', heading: 'あなた', body: '見るだけの管理者', accent: true },
              { icon: '🤖', heading: 'AI', body: 'アプリBを使う' },
            ],
            points: [{ ok: false, label: '設定を変える' }],
          },
          {
            label: 'PIM で昇格している間だけ（例：2時間）',
            items: [
              { icon: '🔓', heading: 'あなた', body: '変更できる管理者', accent: true },
              { icon: '🤖', heading: 'AI', body: 'アプリBを使う' },
            ],
            points: [{ ok: true, label: '設定を変える' }],
          },
        ]}
      />
      <Foot frame={frame} body="アプリBが、あなたの代わりに動く型（委任）の場合" />
    </Slide>
  )
}

function Foot({ frame, body }: { frame: number; body: string }) {
  return (
    <p className="aom-foot" style={useEnter(frame, 60)}>
      {body}
    </p>
  )
}

function SummarySlide({ frame }: SlideRenderContext) {
  const items = [
    { icon: '🤖', label: '作業', heading: 'AI に頼む' },
    { icon: '🔑', label: 'できること', heading: 'アプリで決める' },
    { icon: '⏱️', label: '変えられる時間', heading: 'PIM で決める' },
  ]
  const rowStyles = useStagger(frame, items.length, { start: 14, step: 14 })
  return (
    <Slide>
      <SlideHeading frame={frame} heading={'任せる範囲は\n自分で決める'} />
      <div className="aom-stage">
        {items.map((item, index) => (
          <div key={item.label} className="aom-summary" style={rowStyles[index]}>
            <span className="aom-icon">{item.icon}</span>
            <span className="aom-summary-label">{item.label}</span>
            <strong>{item.heading}</strong>
          </div>
        ))}
      </div>
    </Slide>
  )
}
