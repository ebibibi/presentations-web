/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  Callout,
  ComparisonTable,
  DiagramFrame,
  FlowDiagram,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Terminal,
} from '../../../src/slide-kit'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <TakahashiSlide {...props} heading={'M365の管理\nまだボタンを\n押してる？'} /> },
  { id: 'tk-api', render: (props) => <TakahashiSlide {...props} heading={'ボタンの裏は\nAPI'} /> },
  { id: 'tk-ai', render: (props) => <TakahashiSlide {...props} heading={'AIも\n同じAPIを\n呼べる'} /> },
  { id: 'tk-bound', render: (props) => <TakahashiSlide {...props} heading={'どこまでやるかは\n権限で決まる'} /> },
  { id: 'tk-trap', render: (props) => <TakahashiSlide {...props} heading={'Mail.Read だけ\n頼んだら\n97個付いた'} /> },
  { id: 'tk-answer', render: (props) => <TakahashiSlide {...props} heading={'減らすなら\nアプリを\n分ける'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\nしくみを解説'} /> },
  { id: 'portal-api', render: (props) => <PortalApiSlide {...props} /> },
  { id: 'user-ops', render: (props) => <UserOpsSlide {...props} /> },
  { id: 'not-azure', render: (props) => <NotAzureSlide {...props} /> },
  { id: 'app-registration', render: (props) => <AppRegistrationSlide {...props} /> },
  { id: 'two-modes', render: (props) => <TwoModesSlide {...props} /> },
  { id: 'three-keys', render: (props) => <ThreeKeysSlide {...props} /> },
  { id: 'step-1', render: (props) => <Step1Slide {...props} /> },
  { id: 'step-2', render: (props) => <Step2Slide {...props} /> },
  { id: 'step-3', render: (props) => <Step3Slide {...props} /> },
  { id: 'step-4', render: (props) => <Step4Slide {...props} /> },
  { id: 'step-5', render: (props) => <Step5Slide {...props} /> },
  { id: 'step-6', render: (props) => <Step6Slide {...props} /> },
  { id: 'step-7', render: (props) => <Step7Slide {...props} /> },
  { id: 'trap-demo', render: (props) => <TrapDemoSlide {...props} /> },
  { id: 'trap-why', render: (props) => <TrapWhySlide {...props} /> },
  { id: 'trap-fix', render: (props) => <TrapFixSlide {...props} /> },
  { id: 'controls', render: (props) => <ControlsSlide {...props} /> },
  { id: 'pim-limits', render: (props) => <PimLimitsSlide {...props} /> },
  { id: 'human-part', render: (props) => <HumanPartSlide {...props} /> },
  { id: 'today', render: (props) => <TodaySlide {...props} /> },
]

function PortalApiSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="大前提" heading={'ポータルは\nAPIを呼ぶ画面'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '🖱️ ポータル' }, { label: '🤖 AI・スクリプト', accent: true }]}
        rows={[
          { label: '人がやること', cells: ['画面でボタンを押す', '日本語で頼む'] },
          { label: '裏で起きること', cells: ['画面が API を呼ぶ', 'AI が API を呼ぶ'] },
          { label: '得意なこと', cells: ['初めての設定を眺める', '同じ手順を何度でも'] },
        ]}
      />
      <Callout frame={frame} icon="🌐" label="M365 の主な入口は Microsoft Graph">
        <p>Entra ID・Intune・Defender・SharePoint・Teams・メール。Exchange や Teams の管理には、専用の PowerShell を使うものもある。</p>
      </Callout>
    </Slide>
  )
}

function UserOpsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="管理者の設定だけではない" heading="普段の仕事も同じ入口" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '呼ぶ API' }, { label: '要る権限（委任）', accent: true }]}
        rows={[
          { label: 'メールを読む', cells: ['GET /me/messages', 'Mail.Read'] },
          { label: '下書きを作る', cells: ['POST /me/messages', 'Mail.ReadWrite'] },
          { label: 'メールを送る', cells: ['POST /me/sendMail', 'Mail.Send'] },
          { label: 'チャットを送る', cells: ['POST /chats/{id}/messages', 'ChatMessage.Send'] },
          { label: '予定を入れる', cells: ['POST /me/events', 'Calendars.ReadWrite'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🎛️" label="読む・下書き・送信は、別々の権限">
        <p>「読むだけ」「下書きまで」「送信まで」を、渡す権限で選べる。</p>
      </Callout>
    </Slide>
  )
}

function NotAzureSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="混同しやすい所" heading={'M365 と Azure は\n入口が別'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Microsoft 365（今日の話）', accent: true }, { label: 'Azure' }]}
        rows={[
          { label: '触るもの', cells: ['ユーザー・端末・メール・Teams', 'VM・ネットワーク・ストレージ'] },
          { label: 'API', cells: ['Microsoft Graph', 'Azure Resource Manager'] },
          { label: '権限', cells: ['Graph の権限と Entra のロール', 'Azure RBAC のロール'] },
        ]}
      />
      <Callout frame={frame} icon="🪪" label="共通なのは Entra ID でトークンを取る所まで">
        <p>Graph の権限を付けても、Azure の VM は操作できない。</p>
      </Callout>
    </Slide>
  )
}

function AppRegistrationSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="API を呼ぶ準備" heading="アプリ登録は身分証" lead="誰が、どの権限で呼んでいるかを証明する" />
      <DiagramFrame frame={frame} caption="最初に1回だけ準備する">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: '① 登録', body: 'Entra ID で作る' },
            { heading: '② 権限', body: '使う分を選ぶ', accent: true },
            { heading: '③ 同意', body: '管理者が同意' },
            { heading: '④ トークン', body: 'API を呼ぶ' },
          ]}
        />
      </DiagramFrame>
      <Callout frame={frame} icon="📘" label="アプリ登録の画面と手順">
        <p>
          <a href="/decks/m365-app-registration-guide">アプリ登録の入門スライド</a>で詳しく説明しています。
        </p>
      </Callout>
    </Slide>
  )
}

function TwoModesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="権限の2つの型" heading={'本人の代わりか\nアプリ自身か'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '👤 委任' }, { label: '⚙️ アプリケーション' }]}
        rows={[
          { label: '誰として動く', cells: ['サインインした本人', 'アプリ自身（人はいない）'] },
          { label: '届く範囲', cells: ['本人の権限の範囲まで', '原則、テナント全体'] },
          { label: 'Mail.Read なら', cells: ['本人が読めるメール', '全員のメールボックス'] },
          { label: '向いている用途', cells: ['人が頼む作業', '無人の監視・定期レポート'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="同じ名前でも、届く範囲がまるで違う">
        <p>アプリケーションの Mail.Read は、Exchange 側で対象のメールボックスを絞って使う。</p>
      </Callout>
    </Slide>
  )
}

function ThreeKeysSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="私の検証環境（2026年12月22日）" heading="AI に渡す鍵は3本" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '型' }, { label: '持っている権限', accent: true }]}
        rows={[
          { label: '👀 A 見る鍵', cells: ['アプリケーション（証明書）', '読み取り31個。書き込みは0'] },
          { label: '✍️ B 変える鍵', cells: ['委任（本人）', '97個。うち書き込み系が51個'] },
          { label: '📩 C メールの鍵', cells: ['委任（本人）・別アプリ', 'メールは読み取りだけ。書き込みは0'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🔑" label="B の書き込みは、本人のロールでも止まる">
        <p>テナントの管理設定を変えられるのは、本人が管理者へ昇格している間だけ。</p>
      </Callout>
    </Slide>
  )
}

type Spot = 'human' | 'ai' | 'read' | 'write' | 'graph' | 'tenant'

const SPOTS: { id: Spot; column: number; row: string; heading: string; body: string }[] = [
  { id: 'human', column: 1, row: '1 / span 2', heading: '👤 人', body: '頼む・昇格' },
  { id: 'ai', column: 2, row: '1 / span 2', heading: '🤖 AI', body: '調べて実行' },
  { id: 'read', column: 3, row: '1', heading: '👀 鍵A', body: '読むだけ' },
  { id: 'write', column: 3, row: '2', heading: '✍️ 鍵B', body: '本人の代理' },
  { id: 'graph', column: 4, row: '1 / span 2', heading: '🌐 Graph', body: '権限を見る' },
  { id: 'tenant', column: 5, row: '1 / span 2', heading: '🏢 M365', body: '設定の本体' },
]

/**
 * The same map on every step: positions and sizes never change, so the only
 * thing that moves between slides is the highlight. No entrance motion either,
 * or each step would look like a new diagram.
 */
function RequestMap({ now, done }: { now: Spot[]; done: Spot[] }) {
  return (
    <figure className="sk-diagram" style={{ flex: '0 0 520px', marginBottom: 24 }}>
      <div
        style={{
          display: 'grid',
          flex: '1 1 auto',
          gap: '28px 22px',
          gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
          gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
        }}
      >
        {SPOTS.map((spot) => {
          const active = now.includes(spot.id)
          const opacity = active ? 1 : done.includes(spot.id) ? 0.7 : 0.35
          return (
            <div
              key={spot.id}
              className={active ? 'sk-flow-node sk-flow-on' : 'sk-flow-node'}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gridColumn: spot.column,
                gridRow: spot.row,
                justifyContent: 'center',
                opacity,
              }}
            >
              <strong>{spot.heading}</strong>
              <p style={{ fontSize: 24, whiteSpace: 'nowrap' }}>{spot.body}</p>
            </div>
          )
        })}
      </div>
    </figure>
  )
}

