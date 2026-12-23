/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  Callout,
  CodeSlide,
  ComparisonTable,
  DiagramFrame,
  FlowDiagram,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Timeline,
  useEnter,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <OpeningSlide {...props} /> },
  { id: 'tk-five', render: (props) => <TakahashiSlide {...props} heading={'答えは\n5つの段階'} /> },
  { id: 'tk-submit', render: (props) => <TakahashiSlide {...props} heading={'① 預ける'} /> },
  { id: 'tk-lookup', render: (props) => <TakahashiSlide {...props} heading={'② 調べる\nDNSで宛先を探す'} /> },
  { id: 'tk-relay', render: (props) => <TakahashiSlide {...props} heading={'③ 配達'} /> },
  { id: 'tk-check', render: (props) => <TakahashiSlide {...props} heading={'④ 確かめる\n本物の送り主？'} /> },
  { id: 'tk-read', render: (props) => <TakahashiSlide {...props} heading={'⑤ 読む'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\n図で追う'} /> },
  { id: 'journey-map', render: (props) => <JourneySlide {...props} step={0} /> },
  { id: 'journey-submit', render: (props) => <JourneySlide {...props} step={1} /> },
  { id: 'journey-lookup', render: (props) => <JourneySlide {...props} step={2} /> },
  { id: 'journey-relay', render: (props) => <JourneySlide {...props} step={3} /> },
  { id: 'journey-check', render: (props) => <JourneySlide {...props} step={4} /> },
  { id: 'journey-read', render: (props) => <JourneySlide {...props} step={5} /> },
  { id: 'smtp-dialogue', render: (props) => <SmtpDialogueSlide {...props} /> },
  { id: 'envelope', render: (props) => <EnvelopeSlide {...props} /> },
  { id: 'ports', render: (props) => <PortsSlide {...props} /> },
  { id: 'sender-trust', render: (props) => <SenderTrustSlide {...props} /> },
  { id: 'route-map', render: (props) => <RouteSlide {...props} route={0} /> },
  { id: 'route-smtp-auth', render: (props) => <RouteSlide {...props} route={1} /> },
  { id: 'route-graph', render: (props) => <RouteSlide {...props} route={2} /> },
  { id: 'route-hve', render: (props) => <RouteSlide {...props} route={3} /> },
  { id: 'route-direct-send', render: (props) => <RouteSlide {...props} route={4} /> },
  { id: 'direct-send-explained', render: (props) => <DirectSendSlide {...props} /> },
  { id: 'route-relay', render: (props) => <RouteSlide {...props} route={5} /> },
  { id: 'relay-certificate', render: (props) => <RelayCertificateSlide {...props} /> },
  { id: 'route-third-party', render: (props) => <RouteSlide {...props} route={6} /> },
  { id: 'pattern-map', render: (props) => <PatternSlide {...props} pattern={0} /> },
  { id: 'pattern-a', render: (props) => <PatternSlide {...props} pattern={1} /> },
  { id: 'pattern-b', render: (props) => <PatternSlide {...props} pattern={2} /> },
  { id: 'pattern-c', render: (props) => <PatternSlide {...props} pattern={3} /> },
  { id: 'pattern-d', render: (props) => <PatternSlide {...props} pattern={4} /> },
  { id: 'pattern-e', render: (props) => <PatternSlide {...props} pattern={5} /> },
  { id: 'pattern-compare-1', render: (props) => <PatternCompareSlide {...props} part={0} /> },
  { id: 'pattern-compare-2', render: (props) => <PatternCompareSlide {...props} part={1} /> },
  { id: 'qa-own-server', render: (props) => <QaOwnServerSlide {...props} /> },
  { id: 'summary', render: (props) => <SummarySlide {...props} /> },
  { id: 'sources', render: (props) => <SourcesSlide {...props} /> },
]

const SOURCES = [
  { label: 'RFC 5321：Simple Mail Transfer Protocol（SMTPの会話とMXによる配達）', url: 'https://www.rfc-editor.org/rfc/rfc5321' },
  { label: 'RFC 5322：Internet Message Format（ヘッダーのFrom・To・Subject）', url: 'https://www.rfc-editor.org/rfc/rfc5322' },
  { label: 'RFC 6409：Message Submission for Mail（587番での提出）', url: 'https://www.rfc-editor.org/rfc/rfc6409' },
  { label: 'RFC 8314：Cleartext Considered Obsolete（465番・993番・995番の暗号化接続）', url: 'https://www.rfc-editor.org/rfc/rfc8314' },
  { label: 'RFC 7208：Sender Policy Framework（SPF）', url: 'https://www.rfc-editor.org/rfc/rfc7208' },
  { label: 'RFC 6376：DomainKeys Identified Mail（DKIM）', url: 'https://www.rfc-editor.org/rfc/rfc6376' },
  { label: 'RFC 7489：Domain-based Message Authentication, Reporting, and Conformance（DMARC）', url: 'https://www.rfc-editor.org/rfc/rfc7489' },
  {
    label: 'Microsoft Learn：How to set up a multifunction device or application to send email',
    url: 'https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365',
  },
  {
    label: 'Microsoft Learn：Manage High Volume Email for Microsoft 365',
    url: 'https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/high-volume-mails-m365',
  },
  {
    label: 'Exchange Team Blog：Reminder: SMTP AUTH Basic Authentication Will Be Disabled by Default Soon（2026年12月16日）',
    url: 'https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078',
  },
  {
    label: 'Exchange Team Blog：Reject Direct Send now Generally Available（2026年11月16日）',
    url: 'https://techcommunity.microsoft.com/blog/exchange/reject-direct-send-now-generally-available-in-exchange-online/4573787',
  },
  {
    label: 'Microsoft Learn：New-InboundConnector（RequireTls・TlsSenderCertificateName）',
    url: 'https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/new-inboundconnector',
  },
  {
    label: 'Microsoft Learn：Manage mail flow using a third-party cloud service with Exchange Online',
    url: 'https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/manage-mail-flow-using-third-party-cloud',
  },
  {
    label: 'Microsoft Learn：Troubleshoot outbound SMTP connectivity problems in Azure',
    url: 'https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-network/troubleshoot-outbound-smtp-connectivity',
  },
  { label: 'AWS re:Post：Remove the restriction on port 25 from my Amazon EC2 instance', url: 'https://repost.aws/knowledge-center/ec2-port-25-throttle' },
]

function OpeningSlide({ frame }: SlideRenderContext) {
  return <TakahashiSlide frame={frame} heading={'メールは\nどこを通る？'} />
}

/* ---------- One email's journey: one fixed map, one step lit per slide ---------- */

type JNode = 'you' | 'outbox' | 'dns' | 'inbox' | 'check' | 'them'
type JEdge = 'you-outbox' | 'outbox-dns' | 'outbox-inbox' | 'inbox-check' | 'inbox-them'

const JOURNEY_NODES: { id: JNode; x: number; y: number; w: number; h: number; heading: string; body: string }[] = [
  { id: 'you', x: 10, y: 200, w: 180, h: 110, heading: 'あなた', body: 'メールソフト・機器' },
  { id: 'outbox', x: 270, y: 200, w: 220, h: 110, heading: '送信サーバー', body: '自分の側' },
  { id: 'dns', x: 470, y: 20, w: 230, h: 90, heading: 'DNS', body: '住所録（MXレコード）' },
  { id: 'inbox', x: 680, y: 200, w: 220, h: 110, heading: '受信サーバー', body: '相手の側（MX）' },
  { id: 'check', x: 680, y: 380, w: 220, h: 90, heading: 'チェック', body: 'SPF・DKIM・DMARC' },
  { id: 'them', x: 980, y: 200, w: 180, h: 110, heading: '相手', body: 'メールソフト' },
]

const JOURNEY_EDGES: { id: JEdge; d: string; label: string; lx: number; ly: number }[] = [
  { id: 'you-outbox', d: 'M190 255 L 270 255', label: '587番', lx: 230, ly: 240 },
  { id: 'outbox-dns', d: 'M380 200 C 380 120, 410 65, 470 65', label: 'MXは？', lx: 360, ly: 120 },
  { id: 'outbox-inbox', d: 'M490 255 L 680 255', label: '25番', lx: 585, ly: 240 },
  { id: 'inbox-check', d: 'M790 310 L 790 380', label: '本物？', lx: 850, ly: 352 },
  { id: 'inbox-them', d: 'M900 255 L 980 255', label: '受信トレイ', lx: 940, ly: 240 },
]

const JOURNEY: { kicker: string; heading: string; nodes: JNode[]; edges: JEdge[]; rows: { label: string; cells: string[] }[] }[] = [
  {
    kicker: '1通のメールの旅',
    heading: '登場するのは6つ',
    nodes: [],
    edges: [],
    rows: [
      { label: 'この図の見方', cells: ['左から右へ、1通のメールが進む。次から1段ずつ光らせる'] },
      { label: '大事な区別', cells: ['送信サーバーは自分の側、受信サーバーは相手の側。別の会社のことが多い'] },
    ],
  },
  {
    kicker: '① 預ける',
    heading: '自分の送信サーバーに渡す',
    nodes: ['you', 'outbox'],
    edges: ['you-outbox'],
    rows: [
      { label: '方法', cells: ['SMTPで587番につなぎ、ログインしてから渡す（SMTP認証）'] },
      { label: '例外', cells: ['OutlookやGmailのアプリは、HTTPSの独自の方式で渡すことが多い'] },
    ],
  },
  {
    kicker: '② 調べる',
    heading: '宛先の受信サーバーを探す',
    nodes: ['outbox', 'dns'],
    edges: ['outbox-dns'],
    rows: [
      { label: '何を見る', cells: ['宛先の「@」より後ろ（ドメイン）のMXレコード'] },
      { label: '例', cells: ['example.co.jp のMX → example-co-jp.mail.protection.outlook.com'] },
    ],
  },
  {
    kicker: '③ 配達',
    heading: 'サーバー同士で受け渡す',
    nodes: ['outbox', 'inbox'],
    edges: ['outbox-inbox'],
    rows: [
      { label: '方法', cells: ['SMTPで相手の25番につなぐ。ログインはしない'] },
      { label: '暗号化', cells: ['相手が対応していれば、STARTTLSで途中から暗号化する'] },
    ],
  },
  {
    kicker: '④ 確かめる',
    heading: '本物の送り主かを調べる',
    nodes: ['inbox', 'check'],
    edges: ['inbox-check'],
    rows: [
      { label: '何を見る', cells: ['送ってきたサーバー・電子署名・送り主のドメインの宣言'] },
      { label: '結果', cells: ['受信トレイ／迷惑メールフォルダー／受け取り拒否'] },
    ],
  },
  {
    kicker: '⑤ 読む',
    heading: '相手が受信トレイを開く',
    nodes: ['inbox', 'them'],
    edges: ['inbox-them'],
    rows: [
      { label: '方法', cells: ['IMAP（サーバーに残す）・POP（端末に持ってくる）・HTTPS（Outlook・Gmail）'] },
      { label: 'ポイント', cells: ['ここはSMTPではない。送ると読むは別のしくみ'] },
    ],
  },
]

function JourneyMap({ frame, step }: { frame: number; step: number }) {
  const current = JOURNEY[step]
  const overview = current.nodes.length === 0
  const style = useEnter(frame, 10, 20)
  const nodeState = (id: JNode) => (overview ? 'is-plain' : current.nodes.includes(id) ? 'is-on' : 'is-off')
  const edgeState = (id: JEdge) => (overview ? 'is-plain' : current.edges.includes(id) ? 'is-on' : 'is-off')

  return (
    <svg className="mail-route" viewBox="0 0 1170 480" style={style} role="img" aria-label={current.heading}>
      <text className="mail-route-side" x="250" y="380" textAnchor="middle">
        自分の側
      </text>
      <text className="mail-route-side" x="1010" y="380" textAnchor="middle">
        相手の側
      </text>
      {JOURNEY_EDGES.map((edge) => (
        <path key={edge.id} d={edge.d} className={`mail-route-edge ${edgeState(edge.id)}`} />
      ))}
      {JOURNEY_NODES.map((node) => (
        <g key={node.id} className={`mail-route-box ${nodeState(node.id)}`}>
          <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="14" />
          <text x={node.x + node.w / 2} y={node.y + node.h / 2 - 6} textAnchor="middle" className="mail-route-heading">
            {node.heading}
          </text>
          <text x={node.x + node.w / 2} y={node.y + node.h / 2 + 22} textAnchor="middle" className="mail-route-body">
            {node.body}
          </text>
        </g>
      ))}
      {JOURNEY_EDGES.filter((edge) => edgeState(edge.id) === 'is-on').map((edge) => (
        <text key={edge.id} className="mail-route-label" x={edge.lx} y={edge.ly} textAnchor="middle">
          {edge.label}
        </text>
      ))}
    </svg>
  )
}

function JourneySlide({ frame, step }: SlideRenderContext & { step: number }) {
  const current = JOURNEY[step]
  return (
    <Slide className="mail-route-slide">
      <SlideHeading frame={frame} kicker={current.kicker} heading={current.heading} />
      <JourneyMap frame={frame} step={step} />
      <ComparisonTable frame={frame} columns={[{ label: 'ポイント', accent: true }]} rows={current.rows} />
    </Slide>
  )
}

function SmtpDialogueSlide({ frame }: SlideRenderContext) {
  return (
    <CodeSlide
      frame={frame}
      kicker="③ 配達の中身"
      heading={'SMTPは\n「会話」でできている'}
      caption="送信サーバー（C）と受信サーバー（S）のやり取り"
      lines={[
        { kind: 'output', body: 'S: 220 mx.example.co.jp ESMTP' },
        { kind: 'output', body: 'C: EHLO mail.contoso.com' },
        { kind: 'output', body: 'C: MAIL FROM:<info@contoso.com>' },
        { kind: 'output', body: 'C: RCPT TO:<tanaka@example.co.jp>' },
        { kind: 'output', body: 'C: DATA' },
        { kind: 'output', body: 'C: From: 営業部 <info@contoso.com>' },
        { kind: 'output', body: 'C: （件名と本文）' },
        { kind: 'output', body: 'C: .' },
        { kind: 'output', body: 'S: 250 OK（受け取りました）' },
      ]}
    >
      <Callout frame={frame} icon="💬" label="数字で返事をする">
        <p>2xxは成功、4xxは「あとでもう一度」、5xxは「お断り」。エラーメールに出てくる 550 などはこの返事です。</p>
      </Callout>
    </CodeSlide>
  )
}

function EnvelopeSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="封筒と便せん"
        heading={'差出人は\n2か所に書いてある'}
        lead="MAIL FROM＝封筒の差出人、From:＝便せんの差出人"
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '封筒（エンベロープ）' }, { label: '便せん（ヘッダー）', accent: true }]}
        rows={[
          { label: '書く場所', cells: ['SMTPの会話（MAIL FROM・RCPT TO）', 'メールの中身（From:・To:・Subject:）'] },
          { label: '誰が見る', cells: ['サーバーだけ。配達とエラーの返送に使う', '受け取った人。メールソフトに表示される'] },
          { label: 'チェック', cells: ['SPFはこちらのドメインを見る', 'DMARCはこちらのドメインと照らし合わせる'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🎭" label="封筒と便せんは別々に書ける">
        <p>だから、他人のアドレスを名乗ったなりすましメールが作れてしまいます。それを見破るのが次の「信用」のしくみです。</p>
      </Callout>
    </Slide>
  )
}

function PortsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="番号の整理" heading={'ポート番号で\n仕事が分かる'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '仕事' }, { label: '暗号化', accent: true }]}
        rows={[
          { label: '25番', cells: ['③ サーバー同士の配達', 'STARTTLS（途中から）'] },
          { label: '587番', cells: ['① ログインして預ける', 'STARTTLS（途中から）'] },
          { label: '465番', cells: ['① ログインして預ける', '最初から暗号化'] },
          { label: '993番／995番', cells: ['⑤ IMAP／POPで読む', '最初から暗号化'] },
        ]}
      />
      <Callout frame={frame} icon="🔐" label="STARTTLSとは">
        <p>最初は平文でつなぎ、「ここから暗号化しよう」と合図してから切り替える方式です。</p>
      </Callout>
    </Slide>
  )
}


function SenderTrustSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="④ 確かめるのしくみ" heading="届くかは「信用」で決まる" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '役割', accent: true }]}
        rows={[
          { label: 'SPF', cells: ['このドメインで送ってよいサーバーの一覧をDNSに載せる'] },
          { label: 'DKIM', cells: ['メールに電子署名を付け、途中で書き換えられていないと示す'] },
          { label: 'DMARC', cells: ['SPF・DKIMに失敗したメールをどう扱うかを宣言する'] },
          { label: 'IPの評判', cells: ['送信元IPの過去の行い。新しいIPやクラウドのIPは信用が無い'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="クラウドは25番の出口が塞がれていることが多い">
        <p>Azureは一部の契約を除き既定でブロック、AWSも既定で制限があり解除の申請が要ります。</p>
      </Callout>
    </Slide>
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
    kicker: 'Microsoft 365から送る道',
    heading: '送り方は6通りある',
    boxes: [],
    edges: [],
    blocked: [],
    label: '',
    rows: [{ label: 'この図の見方', cells: ['左の機器・アプリから、どの入口を通ってどこへ届くか。次から1本ずつ光らせる'] }],
  },
  {
    kicker: '送り方 1 SMTP AUTH',
    heading: 'ログインして預ける道',
    boxes: ['src', 'smtp', 'exo', 'inner', 'outer'],
    edges: ['src-smtp', 'smtp-exo', 'exo-inner', 'exo-outer'],
    blocked: [],
    label: 'ID・パスワード（または OAuth）',
    rows: [
      { label: '認証', cells: ['メールボックスのID・パスワードかOAuth。ID・パスワードは2027年1月末ごろから順に既定で無効'] },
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
    <svg className="mail-route" viewBox="0 0 1170 520" style={style} role="img" aria-label={current.heading}>
      <rect className="mail-route-m365" x="310" y="20" width="570" height="390" rx="20" />
      <text className="mail-route-m365-label" x="330" y="42">
        Microsoft 365
      </text>
      {(Object.keys(ROUTE_EDGES) as EdgeId[]).map((id) => (
        <path key={id} d={ROUTE_EDGES[id]} className={`mail-route-edge ${edgeState(id)}`} />
      ))}
      {current.blocked.length > 0 ? (
        <text className="mail-route-block" x="905" y="340">
          ✕
        </text>
      ) : null}
      {ROUTE_BOXES.map((box) => (
        <g key={box.id} className={`mail-route-box ${boxState(box.id)}`}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="14" />
          <text x={box.x + box.w / 2} y={box.y + box.h / 2 - 6} textAnchor="middle" className="mail-route-heading">
            {box.heading}
          </text>
          <text x={box.x + box.w / 2} y={box.y + box.h / 2 + 22} textAnchor="middle" className="mail-route-body">
            {box.body}
          </text>
        </g>
      ))}
      {current.label ? (
        <text className="mail-route-label" x="105" y="380" textAnchor="middle">
          {current.label}
        </text>
      ) : null}
    </svg>
  )
}

function RouteSlide({ frame, route }: SlideRenderContext & { route: number }) {
  const current = ROUTES[route]
  return (
    <Slide className="mail-route-slide">
      <SlideHeading frame={frame} kicker={current.kicker} heading={current.heading} />
      <RouteMap frame={frame} route={route} />
      <ComparisonTable frame={frame} columns={[{ label: 'ポイント', accent: true }]} rows={current.rows} />
    </Slide>
  )
}

function DirectSendSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="mail-direct-send-slide">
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
          { label: 'TLSが前提', cells: ['STARTTLSで暗号化に切り替える途中で見せる。平文の接続では判定されない'] },
          { label: '必要な証明書', cells: ['公的な認証局が発行し、名前に自社ドメインが入ったもの'] },
          { label: 'コネクタの設定', cells: ['RequireTls と TlsSenderCertificateName（自社ドメイン）'] },
          { label: 'SaaSの場合', cells: ['自社の証明書は見せられないことが多い。固定IPか自前の中継サーバーを挟む'] },
        ]}
      />
    </Slide>
  )
}

