/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import {
  AnswerSlide,
  Callout,
  CodeSlide,
  ComparisonTable,
  Quote,
  SectionDivider,
  Slide,
  SlideHeading,
  TakahashiSlide,
  Timeline,
  useStagger,
} from '../../../src/slide-kit'
import './styles.css'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <OpeningSlide {...props} /> },
  { id: 'answer', render: (props) => <AnswerOpeningSlide {...props} /> },
  { id: 'confession', render: (props) => <ConfessionSlide {...props} /> },
  { id: 'lanes-1', render: (props) => <LaneStepSlide {...props} active={0} /> },
  { id: 'lanes-2', render: (props) => <LaneStepSlide {...props} active={1} /> },
  { id: 'lanes-3', render: (props) => <LaneStepSlide {...props} active={2} /> },
  { id: 'lanes-4', render: (props) => <LaneStepSlide {...props} active={3} /> },
  { id: 'check-version', render: (props) => <CheckVersionSlide {...props} /> },
  { id: 'versions', render: (props) => <VersionsSlide {...props} /> },
  { id: 'no-msi', render: (props) => <NoMsiSlide {...props} /> },
  { id: 'lab-intro', render: (props) => <LabIntroSlide {...props} /> },
  { id: 'upgrade-1', render: (props) => <UpgradeStepSlide {...props} active={0} /> },
  { id: 'upgrade-2', render: (props) => <UpgradeStepSlide {...props} active={1} /> },
  { id: 'upgrade-3', render: (props) => <UpgradeStepSlide {...props} active={2} /> },
  { id: 'upgrade-4', render: (props) => <UpgradeStepSlide {...props} active={3} /> },
  { id: 'upgrade-output', render: (props) => <UpgradeOutputSlide {...props} /> },
  { id: 'reinstall-1', render: (props) => <ReinstallStepSlide {...props} active={0} /> },
  { id: 'reinstall-2', render: (props) => <ReinstallStepSlide {...props} active={1} /> },
  { id: 'reinstall-3', render: (props) => <ReinstallStepSlide {...props} active={2} /> },
  { id: 'server', render: (props) => <ServerSlide {...props} /> },
  { id: 'msix-limits', render: (props) => <MsixLimitsSlide {...props} /> },
  { id: 'pshome', render: (props) => <PsHomeSlide {...props} /> },
  { id: 'microsoft-update', render: (props) => <MicrosoftUpdateSlide {...props} /> },
  { id: 'pitfalls', render: (props) => <PitfallsSlide {...props} /> },
  { id: 'checklist', render: (props) => <ChecklistSlide {...props} /> },
  { id: 'sources', render: (props) => <SourcesSlide {...props} /> },
]

const SOURCES = [
  {
    label: 'Microsoft Learn：Windows に PowerShell 7 をインストールする',
    url: 'https://learn.microsoft.com/ja-jp/powershell/scripting/install/install-powershell-on-windows',
  },
  {
    label: 'Microsoft Learn：PowerShell のサポート ライフサイクル',
    url: 'https://learn.microsoft.com/ja-jp/powershell/scripting/install/powershell-support-lifecycle',
  },
  {
    label: 'GitHub：PowerShell のリリース一覧（7.7.0・7.6.10）',
    url: 'https://github.com/PowerShell/PowerShell/releases',
  },
  {
    label: 'Microsoft Learn：PowerShell 用 Microsoft Update に関する FAQ',
    url: 'https://learn.microsoft.com/ja-jp/powershell/scripting/install/microsoft-update-faq',
  },
  {
    label: 'Microsoft Learn：about_Update_Notifications',
    url: 'https://learn.microsoft.com/ja-jp/powershell/module/microsoft.powershell.core/about/about_update_notifications',
  },
  {
    label: 'Microsoft Learn：Windows PowerShell 5.1 から PowerShell 7 への移行',
    url: 'https://learn.microsoft.com/ja-jp/powershell/scripting/whats-new/migrating-from-windows-powershell-51-to-powershell-7',
  },
  {
    label: 'Ebi Study：PowerShell 7を最新版にアップデートする方法',
    url: 'https://ebistudy.net/articles/powershell-7-update/',
  },
]

type StepState = 'is-done' | 'is-active' | 'is-future'

function stepState(index: number, active: number): StepState {
  if (index < active) return 'is-done'
  return index === active ? 'is-active' : 'is-future'
}

/* ------------------------------------------------------------------ */
/* Flow 1: Windows PowerShell 5.1 and PowerShell 7 side by side.       */
/* The two lanes are drawn on every slide; one box lights per slide.  */
/* ------------------------------------------------------------------ */

