/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  Callout,
  CodeSlide,
  ComparisonTable,
  DiagramFrame,
  FlowDiagram,
  HookSlide,
  Quote,
  Slide,
  SlideHeading,
  Timeline,
  useEnter,
  useStagger,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <OpeningSlide {...props} /> },
  { id: 'request', render: (props) => <RequestSlide {...props} /> },
  { id: 'what-is', render: (props) => <WhatIsSlide {...props} /> },
  { id: 'history', render: (props) => <HistorySlide {...props} /> },
  { id: 'schedule', render: (props) => <ScheduleSlide {...props} /> },
  { id: 'unknowns', render: (props) => <UnknownsSlide {...props} /> },
  { id: 'find-impact', render: (props) => <FindImpactSlide {...props} /> },
  { id: 'settings', render: (props) => <SettingsSlide {...props} /> },
  { id: 'route-map', render: (props) => <RouteSlide {...props} route={0} /> },
  { id: 'route-smtp-auth', render: (props) => <RouteSlide {...props} route={1} /> },
  { id: 'route-graph', render: (props) => <RouteSlide {...props} route={2} /> },
  { id: 'route-hve', render: (props) => <RouteSlide {...props} route={3} /> },
  { id: 'route-direct-send', render: (props) => <RouteSlide {...props} route={4} /> },
  { id: 'direct-send-explained', render: (props) => <DirectSendSlide {...props} /> },
  { id: 'route-relay', render: (props) => <RouteSlide {...props} route={5} /> },
  { id: 'relay-certificate', render: (props) => <RelayCertificateSlide {...props} /> },
  { id: 'route-third-party', render: (props) => <RouteSlide {...props} route={6} /> },
  { id: 'options-any', render: (props) => <OptionsAnySlide {...props} /> },
  { id: 'options-limited', render: (props) => <OptionsLimitedSlide {...props} /> },
  { id: 'flow-q1', render: (props) => <FlowStepSlide {...props} active={0} /> },
  { id: 'flow-q2', render: (props) => <FlowStepSlide {...props} active={1} /> },
  { id: 'flow-q3', render: (props) => <FlowStepSlide {...props} active={2} /> },
  { id: 'flow-q4', render: (props) => <FlowStepSlide {...props} active={3} /> },
  { id: 'viewer-case', render: (props) => <ViewerCaseSlide {...props} /> },
  { id: 'checklist', render: (props) => <ChecklistSlide {...props} /> },
  { id: 'sources', render: (props) => <SourcesSlide {...props} /> },
]

const SOURCES = [
  {
    label: 'Exchange Team Blog：Updated Exchange Online SMTP AUTH Basic Authentication Deprecation Timeline（2026年1月27日）',
    url: 'https://techcommunity.microsoft.com/blog/exchange/updated-exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835',
  },
  {
    label: 'Exchange Team Blog：Exchange Online to retire Basic auth for Client Submission (SMTP AUTH)（2024年4月15日）',
    url: 'https://techcommunity.microsoft.com/blog/exchange/exchange-online-to-retire-basic-auth-for-client-submission-smtp-auth/4114750',
  },
  {
    label: 'メッセージセンター MC786329（2026年3月に期限切れ）',
    url: 'https://mc.merill.net/message/MC786329',
  },
  {
    label: 'Microsoft Learn：Enable or disable SMTP AUTH in Exchange Online',
    url: 'https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/authenticated-client-smtp-submission',
  },
  {
    label: 'Microsoft Learn：SMTP AUTH clients report',
    url: 'https://learn.microsoft.com/en-us/exchange/monitoring/mail-flow-reports/mfr-smtp-auth-clients-report',
  },
  {
    label: 'Microsoft Learn：How to set up a multifunction device or application to send email',
    url: 'https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365',
  },
  {
    label: 'Microsoft Learn：Authenticate an IMAP, POP or SMTP connection using OAuth',
    url: 'https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth',
  },
  {
    label: 'Microsoft Learn：RBAC for Applications in Exchange Online',
    url: 'https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac',
  },
  {
    label: 'Microsoft Learn：Manage High Volume Email for Microsoft 365／MC1243552（HVEのGA）',
    url: 'https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/high-volume-mails-m365',
  },
  {
    label: 'Exchange Team Blog：Reject Direct Send now Generally Available（2026年11月16日）',
    url: 'https://techcommunity.microsoft.com/blog/exchange/reject-direct-send-now-generally-available-in-exchange-online/4573787',
  },
  {
    label: 'Microsoft Learn：Azure Communication Services retirement and breaking changes guide',
    url: 'https://learn.microsoft.com/en-us/azure/communication-services/acs-retirement-and-breaking-changes-guide',
  },
]

