import type { SlideModule } from '../../../src/types'
import { ComparisonTable, DiagramFrame, FlowDiagram, Slide, SlideHeading, TakahashiSlide } from '../../../src/slide-kit'

export const slides: SlideModule['slides'] = [
  { id: 'opening', render: ({ frame }) => (
    <TakahashiSlide frame={frame} heading={'RDPの接続先が\n乗っ取られて\nいたら？'} />
  ) },
  { id: 'tk-risk', render: ({ frame }) => (
    <TakahashiSlide frame={frame} heading={'あなたの権限で\n他のサーバーへ'} />
  ) },
  { id: 'tk-password', render: ({ frame }) => (
    <TakahashiSlide frame={frame} heading={'パスワードは\n渡さずに\n接続できる'} />
  ) },
  { id: 'tk-limit', render: ({ frame }) => (
    <TakahashiSlide frame={frame} heading={'でも\n全部は\n防げない'} />
  ) },
  { id: 'tk-signout', render: ({ frame }) => (
    <TakahashiSlide frame={frame} heading={'×で閉じずに\nサインアウト'} />
  ) },
  { id: 'tk-next', render: ({ frame }) => (
    <TakahashiSlide frame={frame} heading={'ここから\nしくみを解説'} />
  ) },
  { id: 'two-systems', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="1　認証の仕組み" heading={'認証の仕組みは2つある'} lead="Windowsに1回サインインすると両方の準備が済むので、普段は1つに見えています。" />
      <ComparisonTable frame={frame} columns={[{ label: 'Kerberos認証' }, { label: 'Entra ID認証', accent: true }]} rows={[
        { label: '使う場面', cells: ['社内のファイルサーバー', 'Teams・Outlook'] },
        { label: '本人確認する所', cells: ['ドメインコントローラー', 'Entra ID'] },
        { label: '確認済みの証明', cells: ['TGT', 'PRT'] },
        { label: '利用先ごとに', cells: ['サービスチケット（ST）', 'アクセストークン（AT）'] },
      ]} />
    </Slide>
  ) },
  { id: 'kerberos-1', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="1　Kerberos認証" heading={'サインインでTGTを受け取る'} lead="本人確認が済んだ証明です。これを持つ人は、本人として次のチケットを頼めます。" />
      <DiagramFrame frame={frame} caption="社内の共有を開くまで"><FlowDiagram frame={frame} items={[{ heading: 'TGT', body: '本人確認の証明', accent: true }, { heading: 'ドメインコントローラー', body: 'STを発行する' }, { heading: 'ファイルサーバー', body: 'STを見て本人と判断' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'kerberos-2', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="1　Kerberos認証" heading={'TGTを見せてSTをもらう'} lead="STは、使いたいサーバー専用のチケットです。別のサーバーには別のSTが必要です。" />
      <DiagramFrame frame={frame} caption="社内の共有を開くまで"><FlowDiagram frame={frame} items={[{ heading: 'TGT', body: '本人確認の証明' }, { heading: 'ドメインコントローラー', body: 'STを発行する', accent: true }, { heading: 'ファイルサーバー', body: 'STを見て本人と判断' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'kerberos-3', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="1　Kerberos認証" heading={'STを見せて共有を開く'} lead="ファイルサーバーに見せるのはSTです。TGTは見せません。" />
      <DiagramFrame frame={frame} caption="社内の共有を開くまで"><FlowDiagram frame={frame} items={[{ heading: 'TGT', body: '本人確認の証明' }, { heading: 'ドメインコントローラー', body: 'STを発行する' }, { heading: 'ファイルサーバー', body: 'STを見て本人と判断', accent: true }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'entra-1', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="1　Entra ID認証" heading={'サインインでPRTを受け取る'} lead="TGTに似た役割ですが、相手はクラウドのEntra IDです。" />
      <DiagramFrame frame={frame} caption="Teamsを開くまで"><FlowDiagram frame={frame} items={[{ heading: 'PRT', body: '本人確認の証明', accent: true }, { heading: 'Entra ID', body: 'ATを発行する' }, { heading: 'Teamsなど', body: 'ATを見て利用を許可' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'entra-2', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="1　Entra ID認証" heading={'PRTを使ってATをもらう'} lead="ATは、使いたいサービス専用のトークンです。" />
      <DiagramFrame frame={frame} caption="Teamsを開くまで"><FlowDiagram frame={frame} items={[{ heading: 'PRT', body: '本人確認の証明' }, { heading: 'Entra ID', body: 'ATを発行する', accent: true }, { heading: 'Teamsなど', body: 'ATを見て利用を許可' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'entra-3', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="1　Entra ID認証" heading={'ATを見せてTeamsを使う'} lead="この流れにTGTは出てきません。Kerberosとは別の仕組みです。" />
      <DiagramFrame frame={frame} caption="Teamsを開くまで"><FlowDiagram frame={frame} items={[{ heading: 'PRT', body: '本人確認の証明' }, { heading: 'Entra ID', body: 'ATを発行する' }, { heading: 'Teamsなど', body: 'ATを見て利用を許可', accent: true }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'attacks', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="2　考えられる攻撃" heading={'攻撃は5つに分けられる'} lead="攻撃2〜5は、接続先のPCがすでに乗っ取られている場合の話です。" />
      <ComparisonTable frame={frame} columns={[{ label: '攻撃者がすること', accent: true }]} rows={[
        { label: '1 侵入', cells: ['漏れたパスワードでRDP接続する'] },
        { label: '2 パスワード', cells: ['接続時に届いたパスワードを盗む'] },
        { label: '3 持ち出し', cells: ['TGTやPRTを抜き出し、別のPCで使う'] },
        { label: '4 居座り', cells: ['残っているセッションを操作する'] },
        { label: '5 チケット', cells: ['発行済みのSTやATを抜き出して使う'] },
      ]} />
    </Slide>
  ) },
  { id: 'close-or-signout', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="2　考えられる攻撃" heading={'×で閉じても\nセッションは残る'} lead="攻撃4は、画面を閉じた後にも起こり得ます。" />
      <ComparisonTable frame={frame} columns={[{ label: '×で閉じる' }, { label: 'サインアウト', accent: true }]} rows={[
        { label: 'アプリ', cells: ['動いたまま', '終了する'] },
        { label: 'TGT・PRT', cells: ['使える状態で残る', 'セッションと一緒に片付く'] },
        { label: '攻撃者から見ると', cells: ['まだ本人として使える', '使えるセッションがない'] },
      ]} />
    </Slide>
  ) },
  { id: 'password-1', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　パスワードで接続" heading={'パスワードが接続先に届く'} lead="通信は暗号化されていても、接続先は中身を受け取ります。" />
      <DiagramFrame frame={frame} caption="今までのRDP"><FlowDiagram frame={frame} items={[{ heading: '手元のPC', body: 'パスワードを送る', accent: true }, { heading: '接続先のPC', body: '受け取ってサインイン' }, { heading: 'TGTとPRT', body: '両方が手に入る' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'password-2', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　パスワードで接続" heading={'盗まれるのはここ'} lead="Credential Guardが有効でも、サインインの瞬間のパスワードは守りきれません。" />
      <DiagramFrame frame={frame} caption="今までのRDP"><FlowDiagram frame={frame} items={[{ heading: '手元のPC', body: 'パスワードを送る' }, { heading: '接続先のPC', body: '受け取ってサインイン', accent: true }, { heading: 'TGTとPRT', body: '両方が手に入る' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'password-3', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　パスワードで接続" heading={'Teamsも共有も使える'} lead="接続先が本人としてTGTとPRTを受け取るからです。" />
      <DiagramFrame frame={frame} caption="今までのRDP"><FlowDiagram frame={frame} items={[{ heading: '手元のPC', body: 'パスワードを送る' }, { heading: '接続先のPC', body: '受け取ってサインイン' }, { heading: 'TGTとPRT', body: '両方が手に入る', accent: true }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'rcg-1', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　Remote Credential Guard（RCG）" heading={'認証の要求を手元に戻す'} lead="接続先には、パスワードもTGTも渡しません。" />
      <DiagramFrame frame={frame} caption="RCGで共有を開くとき"><FlowDiagram frame={frame} items={[{ heading: '接続先のPC', body: '共有を開きたい', accent: true }, { heading: '手元のPC', body: 'TGTでSTをもらう' }, { heading: '接続先のPC ', body: 'STで共有を開く' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'rcg-2', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　Remote Credential Guard（RCG）" heading={'手元のTGTで処理する'} lead="×で閉じると要求を戻せなくなり、新しいSTは取れません。RCGの一番の利点です。" />
      <DiagramFrame frame={frame} caption="RCGで共有を開くとき"><FlowDiagram frame={frame} items={[{ heading: '接続先のPC', body: '共有を開きたい' }, { heading: '手元のPC', body: 'TGTでSTをもらう', accent: true }, { heading: '接続先のPC ', body: 'STで共有を開く' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'rcg-3', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　Remote Credential Guard（RCG）" heading={'STは接続先に残る'} lead="発行済みのSTを使う攻撃は、RCGでも防げません。" />
      <DiagramFrame frame={frame} caption="RCGで共有を開くとき"><FlowDiagram frame={frame} items={[{ heading: '接続先のPC', body: '共有を開きたい' }, { heading: '手元のPC', body: 'TGTでSTをもらう' }, { heading: '接続先のPC ', body: 'STで共有を開く', accent: true }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'rcg-m365', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　Remote Credential Guard（RCG）" heading={'RCGが戻すのは\nKerberosだけ'} lead="Entra IDの認証は対象外。だからTeamsやOutlookへの自動サインインは期待できません。" />
      <ComparisonTable frame={frame} columns={[{ label: '社内の共有' }, { label: 'Teams・Outlook', accent: true }]} rows={[
        { label: '必要な証明', cells: ['TGT', 'PRT'] },
        { label: 'RCGの担当', cells: ['手元に戻して処理', '対象外'] },
        { label: '新規サインイン後', cells: ['パスワードなしで開ける', 'PRTがない'] },
      ]} />
    </Slide>
  ) },
  { id: 'web-1', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　Entra ID認証で接続" heading={'手元のPCで本人確認する'} lead="Windows HelloのPINは手元で使うだけ。接続先には送りません。" />
      <DiagramFrame frame={frame} caption="Entra IDで接続するとき"><FlowDiagram frame={frame} items={[{ heading: '手元のPC', body: '本人確認をする', accent: true }, { heading: 'Entra ID', body: '専用トークン発行' }, { heading: '接続先のPC', body: 'PRTとTGTを受け取る' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'web-2', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　Entra ID認証で接続" heading={'専用のトークンで接続する'} lead="パスワードは渡しません。ここで多要素認証などの条件も付けられます。" />
      <DiagramFrame frame={frame} caption="Entra IDで接続するとき"><FlowDiagram frame={frame} items={[{ heading: '手元のPC', body: '本人確認をする' }, { heading: 'Entra ID', body: '専用トークン発行', accent: true }, { heading: '接続先のPC', body: 'PRTとTGTを受け取る' }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'web-3', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="3　Entra ID認証で接続" heading={'接続先がPRTとTGTを持つ'} lead="Teamsも共有も使えます。その代わり、残ったセッションを悪用される可能性も残ります。" />
      <DiagramFrame frame={frame} caption="クラウドKerberos信頼を構成した環境"><FlowDiagram frame={frame} items={[{ heading: '手元のPC', body: '本人確認をする' }, { heading: 'Entra ID', body: '専用トークン発行' }, { heading: '接続先のPC', body: 'PRTとTGTを受け取る', accent: true }]} /></DiagramFrame>
    </Slide>
  ) },
  { id: 'matrix', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="4　比べる" heading={'どの攻撃を防げるか'} lead="○ 防げる　△ 条件つき　× 防げない" />
      <ComparisonTable frame={frame} columns={[{ label: 'パスワード' }, { label: 'RCG' }, { label: 'Entra ID認証', accent: true }]} rows={[
        { label: '1 侵入', cells: ['×', '×', '△ 多要素認証'] },
        { label: '2 パスワード', cells: ['×', '○', '○'] },
        { label: '3 持ち出し', cells: ['△ CGとTPM', '○', '△ CGとTPM'] },
        { label: '4 接続中', cells: ['×', '×', '×'] },
        { label: '4 切断後', cells: ['×', '○ 新しいST', '×'] },
        { label: '5 チケット', cells: ['×', '×', '×'] },
      ]} />
    </Slide>
  ) },
  { id: 'conditions', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="4　比べる" heading={'△には条件がある'} lead="方式を選ぶだけでは守れません。設定と一緒に確認します。" />
      <ComparisonTable frame={frame} columns={[{ label: '必要な条件', accent: true }]} rows={[
        { label: '1 侵入', cells: ['条件付きアクセスを設定し、従来のパスワード接続を受け付けない'] },
        { label: '3 持ち出し', cells: ['接続先でCredential Guard（CG）とTPMが働いている'] },
      ]} />
    </Slide>
  ) },
  { id: 'evidence', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="5　実際に試した" heading={'接続先にPRTはあるか'} lead="接続先に新しくサインインし、dsregcmdとklistで確認しました。" />
      <ComparisonTable frame={frame} columns={[{ label: 'RCG' }, { label: 'Entra ID認証', accent: true }]} rows={[
        { label: 'PRT', cells: ['NO', 'YES'] },
        { label: 'ADのTGT', cells: ['手元のPCに残る仕組み', '接続先のklistに表示'] },
        { label: 'Teams・Outlook', cells: ['自動サインインは期待できない', '追加の認証なしで開けた'] },
      ]} />
    </Slide>
  ) },
  { id: 'choice', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="6　選ぶ" heading={'接続先で何をしたいか'} lead="必要なことから方式を決めます。" />
      <ComparisonTable frame={frame} columns={[{ label: '向いている方式', accent: true }]} rows={[
        { label: '自分のPCでTeamsも共有も使う', cells: ['Entra ID認証'] },
        { label: 'サーバー管理', cells: ['RCG'] },
        { label: '侵害が疑われるPCの調査', cells: ['Restricted Admin'] },
      ]} />
    </Slide>
  ) },
  { id: 'today', render: ({ frame }) => (
    <Slide>
      <SlideHeading frame={frame} kicker="まとめ" heading={'残る攻撃は運用で減らす'} lead="どの方式でも、接続中の悪用と発行済みチケットの悪用は防げません。" />
      <ComparisonTable frame={frame} columns={[{ label: 'やること', accent: true }]} rows={[
        { label: '使う人', cells: ['×で閉じず、サインアウトする'] },
        { label: '管理する人', cells: ['切断したままのセッションを自動でサインアウトさせる'] },
        { label: '接続先のPC', cells: ['更新とウイルス対策で、乗っ取られないようにする'] },
      ]} />
    </Slide>
  ) },
]