function Step1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="1件の依頼を追う 1/7" heading="日本語で頼む" />
      <RequestMap now={['human', 'ai']} done={[]} />
      <Callout frame={frame} icon="💬" label="「新しい PC に BitLocker を配って」">
        <p>AI は手順書と公式ドキュメントを読み、呼ぶ API を決める。</p>
      </Callout>
    </Slide>
  )
}

function Step2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="1件の依頼を追う 2/7" heading="まず今の設定を読む" />
      <RequestMap now={['ai', 'read', 'graph', 'tenant']} done={['human']} />
      <Callout frame={frame} icon="👀" label="使うのは、書き込み権限のない鍵A">
        <p>似たポリシーが既に無いか、割り当てがぶつからないかを確かめる。</p>
      </Callout>
    </Slide>
  )
}

function Step3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="1件の依頼を追う 3/7" heading="書けないので止まる" />
      <RequestMap now={['ai', 'write', 'graph']} done={['human', 'read', 'tenant']} />
      <Callout frame={frame} tone="warn" icon="🛑" label="鍵B に書き込み権限があっても、まだ通らない">
        <p>委任は本人の権限まで。普段の本人は「見るだけ」の管理者なので、AI も変えられない。</p>
      </Callout>
    </Slide>
  )
}

function Step4Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="1件の依頼を追う 4/7" heading="人が昇格する" />
      <RequestMap now={['human']} done={['ai', 'read', 'write', 'graph', 'tenant']} />
      <Callout frame={frame} icon="🔐" label="PIM で最大2時間だけ管理者になる">
        <p>理由を書き、パスキーでもう一度本人確認をする。この一手は AI には渡していない。</p>
      </Callout>
    </Slide>
  )
}

function Step5Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="1件の依頼を追う 5/7" heading="AI が設定を変える" />
      <RequestMap now={['ai', 'write', 'graph', 'tenant']} done={['human', 'read']} />
      <Callout frame={frame} icon="✍️" label="トークンを取り直してから書く">
        <p>昇格の前に発行されたトークンには、新しいロールが入っていない。</p>
      </Callout>
    </Slide>
  )
}

function Step6Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="1件の依頼を追う 6/7" heading="読み戻して確かめる" />
      <RequestMap now={['ai', 'read', 'graph', 'tenant']} done={['human', 'write']} />
      <Callout frame={frame} tone="good" icon="🔁" label="「成功しました」で終わらせない">
        <p>作ったポリシーと割り当てを取得し直し、値が意図どおりかを見る。</p>
      </Callout>
    </Slide>
  )
}

function Step7Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="1件の依頼を追う 7/7" heading="記録して報告する" />
      <RequestMap now={['human', 'ai']} done={['read', 'write', 'graph', 'tenant']} />
      <Callout frame={frame} icon="📝" label="変更前・変更内容・戻し方を残す">
        <p>人がやったのは、頼む・昇格する・結果を見る、の3つだけ。</p>
      </Callout>
    </Slide>
  )
}

function TrapDemoSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="実演：権限を数える" heading={'1個頼んで\n97個'} />
      <Terminal
        frame={frame}
        caption="PowerShell"
        delay={18}
        stagger
        lines={[
          { kind: 'comment', body: 'メールの読み取りだけを頼む' },
          { kind: 'prompt', body: 'Connect-MgGraph -Scopes "Mail.Read"' },
          { kind: 'comment', body: '実際に付いた権限を数える' },
          { kind: 'prompt', body: '(Get-MgContext).Scopes.Count' },
          { kind: 'output', body: '97' },
          { kind: 'comment', body: 'そのうち書き込み系を数える' },
          { kind: 'prompt', body: '@((Get-MgContext).Scopes -match "Write|FullControl").Count' },
          { kind: 'output', body: '51' },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="😱" label="メールを読むだけのつもりが、書き込み系も51個">
        <p>数は環境ごとに違う。これまで同意してきた分だけ増える。</p>
      </Callout>
    </Slide>
  )
}

function TrapWhySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="不具合ではなく仕様" heading={'同意は\nアプリに積もる'} />
      <DiagramFrame frame={frame} caption="同じアプリを使い回した場合">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: '先月', body: 'Intune の変更に同意' },
            { heading: '先週', body: 'SharePoint にも同意' },
            { heading: '今日', body: 'Mail.Read だけ頼む' },
            { heading: 'トークン', body: '3つとも入っている', accent: true },
          ]}
        />
      </DiagramFrame>
      <Callout frame={frame} icon="📖" label="Microsoft の文書にも書いてある">
        <p>そのリソースで以前に同意した権限は、今回何を頼んだかに関係なく、すべて返る。</p>
      </Callout>
    </Slide>
  )
}

function TrapFixSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="対策" heading={'用途ごとに\nアプリを分ける'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '共用アプリ' }, { label: 'メール専用アプリ', accent: true }]}
        rows={[
          { label: '頼んだ権限', cells: ['Mail.Read', 'Mail.Read'] },
          { label: '付いた権限', cells: ['97個', '4個'] },
          { label: '書き込み系', cells: ['51個', '0個'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="✂️" label="頼み方を変えても減らない。アプリを変えると減る">
        <p>専用アプリの残り3個は、サインインに使う基本の権限。確認はトークンの scp を見る。</p>
      </Callout>
    </Slide>
  )
}

function ControlsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="AI にどこまでやらせるか" heading="決めるのは人" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '決められること', accent: true }]}
        rows={[
          { label: '権限', cells: ['どのデータを、読むだけか、書くまでか'] },
          { label: 'アプリを分ける', cells: ['1本の鍵でできることを小さくする'] },
          { label: '委任かアプリか', cells: ['本人の範囲までか、テナント全体か'] },
          { label: 'PIM', cells: ['管理者の力を、人が許した時間だけ'] },
          { label: '条件付きアクセス', cells: ['どこから、どの方法でサインインできるか'] },
          { label: '取り消し', cells: ['同意を消せば、新しいトークンに入らなくなる'] },
        ]}
      />
      <Callout frame={frame} icon="⏱️" label="発行済みのトークンは、すぐには止まらない">
        <p>普通は1時間前後で切れる。長く有効なトークンもある。</p>
      </Callout>
    </Slide>
  )
}

function PimLimitsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="思い込みやすい所" heading={'PIM が守るのは\n管理設定'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'PIM の昇格' }, { label: '守り方', accent: true }]}
        rows={[
          { label: '条件付きアクセス', cells: ['要る', 'PIM で止まる'] },
          { label: 'Intune の設定', cells: ['要る', 'PIM で止まる'] },
          { label: '自分のメール', cells: ['要らない', 'アプリを分けて権限を絞る'] },
          { label: '自分のファイル', cells: ['要らない', 'アプリを分けて権限を絞る'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="📁" label="自分のデータには、昇格なしで手が届く">
        <p>管理者の力は PIM で、自分のデータはアプリの権限で守る。</p>
      </Callout>
    </Slide>
  )
}

function HumanPartSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="全部は任せない" heading="人に残る仕事" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '中身', accent: true }]}
        rows={[
          { label: 'わざと残す', cells: ['管理者への昇格、権限への同意'] },
          { label: '取り消せない', cells: ['社外へのメール送信。AI は下書きまで'] },
          { label: 'API が無い', cells: ['ポータルでしか変えられない設定が一部ある'] },
          { label: '決める', cells: ['何を変えるか。どの権限を渡すか'] },
        ]}
      />
      <Callout frame={frame} icon="🧭" label="ボタンを押す仕事から、権限を設計する仕事へ">
        <p>操作は任せられる。どこまで任せるかは、人が決める。</p>
      </Callout>
    </Slide>
  )
}

function TodaySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="今日やること" heading={'まず自分の\n権限を数える'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'やること', accent: true }]}
        rows={[
          { label: '① 数える', cells: ['Get-MgContext で、今ある権限を見る'] },
          { label: '② 分ける', cells: ['AI 用のアプリ登録を、用途ごとに作る'] },
          { label: '③ 読むだけで始める', cells: ['最初は書き込み権限を付けない'] },
          { label: '④ 昇格を挟む', cells: ['管理者ロールは PIM で必要なときだけ'] },
          { label: '⑤ 読み戻す', cells: ['変えたあとに、取得し直して確かめる'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🧪" label="最初は検証用のテナントで">
        <p>会社の環境では、管理者と相談してから。</p>
      </Callout>
    </Slide>
  )
}