/** The decision flow is drawn once, with one row lit per slide. */
const DECISION_STEPS = [
  {
    step: 'Q1',
    heading: 'OAuth 2.0 か Graph で送れる？',
    body: '設定に「OAuth」「モダン認証」がある',
    answer: 'OAuthに切り替える',
    detail: '追加費用なし。Microsoftの第一推奨',
  },
  {
    step: 'Q2',
    heading: '宛先は自社のメールボックスだけ？',
    body: 'スキャンtoメール・社内通知など',
    answer: 'High Volume Email（HVE）',
    detail: 'ID・パスワードのまま2028年9月まで',
  },
  {
    step: 'Q3',
    heading: '固定IPか証明書がある？',
    body: '自社の機器・サーバーから送る',
    answer: 'コネクタ経由のSMTPリレー',
    detail: 'ライセンス不要。SPFにIPを登録',
  },
  {
    step: 'Q4',
    heading: 'どれも当てはまらない',
    body: 'クラウドのSaaS・プラグインなど',
    answer: '他社のSMTP中継／SaaS自身の送信機能',
    detail: 'SPF・DKIMを自社ドメインに設定',
  },
]

type DecisionStep = (typeof DECISION_STEPS)[number]

function DecisionFlow({ frame, active, steps }: { frame: number; active: number; steps: DecisionStep[] }) {
  const styles = useStagger(frame, steps.length, { start: 14, step: 6, distance: 12 })

  return (
    <div className="smtp-flow">
      {steps.map((item, index) => {
        const state = index < active ? 'is-done' : index === active ? 'is-active' : 'is-future'
        return (
          <div key={item.step} className={`smtp-flow-row ${state}`} style={styles[index]}>
            <div className="smtp-flow-question">
              <span className="smtp-flow-step">{item.step}</span>
              <div>
                <strong>{item.heading}</strong>
                <p>{item.body}</p>
              </div>
            </div>
            <span className="smtp-flow-yes" aria-hidden="true">
              {index === steps.length - 1 ? '→' : 'はい →'}
            </span>
            <div className="smtp-flow-answer">
              <strong>{item.answer}</strong>
              <p>{item.detail}</p>
            </div>
            {index < active ? <span className="smtp-flow-no">いいえ ↓</span> : null}
          </div>
        )
      })}
    </div>
  )
}

function OpeningSlide({ frame }: SlideRenderContext) {
  return (
    <HookSlide
      frame={frame}
      kicker="2026年1月27日 Microsoft発表"
      heading={'複合機やアプリのメール\n年末に止まる？'}
      lead="12月末、SMTP AUTHの基本認証が無効へ"
    >
      <ComparisonTable
        frame={frame}
        columns={[{ label: '結論', accent: true }]}
        rows={[
          { label: '2026年12月末', cells: ['既存テナントで既定で無効に（自動で切り替わる見込み）'] },
          { label: '戻せる？', cells: ['管理者が再び有効にできる。ただし手順は未発表'] },
          { label: '完全廃止', cells: ['まだ決まっていない。2027年後半に日付を発表'] },
          { label: '今日やること', cells: ['誰がID・パスワードで送っているかを洗い出す'] },
        ]}
      />
    </HookSlide>
  )
}

function RequestSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="視聴者からのリクエスト"
        heading={'使っているサービスが\nOAuthに対応していない'}
      />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: 'いま', heading: 'クラウドのサービスから、Exchange Online経由でメールを送っている', body: 'Microsoft 365のアカウントのID・パスワードで送る方式' },
          { label: '壁 1', heading: 'そのサービスは、OAuthで送る機能を持っていない', body: 'OAuthで送るには、有償の追加機能（プラグイン）を買う必要がある' },
          { label: '壁 2', heading: 'その有償プラグインが買えない', body: '支払いがクレジットカードだけで、会社がカード払いを認めていない' },
          { label: '回避策', heading: '無償のプラグインに入れ替えるか、Exchange Online側に専用の受け口を作る', body: '受け口＝受信コネクタ。ID・パスワード無しで受け付けてもらう（SMTPリレー）', accent: true },
        ]}
      />
    </Slide>
  )
}

function WhatIsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="何が止まるのか"
        heading={'止まるのは\n「ID・パスワードで送る」だけ'}
        lead="SMTP AUTH（Client Submission）の基本認証"
      />
      <DiagramFrame frame={frame} caption="影響を受ける送り方">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: '機器・アプリ', body: '複合機・業務アプリ' },
            { heading: 'smtp.office365.com', body: 'ポート587にID・パスワード', accent: true },
            { heading: 'Exchange Online', body: 'メールボックスとして送信' },
          ]}
        />
      </DiagramFrame>
      <ComparisonTable
        frame={frame}
        columns={[{ label: '影響を受ける', accent: true }, { label: '影響しない' }]}
        rows={[
          { label: '認証', cells: ['ID・パスワード（基本認証）', 'OAuth 2.0（XOAUTH2）'] },
          { label: '例', cells: ['スキャンtoメール・通知・SMTPプラグイン・監視', 'コネクタ経由のリレー・Direct Send'] },
        ]}
      />
    </Slide>
  )
}

function HistorySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="ここまでの流れ" heading="延期を重ねてきた" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '2022年10月', heading: '他のプロトコルの基本認証を廃止', body: 'SMTP AUTHは対象外。使っていないテナントではオフに' },
          { label: '2024年4月', heading: 'SMTP AUTHの基本認証を2025年9月に廃止と発表', body: 'MC786329' },
          { label: '2025年6月', heading: '延期。2026年3月1日から一部を拒否し、4月30日に全部拒否する計画に', body: '拒否時のエラーは 550 5.7.30。例外は認めないと明記' },
          { label: '2026年1月27日', heading: '3月・4月の計画を保留。いまの予定に', body: '12月末に既存テナントで既定で無効', accent: true },
        ]}
      />
    </Slide>
  )
}

function ScheduleSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="2026年12月1日時点の予定"
        heading={'12月末は「既定でオフ」。\n完全廃止ではない'}
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '既存のテナント', accent: true }, { label: '12月より後の新規テナント' }]}
        rows={[
          { label: '〜2026年12月', cells: ['これまでと同じ', '─'] },
          { label: '2026年12月末', cells: ['既定で無効。管理者は有効にできる', '最初から使えない。OAuthが前提'] },
          { label: '2027年後半', cells: ['最終的な削除日を発表', '同じ'] },
        ]}
      />
      <Quote
        frame={frame}
        quote="SMTP AUTH Basic Authentication will be disabled by default for existing tenants. Administrators will still be able to enable it if needed."
        source="Exchange Team Blog（2026年1月27日）"
      />
    </Slide>
  )
}

function UnknownsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="正直に言うと"
        heading={'日付も手順も\nまだ出ていない'}
        lead="12月1日時点。メッセージセンターにも新しい告知なし"
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '状況' }]}
        rows={[
          { label: '具体的な日付', cells: ['未発表'] },
          { label: '切り替わる設定・再有効化の手順', cells: ['未発表（「近く共有する」）'] },
          { label: '事前に止める（opt-out）', cells: ['今のところ予定なし'] },
          { label: '拒否されたときのエラー', cells: ['未確認（旧計画では 550 5.7.30）'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🎍" label="年末年始の休み明けに気づく、はあり得る">
        <p>2026年11月19日、Microsoftの担当者がブログのコメント欄で回答した内容です。正式な告知ではありません。</p>
      </Callout>
    </Slide>
  )
}

function FindImpactSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="まず調べる" heading={'誰がID・パスワードで\n送っているか'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '見る場所' }, { label: '見るところ', accent: true }]}
        rows={[
          { label: 'Exchange管理センター', cells: ['レポート ＞ メールフロー ＞ SMTP AUTH clients', 'TlsAuthLogin＝基本認証、XOAUTH2＝OAuth'] },
          { label: 'Entra サインインログ', cells: ['クライアントアプリで絞り込む', 'Authenticated SMTP（非対話も見る）'] },
          { label: 'PowerShell', cells: ['SMTP AUTHが有効なメールボックス', '次のスライドのコマンド'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="📅" label="期間は最大の90日に広げる">
        <p>レポートの既定は過去7日です。月に1回だけ動く処理を見落とさないように。CSVで書き出せます。</p>
      </Callout>
    </Slide>
  )
}

function SettingsSlide({ frame }: SlideRenderContext) {
  return (
    <CodeSlide
      frame={frame}
      kicker="設定は3つの層"
      heading="今の設定を記録しておく"
      caption="Exchange Online PowerShell"
      lines={[
        { kind: 'comment', body: '① 組織全体：True なら SMTP AUTH がオフ' },
        { kind: 'prompt', body: 'Get-TransportConfig | fl SmtpClientAuthenticationDisabled' },
        { kind: 'comment', body: '② メールボックス単位：組織の設定より優先' },
        { kind: 'prompt', body: 'Get-CASMailbox -ResultSize Unlimited | ? SmtpClientAuthenticationDisabled -eq $false' },
        { kind: 'comment', body: '③ 基本認証だけを止める層' },
        { kind: 'prompt', body: 'Get-AuthenticationPolicy | fl Name,AllowBasicAuthSmtp' },
      ]}
    >
      <Callout frame={frame} tone="warn" icon="🧩" label="12月末にどの層が変わるかは未発表">
        <p>Entraのセキュリティの既定値が有効なテナントでは、基本認証のSMTP AUTHはすでに使えません。</p>
      </Callout>
    </CodeSlide>
  )
}

/* ---------- Sending routes: one fixed map, one route lit per slide ---------- */

type BoxId = 'src' | 'smtp' | 'graph' | 'hve' | 'mx' | 'ext' | 'exo' | 'inner' | 'outer'
type EdgeId = 'src-smtp' | 'src-graph' | 'src-hve' | 'src-mx' | 'src-ext' | 'smtp-exo' | 'graph-exo' | 'hve-exo' | 'mx-exo' | 'exo-inner' | 'exo-outer' | 'ext-outer'

const ROUTE_BOXES: { id: BoxId; x: number; y: number; w: number; h: number; heading: string; body: string }[] = [
  { id: 'src', x: 10, y: 190, w: 190, h: 150, heading: '機器・アプリ', body: '複合機・業務アプリ・SaaS' },
  { id: 'smtp', x: 330, y: 50, w: 290, h: 70, heading: 'smtp.office365.com', body: 'SMTP AUTH（587番）' },
  { id: 'graph', x: 330, y: 140, w: 290, h: 70, heading: 'graph.microsoft.com', body: 'Microsoft Graph（Web API）' },
  { id: 'hve', x: 330, y: 230, w: 290, h: 70, heading: 'smtp.hve.mx.microsoft', body: 'HVE（587番）' },
  { id: 'mx', x: 330, y: 320, w: 290, h: 70, heading: 'MX（外からの受信口）', body: '*.mail.protection.outlook.com' },
  { id: 'ext', x: 330, y: 440, w: 290, h: 70, heading: '他社のSMTP中継', body: 'SendGrid・Amazon SESなど' },
  { id: 'exo', x: 680, y: 170, w: 180, h: 140, heading: 'Exchange Online', body: '自社のテナント' },
  { id: 'inner', x: 960, y: 90, w: 200, h: 100, heading: '社内の宛先', body: '自社のメールボックス' },
  { id: 'outer', x: 960, y: 330, w: 200, h: 100, heading: '社外の宛先', body: '取引先・顧客など' },
]

const ROUTE_EDGES: Record<EdgeId, string> = {
  'src-smtp': 'M200 250 C 270 250, 260 85, 330 85',
  'src-graph': 'M200 260 C 270 260, 260 175, 330 175',
  'src-hve': 'M200 270 C 270 270, 260 265, 330 265',
  'src-mx': 'M200 280 C 270 280, 260 355, 330 355',
  'src-ext': 'M200 290 C 270 290, 260 475, 330 475',
  'smtp-exo': 'M620 85 C 650 85, 650 210, 680 210',
  'graph-exo': 'M620 175 C 650 175, 650 225, 680 225',
  'hve-exo': 'M620 265 C 650 265, 650 255, 680 255',
  'mx-exo': 'M620 355 C 650 355, 650 280, 680 280',
  'exo-inner': 'M860 215 C 910 215, 910 140, 960 140',
  'exo-outer': 'M860 265 C 910 265, 910 380, 960 380',
  'ext-outer': 'M620 475 C 800 475, 880 400, 960 400',
}

const ROUTES: {
  kicker: string
  heading: string
  boxes: BoxId[]
  edges: EdgeId[]
  blocked: EdgeId[]
  label: string
  rows: { label: string; cells: string[] }[]
}[] = [
  {
    kicker: '送り方の全体図',
    heading: '送り方は6通りある',
    boxes: [],
    edges: [],
    blocked: [],
    label: '',
    rows: [{ label: 'この図の見方', cells: ['左の機器・アプリから、どの入口を通ってどこへ届くか。次から1本ずつ光らせる'] }],
  },
  {
    kicker: '送り方 1 SMTP AUTH',
    heading: 'いま止まりかけている道',
    boxes: ['src', 'smtp', 'exo', 'inner', 'outer'],
    edges: ['src-smtp', 'smtp-exo', 'exo-inner', 'exo-outer'],
    blocked: [],
    label: 'ID・パスワード（または OAuth）',
    rows: [
      { label: '認証', cells: ['メールボックスのID・パスワード。12月末に既定で無効。OAuthなら続けて使える'] },
      { label: '宛先', cells: ['社内にも社外にも送れる'] },
    ],
  },
  {
    kicker: '送り方 2 Microsoft Graph',
    heading: 'Web APIで送る',
    boxes: ['src', 'graph', 'exo', 'inner', 'outer'],
    edges: ['src-graph', 'graph-exo', 'exo-inner', 'exo-outer'],
    blocked: [],
    label: 'OAuthのトークン',
    rows: [
      { label: '認証', cells: ['Entraに登録したアプリのトークン（OAuth）'] },
      { label: '宛先', cells: ['社内にも社外にも送れる。SMTPしか話せない機器では使えない'] },
    ],
  },
  {
    kicker: '送り方 3 HVE',
    heading: '社内宛て専用の大量送信',
    boxes: ['src', 'hve', 'exo', 'inner'],
    edges: ['src-hve', 'hve-exo', 'exo-inner'],
    blocked: ['exo-outer'],
    label: 'ID・パスワード（2028年9月まで）',
    rows: [
      { label: '何者か', cells: ['Exchange Onlineの機能（Azureのサービスではない）。課金だけAzureのサブスクリプション経由'] },
      { label: '宛先', cells: ['社内だけ。費用は100万受信者あたり42ドル'] },
    ],
  },
  {
    kicker: '送り方 4 Direct Send',
    heading: '外から届くメールのふり',
    boxes: ['src', 'mx', 'exo', 'inner'],
    edges: ['src-mx', 'mx-exo', 'exo-inner'],
    blocked: ['exo-outer'],
    label: '認証なし（25番）',
    rows: [
      { label: '認証', cells: ['なし。インターネットから届くメールと同じ入口（MX）に、自社のアドレスを名乗って送る'] },
      { label: '宛先', cells: ['社内だけ。Reject Direct Sendを有効にすると拒否される'] },
    ],
  },
  {
    kicker: '送り方 5 コネクタ経由のリレー',
    heading: '同じ入口を身元つきで',
    boxes: ['src', 'mx', 'exo', 'inner', 'outer'],
    edges: ['src-mx', 'mx-exo', 'exo-inner', 'exo-outer'],
    blocked: [],
    label: '固定IPか証明書（25番）',
    rows: [
      { label: '認証', cells: ['受信コネクタに登録した固定のグローバルIPか証明書で、自社の機器だと証明する'] },
      { label: '宛先', cells: ['社内にも社外にも送れる。他社がホストするサービスからは使えない'] },
    ],
  },
  {
    kicker: '送り方 6 他社のSMTP中継',
    heading: 'Microsoft 365を通らない',
    boxes: ['src', 'ext', 'outer'],
    edges: ['src-ext', 'ext-outer'],
    blocked: [],
    label: '各社のID・APIキー',
    rows: [
      { label: '認証', cells: ['中継サービスのID・パスワードやAPIキー。Microsoftの基本認証廃止とは無関係'] },
      { label: '注意', cells: ['自社ドメインのSPF・DKIMに中継サービスを登録しないと迷惑メール扱いになる'] },
    ],
  },
]

function RouteMap({ frame, route }: { frame: number; route: number }) {
  const current = ROUTES[route]
  const overview = current.boxes.length === 0
  const style = useEnter(frame, 10, 20)
  const boxState = (id: BoxId) => (overview ? 'is-plain' : current.boxes.includes(id) ? 'is-on' : 'is-off')
  const edgeState = (id: EdgeId) =>
    overview ? 'is-plain' : current.blocked.includes(id) ? 'is-blocked' : current.edges.includes(id) ? 'is-on' : 'is-off'

  return (
    <svg className="smtp-route" viewBox="0 0 1170 520" style={style} role="img" aria-label={current.heading}>
      <rect className="smtp-route-m365" x="310" y="20" width="570" height="390" rx="20" />
      <text className="smtp-route-m365-label" x="330" y="42">
        Microsoft 365
      </text>
      {(Object.keys(ROUTE_EDGES) as EdgeId[]).map((id) => (
        <path key={id} d={ROUTE_EDGES[id]} className={`smtp-route-edge ${edgeState(id)}`} />
      ))}
      {current.blocked.length > 0 ? (
        <text className="smtp-route-block" x="905" y="340">
          ✕
        </text>
      ) : null}
      {ROUTE_BOXES.map((box) => (
        <g key={box.id} className={`smtp-route-box ${boxState(box.id)}`}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="14" />
          <text x={box.x + box.w / 2} y={box.y + box.h / 2 - 6} textAnchor="middle" className="smtp-route-heading">
            {box.heading}
          </text>
          <text x={box.x + box.w / 2} y={box.y + box.h / 2 + 22} textAnchor="middle" className="smtp-route-body">
            {box.body}
          </text>
        </g>
      ))}
      {current.label ? (
        <text className="smtp-route-label" x="105" y="380" textAnchor="middle">
          {current.label}
        </text>
      ) : null}
    </svg>
  )
}

function RouteSlide({ frame, route }: SlideRenderContext & { route: number }) {
  const current = ROUTES[route]
  return (
    <Slide className="smtp-route-slide">
      <SlideHeading frame={frame} kicker={current.kicker} heading={current.heading} />
      <RouteMap frame={frame} route={route} />
      <ComparisonTable frame={frame} columns={[{ label: 'ポイント', accent: true }]} rows={current.rows} />
    </Slide>
  )
}

function DirectSendSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="Direct Send と Reject Direct Send"
        heading="どちらもExchange Online"
        lead="Direct Send＝送り方　Reject Direct Send＝それを止める設定"
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Direct Send' }, { label: 'Reject Direct Send', accent: true }]}
        rows={[
          { label: '何か', cells: ['認証なしで、自社のMXに自社のアドレスを名乗って送る送り方', 'それを拒否するExchange Onlineの組織の設定'] },
          { label: 'なぜある', cells: ['複合機などから社内へ送る簡単な方法として昔から使われてきた', '同じ方法で自社のアドレスになりすましたメールが届くため'] },
          { label: '状態', cells: ['いまも使える。Microsoft自身は「ほとんどの組織に不要」', '2026年11月16日にGA。既存テナントは既定オフ、新規テナントは既定オン'] },
          { label: '有効にすると', cells: ['─', '550 5.7.68 で拒否。コネクタ経由のメールは対象外'] },
        ]}
      />
      <Callout frame={frame} icon="⌨️" label="設定するコマンド（Exchange Online PowerShell）">
        <p>Set-OrganizationConfig -RejectDirectSend $true</p>
      </Callout>
    </Slide>
  )
}

function RelayCertificateSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="コネクタ経由のリレー ─ 証明書の場合"
        heading="証明書はメールに付けない"
        lead="つなぐときの挨拶（TLS）で見せる身分証"
      />
      <DiagramFrame frame={frame} caption="証明書で身元を示す流れ">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: '自社の送信サーバー', body: '証明書を持つ' },
            { heading: 'TLSで接続', body: 'ここで証明書を提示', accent: true },
            { heading: 'Exchange Online', body: '名前で自社と判断' },
          ]}
        />
      </DiagramFrame>
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'ポイント', accent: true }]}
        rows={[
          { label: '必要な証明書', cells: ['公的な認証局が発行し、名前に自社ドメインが入ったもの'] },
          { label: '送る側の条件', cells: ['接続時に証明書を見せる機能が要る（自前の中継サーバーなど）'] },
          { label: 'SaaSの場合', cells: ['自社の証明書は見せられないことが多い。固定IPか自前の中継サーバーを挟む'] },
        ]}
      />
    </Slide>
  )
}

function OptionsAnySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="移行先 1" heading="社外にも送れるもの" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'OAuthに切り替え', accent: true }, { label: 'Graph sendMail' }, { label: '他社のSMTP中継' }]}
        rows={[
          { label: '向いている', cells: ['対応している機器・アプリ', '自作のアプリ・スクリプト', 'SMTPしか話せないSaaS'] },
          { label: '費用', cells: ['追加なし', '追加なし', '各社の料金'] },
          { label: '落とし穴', cells: ['ObjectIdはエンタープライズアプリ側', 'そのままだと全社員の名前で送れてしまう', 'SPF・DKIMを自社ドメインに設定'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🔑" label="Graphの「全社員の名前で送れる」とは">
        <p>アプリに付ける送信の権限（Mail.Send）は、そのままだと社長を含む誰のアドレスからでも送れる強さです。RBAC for Applicationsで「このアプリは通知用のアドレスからだけ」と絞ります。</p>
      </Callout>
    </Slide>
  )
}

function OptionsLimitedSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="移行先 2" heading="条件付きで使えるもの" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'HVE（Exchange Online）' }, { label: 'Direct Send' }, { label: 'コネクタ経由のリレー' }]}
        rows={[
          { label: '宛先', cells: ['社内だけ', '社内だけ', '社外にも送れる'] },
          { label: '費用', cells: ['$42／100万受信者', '無料', '無料（ライセンス不要）'] },
          { label: '条件', cells: ['基本認証は2028年9月まで', 'Reject Direct Sendで止まる', '固定IPか証明書。他社ホストは不可'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="Azure Communication Services（Azureのサービス）は新しく選ばない">
        <p>Microsoftのガイドは社外宛ての移行先として勧めていますが、ACSは2026年9月23日に廃止が発表され、2028年9月30日に終わります。</p>
      </Callout>
    </Slide>
  )
}

const FLOW_HEADINGS = [
  { kicker: '判断フロー 1／4', heading: 'まず、OAuthで送れるか' },
  { kicker: '判断フロー 2／4', heading: '社内だけなら HVE' },
  { kicker: '判断フロー 3／4', heading: '自社の機器ならリレー' },
  { kicker: '判断フロー 4／4', heading: 'どれも無理なら外の中継' },
]

function FlowStepSlide({ frame, active }: SlideRenderContext & { active: number }) {
  const copy = FLOW_HEADINGS[active]
  return (
    <Slide className="smtp-flow-slide">
      <SlideHeading frame={frame} kicker={copy.kicker} heading={copy.heading} />
      <DecisionFlow frame={frame} active={active} steps={DECISION_STEPS} />
    </Slide>
  )
}

function ViewerCaseSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="smtp-flow-slide smtp-compact">
      <SlideHeading frame={frame} kicker="リクエストのケース" heading="SaaS・社外宛てなら Q4" />
      <DecisionFlow frame={frame} active={3} steps={DECISION_STEPS} />
      <Callout frame={frame} tone="warn" icon="☁️" label="受信コネクタでのリレーは、SaaSからは対象外">
        <p>Microsoftのガイドに「他社がホストするサービスからは不可」と明記。</p>
      </Callout>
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
          {
            label: '1',
            heading: 'SMTP AUTH clients レポートを90日で開く',
            body: 'TlsAuthLogin の送信元を書き出す',
            accent: true,
          },
          {
            label: '2',
            heading: '送信元ごとに持ち主と移行先を決める',
            body: '判断フローの4つの質問で振り分ける',
          },
          {
            label: '3',
            heading: '止まったときの連絡先と手順の置き場を決める',
            body: 'メッセージセンターとExchangeチームのブログを見張る',
          },
        ]}
      />
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Sources" heading="出典" lead="2026年12月1日時点。最新の日付は自分のテナントのメッセージセンターで確認" />
      <Callout frame={frame} icon="📘" label="公式情報">
        <ul className="smtp-sources">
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
