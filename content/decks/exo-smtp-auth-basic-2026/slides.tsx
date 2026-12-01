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
      lead="SMTP AUTHの基本認証が、12月末に既定で無効になる"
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
    <Slide center>
      <SlideHeading
        frame={frame}
        kicker="視聴者からのリクエスト"
        heading={'OAuth非対応のアプリ、\nどうすればいい？'}
        lead="同じところで止まっている人は多いはず"
      />
      <Callout frame={frame} icon="✉️" label="いただいた悩み（要旨）">
        <ul>
          <li>クラウドのアプリにOAuth2非対応のものがある</li>
          <li>有償プラグインはクレジットカード払いが認められない</li>
          <li>無償プラグインへの切り替えが必要になった</li>
          <li>受信コネクタでSMTPリレーを設定する手間がかかる</li>
        </ul>
      </Callout>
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
          { label: '2025年6月', heading: '2026年3月に拒否開始・4月30日に100%へ延期', body: 'エラーは 550 5.7.30。例外なしと明記' },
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
          { label: '落とし穴', cells: ['ObjectIdはエンタープライズアプリ側', 'RBAC for Applicationsで送信元を絞る', 'SPF・DKIMを自社ドメインに設定'] },
        ]}
      />
      <Callout frame={frame} icon="🔑" label="OAuthの前提">
        <p>Entraにアプリを登録し、Exchange Onlineにサービスプリンシパルを登録して、メールボックスへの権限を付けます。</p>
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
        columns={[{ label: 'HVE' }, { label: 'Direct Send' }, { label: 'コネクタ経由のリレー' }]}
        rows={[
          { label: '宛先', cells: ['社内だけ', '社内だけ', '社外にも送れる'] },
          { label: '費用', cells: ['$42／100万受信者', '無料', '無料（ライセンス不要）'] },
          { label: '条件', cells: ['基本認証は2028年9月まで', 'Reject Direct Sendで止まる', '固定IPか証明書。他社ホストは不可'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="Azure Communication Services は新しく選ばない">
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
    <Slide className="smtp-flow-slide">
      <SlideHeading frame={frame} kicker="リクエストのケース" heading="SaaS・社外宛てなら Q4" />
      <DecisionFlow frame={frame} active={3} steps={DECISION_STEPS} />
      <Callout frame={frame} tone="warn" icon="☁️" label="受信コネクタでのリレーは、SaaSからは対象外">
        <p>Microsoftのガイドに「他社がホストするサービスからは送れない」と明記。</p>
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
