/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  AnswerSlide,
  Callout,
  ComparisonTable,
  CtaSlide,
  DiagramFrame,
  FlowDiagram,
  Quote,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Timeline,
  useEnter,
  useStagger,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <OpeningSlide {...props} /> },
  { id: 'answer', render: (props) => <AnswerOpeningSlide {...props} /> },
  { id: 'my-story', render: (props) => <MyStorySlide {...props} /> },
  { id: 'two-faces', render: (props) => <TwoFacesSlide {...props} /> },
  { id: 'break-send', render: (props) => <BreakSlide {...props} active={0} /> },
  { id: 'break-display', render: (props) => <BreakSlide {...props} active={1} /> },
  { id: 'break-copy', render: (props) => <BreakSlide {...props} active={2} /> },
  { id: 'break-rebuild', render: (props) => <BreakSlide {...props} active={3} /> },
  { id: 'evidence', render: (props) => <EvidenceSlide {...props} /> },
  { id: 'data-funnel', render: (props) => <DataFunnelSlide {...props} /> },
  { id: 'data-breakdown', render: (props) => <DataBreakdownSlide {...props} /> },
  { id: 'microsoft', render: (props) => <MicrosoftSlide {...props} /> },
  { id: 'fix-label', render: (props) => <FixLabelSlide {...props} /> },
  { id: 'fix-human', render: (props) => <FixHumanSlide {...props} /> },
  { id: 'fix-ai', render: (props) => <FixAiSlide {...props} /> },
  { id: 'checklist', render: (props) => <ChecklistSlide {...props} /> },
  { id: 'note-guide', render: (props) => <NoteGuideSlide {...props} /> },
  { id: 'sources', render: (props) => <SourcesSlide {...props} /> },
  { id: 'cta', render: (props) => <CtaSlide {...props} /> },
]

/*
 * The breaking-link figure is generated from data: the example URL is cut by
 * code at the length Teams was measured to cut at, so changing the URL or the
 * limit redraws every frame of the step-by-step figure consistently.
 */
const EXAMPLE_URL =
  'https://docs.example.com/ja-jp/team-handbook/guides/2026/recording/how-to-share-recorded-videos-with-your-team.html'
const TEAMS_VISIBLE_CHARS = 99
const TRUNCATED_URL = `${EXAMPLE_URL.slice(0, TEAMS_VISIBLE_CHARS)}…`
const SHORT_LABEL = '資料はこちら'

type LinkState = 'ok' | 'lost' | 'broken'

type BreakStep = {
  step: string
  title: string
  heading: string
  body: string
  shown: string
  linkState: LinkState
  link: string
}

const BREAK_STEPS: BreakStep[] = [
  {
    step: '1 送る',
    title: '① URLのまま送る',
    heading: 'URLをそのまま表示名にして送る',
    body: '手で貼っても、AIがGraphで送っても、この形になりやすい',
    shown: EXAMPLE_URL,
    linkState: 'ok',
    link: '完全（最後まで入っている）',
  },
  {
    step: '2 表示',
    title: '② Teamsが省略して表示',
    heading: 'Teamsが99文字＋「…」で省略して表示',
    body: '省略されるのは見えている文字だけ。クリックすれば開ける',
    shown: TRUNCATED_URL,
    linkState: 'ok',
    link: '完全（クリックすれば開ける）',
  },
  {
    step: '3 コピー・引用',
    title: '③ 文字だけが運ばれる',
    heading: '運ばれるのは、見えている文字',
    body: '引用や手でのコピーで、「…」付きの文字列が貼り付け先へ',
    shown: TRUNCATED_URL,
    linkState: 'lost',
    link: '運ばれないことがある',
  },
  {
    step: '4 作り直し',
    title: '④ リンクが作り直される',
    heading: '貼り付け先でTeamsがリンクを作り直す',
    body: 'リンク先そのものが「…」で終わる、存在しないURLになる',
    shown: TRUNCATED_URL,
    linkState: 'broken',
    link: TRUNCATED_URL,
  },
]

const SAFE_STEPS: BreakStep[] = [
  { ...BREAK_STEPS[0], heading: '短い名前を付けて送る', body: '表示名とリンク先を分けておく', shown: SHORT_LABEL },
  { ...BREAK_STEPS[1], heading: '短いので省略されない', body: '「…」が付く余地が無い', shown: SHORT_LABEL },
  {
    ...BREAK_STEPS[2],
    heading: 'コピー・引用されても',
    body: '見えている文字に、壊れたURLが含まれない',
    shown: SHORT_LABEL,
    linkState: 'ok',
    link: '完全なまま運ばれる',
  },
  {
    ...BREAK_STEPS[3],
    heading: '貼り付け先でも開ける',
    body: '作り直す元になる途中までのURLが、そもそも無い',
    shown: SHORT_LABEL,
    linkState: 'ok',
    link: '完全（開ける）',
  },
]