/* ---------- Architecture patterns A–E: one fixed map ---------- */

type PNode = 'app' | 'relay' | 'exo' | 'svc' | 'dest'
type PEdge = 'app-relay' | 'app-exo' | 'app-svc' | 'relay-exo' | 'relay-dest' | 'exo-dest' | 'exo-svc' | 'svc-dest'

const PATTERN_NODES: { id: PNode; x: number; y: number; w: number; h: number; heading: string; body: string }[] = [
  { id: 'app', x: 10, y: 185, w: 170, h: 110, heading: '機器・アプリ', body: '複合機・業務アプリ' },
  { id: 'relay', x: 250, y: 30, w: 250, h: 90, heading: '自前のSMTPサーバー', body: 'Postfixなど' },
  { id: 'exo', x: 500, y: 195, w: 240, h: 90, heading: 'Exchange Online', body: '自社のテナント' },
  { id: 'svc', x: 740, y: 370, w: 250, h: 90, heading: '配信サービス', body: 'SendGridなど' },
  { id: 'dest', x: 990, y: 185, w: 170, h: 110, heading: '相手', body: '社外の宛先' },
]

const PATTERN_EDGES: Record<PEdge, string> = {
  'app-relay': 'M180 220 C 215 220, 215 75, 250 75',
  'app-exo': 'M180 240 L 500 240',
  'app-svc': 'M180 265 C 420 265, 520 415, 740 415',
  'relay-exo': 'M375 120 C 375 165, 560 150, 560 195',
  'relay-dest': 'M500 75 C 800 75, 900 210, 990 210',
  'exo-dest': 'M740 240 L 990 240',
  'exo-svc': 'M680 285 C 680 345, 700 395, 740 400',
  'svc-dest': 'M990 415 C 1075 415, 1075 360, 1075 295',
}