const LANE_NODES = [
  {
    lane: 'left',
    label: '最初から入っている',
    heading: 'Windows PowerShell 5.1',
    body: 'powershell.exe\nC:\\Windows\\System32\\\nWindowsPowerShell\\v1.0',
  },
  {
    lane: 'right',
    label: '自分で入れる',
    heading: 'PowerShell 7',
    body: 'pwsh.exe\nC:\\Program Files\\PowerShell\\7',
  },
  {
    lane: 'left',
    label: 'いつものウィンドウを開き直す',
    heading: 'PSVersion → 5.1',
    body: '何を入れても、ここは 5.1 のまま',
  },
  {
    lane: 'right',
    label: '7 のほうを起動する',
    heading: 'PSVersion → 7.x.x',
    body: 'スタートメニュー／ターミナルの既定／pwsh.exe',
  },
]

const LANE_HEADINGS = [
  { kicker: '5.1 と 7 の関係 1／4', heading: '最初から入っているのは 5.1' },
  { kicker: '5.1 と 7 の関係 2／4', heading: '7 は「横に」並べて入る' },
  { kicker: '5.1 と 7 の関係 3／4', heading: 'いつもの窓は 5.1 のまま' },
  { kicker: '5.1 と 7 の関係 4／4', heading: '7 を起動して、初めて 7' },
]

function LaneDiagram({ frame, active }: { frame: number; active: number }) {
  const styles = useStagger(frame, LANE_NODES.length, { start: 14, step: 6, distance: 12 })
  return (
    <div className="ps7-lanes">
      <div className="ps7-lane-title">Windows に最初からある</div>
      <div className="ps7-lane-title">あとから自分で入れる</div>
      {LANE_NODES.map((node, index) => (
        <div key={node.heading} className={`ps7-lane-cell ps7-lane-${node.lane}`} style={styles[index]}>
          <div className={`ps7-lane-node ${stepState(index, active)}`}>
            <span className="ps7-node-label">{node.label}</span>
            <strong>{node.heading}</strong>
            <p>{node.body}</p>
          </div>
        </div>
      ))}
      <div className={`ps7-lane-wall ${active >= 1 ? 'is-shown' : ''}`} aria-hidden="true">
        置き換わらない
      </div>
    </div>
  )
}

