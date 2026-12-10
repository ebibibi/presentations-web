/* eslint-disable react-refresh/only-export-components */
import type { SlideRenderContext, SlideModule } from '../../../src/types'
import {
  Callout,
  ComparisonTable,
  DiagramFrame,
  FlowDiagram,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Terminal,
  Timeline,
  useEnter,
  useStagger,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <OpeningSlide {...props} /> },
  { id: 'tk-answer', render: (props) => <TakahashiSlide {...props} heading={'「誰か」を\n証明する\nしくみ'} /> },
  { id: 'tk-subject', render: (props) => <TakahashiSlide {...props} heading={'題材は\nGitHub Actions'} /> },
  { id: 'tk-no-password', render: (props) => <TakahashiSlide {...props} heading={'GitHubから\nAzureへ\nパスワード不要'} /> },
  { id: 'tk-id-card', render: (props) => <TakahashiSlide {...props} heading={'代わりに\n署名つきの\n身分証'} /> },
  { id: 'tk-verify', render: (props) => <TakahashiSlide {...props} heading={'Entra IDが\n公開鍵で\n確かめる'} /> },
  { id: 'tk-short-token', render: (props) => <TakahashiSlide {...props} heading={'合えば\n1時間だけの鍵'} /> },
  { id: 'tk-zero-secret', render: (props) => <TakahashiSlide {...props} heading={'保管する秘密は\nゼロ'} /> },
  { id: 'tk-today', render: (props) => <TakahashiSlide {...props} heading={'Secretsに\nパスワード\n残ってない？'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\nしくみを解説'} /> },
  { id: 'old-way', render: (props) => <OldWaySlide {...props} /> },
  { id: 'analogy', render: (props) => <AnalogySlide {...props} /> },
  { id: 'jwt-shape', render: (props) => <JwtShapeSlide {...props} /> },
  { id: 'jwt-payload', render: (props) => <JwtPayloadSlide {...props} /> },
  { id: 'claims-groups', render: (props) => <ClaimsGroupsSlide {...props} /> },
  { id: 'why-not-forged', render: (props) => <WhyNotForgedSlide {...props} /> },
  { id: 'sign-verify', render: (props) => <SignVerifySlide {...props} /> },
  { id: 'jwks', render: (props) => <JwksSlide {...props} /> },
  { id: 'verify-checks', render: (props) => <VerifyChecksSlide {...props} /> },
  { id: 'flow-map', render: (props) => <FlowSlide {...props} step={0} /> },
  { id: 'flow-trust', render: (props) => <FlowSlide {...props} step={1} /> },
  { id: 'flow-request', render: (props) => <FlowSlide {...props} step={2} /> },
  { id: 'flow-issue', render: (props) => <FlowSlide {...props} step={3} /> },
  { id: 'flow-present', render: (props) => <FlowSlide {...props} step={4} /> },
  { id: 'flow-verify', render: (props) => <FlowSlide {...props} step={5} /> },
  { id: 'flow-access', render: (props) => <FlowSlide {...props} step={6} /> },
  { id: 'two-tokens', render: (props) => <TwoTokensSlide {...props} /> },
  { id: 'workflow-yaml', render: (props) => <WorkflowYamlSlide {...props} /> },
  { id: 'sub-pitfalls', render: (props) => <SubPitfallsSlide {...props} /> },
  { id: 'summary', render: (props) => <SummarySlide {...props} /> },
  { id: 'sources', render: (props) => <SourcesSlide {...props} /> },
]

const SOURCES = [
  {
    label: 'GitHub Docs：OpenID Connect（IDトークンの例と仕組み）',
    url: 'https://docs.github.com/en/actions/concepts/security/openid-connect',
  },
  {
    label: 'GitHub Docs：OpenID Connect reference（クレーム一覧・subの形式・id-token: write）',
    url: 'https://docs.github.com/en/actions/reference/security/oidc',
  },
  {
    label: 'GitHub OIDC の設定情報（ディスカバリー）',
    url: 'https://token.actions.githubusercontent.com/.well-known/openid-configuration',
  },
  {
    label: 'Microsoft Learn：Workload identity federation',
    url: 'https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation',
  },
  {
    label: 'Microsoft Learn：Use GitHub Actions to connect to Azure（OpenID Connect）',
    url: 'https://learn.microsoft.com/en-us/azure/developer/github/connect-from-azure-openid-connect',
  },
  { label: 'OpenID Connect Core 1.0', url: 'https://openid.net/specs/openid-connect-core-1_0.html' },
  { label: 'RFC 7519：JSON Web Token（JWT）', url: 'https://www.rfc-editor.org/rfc/rfc7519' },
  { label: 'RFC 7517：JSON Web Key（JWK）', url: 'https://www.rfc-editor.org/rfc/rfc7517' },
]

function OpeningSlide({ frame }: SlideRenderContext) {
  return <TakahashiSlide frame={frame} heading={'OIDCって\n何？'} />
}

function OldWaySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="これまで"
        heading={'合言葉を\nGitHubに預けていた'}
        lead="Entra IDで作ったクライアントシークレットを Secrets に入れて、毎回読む"
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '何が困るか', accent: true }]}
        rows={[
          { label: '漏れたら', cells: ['持っている人が、誰でも・どこからでも使える'] },
          { label: '期限', cells: ['1〜2年と長い。切れた日にCIが突然止まる'] },
          { label: '誰が', cells: ['合言葉は「誰が言ったか」を証明しない'] },
        ]}
      />
    </Slide>
  )
}

function AnalogySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="たとえると" heading={'合鍵を渡すのをやめて\n入館証を見せてもらう'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '合鍵（シークレット）' }, { label: '入館証（OIDC）', accent: true }]}
        rows={[
          { label: '渡すもの', cells: ['ずっと使える鍵を業者に渡す', '何も渡さない'] },
          { label: '毎回', cells: ['同じ鍵で開ける', '所属会社が当日限りの入館証を発行する'] },
          { label: '受付', cells: ['鍵が合えば誰でも通る', '「この会社のこの部署なら通す」と決めておく'] },
          { label: '本物か', cells: ['確かめようがない', '会社の印鑑（署名）で確かめる'] },
        ]}
      />
      <Callout frame={frame} icon="🪪" label="この入館証が IDトークン">
        <p>ここから、入館証に何が書いてあるのか、なぜ偽造できないのかを見ていきます。</p>
      </Callout>
    </Slide>
  )
}

/* ---------- The token itself ---------- */

const JWT_PARTS = [
  {
    tone: 'header',
    label: '① ヘッダー',
    sample: 'eyJhbGciOiJSUzI1NiIs…',
    heading: 'どう署名したか',
    body: 'alg: RS256／kid: 使った鍵の番号',
  },
  {
    tone: 'payload',
    label: '② 本文（ペイロード）',
    sample: 'eyJzdWIiOiJyZXBvOm9j…',
    heading: '誰の、何のための身分証か',
    body: 'iss・sub・aud・期限など',
  },
  {
    tone: 'signature',
    label: '③ 署名',
    sample: 'Kx9fQ2mZ7vRt…',
    heading: '①と②から計算した値',
    body: 'GitHubの秘密鍵でしか作れない',
  },
]

function JwtShapeSlide({ frame }: SlideRenderContext) {
  const tokenStyle = useEnter(frame, 10, 22)
  const cardStyles = useStagger(frame, JWT_PARTS.length, { start: 24, step: 10, distance: 18 })
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="IDトークンの形"
        heading={'JWTは「.」で区切った\n3つの部品'}
      />
      <p className="oidc-jwt-token" style={tokenStyle}>
        {JWT_PARTS.map((part, index) => (
          <span key={part.tone}>
            <span className={`oidc-jwt-seg oidc-jwt-${part.tone}`}>{part.sample}</span>
            {index < JWT_PARTS.length - 1 ? <span className="oidc-jwt-dot">.</span> : null}
          </span>
        ))}
      </p>
      <div className="oidc-jwt-parts">
        {JWT_PARTS.map((part, index) => (
          <div key={part.tone} className={`oidc-jwt-card oidc-jwt-${part.tone}`} style={cardStyles[index]}>
            <span className="oidc-jwt-label">{part.label}</span>
            <strong>{part.heading}</strong>
            <p>{part.body}</p>
          </div>
        ))}
      </div>
      <Callout frame={frame} tone="warn" icon="👀" label="①と②は暗号化されていない">
        <p>Base64URLで文字に置き換えただけ。誰でもデコードして中身を読めます。</p>
      </Callout>
    </Slide>
  )
}

function JwtPayloadSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="oidc-payload-slide">
      <SlideHeading frame={frame} kicker="②の中身（GitHub公式の例を短くしたもの）" heading="身分証の本文" />
      <div className="oidc-payload-grid">
        <Terminal
          frame={frame}
          caption="IDトークンの本文（JSON）"
          lines={[
            { body: '"iss": "https://token.actions.githubusercontent.com"' },
            { body: '"sub": "repo:octo-org/octo-repo:environment:prod"' },
            { body: '"aud": "api://AzureADTokenExchange"' },
            { body: '"repository": "octo-org/octo-repo"' },
            { body: '"ref": "refs/heads/main"' },
            { body: '"environment": "prod"' },
            { body: '"workflow": "example-workflow"' },
            { body: '"run_id": "example-run-id"' },
            { body: '"actor": "octocat"' },
            { body: '"jti": "example-id"' },
            { body: '"iat": 1632493567' },
            { body: '"nbf": 1632492967' },
            { body: '"exp": 1632493867' },
          ]}
        />
        <ComparisonTable
          frame={frame}
          columns={[{ label: '意味', accent: true }]}
          rows={[
            { label: 'iss', cells: ['発行者。GitHubのOIDCの発行元'] },
            { label: 'sub', cells: ['誰についての身分証か'] },
            { label: 'aud', cells: ['誰に見せるためか（Azure宛て）'] },
            { label: 'exp', cells: ['期限。この例は発行（iat）の5分後'] },
          ]}
        />
      </div>
    </Slide>
  )
}

function ClaimsGroupsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="本文の読み方" heading={'項目は\n5つの問いに分けて読む'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '項目' }, { label: '受け取る側の使い方', accent: true }]}
        rows={[
          { label: '誰が発行した？', cells: ['iss', '信頼している発行者か'] },
          { label: '誰について？', cells: ['sub（＋repository・ref・environment・workflow）', '許したリポジトリ・ブランチ・環境か'] },
          { label: '誰に見せる？', cells: ['aud', '自分宛てか。他のサービス宛ての流用を防ぐ'] },
          { label: 'いつまで？', cells: ['iat・nbf・exp', '期限内か。古いものは使えない'] },
          { label: 'どれ？', cells: ['jti', '1枚ずつに付く一意のID'] },
        ]}
      />
    </Slide>
  )
}

/* ---------- Signature ---------- */

function WhyNotForgedSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="ここが肝"
        heading={'誰でも読めるのに\nなぜ偽造できない？'}
        lead="中身を1文字でも書き換えると、署名と合わなくなる"
      />
      <DiagramFrame frame={frame} caption="sub を書き換えてみると">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: '書き換える', body: 'sub を他人のリポジトリに' },
            { heading: '署名と合わない', body: '署名は元の本文の値' },
            { heading: '作り直せない', body: '秘密鍵が無い' },
            { heading: '拒否', body: '検証に失敗', accent: true },
          ]}
        />
      </DiagramFrame>
      <Callout frame={frame} icon="🖋️" label="署名＝中身と発行者を同時に保証する">
        <p>「GitHubが発行した」ことと「発行後に1文字も変わっていない」ことが、同時に確かめられます。</p>
      </Callout>
    </Slide>
  )
}

function SignVerifySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="公開鍵暗号" heading={'署名する鍵と\n確かめる鍵は別'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '秘密鍵' }, { label: '公開鍵', accent: true }]}
        rows={[
          { label: '持っている', cells: ['GitHubだけ', '誰でも取れる（公開されている）'] },
          { label: 'できること', cells: ['署名を作る', '署名が正しいか確かめる'] },
          { label: 'できないこと', cells: ['—', '署名を作る'] },
          { label: '使う人', cells: ['GitHub（発行する側）', 'Entra ID・AWS・GCP（受け取る側）'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🤝" label="秘密を共有せずに信頼できる">
        <p>Azure は GitHub と何も分け合っていません。公開鍵だけで、本物かどうかを判定できます。</p>
      </Callout>
    </Slide>
  )
}

function JwksSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="oidc-code-slide">
      <SlideHeading frame={frame} kicker="公開鍵はどこに？" heading={'iss のURLから\n全部たどれる'} />
      <Terminal
        frame={frame}
        caption="実際に取ってみる（2026年12月8日）"
        lines={[
          { kind: 'comment', body: '① 発行者の設定情報（ディスカバリー）' },
          { kind: 'prompt', body: 'curl $ISS/.well-known/openid-configuration' },
          { body: '"issuer": "https://token.actions.githubusercontent.com"' },
          { body: '"jwks_uri": "$ISS/.well-known/jwks"' },
          { kind: 'comment', body: '② 公開鍵の一覧（JWKS）' },
          { kind: 'prompt', body: 'curl $ISS/.well-known/jwks' },
          { body: '{"keys": [{"kty": "RSA", "alg": "RS256", "kid": "…", "n": "…"}, …]}' },
        ]}
      />
      <Callout frame={frame} icon="🔑" label="kid で鍵を選ぶ">
        <p>ISS＝https://token.actions.githubusercontent.com。トークンのヘッダーの kid が「どの鍵で署名したか」を示し、受付はその公開鍵で検証します。</p>
      </Callout>
    </Slide>
  )
}

function VerifyChecksSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="受け取る側" heading={'受付が確かめる\n5つのこと'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '確かめること', accent: true }]}
        rows={[
          { label: '1 署名', cells: ['GitHubの公開鍵で検証できるか'] },
          { label: '2 iss', cells: ['登録した発行者（GitHub）と同じか'] },
          { label: '3 aud', cells: ['自分宛て（api://AzureADTokenExchange）か'] },
          { label: '4 期限', cells: ['nbf より後で、exp より前か'] },
          { label: '5 sub', cells: ['登録したリポジトリ・ブランチ・環境と一致するか'] },
        ]}
      />
      <Callout frame={frame} icon="🛂" label="1〜4で「本物」、5で「許した相手」">
        <p>本物のGitHubが自分宛てに今出した身分証で、しかも自分が許した実行のものだと分かります。</p>
      </Callout>
    </Slide>
  )
}

/* ---------- The flow: one fixed sequence diagram, one step lit per slide ---------- */

type Actor = 'admin' | 'github' | 'runner' | 'entra' | 'azure'

const ACTORS: { id: Actor; x: number; heading: string; body: string }[] = [
  { id: 'admin', x: 110, heading: '管理者', body: '最初に1回だけ' },
  { id: 'github', x: 345, heading: 'GitHub', body: '発行元（秘密鍵）' },
  { id: 'runner', x: 585, heading: 'ワークフロー', body: 'ランナー' },
  { id: 'entra', x: 825, heading: 'Entra ID', body: '受付' },
  { id: 'azure', x: 1060, heading: 'Azure', body: 'デプロイ先' },
]

const ACTOR_X = Object.fromEntries(ACTORS.map((a) => [a.id, a.x])) as Record<Actor, number>

const MESSAGES: { step: number; from: Actor; to: Actor; y: number; label: string }[] = [
  { step: 1, from: 'admin', to: 'entra', y: 120, label: '① 信じる条件を登録（パスワードは作らない）' },
  { step: 2, from: 'runner', to: 'github', y: 165, label: '② 身分証をください' },
  { step: 3, from: 'github', to: 'runner', y: 210, label: '③ IDトークン（署名つき）' },
  { step: 4, from: 'runner', to: 'entra', y: 255, label: '④ IDトークンを提示' },
  { step: 5, from: 'entra', to: 'github', y: 300, label: '⑤ 公開鍵を取得して検証' },
  { step: 6, from: 'entra', to: 'runner', y: 345, label: '⑥ アクセストークン' },
  { step: 6, from: 'runner', to: 'azure', y: 385, label: 'デプロイ' },
]