const PATTERNS: { kicker: string; heading: string; nodes: PNode[]; edges: PEdge[]; rows: { label: string; cells: string[] }[] }[] = [
  {
    kicker: '構成のパターン',
    heading: '送る道は5パターン',
    nodes: [],
    edges: [],
    rows: [{ label: 'この図の見方', cells: ['機器・アプリから相手まで、どこを通るか。A〜Eを1本ずつ光らせる'] }],
  },
  {
    kicker: 'パターン A',
    heading: 'Exchange Onlineに直接',
    nodes: ['app', 'exo', 'dest'],
    edges: ['app-exo', 'exo-dest'],
    rows: [
      { label: 'しくみ', cells: ['アプリがOAuthかSMTP AUTHでExchange Onlineへ送る'] },
      { label: '向き不向き', cells: ['一番シンプル。Microsoftの仕様変更をそのまま受ける'] },
    ],
  },
  {
    kicker: 'パターン B',
    heading: '社内の中継で「翻訳」する',
    nodes: ['app', 'relay', 'exo', 'dest'],
    edges: ['app-relay', 'relay-exo', 'exo-dest'],
    rows: [
      { label: 'しくみ', cells: ['古い機器は中継サーバーへ。中継がTLSと証明書（か固定IP）でExchange Onlineへ'] },
      { label: '向き不向き', cells: ['古い機器を救える。中継サーバーの運用が増える'] },
    ],
  },
  {
    kicker: 'パターン C',
    heading: '自分で配達する',
    nodes: ['app', 'relay', 'dest'],
    edges: ['app-relay', 'relay-dest'],
    rows: [
      { label: 'しくみ', cells: ['自前のSMTPサーバーが、相手のMXへ直接届ける'] },
      { label: '向き不向き', cells: ['迷惑メール扱いされやすい。クラウドでは25番の出口が塞がれがち'] },
    ],
  },
  {
    kicker: 'パターン D',
    heading: '配信サービスに任せる',
    nodes: ['app', 'svc', 'dest'],
    edges: ['app-svc', 'svc-dest'],
    rows: [
      { label: 'しくみ', cells: ['アプリが配信サービスへ587番かAPIで送る。Microsoft 365は通らない'] },
      { label: '向き不向き', cells: ['Microsoftの変更と切り離せる。社内のメール追跡やDLPには乗らない'] },
    ],
  },
  {
    kicker: 'パターン E',
    heading: 'Exchange Onlineの\n先で中継',
    nodes: ['app', 'exo', 'svc', 'dest'],
    edges: ['app-exo', 'exo-svc', 'svc-dest'],
    rows: [
      { label: 'しくみ', cells: ['Exchange Onlineの送信コネクタで、外部の中継を通して外へ出す'] },
      { label: '向き不向き', cells: ['社内の管理に乗ったまま出口を選べる。中継先の対応を要確認'] },
    ],
  },
]

