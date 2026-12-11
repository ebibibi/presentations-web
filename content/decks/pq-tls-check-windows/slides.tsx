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
  Timeline,
} from '../../../src/slide-kit'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <OpeningSlide {...props} /> },
  { id: 'tk-quantum', render: (props) => <TakahashiSlide {...props} heading={'量子コンピュータ\n今盗んで\nあとで解く'} /> },
  { id: 'tk-ai', render: (props) => <TakahashiSlide {...props} heading={'AIは\n新しい解き方を\n見つける'} /> },
  { id: 'tk-answer', render: (props) => <TakahashiSlide {...props} heading={'答えは同じ\n耐量子暗号へ\n早く移る'} /> },
  { id: 'tk-hybrid', render: (props) => <TakahashiSlide {...props} heading={'従来＋耐量子\nハイブリッド'} /> },
  { id: 'tk-check', render: (props) => <TakahashiSlide {...props} heading={'確かめるのは\n鍵交換'} /> },
  { id: 'tk-group', render: (props) => <TakahashiSlide {...props} heading={'X25519\nMLKEM768'} /> },
  { id: 'tk-results', render: (props) => <TakahashiSlide {...props} heading={'Google・MSは対応\nGitHubはまだ'} /> },
  { id: 'tk-next', render: (props) => <TakahashiSlide {...props} heading={'ここから\nしくみを解説'} /> },
  { id: 'tls-basics', render: (props) => <TlsBasicsSlide {...props} /> },
  { id: 'dh-1', render: (props) => <DhStep1Slide {...props} /> },
  { id: 'dh-2', render: (props) => <DhStep2Slide {...props} /> },
  { id: 'dh-3', render: (props) => <DhStep3Slide {...props} /> },
  { id: 'mlkem-1', render: (props) => <MlKemIdeaSlide {...props} /> },
  { id: 'mlkem-2', render: (props) => <MlKemStep1Slide {...props} /> },
  { id: 'mlkem-3', render: (props) => <MlKemStep2Slide {...props} /> },
  { id: 'mlkem-4', render: (props) => <MlKemStep3Slide {...props} /> },
  { id: 'history', render: (props) => <HistorySlide {...props} /> },
  { id: 'two-threats', render: (props) => <TwoThreatsSlide {...props} /> },
  { id: 'who-says', render: (props) => <WhoSaysSlide {...props} /> },
  { id: 'what-to-do', render: (props) => <WhatToDoSlide {...props} /> },
  { id: 'check', render: (props) => <CheckSlide {...props} /> },
  { id: 'results', render: (props) => <ResultsSlide {...props} /> },
]

function OpeningSlide({ frame }: SlideRenderContext) {
  return <TakahashiSlide frame={frame} heading={'その暗号\n量子とAIに\n耐える？'} />
}

function TlsBasicsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="前提" heading="TLS の暗号は3か所" lead="耐量子で先に変わったのは ① の鍵交換" />
      <DiagramFrame frame={frame} caption="HTTPS でつながるまで">
        <FlowDiagram
          frame={frame}
          items={[
            { heading: '① 鍵交換', body: '共通鍵の元を、盗み聞きされずに2人で持つ', accent: true },
            { heading: '② 証明書の署名', body: '相手が本物のサーバーか確かめる' },
            { heading: '③ データの暗号化', body: '共通鍵（AES など）で中身を守る' },
          ]}
        />
      </DiagramFrame>
      <Callout frame={frame} icon="💡" label="共通鍵そのものは送らない">
        <p>今の TLS は、2人が別々に計算して同じ値にたどり着く。まず移り変わりを見て、そのあと小さな数字で計算してみる。</p>
      </Callout>
    </Slide>
  )
}