const FLOW: { kicker: string; heading: string; rows: { label: string; cells: string[] }[] }[] = [
  {
    kicker: '流れを追う',
    heading: '登場するのは5人',
    rows: [
      { label: 'この図の見方', cells: ['上から下へ時間が進む。次から1ステップずつ光らせる'] },
      { label: '大事な区別', cells: ['身分証を出すのは GitHub、通すか決めるのは Entra ID'] },
    ],
  },
  {
    kicker: '① 先に信頼を登録する',
    heading: '「どの身分証なら信じるか」\nだけを登録',
    rows: [
      { label: '登録先', cells: ['アプリ登録 または マネージドID の「フェデレーション資格情報」'] },
      { label: '中身', cells: ['発行者・subject（リポジトリとブランチ）・audience の3つ'] },
    ],
  },
  {
    kicker: '② 身分証を頼む',
    heading: 'id-token: write がある\nジョブだけ頼める',
    rows: [
      { label: '渡されるもの', cells: ['頼み先のURLと、頼むための一時的な鍵（環境変数）'] },
      { label: '誰がやる', cells: ['azure/login が、宛先を Azure にして自動で頼む'] },
    ],
  },
  {
    kicker: '③ 発行する',
    heading: 'GitHubが本文を書き\n秘密鍵で署名する',
    rows: [
      { label: '本文', cells: ['このジョブのリポジトリ・ブランチ・ワークフロー・実行番号など'] },
      { label: '寿命', cells: ['ジョブごとに毎回新しく作る。数分で期限切れ'] },
    ],
  },
  {
    kicker: '④ 提示する',
    heading: 'パスワードの代わりに\n身分証を出す',
    rows: [
      { label: '送るもの', cells: ['クライアントIDとIDトークン（クライアントアサーション）'] },
      { label: '送らないもの', cells: ['シークレット。そもそも存在しない'] },
    ],
  },
  {
    kicker: '⑤ 確かめる',
    heading: '公開鍵で署名を検証し\n条件と照合する',
    rows: [
      { label: '公開鍵', cells: ['iss のURLからたどって取得（JWKS）'] },
      { label: '照合', cells: ['iss・aud・期限・sub。1つでも違えば拒否'] },
    ],
  },
  {
    kicker: '⑥ 操作する',
    heading: '短時間のアクセストークンで\nデプロイする',
    rows: [
      { label: '寿命', cells: ['Entra ID が発行し、1時間ほどで切れる'] },
      { label: '残るもの', cells: ['なし。保管しっぱなしの秘密は最初から最後まで無い'] },
    ],
  },
]

function msgState(step: number, msgStep: number) {
  if (step === 0 || msgStep > step) return 'is-hidden'
  return msgStep === step ? 'is-on' : 'is-done'
}

