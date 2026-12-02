# 完成試作の本文照合

正本は公開master fee37ffの原稿と既存図。source SHAはplan.jsonに保持し、今回も読取照合した。公開記事の説明を図へ合わせて書き換えていない。

|試作ID|正本の箇所|採用した情報・確認範囲|
|---|---|---|
|planning-choice|essays/it-strategy-and-not-building：作ることと将来の維持責任|作る/維持/統合/終了という選択。価格・比較得点は描かない|
|planning-lifecycle|同：終わらせるにもコストがかかる|導入/継続/終了を並べる。段の間隔に実期間の意味は持たせない|
|dx-ecrs|essays/rethink-work-before-ai：ECRSの4項目|Eliminate/Combine/Rearrange/Simplify。実企業の業務成果ではなく手法の概念|
|dx-assignment|同：残る仕事を誰へ任せるか|人間/既存ソフト/AIの選択。役割の排他的分類や万能性を主張しない|
|system-trace|architecture/requirements-to-system-method：要求と方式を分ける|目的・要求・方式・評価の責務。RAGを要求名にしない|
|system-matrix|同：技術方式を比較し採用理由を残す|ルール/従来検索/生成AI/既存システムの条件。実験順位・採点を付けない|
|attention-matrix|foundations/attention-information-flow：2位置の計算|Q=K=I2、dk=2、マスクなしの人工例。行はQuery位置、列はKey位置|
|attention-mixture|同：Vと因果マスク|重み約(.669762,.330238)、出力約(6.697615,6.604769)。マスク時第1行は(10,0)|
|temperature-bars|foundations/temperature-design：固定logit(2,1,0)の表|T=.5/1/2のsoftmax。表示は小数1桁の百分率で、丸め前の和1を検算|
|temperature-entropy|同：エントロピーの導出|正のT、固定有限logit、自然対数。描画範囲T=.2〜3、29標本。モデルの実測値ではない|
|asset-system|cases/asset-management-app-a-architecture/architecture：既存全体図と本文|PC内保管/実行、非公開接続、夜間市場情報、月末HDD最新3回、利用条件。Google Driveや常時稼働を含めない|
|asset-responsibility|同：Windows/Androidの共通画面|端末はWeb UI、PCは計算/保存/金融正本。端末別DBを描かない|
|career-evidence|career/overview：現在の専門性・代表事例|保守理解/要件方式/AI適用と既存事例。能力点数や新しい経験年数は追加しない|
|about-knowledge|about・knowledge-domains：目的と領域の責務|4領域は対等、事例/キャリアは異なる役割、用語・数式集は共通基盤|

## 数式の独立検算

`scripts/visual-enrichment-math-20261203.py`はPython標準ライブラリだけでsoftmax、エントロピー、Attentionを計算する。生成側JSでも重みの値を別式で検算。結果はmath-verification.json。外部データ、個人データ、確率的な実モデルを使っていない。

数値の出典と正のT・固定logit・マスク有無・人工例の条件は図の説明と代替テキストへ残した。曲線の単調性の検算は採用した式と範囲に対するもので、AIの回答品質や実機性能の保証ではない。