function PatternMap({ frame, pattern }: { frame: number; pattern: number }) {
  const current = PATTERNS[pattern]
  const overview = current.nodes.length === 0
  const style = useEnter(frame, 10, 20)
  const nodeState = (id: PNode) => (overview ? 'is-plain' : current.nodes.includes(id) ? 'is-on' : 'is-off')
  const edgeState = (id: PEdge) => (overview ? 'is-plain' : current.edges.includes(id) ? 'is-on' : 'is-off')

  return (
    <svg className="mail-route mail-pattern" viewBox="0 0 1170 470" style={style} role="img" aria-label={current.heading}>
      {(Object.keys(PATTERN_EDGES) as PEdge[]).map((id) => (
        <path key={id} d={PATTERN_EDGES[id]} className={`mail-route-edge ${edgeState(id)}`} />
      ))}
      {PATTERN_NODES.map((node) => (
        <g key={node.id} className={`mail-route-box ${nodeState(node.id)}`}>
          <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="14" />
          <text x={node.x + node.w / 2} y={node.y + node.h / 2 - 6} textAnchor="middle" className="mail-route-heading">
            {node.heading}
          </text>
          <text x={node.x + node.w / 2} y={node.y + node.h / 2 + 22} textAnchor="middle" className="mail-route-body">
            {node.body}
          </text>
        </g>
      ))}
    </svg>
  )
}