function SequenceDiagram({ frame, step }: { frame: number; step: number }) {
  const style = useEnter(frame, 10, 20)
  const active = new Set<Actor>(
    MESSAGES.filter((m) => m.step === step).flatMap((m) => [m.from, m.to]),
  )
  const actorState = (id: Actor) => (step === 0 ? 'is-plain' : active.has(id) ? 'is-on' : 'is-off')

  return (
    <svg className="oidc-seq" viewBox="0 0 1170 400" style={style} role="img" aria-label={FLOW[step].heading}>
      <defs>
        <marker id="oidc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="oidc-seq-head" />
        </marker>
      </defs>
      {ACTORS.map((actor) => (
        <g key={actor.id} className={`oidc-seq-actor ${actorState(actor.id)}`}>
          <line x1={actor.x} y1={86} x2={actor.x} y2={398} className="oidc-seq-life" />
          <rect x={actor.x - 105} y={4} width={210} height={82} rx={14} />
          <text x={actor.x} y={40} textAnchor="middle" className="oidc-seq-heading">
            {actor.heading}
          </text>
          <text x={actor.x} y={68} textAnchor="middle" className="oidc-seq-body">
            {actor.body}
          </text>
        </g>
      ))}
      {MESSAGES.map((m) => {
        const x1 = ACTOR_X[m.from]
        const x2 = ACTOR_X[m.to]
        const dir = x2 > x1 ? 1 : -1
        return (
          <g key={`${m.step}-${m.from}-${m.to}`} className={`oidc-seq-msg ${msgState(step, m.step)}`}>
            <line x1={x1 + dir * 6} y1={m.y} x2={x2 - dir * 8} y2={m.y} markerEnd="url(#oidc-arrow)" />
            <text x={(x1 + x2) / 2} y={m.y - 12} textAnchor="middle">
              {m.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function FlowSlide({ frame, step }: SlideRenderContext & { step: number }) {
  const current = FLOW[step]
  return (
    <Slide className="oidc-flow-slide">
      <SlideHeading frame={frame} kicker={current.kicker} heading={current.heading} />
      <SequenceDiagram frame={frame} step={step} />
      <ComparisonTable frame={frame} columns={[{ label: 'ポイント', accent: true }]} rows={current.rows} />
    </Slide>
  )
}

/* ---------- Putting it together ---------- */

function TwoTokensSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="混ぜやすい所" heading={'出てきたトークンは\n2種類'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'IDトークン' }, { label: 'アクセストークン', accent: true }]}
        rows={[
          { label: '表すもの', cells: ['誰か（身元）', '何をしてよいか（権限）'] },
          { label: '発行する', cells: ['GitHub', 'Entra ID'] },
          { label: '見せる相手', cells: ['Entra ID', 'Azure のリソース'] },
          { label: '寿命', cells: ['数分', '1時間ほど'] },
          { label: '規格', cells: ['OpenID Connect', 'OAuth 2.0'] },
        ]}
      />
      <Callout frame={frame} icon="🧩" label="OIDC は OAuth 2.0 の上に「誰か」を足したもの">
        <p>人ではなくプログラムの身元を外部の発行者に任せるこの形を、Microsoft はワークロード ID フェデレーションと呼びます。</p>
      </Callout>
    </Slide>
  )
}

function WorkflowYamlSlide({ frame }: SlideRenderContext) {
  return (
    <Slide className="oidc-code-slide">
      <SlideHeading frame={frame} kicker="実際の書き方" heading={'ワークフローに\n書くのはこれだけ'} />
      <div className="oidc-code-grid">
      <Terminal
      frame={frame}
      caption=".github/workflows/deploy.yml"
      lines={[
        { body: 'permissions:' },
        { body: '  id-token: write   # 身分証を頼める' },
        { body: 'jobs:' },
        { body: '  deploy:' },
        { body: '    environment: production' },
        { body: '    steps:' },
        { body: '      - uses: azure/login@v3' },
        { body: '        with:' },
        { body: '          client-id: ${{ vars.AZURE_CLIENT_ID }}' },
        { body: '          tenant-id: ${{ vars.AZURE_TENANT_ID }}' },
        { body: '          subscription-id: ${{ vars.AZURE_SUBSCRIPTION_ID }}' },
      ]}
      />
      <Callout frame={frame} tone="good" icon="✅" label="シークレットが無い">
        <p>3つのIDは秘密ではない。漏れてもログインできない。</p>
      </Callout>
      </div>
    </Slide>
  )
}

function SubPitfallsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="落とし穴"
        heading={'守るものは\n「subの条件」に移る'}
        lead="パスワードの管理が、信じる条件の管理に変わる"
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '通る実行（repo:org/app: の後ろ）', accent: true }]}
        rows={[
          { label: 'environment:production', cells: ['production 環境のジョブだけ'] },
          { label: 'ref:refs/heads/main', cells: ['main ブランチの実行だけ'] },
          { label: 'pull_request', cells: ['PRの実行。誰が出したPRかで危険度が変わる'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🆕" label="2026年7月15日以降に作ったリポジトリは sub の形が違う">
        <p>repo:org@123456/app@456789:… のように番号のIDが入ります。古い例を写すと一致しません。</p>
      </Callout>
    </Slide>
  )
}

function SummarySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="まとめ" heading={'合言葉をやめて\n発行者を信じる'} />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '仕組み', heading: 'IDトークンは誰でも読めるが、書き換えられない', body: '秘密鍵の署名を、公開鍵で確かめる', accent: true },
          { label: '今日 1', heading: 'Secrets に AZURE_CLIENT_SECRET・AZURE_CREDENTIALS が残っていないか', body: '残っていればフェデレーション資格情報に切り替える' },
          { label: '今日 2', heading: '登録した subject は必要な範囲だけか', body: 'main ブランチや production 環境に絞る' },
          { label: '今日 3', heading: 'id-token: write は必要なジョブだけか', body: 'ワークフロー全体ではなくジョブ単位で付ける' },
        ]}
      />
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Sources" heading="出典" lead="2026年12月8日時点" />
      <Callout frame={frame} icon="📘" label="公式情報と標準規格">
        <ul className="oidc-sources">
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
