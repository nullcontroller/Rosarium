from pathlib import Path
import re,json
root=Path('src/content/essays');original=(root/'rethink-work-before-ai.md').read_text(encoding='utf-8-sig');new=(root/'retire-work-before-ai.md').read_text(encoding='utf-8-sig');front,body=new.split('---',2)[1:];body=body.replace('ECRS全体の考え方は[既存の業務改善論考](/essays/rethink-work-before-ai/)へ委ねます。','残す仕事の組替えから、廃止の根拠、意思決定の権限、資源の再配分までを一つの判断として考えます。')
oldfig=re.search(r'<figure[\s\S]*?</figure>',original).group(0)
extra='''
### 残す業務は、結合・再配置・簡素化する

<span id="combine--まとめられないか" aria-hidden="true"></span>
同じ情報をExcel、メール、チャット、業務システムへ繰り返し転記しているなら、個々の入力をAI化する前に、情報の流れを結合できないかを調べます。共通の記録から利用できれば、不整合や連携を管理する仕事も減らせる場合があります。目的の異なる記録まで一つへ混ぜることは避けます。

<span id="rearrange--業務の順序や責任を変えられないか" aria-hidden="true"></span>
手順と責任を再配置する方法もあります。次の説明用比較は、人間の入力、AIの確認、人間の再確認という現行例を、システム取得、AI整理、人間の例外確認へ組み替える案です。確認を省くのでなく、確認の担当と時点を変えています。実装済みの企業業務や効果測定の結果ではありません。

'''+oldfig+'''

<span id="simplify--aiを使う前に単純化できないか" aria-hidden="true"></span>
条件や入力形式の簡素化も検討します。自由記述を選択式へ変えたり、規則を明確にしたりすることで、確率的なAI判断を必要としなくなる場合があります。ただし、必要な例外を消して、後工程へ補正を押し付けてはいけません。

'''
body=body.replace('この順序なら、監査記録が必要という事実と、',extra+'この順序なら、監査記録が必要という事実と、',1)
body=body.replace('## 同じ成果条件で、四つの案を比べる','<span id="その後で何を自動化するかを考える" aria-hidden="true"></span>\n<span id="aiが向いている仕事既存ソフトウェアが向いている仕事" aria-hidden="true"></span>\n\n## 同じ成果条件で、四つの案を比べる')
body=body.replace('## Eliminateを先に問うが、先に実行はしない','<span id="ai化する前に業務そのものを疑う" aria-hidden="true"></span>\n<span id="ecrsで残す仕事を見極める" aria-hidden="true"></span>\n<span id="eliminate--まず消せないか" aria-hidden="true"></span>\n\n## Eliminateを先に問うが、先に実行はしない')
responsibility='''## 改善の主体と、廃止を決める権限を分ける

業務をよく知る現業担当者は、目的、成果物の利用、重複、残すべき統制を調べ、改善案や廃止案を構想する主体です。しかし、業務を理解していることと、その業務を単独で廃止できる権限を持つことは異なります。特に他部門の入力、顧客との約束、統制、システム契約に影響する場合、現場の作業削減だけで決定できません。

| 判断の段階 | 主に確かめること | 担当と権限の考え方 |
| --- | --- | --- |
| 必要性の検証 | 誰が成果物を使い、どの義務・判断を支えるか | 現業担当者が事実と不明点を集める |
| 案の策定 | 廃止、簡素化、再配置、既存機能、AIの代替案 | 現業が構想し、技術・統制の専門家が不足を補う |
| 部門横断の影響評価 | 後工程、顧客、保存記録、統制、運用への影響 | 関係部門が前提と負担の移転を確認する |
| 業務・システムの判断 | 業務責任とシステムの維持・変更責任を引き受けられるか | 業務責任者・システム責任者が各責任範囲を確認する |
| 廃止と資源配分の決定 | 許容するリスク、移行費用、解放する人・予算の使途 | 組織の規程と委任範囲に応じた権限者が決定する |

これはすべての組織に同じ役職や会議体を要求する表ではありません。自部門内で完結する小さな報告形式の変更と、顧客対応や契約の終了では、影響、費用、リスク、決裁権限が異なります。委任された範囲なら部門内で決め、全社の資源再配分や重大なリスクを伴う場合は、相応の経営判断へ上げます。すべての廃止を経営会議に付す必要はありません。

現業が主体になることは、責任を現業だけへ集中させることではありません。根拠をそろえて選択肢を提示し、誰が何を決めるかを明確にすることです。具体的な決裁権限や法令解釈は、自社の規程と関係責任者へ確認します。

'''
body=body.replace('## 解放した資源の使い道まで決める',responsibility+'<span id="aiはdxの一部でしかない" aria-hidden="true"></span>\n<span id="it戦略とは技術を増やすことではなく選択すること" aria-hidden="true"></span>\n\n## 解放した資源の使い道まで決める')
body=body.replace('私は、業務改革の出発点は', '<span id="何でもai化しない" aria-hidden="true"></span>\n\nAIは、クラウド、RPA、既存システムの改修と同じく、経営・業務目的に応じて選ぶ手段です。何を残し、統合し、変え、終えるかを決めた後、残す仕事を人間、既存ソフトウェア、AIへ分担します。\n\n私は、業務改革の出発点は')
fm=original.split('---',2)[1];fm=re.sub(r'title: .+','title: "AI導入の前に、廃止できる業務を探せ"',fm,count=1);fm=re.sub(r'^seo_title:.*\n','',fm,flags=re.M);fm=re.sub(r'^summary:.*', 'summary: "業務の必要性を成果物・統制・工程間の依存から検証し、ECRSで残す仕事を組み替える。廃止案の影響評価、権限者の判断、資源配分までを架空の月次報告で考える。"',fm,flags=re.M);fm=fm.replace('last_updated: "2026-12-04"','last_updated: "2026-12-08"').replace('update_type: new','update_type: revised');(root/'rethink-work-before-ai.md').write_text('---'+fm+'---\n'+body,encoding='utf8')
# An unpublished first draft remains in the repository, never a second published essay.
new=new.replace('title: "AI導入の前に、廃止できる業務を探せ"','title: "初稿保存：AI導入の前に、廃止できる業務を探せ"',1);(root/'retire-work-before-ai.md').write_text(new,encoding='utf8')
for slug in ['software-feature-retirement','ai-technical-debt-and-maintenance','human-ai-collaborative-review']:
 p=root/(slug+'.md');s=p.read_text(encoding='utf-8-sig').replace('/essays/retire-work-before-ai/','/essays/rethink-work-before-ai/');p.write_text(s,encoding='utf8')
