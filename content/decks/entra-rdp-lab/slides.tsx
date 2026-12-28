/* eslint-disable react-refresh/only-export-components */
import type { CSSProperties } from 'react'
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import { Callout, Slide, SlideHeading, TakahashiSlide, useEnter, useStagger } from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: ({ frame }) => <TakahashiSlide frame={frame} heading={'RDPの接続先が\n乗っ取られて\nいたら？'} /> },
  { id: 'answer', render: ({ frame }) => <TakahashiSlide frame={frame} heading={'見るのは\n接続先に\n何が入るか'} /> },
  { id: 'three-items', render: (props) => <ThreeItemsSlide {...props} /> },
  { id: 'map-password', render: ({ frame }) => <MethodSlide frame={frame} method={PASSWORD} /> },
  { id: 'map-rcg', render: ({ frame }) => <MethodSlide frame={frame} method={RCG} /> },
  { id: 'map-entra', render: ({ frame }) => <MethodSlide frame={frame} method={ENTRA} /> },
  { id: 'compare', render: (props) => <CompareSlide {...props} /> },
  { id: 'choice', render: (props) => <ChoiceSlide {...props} /> },
]

/** The three things the whole deck follows. Order, icon and colour never change between slides. */
const ITEMS = [
  { id: 'password', icon: '🔑', heading: 'パスワード', body: '本人確認に使う秘密', note: 'これでTGTとPRTがもらえる' },
  { id: 'tgt', icon: '🎫', heading: 'TGT', body: '社内の通行証', note: '共有を開くチケットがもらえる' },
  { id: 'prt', icon: '☁️', heading: 'PRT', body: 'クラウドの通行証', note: 'Teamsに入るトークンがもらえる' },
] as const

type Method = {
  kicker: string
  heading: string
  /** What crosses between the two PCs, top to bottom. */
  arrows: { direction: 'right' | 'left'; label: string }[]
  /** Risk that the empty slots alone would hide. */
  warning?: string
  /** One entry per ITEMS entry: where the remote PC got it, or null when it never arrives. */
  remote: (string | null)[]
  outcomes: { label: string; body: string; tone: 'good' | 'bad' }[]
}

const PASSWORD: Method = {
  kicker: '方式1　パスワードで接続',
  heading: '3つとも、接続先に入る',
  arrows: [{ direction: 'right', label: 'パスワードを渡す' }],
  remote: ['手元から届く', '社内のDCから届く', 'Entra IDから届く'],
  outcomes: [
    { label: '社内の共有', body: '開ける', tone: 'good' },
    { label: 'Teams', body: '自動で入れる', tone: 'good' },
    { label: '×で閉じた後', body: '通行証が残る', tone: 'bad' },
  ],
}

const RCG: Method = {
  kicker: '方式2　Remote Credential Guard（RCG）',
  heading: '3つとも、接続先に入らない',
  arrows: [
    { direction: 'left', label: '共有を開きたい' },
    { direction: 'right', label: '共有専用の\nチケットだけ渡す' },
  ],
  warning: 'つないでいる間は\n悪用されうる',
  remote: [null, null, null],
  outcomes: [
    { label: '社内の共有', body: '開ける', tone: 'good' },
    { label: 'Teams', body: '自動では入れない', tone: 'bad' },
    { label: '×で閉じた後', body: 'TGT・PRTなし', tone: 'good' },
  ],
}

const ENTRA: Method = {
  kicker: '方式3　Entra ID認証で接続',
  heading: 'パスワードだけ、入らない',
  arrows: [{ direction: 'right', label: 'この接続専用の\nトークンを渡す' }],
  remote: [null, '社内のDCから届く', 'Entra IDから届く'],
  outcomes: [
    { label: '社内の共有', body: '開ける', tone: 'good' },
    { label: 'Teams', body: '自動で入れる', tone: 'good' },
    { label: '×で閉じた後', body: '通行証が残る', tone: 'bad' },
  ],
}

function Lines({ body }: { body: string }) {
  return body.split('\n').map((line, index) => <span key={index} className="rdp-line">{line}</span>)
}

function ThreeItemsSlide({ frame }: SlideRenderContext) {
  const styles = useStagger(frame, ITEMS.length, { start: 16, step: 22 })

  return (
    <Slide className="rdp-slide">
      <SlideHeading frame={frame} heading="注目するのは、この3つ" />
      <div className="rdp-items">
        {ITEMS.map((item, index) => (
          <div key={item.id} className={`rdp-item rdp-is-${item.id}`} style={styles[index]}>
            <span className="rdp-item-icon">{item.icon}</span>
            <div>
              <strong>{item.heading}</strong>
              <b>{item.body}</b>
            </div>
            <p>{item.note}</p>
          </div>
        ))}
      </div>
    </Slide>
  )
}

type SlotProps = { index: number; body: string | null; style?: CSSProperties }

/** A place for one item inside a PC. It keeps its position when empty, so absence is visible. */
function Slot({ index, body, style }: SlotProps) {
  const item = ITEMS[index]

  return (
    <div className={`rdp-slot rdp-is-${item.id}${body === null ? ' rdp-slot-empty' : ''}`} style={style}>
      <span className="rdp-slot-icon">{body === null ? '' : item.icon}</span>
      <div>
        <strong>{item.heading}</strong>
        <span>{body ?? 'ない'}</span>
      </div>
    </div>
  )
}