function PatternSlide({ frame, pattern }: SlideRenderContext & { pattern: number }) {
  const current = PATTERNS[pattern]
  return (
    <Slide className="mail-route-slide">
      <SlideHeading frame={frame} kicker={current.kicker} heading={current.heading} />
      <PatternMap frame={frame} pattern={pattern} />
      <ComparisonTable frame={frame} columns={[{ label: 'ポイント', accent: true }]} rows={current.rows} />
    </Slide>
  )
}

const PATTERN_COMPARE = [
  {
    kicker: 'パターンの比較 1／2',
    heading: '届きやすさと準備',
    columns: [{ label: '相手に届きやすいか' }, { label: 'SPF・DKIMの追加' }, { label: '25番の出口' }],
    rows: [
      { label: 'A 直接', cells: ['◎ Microsoftの信用', '不要', '不要（587番）'] },
      { label: 'B 社内中継', cells: ['◎ 同上', '不要', '中継からEXOへ25番'] },
      { label: 'C 自分で配達', cells: ['△ 自前IPの信用次第', 'SPF・DKIM・逆引き', '外向き25番が必須'] },
      { label: 'D 配信サービス', cells: ['○ サービスの信用', 'サービスを追加', '不要（587番）'] },
      { label: 'E 出口で中継', cells: ['○ 中継先の信用', '中継先を追加', '不要'] },
    ],
  },
  {
    kicker: 'パターンの比較 2／2',
    heading: '管理と、変化への強さ',
    columns: [{ label: 'M365の追跡・DLP' }, { label: 'Microsoftの仕様変更' }, { label: '運用と費用' }],
    rows: [
      { label: 'A 直接', cells: ['乗る', 'そのまま受ける', 'ほぼ無し'] },
      { label: 'B 社内中継', cells: ['乗る', 'コネクタの仕様に依存', '中継サーバーの運用'] },
      { label: 'C 自分で配達', cells: ['乗らない', '受けない', 'サーバーと評判の管理'] },
      { label: 'D 配信サービス', cells: ['乗らない', '受けない', 'サービス料金'] },
      { label: 'E 出口で中継', cells: ['乗る', 'コネクタの仕様に依存', '中継先の料金'] },
    ],
  },
]