function LaneStepSlide({ frame, active }: SlideRenderContext & { active: number }) {
  const copy = LANE_HEADINGS[active]
  return (
    <Slide className="ps7-flow-slide">
      <SlideHeading frame={frame} kicker={copy.kicker} heading={copy.heading} />
      <LaneDiagram frame={frame} active={active} />
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
/* Flows 2 and 3: a command on the left, what came back on the right.  */
/* ------------------------------------------------------------------ */

type StepRow = {
  step: string
  heading: string
  body: string
  label: string
  note: string
  tone?: 'stop'
}

function StepRows({ frame, active, rows }: { frame: number; active: number; rows: StepRow[] }) {
  const styles = useStagger(frame, rows.length, { start: 14, step: 6, distance: 12 })
  return (
    <div className="ps7-rows">
      {rows.map((row, index) => (
        <div
          key={row.step}
          className={`ps7-row ${stepState(index, active)} ${row.tone === 'stop' ? 'is-stop' : ''}`}
          style={styles[index]}
        >
          <div className="ps7-row-action">
            <span className="ps7-row-step">{row.step}</span>
            <div>
              <strong>{row.heading}</strong>
              <p>{row.body}</p>
            </div>
          </div>
          <span className="ps7-row-arrow" aria-hidden="true">
            →
          </span>
          <div className="ps7-row-result">
            <strong>{row.label}</strong>
            <p>{row.note}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

const UPGRADE_ROWS: StepRow[] = [
  {
    step: '1',
    heading: 'MSI で 7.6.10 を入れる',
    body: 'winget が GitHub から MSI を取得',
    label: '$PSHOME = Program Files\\PowerShell\\7',
    note: 'MSI で入った状態',
  },
  {
    step: '2',
    heading: 'winget upgrade（一覧）',
    body: '更新できるものを表示',
    label: '7.6.10.0 → 7.7.0.0',
    note: '一覧には 7.7 が出る',
  },
  {
    step: '3',
    heading: 'winget upgrade --id Microsoft.PowerShell',
    body: '一覧に出たので、上げてみる',
    label: 'install technology is different',
    note: '止まる（終了コード 0x8A15008E）',
    tone: 'stop',
  },
  {
    step: '4',
    heading: 'もう一度確かめる',
    body: '$PSVersionTable／winget upgrade',
    label: '7.6.10 のまま',
    note: '一覧には 7.7 が出続ける',
    tone: 'stop',
  },
]

const UPGRADE_HEADINGS = [
  { kicker: 'winget upgrade 1／4', heading: 'MSI で 7.6.10 を入れる' },
  { kicker: 'winget upgrade 2／4', heading: '一覧には 7.7 が出る' },
  { kicker: 'winget upgrade 3／4', heading: '実行すると、止まる' },
  { kicker: 'winget upgrade 4／4', heading: '7.6.10 のまま残る' },
]

function UpgradeStepSlide({ frame, active }: SlideRenderContext & { active: number }) {
  const copy = UPGRADE_HEADINGS[active]
  return (
    <Slide className="ps7-flow-slide">
      <SlideHeading frame={frame} kicker={copy.kicker} heading={copy.heading} />
      <StepRows frame={frame} active={active} rows={UPGRADE_ROWS} />
    </Slide>
  )
}

const REINSTALL_ROWS: StepRow[] = [
  {
    step: '1',
    heading: 'winget uninstall --id Microsoft.PowerShell',
    body: 'MSI の 7.6.10 を外す',
    label: 'Successfully uninstalled',
    note: 'Program Files\\PowerShell\\7 も消える',
  },
  {
    step: '2',
    heading: 'winget install --id Microsoft.PowerShell --source winget',
    body: '改めて入れる',
    label: '7.7.0.0 が入る',
    note: '今度は MSIX として入る',
  },
  {
    step: '3',
    heading: '$PSVersionTable と $PSHOME',
    body: 'pwsh を開いて確かめる',
    label: '7.7.0',
    note: 'C:\\Program Files\\WindowsApps\\Microsoft.PowerShell_7.7.0.0_x64__…',
  },
]

const REINSTALL_HEADINGS = [
  { kicker: '7.7 へ入れ直す 1／3', heading: 'まず MSI を外す' },
  { kicker: '7.7 へ入れ直す 2／3', heading: 'MSIX の 7.7 を入れる' },
  { kicker: '7.7 へ入れ直す 3／3', heading: 'WindowsApps に入った' },
]

function ReinstallStepSlide({ frame, active }: SlideRenderContext & { active: number }) {
  const copy = REINSTALL_HEADINGS[active]
  return (
    <Slide className="ps7-flow-slide">
      <SlideHeading frame={frame} kicker={copy.kicker} heading={copy.heading} />
      <StepRows frame={frame} active={active} rows={REINSTALL_ROWS} />
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
/* Other slides                                                        */
/* ------------------------------------------------------------------ */

function OpeningSlide({ frame }: SlideRenderContext) {
  return <TakahashiSlide frame={frame} heading={'PowerShell\n最新のつもり？'} />
}

function AnswerOpeningSlide({ frame }: SlideRenderContext) {
  return (
    <AnswerSlide frame={frame} kicker="2026年12月 PowerShell 7 の更新" heading="MSI なら、winget upgrade で 7.7 に上がらない">
      <ComparisonTable
        frame={frame}
        columns={[{ label: '結論', accent: true }]}
        rows={[
          { label: '5.1 は', cells: ['更新しても 7 にならない。7 は横に並べて入れる別のソフト'] },
          { label: '7.4・7.5 は', cells: ['2026年11月10日でサポート終了。いまの LTS は 7.6'] },
          { label: 'MSI の人は', cells: ['winget upgrade の一覧に 7.7 が出るのに、実行すると止まる'] },
          { label: '今日やること', cells: ['$PSVersionTable と $PSHOME を見る'] },
        ]}
      />
    </AnswerSlide>
  )
}

function ConfessionSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="前の動画で話したこと"
        heading={'「MSI を選んでおけば\n間違いない」'}
        lead="7.7 から、その言い方はもう通らない"
      />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          {
            label: '以前',
            heading: 'コマンド一発で最新の MSI を入れる方法を紹介',
            body: 'install-powershell.ps1 を -UseMSI 付きで実行',
          },
          {
            label: '以前',
            heading: 'Teams の動画で「MSI を選んでおけば間違いない」',
            body: 'そのとき入れたのは 7.4.2',
          },
          {
            label: 'いま',
            heading: 'MSI で入るのは 7.6 の系列まで',
            body: '7.7 は MSIX と ZIP だけ',
            accent: true,
          },
        ]}
      />
    </Slide>
  )
}

function CheckVersionSlide({ frame }: SlideRenderContext) {
  return (
    <CodeSlide
      frame={frame}
      kicker="まず確かめる"
      heading="どちらで動いているか"
      caption="PowerShell"
      lines={[
        { kind: 'comment', body: 'いま開いているウィンドウで' },
        { kind: 'prompt', body: '$PSVersionTable.PSVersion' },
        { kind: 'output', body: '5.1.xxxxx → Windows PowerShell' },
        { kind: 'output', body: '7.x.x     → PowerShell 7' },
        { kind: 'comment', body: '7 のほうでは、入れた方法も分かる' },
        { kind: 'prompt', body: '$PSHOME' },
      ]}
    >
      <Callout frame={frame} icon="🔍" label="5.1 と出たら見直す3か所">
        <p>スタートメニューで選んだもの／ターミナルの既定のプロファイル／バッチやタスクの powershell.exe</p>
      </Callout>
    </CodeSlide>
  )
}

function VersionsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="2026年12月5日時点" heading="7.4 と 7.5 は、もう修正が届かない" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '種類' }, { label: 'サポート終了', accent: true }, { label: '土台' }]}
        rows={[
          { label: '7.7', cells: ['安定版（2026/11/10 公開）', '表にまだ載っていない', '.NET 11'] },
          { label: '7.6', cells: ['長期サポート（LTS）', '2028/11/14', '.NET 10'] },
          { label: '7.5', cells: ['安定版', '2026/11/10 終了', '.NET 9'] },
          { label: '7.4', cells: ['長期サポート（LTS）', '2026/11/10 終了', '.NET 8'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="サポートが終わると">
        <p>セキュリティ更新プログラムを含む更新は提供されない（Microsoft Learn のサポート ライフサイクル）。</p>
      </Callout>
    </Slide>
  )
}

function NoMsiSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="もう一つの変化" heading="7.7 からは MSI がない" />
      <Quote
        frame={frame}
        quote="PowerShell 7.7.0 リリース以降、使用できる MSI パッケージはありません。WinGet は MSIX パッケージのみをインストールします。"
        source="Microsoft Learn ─ Windows に PowerShell 7 をインストールする"
      />
      <ComparisonTable
        frame={frame}
        delay={30}
        columns={[{ label: '会社の PC・サーバー', accent: true }, { label: '自分の PC' }]}
        rows={[
          { label: '入れる版', cells: ['7.6（LTS）', '7.7'] },
          { label: '入れ方', cells: ['MSI（全ユーザー向け）', 'WinGet か Microsoft Store（MSIX）'] },
          { label: '修正が届く', cells: ['2028年11月まで', '終了日は表に載るのを待つ'] },
        ]}
      />
    </Slide>
  )
}

function LabIntroSlide({ frame }: SlideRenderContext) {
  return (
    <SectionDivider
      frame={frame}
      step="LAB"
      kicker="2026年12月5日 Windows 11 の検証環境・winget v1.30"
      heading={'MSI の 7.6 で\nwinget upgrade\nを打つと？'}
      lead="実際に打って確かめた"
    />
  )
}

function UpgradeOutputSlide({ frame }: SlideRenderContext) {
  return (
    <CodeSlide
      frame={frame}
      kicker="実際の出力"
      heading={'一覧に出るのに、\n上がらない'}
      caption="Windows 11 検証環境（winget v1.30）"
      lines={[
        { kind: 'prompt', body: 'winget upgrade' },
        { kind: 'output', body: 'PowerShell 7-x64  Microsoft.PowerShell  7.6.10.0  7.7.0.0  winget' },
        { kind: 'prompt', body: 'winget upgrade --id Microsoft.PowerShell' },
        {
          kind: 'output',
          body: 'A newer version was found, but the install technology is different from the current version installed. Please uninstall the package and install the newer version.',
        },
        { kind: 'comment', body: '終了コード -1978335090（0x8A15008E）。7.6.10 はそのまま' },
      ]}
    />
  )
}

function ServerSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="もう1台 Windows Server 2025" heading={'サーバーでも\n一覧には 7.7 が出る'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'Windows 11 検証環境' }, { label: 'Windows Server 2025', accent: true }]}
        rows={[
          { label: '入っていた版', cells: ['MSI の 7.6.10', 'MSI の 7.6.10'] },
          { label: 'winget', cells: ['v1.30', 'v1.29'] },
          { label: '一覧', cells: ['7.6.10.0 → 7.7.0.0', '7.6.10.0 → 7.7.0.0'] },
          { label: 'upgrade 実行', cells: ['止まった（0x8A15008E）', '実行していない'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🖥️" label="サーバーは 7.7 に移さない">
        <p>次のスライドの MSIX の制限があるので、7.6 の MSI のままにする。</p>
      </Callout>
    </Slide>
  )
}

function MsixLimitsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="入れ直す前に" heading="MSIX でできないこと" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '1', heading: '全ユーザー向けに入れられない', body: 'ユーザー単位のインストール' },
          { label: '2', heading: 'WinRM のリモート処理の接続先になれない', body: 'リモートから管理される端末に向かない' },
          {
            label: '3',
            heading: '$PSHOME に書き込むコマンドが使えない',
            body: '例：Set-ExecutionPolicy -Scope LocalMachine',
          },
        ]}
      />
      <Callout frame={frame} tone="good" icon="✅" label="サーバー・管理される端末は">
        <p>7.6（LTS）を MSI で。2028年11月まで修正が届く。</p>
      </Callout>
    </Slide>
  )
}

function PsHomeSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="更新のしかた" heading={'最初に入れたときと\n同じ方法で上げる'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '入れた方法' }, { label: '更新のしかた', accent: true }]}
        rows={[
          { label: 'Program Files\\PowerShell\\7', cells: ['MSI の可能性が高い', 'winget upgrade・新しい MSI・Microsoft Update'] },
          { label: 'WindowsApps\\…', cells: ['MSIX（Store・WinGet）', 'Store の自動更新・winget upgrade'] },
          { label: '$HOME\\.dotnet\\tools', cells: ['.NET グローバル ツール', 'dotnet tool update --global PowerShell'] },
          { label: 'それ以外', cells: ['ZIP を展開したもの', '新しい ZIP を展開し直す'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="↔️" label="MSI → 7.7 だけは例外">
        <p>形式が変わるので winget upgrade では上がらない。外して入れ直す。</p>
      </Callout>
    </Slide>
  )
}

function MicrosoftUpdateSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading
        frame={frame}
        kicker="Windows Update に任せている人へ"
        heading={'Microsoft Update では\n系列が上がらない'}
      />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'FAQ に書いてあること', accent: true }]}
        rows={[
          { label: '届くまで', cells: ['公開から最大2週間。セキュリティ修正でも「オプション」扱い'] },
          { label: '上がる範囲', cells: ['同じ系列の中だけ。7.4 は 7.4 の修正版にしか上がらない'] },
          { label: '届かない', cells: ['グループ ポリシーで Microsoft Update を止めている環境'] },
          { label: '起動時の通知', cells: ['「新しいバージョンがあります」は知らせるだけ。自動では上げない'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="7.4 を入れていた端末は 7.4 のまま">
        <p>7.6 の MSI を入れ直して、系列を上げる。</p>
      </Callout>
    </Slide>
  )
}

function PitfallsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="7 に移ったあと" heading="5.1 と 7 で別々なもの" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '起きること' }, { label: 'やること', accent: true }]}
        rows={[
          { label: 'モジュール', cells: ['5.1 で入れたものが 7 で見つからない', '7 の中で1回 Install-Module'] },
          { label: '実行ポリシー', cells: ['5.1 で変えても 7 には効かない', '7 のほうで確かめる'] },
          { label: 'プロファイル', cells: ['$PROFILE の中身が読まれない', '7 の $PROFILE に必要な分だけ写す'] },
        ]}
      />
    </Slide>
  )
}

function ChecklistSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="チェックリスト" heading="今日やること" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          {
            label: '1',
            heading: 'いつもの窓で $PSVersionTable.PSVersion',
            body: '5.1 なら 7 を入れて、スタートメニューとターミナルの既定を 7 に',
            accent: true,
          },
          {
            label: '2',
            heading: '7.4・7.5 なら $PSHOME を見て 7.6 以降へ',
            body: 'サポートはもう終わっている。入れた方法と同じ方法で',
          },
          {
            label: '3',
            heading: '会社の端末・サーバーは 7.6 を MSI で',
            body: 'Microsoft Update のチェックを入れる。系列は自分で上げる',
          },
          {
            label: '4',
            heading: '自分の PC で 7.7 にするなら入れ直す',
            body: 'MSI を外して WinGet か Store で。winget upgrade では上がらない',
          },
        ]}
      />
    </Slide>
  )
}

function SourcesSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Sources" heading="出典" lead="2026年12月5日時点" />
      <Callout frame={frame} icon="📘" label="公式情報と記事">
        <ul className="ps7-sources">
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