/** Same map for every method: only the arrows and the contents of the right-hand PC change. */
function MethodSlide({ frame, method }: { frame: number; method: Method }) {
  const pcs = useEnter(frame, 6, 24)
  const arrows = useStagger(frame, method.arrows.length + 1, { start: 22, step: 14, distance: 0 })
  const slots = useStagger(frame, ITEMS.length + 1, { start: 48, step: 8 })
  const outcomes = useStagger(frame, method.outcomes.length, { start: 74, step: 6 })

  return (
    <Slide className="rdp-slide">
      <SlideHeading frame={frame} kicker={method.kicker} heading={method.heading} />
      <div className="rdp-map" style={pcs}>
        <div className="rdp-pc">
          <h2>手元のPC</h2>
          <Slot index={0} body="自分が知っている" />
          <Slot index={1} body="サインイン時に届いた" />
          <Slot index={2} body="サインイン時に届いた" />
        </div>
        <div className="rdp-link">
          {method.arrows.map((arrow, index) => (
            <div key={index} className={`rdp-arrow rdp-arrow-${arrow.direction}`} style={arrows[index]}>
              <strong><Lines body={arrow.label} /></strong>
              <i />
            </div>
          ))}
          {method.warning ? (
            <p className="rdp-warning" style={arrows[method.arrows.length]}><Lines body={method.warning} /></p>
          ) : null}
        </div>
        <div className="rdp-pc rdp-pc-remote">
          <h2>接続先のPC</h2>
          {method.remote.map((body, index) => <Slot key={index} index={index} body={body} style={slots[index]} />)}
          <p className="rdp-ticket" style={slots[ITEMS.length]}>＋ 開いた共有専用のチケット</p>
        </div>
      </div>
      <div className="rdp-outcomes">
        {method.outcomes.map((outcome, index) => (
          <div key={outcome.label} className={`rdp-outcome rdp-outcome-${outcome.tone}`} style={outcomes[index]}>
            <span>{outcome.label}</span>
            <strong>{outcome.body}</strong>
          </div>
        ))}
      </div>
    </Slide>
  )
}

const COMPARISON = [
  { heading: 'パスワード接続', method: PASSWORD, body: '通行証を使われる', note: 'パスワードも盗まれうる', tone: 'bad' },
  { heading: 'RCG', method: RCG, body: '新しいチケットは\n取れない', note: '発行済みはしばらく残る', tone: 'good' },
  { heading: 'Entra ID認証', method: ENTRA, body: '通行証を使われる', note: 'パスワードは盗まれない', tone: 'bad' },
] as const

function CompareSlide({ frame }: SlideRenderContext) {
  const columns = useStagger(frame, COMPARISON.length, { start: 14, step: 12 })
  const during = useEnter(frame, 54)
  const after = useStagger(frame, COMPARISON.length, { start: 68, step: 8 })

  return (
    <Slide className="rdp-slide">
      <SlideHeading frame={frame} kicker="接続先が乗っ取られていたら" heading="入ったものは、閉じても残る" />
      <div className="rdp-compare">
        {COMPARISON.map((column, index) => (
          <div key={column.heading} className="rdp-column" style={columns[index]}>
            <h2>{column.heading}</h2>
            {column.method.remote.map((body, item) => (
              <div key={item} className={`rdp-chip rdp-is-${ITEMS[item].id}${body === null ? ' rdp-slot-empty' : ''}`}>
                {ITEMS[item].heading}
              </div>
            ))}
          </div>
        ))}
        <div className="rdp-during" style={during}>
          <span>つないでいる間</span>
          <strong>どの方式でも、本人として操作されうる</strong>
        </div>
        <p className="rdp-after-label" style={during}>×で閉じた後</p>
        {COMPARISON.map((column, index) => (
          <div key={column.heading} className={`rdp-after rdp-outcome-${column.tone}`} style={after[index]}>
            <strong><Lines body={column.body} /></strong>
            <span>{column.note}</span>
          </div>
        ))}
      </div>
    </Slide>
  )
}

const CHOICES = [
  { body: '接続先で\nTeamsも共有も使う', heading: 'Entra ID認証', note: 'クラウドの通行証も届く' },
  { body: 'サーバーを管理する', heading: 'RCG', note: '通行証を接続先に置かない' },
  { body: '乗っ取りが疑わしい\nPCを調べる', heading: 'Restricted Admin', note: '他のサーバーへ本人として入れない' },
] as const

function ChoiceSlide({ frame }: SlideRenderContext) {
  const choices = useStagger(frame, CHOICES.length, { start: 16, step: 16 })
  const signOut = useEnter(frame, 66)

  return (
    <Slide className="rdp-slide">
      <SlideHeading frame={frame} kicker="まとめ" heading="やりたいことで選ぶ" />
      <div className="rdp-choices">
        {CHOICES.map((choice, index) => (
          <div key={choice.heading} className="rdp-choice" style={choices[index]}>
            <span><Lines body={choice.body} /></span>
            <div>
              <strong>{choice.heading}</strong>
              <em>{choice.note}</em>
            </div>
          </div>
        ))}
      </div>
      <div className="rdp-signout" style={signOut}>
        <Callout frame={frame} tone="warn" icon="⚠️" label="どれを選んでも、最後はサインアウト">
          <p>×で閉じただけでは、セッションが接続先に残る</p>
        </Callout>
      </div>
    </Slide>
  )
}