function PatternCompareSlide({ frame, part }: SlideRenderContext & { part: number }) {
  const current = PATTERN_COMPARE[part]
  return (
    <Slide>
      <SlideHeading frame={frame} kicker={current.kicker} heading={current.heading} />
      <ComparisonTable frame={frame} columns={current.columns} rows={current.rows} />
    </Slide>
  )
}

function QaOwnServerSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="Q&A"
        heading={'自前の中継があれば、\nM365を通さなくていい？'}
        lead="答え：どちらもあり。何を取るかで決まる"
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '選ぶ構成', accent: true }]}
        rows={[
          { label: '届きやすさと社内の管理を取る', cells: ['Exchange Onlineを通す（B・E）'] },
          { label: 'Microsoftの変更から切り離す', cells: ['配信サービスへ（D）'] },
          { label: '自分で配達する（C）', cells: ['信用と25番の壁が高く、おすすめしない'] },
        ]}
      />
    </Slide>
  )
}

function SummarySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="まとめ" heading="覚えておく3つ" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          {
            label: '1',
            heading: '送るは「預ける」と「配達」の2段',
            body: '587番でログインして預け、25番でサーバー同士が届ける',
            accent: true,
          },
          {
            label: '2',
            heading: '宛先はDNSのMXで決まる',
            body: 'ドメインのMXを見れば、相手のメールがどこにあるか分かる',
          },
          {
            label: '3',
            heading: '届くかは「信用」で決まる',
            body: '送り方を変えたら、SPF・DKIM・DMARCも合わせて直す',
          },
        ]}
      />
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Sources" heading="出典" lead="2026年12月2日時点（SMTP AUTHの予定は12月24日に更新）" />
      <Callout frame={frame} icon="📘" label="標準規格と公式情報">
        <ul className="mail-sources">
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