const LINK_STATE_LABEL: Record<LinkState, string> = {
  ok: '✓',
  lost: '？',
  broken: '✕',
}

function BreakFlow({ frame, active, steps }: { frame: number; active: number; steps: BreakStep[] }) {
  const styles = useStagger(frame, steps.length, { start: 12, step: 5, distance: 12 })
  return (
    <div className="tlu-flow">
      {steps.map((item, index) => {
        const state =
          active < 0 ? 'is-safe' : index === active ? 'is-active' : index < active ? 'is-done' : 'is-future'
        return (
          <div key={item.step} className={`tlu-row ${state}`} style={styles[index]}>
            <div className="tlu-row-head">
              <span className="tlu-step">{item.step}</span>
              <strong>{item.heading}</strong>
              <p>{item.body}</p>
            </div>
            <div className="tlu-fields">
              <span className="tlu-field-label">見えている文字</span>
              <code className="tlu-shown">{item.shown}</code>
              <span className="tlu-field-label">本当のリンク先</span>
              <code className={`tlu-link tlu-link-${item.linkState}`}>
                <span className="tlu-mark">{LINK_STATE_LABEL[item.linkState]}</span>
                {item.link}
              </code>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function OpeningSlide({ frame }: SlideRenderContext) {
  return <TakahashiSlide frame={frame} heading={'Teamsのリンク\n相手は開けない'} />
}

function AnswerOpeningSlide({ frame }: SlideRenderContext) {
  return (
    <AnswerSlide frame={frame} kicker="Microsoft Teams ─ 長いURLの「…」省略" heading="犯人は「…」省略とコピー・引用の組み合わせ">
      <ComparisonTable
        frame={frame}
        columns={[{ label: '結論', accent: true }]}
        rows={[
          { label: '何が起きる', cells: ['99文字＋「…」の表示が引用・コピーで運ばれ、「…」で終わるリンクに作り直される'] },
          { label: '誰のせい', cells: ['送った人でも受け取った人でもない'] },
          { label: 'Microsoft', cells: ['仕様（by design）。無効にする設定は無い'] },
          { label: '防ぎ方', cells: ['「資料はこちら」のような短い名前を付けてリンクにする'] },
        ]}
      />
    </AnswerSlide>
  )
}

function MyStorySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="私に起きたこと"
        heading={'AIが送ったリンクが\n10日後に開けなくなった'}
      />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '送る', heading: 'AIエージェントがGraph経由で、同僚に資料のリンクを2本送った', body: 'URLは110文字ほど。URLそのものをリンクの文字にした、普通の形' },
          { label: '10日後', heading: '同僚が私のメッセージを引用して「リンク先がない」', body: '引用の中のURLは、2本とも99文字目で切れて「…」が付いていた' },
          { label: '疑う', heading: 'AIが変なURLを送ったのか？', body: '送信済みのメッセージをGraphで読み直してみた' },
          { label: '答え', heading: '私が送った本文のURLは、最後まで完全だった', body: '壊れていたのは、相手が引用した側のURLだけ', accent: true },
        ]}
      />
    </Slide>
  )
}

function TwoFacesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="仕組みの前に"
        heading={'リンクには\n2つの情報がある'}
        lead="ふだんは同じなので意識しない。今回はこの2つがずれる"
      />
      <DiagramFrame frame={frame} caption="1つのリンクの中身" note="ここから同じ図を1ステップずつ進める">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: '見えている文字', body: '表示名。画面に出る文字列' },
            { heading: '本当のリンク先', body: 'URL。クリックで飛ぶ先', accent: true },
          ]}
        />
      </DiagramFrame>
    </Slide>
  )
}

function BreakSlide({ frame, active }: SlideRenderContext & { active: number }) {
  return (
    <Slide className="tlu-break-slide">
      <SlideHeading frame={frame} kicker="長いURLが壊れるまで" heading={BREAK_STEPS[active].title} />
      <BreakFlow frame={frame} active={active} steps={BREAK_STEPS} />
    </Slide>
  )
}

