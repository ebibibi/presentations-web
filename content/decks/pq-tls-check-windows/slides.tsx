/* eslint-disable react-refresh/only-export-components */
import type { SlideModule, SlideRenderContext } from '../../../src/types'
import { Callout, ComparisonTable, HookSlide, Slide, SlideHeading, Terminal } from '../../../src/slide-kit'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: (props) => <OpeningSlide {...props} /> },
  { id: 'check', render: (props) => <CheckSlide {...props} /> },
  { id: 'results', render: (props) => <ResultsSlide {...props} /> },
]

function OpeningSlide({ frame }: SlideRenderContext) {
  return (
    <HookSlide
      frame={frame}
      kicker="耐量子TLS（PQC TLS）"
      heading={'その通信、\n量子に耐える？'}
      lead="鍵交換が X25519MLKEM768 なら耐量子"
    >
      <ComparisonTable
        frame={frame}
        columns={[{ label: '要点', accent: true }]}
        rows={[
          { label: '中身', cells: ['TLS の鍵交換に ML-KEM（FIPS 203）を足したハイブリッド方式'] },
          { label: 'なぜ今', cells: ['今の通信を保存し、将来の量子コンピュータで解く攻撃への備え'] },
          { label: 'まだのもの', cells: ['証明書の署名（RSA・ECDSA）は従来のまま'] },
          { label: '確かめ方', cells: ['サーバーは OpenSSL 3.5 以上、ブラウザは Edge で見る'] },
        ]}
      />
    </HookSlide>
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