function DhStep1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="鍵交換を小さな数字で 1/3" heading="秘密の数を決める" lead="これは今の方式（X25519 の原型）。量子に弱いのはここ" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '🧑‍💻 クライアント' }, { label: '👀 盗み聞き' }, { label: '🖥️ サーバー' }]}
        rows={[
          { label: '① 決める', cells: ['🔒 6（秘密）', '5 と 23（公開）', '🔒 15（秘密）'] },
        ]}
      />
      <Callout frame={frame} icon="🔢" label="使う計算は1つだけ">
        <p>5 を何個か掛け合わせて（5⁶＝5×5×5×5×5×5＝15625）、23 で割った余りだけを残す。</p>
      </Callout>
    </Slide>
  )
}

function DhStep2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="鍵交換を小さな数字で 2/3" heading="計算してから送る" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '🧑‍💻 クライアント' }, { label: '👀 盗み聞き' }, { label: '🖥️ サーバー' }]}
        rows={[
          { label: '① 決める', cells: ['🔒 6（秘密）', '5 と 23（公開）', '🔒 15（秘密）'] },
          { label: '② 送る', cells: ['5⁶ の余り→8', '8 と 19 が見える', '5¹⁵ の余り→19'] },
        ]}
      />
      <Callout frame={frame} icon="👀" label="盗み聞きは 8 から 6 を当てられない">
        <p>余りしか残らない。時計の針の位置から、何周したかが分からないのと同じ。</p>
      </Callout>
    </Slide>
  )
}

function DhStep3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="鍵交換を小さな数字で 3/3" heading="同じ数にたどり着く" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '🧑‍💻 クライアント' }, { label: '👀 盗み聞き' }, { label: '🖥️ サーバー' }]}
        rows={[
          { label: '① 決める', cells: ['🔒 6（秘密）', '5 と 23（公開）', '🔒 15（秘密）'] },
          { label: '② 送る', cells: ['5⁶ の余り→8', '8 と 19 が見える', '5¹⁵ の余り→19'] },
          { label: '③ 計算', cells: ['19⁶ の余り→2', '2 は作れない', '8¹⁵ の余り→2'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚛️" label="2 が共通鍵の元。通信路には一度も流れない">
        <p>本物は数百桁で、逆算に何千年もかかる。量子コンピュータは 8 から 6 を当てる近道を持っている。</p>
      </Callout>
    </Slide>
  )
}

function MlKemIdeaSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="耐量子暗号 ML-KEM のしくみ" heading="誤差入りの連立方程式" lead="量子コンピュータの近道が効かない問題に置き換える" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'ポイント', accent: true }]}
        rows={[
          { label: '誤差なし', cells: ['ただの連立方程式。順に解けば秘密が出る'] },
          { label: '誤差あり', cells: ['答えに小さなずれを混ぜると、解き方が崩れる'] },
          { label: '量子でも', cells: ['周期を探す近道が効かない。速い解き方も未発見'] },
          { label: '受け取る側', cells: ['ずれは小さいので、四捨五入で消せる'] },
        ]}
      />
      <Callout frame={frame} icon="🔢" label="名前の 768 は未知数の数">
        <p>X25519MLKEM768 の 768。代わりに鍵は 1KB 余りに増える。</p>
      </Callout>
    </Slide>
  )
}

function MlKemStep1Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="ML-KEM を小さな数字で 1/3" heading="ずれを混ぜた公開鍵" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '🧑‍💻 クライアント' }, { label: '👀 盗み聞き' }, { label: '🖥️ サーバー' }]}
        rows={[
          { label: '① 公開鍵', cells: ['🔒 秘密3 → 24', '41 と 24 が見える', '受け取る'] },
        ]}
      />
      <Callout frame={frame} icon="🕐" label="目盛り100の時計で計算する（100を超えたら一周）">
        <p>秘密は 3。41×3＝123 に小さなずれ 1 を足すと 124、一周して 24。ずれがあるので 24 から 3 を逆算できない。</p>
      </Callout>
    </Slide>
  )
}