function EvidenceSlide({ frame }: SlideRenderContext) {
  const styles = useStagger(frame, 2, { start: 14, step: 10, distance: 14 })
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="証拠：Graphで2つの本文を読み直した"
        heading={'引用側のリンク先は\n「…」で終わっていた'}
      />
      <div className="tlu-evidence" style={styles[0]}>
        <span className="tlu-field-label">私が送った本文のリンク先（href）</span>
        <code className="tlu-shown">{EXAMPLE_URL}</code>
      </div>
      <div className="tlu-evidence" style={styles[1]}>
        <span className="tlu-field-label">相手が引用した本文のリンク先（href）</span>
        <code className="tlu-shown tlu-link-broken">{TRUNCATED_URL}</code>
        <code className="tlu-shown">itemtype=&quot;http://schema.skype.com/HyperLink&quot;</code>
      </div>
      <Callout frame={frame} icon="🔍" label="見るところは2つ">
        <p>「…」を含めてちょうど100文字。見えていた文字がリンク先に。</p>
        <p>itemtype はTeamsが自分で作ったリンクの印。貼り付け時に作り直された。</p>
      </Callout>
    </Slide>
  )
}

const FUNNEL = [
  { label: 'チャネル投稿', value: 7126, note: '私が参加しているTeamsのチャネル' },
  { label: 'リンク', value: 5804, note: 'メールアドレスのリンクを除く' },
  { label: '100文字以上の長いURL', value: 2418, note: '省略の対象になりうる' },
  { label: '「…」で切れて開けない', value: 7, note: '7件すべてが人の投稿', accent: true },
]

function DataFunnelSlide({ frame }: SlideRenderContext) {
  const styles = useStagger(frame, FUNNEL.length, { start: 14, step: 8, distance: 14 })
  const max = FUNNEL[0].value
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="AIだから起きた、ではない"
        heading={'壊れた7件は\nすべて人の投稿'}
      />
      <div className="tlu-funnel">
        {FUNNEL.map((row, index) => (
          <div key={row.label} className={`tlu-funnel-row${row.accent ? ' is-accent' : ''}`} style={styles[index]}>
            <div className="tlu-funnel-text">
              <span className="tlu-funnel-label">{row.label}</span>
              <span className="tlu-funnel-note">{row.note}</span>
            </div>
            <div className="tlu-funnel-track">
              <div className="tlu-funnel-bar" style={{ width: `${Math.max((row.value / max) * 100, 1.2)}%` }} />
            </div>
            <span className="tlu-funnel-value">{row.value.toLocaleString('ja-JP')}</span>
          </div>
        ))}
      </div>
    </Slide>
  )
}

function DataBreakdownSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="長いリンク 2,418件の内訳" heading={'危ないのは\n名前の無い普通のURL'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '件数' }, { label: '読み方', accent: true }]}
        rows={[
          { label: '短い名前で表示', cells: ['2,234件（約93%）', 'ファイル・会議・FormsはTeamsが名前に置き換える'] },
          { label: 'URLがそのまま表示名', cells: ['101件', '普通のWebサイトのURL。壊れる予備軍'] },
          { label: '表示名だけ「…」', cells: ['76件', '書式ごと運ばれ、リンク先は完全。開ける'] },
          { label: 'リンク先まで「…」', cells: ['7件', '公式ブログ等のURLを転記したもの'] },
        ]}
      />
    </Slide>
  )
}

function MicrosoftSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Microsoft Q&A の回答" heading={'省略は「仕様」\n無効にする設定は無い'} />
      <Quote
        frame={frame}
        quote="URLの省略は製品の設計（by design）。無効にする設定も、管理者向けのオプションも無い"
        source="Microsoft Q&A のモデレーター回答の要旨（2025年9月・11月）"
      />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '公式文書', heading: 'この変更を説明する公式ドキュメントは見つからない', body: '何文字で省略するかも書かれていない' },
          { label: '99文字', heading: 'この数字は、壊れたリンクの実測値', body: '「…」を含めて100文字で切れていた' },
          { label: 'Graph', heading: '送信APIの説明にも、表示名の長さの注意は無い', body: '自動の名前付けも無く、長いURLがそのまま表示名に', accent: true },
        ]}
      />
    </Slide>
  )
}

function FixLabelSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="tlu-break-slide">
      <SlideHeading frame={frame} kicker="防ぎ方の結論" heading="短い名前を付けて送れば壊れない" />
      <BreakFlow frame={frame} active={-1} steps={SAFE_STEPS} />
    </Slide>
  )
}

function FixHumanSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="人が手で貼るとき" heading={'名前を付けて挿入する\n転送はアドレスバーから'} />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '1', heading: '書式設定を開き、「リンクを挿入」を押す', body: 'URLを本文に直接貼らない' },
          { label: '2', heading: '表示するテキストに短い名前を入れる', body: '例：「資料はこちら」「申込ページ」' },
          { label: '3', heading: 'アドレスに完全なURLを貼る', body: '表示名とリンク先が分かれる', accent: true },
          { label: '転送', heading: '画面に見えているURLを選んでコピーしない', body: '開いてアドレスバーからコピー。Ctrl＋Shift＋V で貼れたという報告もある' },
        ]}
      />
    </Slide>
  )
}

function FixAiSlide({ frame }: SlideRenderContext) {
  const style = useEnter(frame, 40)
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="AIやスクリプトでGraphから送るとき"
        heading={'指示ではなく\n送信の通り道で直す'}
        lead="AIに「名前を付けて」と頼んでも、いつか忘れる"
      />
      <DiagramFrame frame={frame} caption="送信経路に1か所だけ差し込む">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: 'AIが書いた本文', body: 'どのAIでも、どんな文面でも' },
            { heading: '送信処理の共通部分', body: '長いURLの表示名を自動で短くする', accent: true },
            { heading: 'Graph → Teams', body: 'リンク先は完全なまま' },
          ]}
        />
      </DiagramFrame>
      <ul className="tlu-rules" style={style}>
        <li>対象は「表示名がURLそのもので、80文字を超える」リンクだけ</li>
        <li>表示名は「最後の2つのパス要素（ホスト名）」。リンク先は一切変えない</li>
        <li>名前が付いているリンクには触らない。何度通しても結果が同じ</li>
      </ul>
    </Slide>
  )
}

function ChecklistSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="チェックリスト" heading="今日から変えること" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '1', heading: '長いURLは、表示名を付けてリンクにする', body: '危ないのは普通のWebサイトのURL。SharePoint・会議・Formsは比較的安全', accent: true },
          { label: '2', heading: '転送するときは、開いてアドレスバーからコピーする', body: '画面に見えている文字はコピーしない' },
          { label: '3', heading: 'AI・スクリプトの送信処理で、表示名を自動で短くする', body: '送信経路の共通部分に1か所だけ' },
          { label: '4', heading: '「リンク先がない」と言われたら、末尾の「…」を見る', body: '元の投稿が残っていれば、そちらのリンクは開ける' },
        ]}
      />
    </Slide>
  )
}

function NoteGuideSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="もっと詳しく"
        heading={'実装とデータの全部は\nnoteに書きました'}
        lead="AIやスクリプトでTeamsに送っている人は、そのまま組み込める形"
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'noteの有料部分に書いていること', accent: true }]}
        rows={[
          { label: '比較', cells: ['送った本文と引用された本文のHTMLを並べた記録'] },
          { label: '実装', cells: ['表示名を自動で短くするPythonのコード全文と、テストで固定していること'] },
          { label: '調査', cells: ['約5,800リンクの内訳と、自分の組織で壊れたリンクを探す方法'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="📘" label="note">
        <p>
          <a href="https://note.com/ebibibi" target="_blank" rel="noreferrer">
            note.com/ebibibi ↗
          </a>
          {' '}「Teamsに貼った長いURLは、コピーや引用で壊れる」
        </p>
      </Callout>
    </Slide>
  )
}

const SOURCES = [
  {
    label: 'Microsoft Q&A：After latest teams update, I can’t get full links in the teams chat（2025年9月）',
    url: 'https://learn.microsoft.com/en-us/answers/questions/5549441/after-latest-teams-update-i-cant-get-full-links-in',
  },
  {
    label: 'Microsoft Q&A：Please disable URL truncation in Teams（2025年11月）',
    url: 'https://learn.microsoft.com/en-us/answers/questions/5612182/please-disable-url-truncation-in-teams',
  },
  {
    label: 'Microsoft Q&A：Microsoft teams removing information from URLs（2025年11月）',
    url: 'https://learn.microsoft.com/en-nz/answers/questions/5631668/microsoft-teams-removing-information-from-urls',
  },
]

function SourcesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Sources" heading="出典" lead="2026年12月2日時点。件数は私が参加しているTeamsのチャネル投稿での実測" />
      <Callout frame={frame} icon="📘" label="Microsoft Q&A">
        <ul className="tlu-sources">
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