p=root/'ai-technical-debt-and-maintenance.md';s=p.read_text(encoding='utf8');model='''### 架空の二つの負債を、単純回収期間で比較する

以下は計算を説明する架空事例です。Rosariumや実在企業の工数を測った値ではありません。返済工数を $R$、返済によって年間に削減できる追加保守工数を $H$ と置くと、$H>0$ のとき、単純回収期間 $T$ は次です。

$$
T=\\frac{R}{H}
$$

$R$ の単位は時間、$H$ は時間／年なので、$T$ の単位は年です。ここでは返済によって年間追加保守工数が全量解消され、その削減量が将来も一定で、初期の返済工数以外に追加作業がないと仮定します。割引、物価・単価の変化、失敗確率、便益の発生時点は考慮しません。人の時間が空くことと、支出が減ることも別です。

| 項目 | 負債A | 負債B |
| --- | ---: | ---: |
| 返済工数 $R$ | 20時間 | 40時間 |
| 年間追加保守工数＝年間削減可能工数 $H$ | 40時間／年 | 10時間／年 |
| 単純回収期間 $R/H$ | 0.5年＝6か月 | 4年 |

同じ仮定なら、Aは $20/40=0.5$ 年、Bは $40/10=4$ 年です。しかし、この順序をそのまま返済の優先順位にはしません。将来ほとんど変更しないAなら、40時間／年という仮定が成立しない可能性があります。Bの残存利用期間が短ければ、工数だけで返済を回収できないこともあります。反対にBに重大な障害・セキュリティリスクがあれば、回収の遅さだけで保留できません。

返済する変更自体の移行リスクと回帰検証も費用に含めます。返済中に別の重要な改善を進められない機会費用、利用期間、今後の変更頻度を合わせて評価します。返済しないまま監視する、対象を限定して返す、機能を廃止する、システム全体の置換・廃止へ資源を振り向けることも選択肢です。必要な品質や統制を満たさない状態を、回収期間が長いという理由だけで放置しません。

削減量が一定でない場合や金額・時点を扱う場合は、この単純モデルから離れます。[IT投資戦略BookのTCO・NPV](/essays/ai-investment-strategy/investment-lifetime/)へ接続し、費用と便益の範囲を明確にします。数値例は返済の判断材料を見えるようにする道具であり、機械的な採否基準ではありません。

''';s=s.replace('同じ構造を保ち続ける期間が長くても、',model+'同じ構造を保ち続ける期間が長くても、',1);p.write_text(s,encoding='utf8')
p=root/'software-feature-retirement.md';s=p.read_text(encoding='utf8').replace('新しいブラウザ環境ではService Workerの登録がなく、','実装ソースと通常ビルドでは登録・更新UIを撤去し、本番でもManifestリンクと更新ボタンの不在、旧workerとManifestのHTTP 404を再確認しました。GitHub Pagesの対象SHAのデプロイ成功記録も確認しています。一方、新しいブラウザ環境での操作確認は隔離したEdge環境で行った試験であり、すべての既存利用者の状態を調べたものではありません。\n\n新しいブラウザ環境ではService Workerの登録がなく、');s=s.replace('登録が自動的に消えたとも、旧PWAからの移行が完全に終わったとも扱っていません。','登録が自動的に消えたとも、旧PWAからの移行が完全に終わったとも扱っていません。利用者がいないことは著者の申告を前提としており、解析データで全利用環境を確認した事実ではありません。実際に古いPWAを利用していた環境が残っていないか、判断理由に補足があるかは著者の確認事項です。');s=s.replace('製品名の置換と、実際の配信・設定・保存領域の移行を混同しないことが重要です。','起動スクリプトからTailscale向けホスト指定を外し、ループバックのAstro previewでの表示と起動・停止を検証した範囲です。共有のServe設定や他アプリの配信設定を撤去したとは報告していません。旧HTTPSとlocalhostは別オリジンであり、旧側の保存データを新側へ移したわけでもありません。製品名の置換と、実際の配信・設定・保存領域の移行を混同しないことが重要です。');p.write_text(s,encoding='utf8')
p=root/'human-ai-collaborative-review.md';s=p.read_text(encoding='utf8').replace('一般的な受入評価の構成は','AI生成文の信頼と読者の確認負担は[既存の生成コンテンツ論考](/essays/trust-in-ai-generated-content/)で扱います。本稿では、個々の成果物を採用するレビュー経路の設計に絞ります。一般的な受入評価の構成は',1);p.write_text(s,encoding='utf8')
# Only the unused draft is removed from review selection, not from the repository.
p=Path('scripts/review-targets.json');ids=json.loads(p.read_text(encoding='utf-8-sig'));ids=[x for x in ids if x!='essays/retire-work-before-ai'];ids=list(dict.fromkeys(ids+['essays/rethink-work-before-ai']));p.write_text(json.dumps(ids,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print('Merged first draft into existing URL; R02/R03/R04/R01 edits written; no old public article retired')