function MlKemStep2Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="ML-KEM を小さな数字で 2/3" heading="送りたい「1」を包む" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '🧑‍💻 クライアント' }, { label: '👀 盗み聞き' }, { label: '🖥️ サーバー' }]}
        rows={[
          { label: '① 公開鍵', cells: ['🔒 秘密3 → 24', '41 と 24 が見える', '受け取る'] },
          { label: '② 包む', cells: ['受け取る', '83 と 97 が見える', '🔒 秘密2 で 50 を包む'] },
        ]}
      />
      <Callout frame={frame} icon="📦" label="サーバーも使い捨ての秘密 2 を決める">
        <p>「1」は真ん中の 50 に置く（「0」なら 0）。41×2＋1＝83、24×2−1＋50＝97 を送る。1 と −1 はわざと混ぜるずれ。</p>
      </Callout>
    </Slide>
  )
}

function MlKemStep3Slide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="ML-KEM を小さな数字で 3/3" heading="秘密の 3 でほどく" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '🧑‍💻 クライアント' }, { label: '👀 盗み聞き' }, { label: '🖥️ サーバー' }]}
        rows={[
          { label: '① 公開鍵', cells: ['🔒 秘密3 → 24', '41 と 24 が見える', '受け取る'] },
          { label: '② 包む', cells: ['受け取る', '83 と 97 が見える', '🔒 秘密2 で 50 を包む'] },
          { label: '③ ほどく', cells: ['97−3×83＝−152 → 48', '3 がないとほどけない', '—'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="🎯" label="48 は真ん中の 50 に近い → 送られたのは「1」">
        <p>−152 は2周足して 48。サーバーの秘密 2 は打ち消し合って消える。「0」なら 98（端の近く）。</p>
      </Callout>
    </Slide>
  )
}

function HistorySlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="これまでの標準と、これから" heading="鍵交換の移り変わり" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '〜2010年代前半', heading: 'RSA 鍵交換', body: '共通鍵を証明書の鍵で包んで送る。後で漏れると過去も読まれる' },
          { label: '2010年代〜', heading: 'ECDHE（今の方式）', body: '使い捨ての秘密の数で毎回作る。TLS 1.3（2018年）で基本に' },
          { label: '2010年代後半〜', heading: 'X25519 が主流に', body: 'ここまでが「今までの標準」' },
          { label: '2024年〜', heading: 'X25519MLKEM768', body: '従来の X25519 に耐量子の ML-KEM を足したハイブリッド', accent: true },
          { label: 'これから', heading: '証明書の署名も耐量子へ', body: 'いまは RSA・ECDSA のまま' },
        ]}
      />
    </Slide>
  )
}

function TwoThreatsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="急ぐ理由は2つ" heading="量子とAIが並行している" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '⚛️ 量子コンピュータ' }, { label: '🤖 AI', accent: true }]}
        rows={[
          { label: '何が起きる', cells: ['決まった解き方を高速に実行する', '人が知らなかった解き方を見つける'] },
          { label: 'いつ', cells: ['実機はまだ。各社は2029年ごろを目標に準備', 'いつ、どの暗号に来るか読めない'] },
          { label: 'いまの状況', cells: ['「今盗んで、後で解く」攻撃が始まっているとされる', '見つかったのは耐量子の候補の弱点。実害はまだない'] },
        ]}
      />
      <Callout frame={frame} tone="good" icon="🛡️" label="答えは同じ">
        <p>早く移る。従来の暗号と組み合わせる。後から差し替えられるようにする。</p>
      </Callout>
    </Slide>
  )
}

function WhoSaysSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="誰が何を言ったか" heading="2026年の流れ" />
      <Timeline
        frame={frame}
        orientation="vertical"
        steps={[
          { label: '7月', heading: 'Claude が耐量子署名の候補 HAWK を弱める', body: 'HAWK は NIST の候補から撤回' },
          { label: '11月30日', heading: 'Claude が格子暗号への理論上の攻撃を発見', body: '標準の ML-KEM は実用上影響なし' },
          { label: '12月2日', heading: '米政府（ONCD・NSA・CISA）が警告', body: 'AI は量子と並ぶ別の脅威。差し迫ってはいないが移行を急げ' },
          { label: '12月2日', heading: '大手9社が共同声明で支持', body: 'Amazon・Anthropic・Apple・Cloudflare・Google・Meta・Microsoft・OpenAI・Oracle が「できるだけ早く移行を」' },
          { label: '12月3日', heading: 'Cloudflare が完全移行を2027年末へ前倒し', body: 'AIを理由に、証明書も対象に。ドイツ BSI も「計画は縮むと考えよ」', accent: true },
        ]}
      />
    </Slide>
  )
}

function WhatToDoSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="今日からやること" heading={'利用者は更新\n会社は棚卸し'} />
      <ComparisonTable
        frame={frame}
        columns={[{ label: 'やること', accent: true }]}
        rows={[
          { label: '👤 利用者', cells: ['ブラウザー・OS・アプリを最新に。あおりに乗らない'] },
          { label: '🏢 ① 棚卸し', cells: ['サイト・VPN・社内システム・証明書・ファームウェアの暗号を洗い出す'] },
          { label: '🏢 ② 優先度', cells: ['10年後に読まれて困るデータの通り道から'] },
          { label: '🏢 ③ 確かめる', cells: ['自社サイトの鍵交換と、途中のプロキシ・TLS 検査'] },
          { label: '🏢 ④ 聞く', cells: ['ベンダーの対応予定を確認し、調達条件に入れる'] },
          { label: '🏢 ⑤ 計画', cells: ['証明書・認証も入れる。方式を差し替えられる作りに'] },
        ]}
      />
    </Slide>
  )
}

function CheckSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="Windows で確かめる" heading="group を見るだけ" />
      <Terminal
        frame={frame}
        caption="PowerShell"
        delay={18}
        stagger
        lines={[
          { kind: 'comment', body: 'OpenSSL 3.5 以上を入れる（PATH は自分で足す）' },
          { kind: 'prompt', body: 'winget install -e --id ShiningLight.OpenSSL.Light' },
          { kind: 'prompt', body: '$env:Path += ";C:\\Program Files\\OpenSSL-Win64\\bin"' },
          { kind: 'comment', body: '相手のサーバーに繋いで、鍵交換の方式を見る' },
          { kind: 'prompt', body: '"" | openssl s_client -connect www.google.com:443 2>&1 |' },
          { kind: 'prompt', body: '  Select-String "TLS1.3 group|Temp Key"' },
          { kind: 'output', body: 'Negotiated TLS1.3 group: X25519MLKEM768  ← 耐量子' },
          { kind: 'output', body: 'Peer Temp Key: X25519, 253 bits          ← 従来' },
        ]}
      />
      <Callout frame={frame} icon="🌐" label="ブラウザ側は Edge で">
        <p>cloudflare.com/cdn-cgi/trace を開き kex= の行を見る。Windows 標準の curl.exe は X25519 のまま。</p>
      </Callout>
    </Slide>
  )
}

function ResultsSlide({ frame }: SlideRenderContext) {
  return (
    <Slide>
      <SlideHeading frame={frame} kicker="2026年12月8日 Windows Server 2025 から実測" heading="大手はもう耐量子" />
      <ComparisonTable
        frame={frame}
        columns={[{ label: '鍵交換の方式', accent: true }]}
        rows={[
          { label: 'Google・Microsoft・Azure ポータル', cells: ['✅ X25519MLKEM768'] },
          { label: 'Cloudflare・Amazon', cells: ['✅ X25519MLKEM768'] },
          { label: 'GitHub', cells: ['❌ X25519（従来）'] },
          { label: 'Edge 157（クライアント）', cells: ['✅ X25519MLKEM768'] },
          { label: 'curl.exe（Windows 標準）', cells: ['❌ X25519（従来）'] },
        ]}
      />
      <Callout frame={frame} tone="warn" icon="⚠️" label="移行でつまずくのは途中の機器">
        <p>ClientHello が 1KB 以上大きくなり、古いプロキシや TLS 検査が通信を落とすことがある。社内と社外の両方から試す。</p>
      </Callout>
    </Slide>
  )
}
