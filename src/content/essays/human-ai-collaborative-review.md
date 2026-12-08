---
title: "AI時代の品質保証 ― 人間とAIによる協働レビューの設計"
summary: "実装担当AI、レビュー担当AI、人間が、それぞれ成果物と根拠を確認する。テスト成功だけでなく、目的に合うかを人間とAIが確かめる意味を考える。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: draft
public: false
last_updated: "2026-12-09"
entry_points: [ai]
tags: [品質保証, HITL, AI評価, レビュー]
---

AIに実装を頼み、別のAIにレビューを頼む。それでも最後に、自分で画面を開き、文章を読む必要はあるのでしょうか。

私は、必要だと考えています。実装担当AI、レビュー担当AI、人間のレビュー担当者は、それぞれ成果物と根拠を確認できます。誰か一人の「合格」を受け取るだけで済ませないためです。

AIのレビューが良好でも、そのまま採用しないことがあります。今回の四論考も、専門的な説明はそろっていましたが、私は「複雑で長すぎる」と感じ、書き直しを求めました。

テストや技術的な確認に加えて、人が読むものとしてどうかを考える。この経験から、人間とAIの両方が成果物を見る意味を考えます。



<span id="verificationとvalidationを別々に問う" aria-hidden="true"></span>

## 正しく動くことと、使いたいことは違う

リンクが開く。数式が計算できる。画面が崩れない。こうした確認は必要です。でも、それだけで文章が読みやすい、機能が必要だ、と決まるわけではありません。

Rosariumでは、長くなったEssayをBookへ再構成したことも、動いていた独自更新ボタンを廃止したこともあります。実装の不具合を直すのとは別に、読む順番や、そもそも提供する価値を問い直す判断でした。協働レビューの効果を測定した実験ではなく、確認できる制作履歴の例です。

品質保証では、仕様に沿って作ったかをVerification、利用目的を満たすかをValidationと呼んで区別します。言葉を覚えることより、二つの問いを忘れないことが大切です。「指定どおりか」と「これで目的を果たせるか」は、どちらも確かめます。

人間が使いやすさだけを見て、AIに正確さを丸投げする分担でもありません。著者も技術的な根拠を確認し、AIも「この機能は必要か」と問えます。着眼点を固定するより、違う角度から同じ成果物を見ることに意味があります。



<span id="担当主体の分離と検証の独立性は異なる" aria-hidden="true"></span>
<span id="100を108にする実装はなぜテストに通るのか" aria-hidden="true"></span>

## 別のAIも、同じ思い違いをするかもしれない

実装したAIと、レビューするAIを分けることには意味があります。自分の説明を読み返すだけでは気づかない問題を探せるからです。同じAIのセルフレビューも、局所的な不整合を見つける助けになります。

ただ、別のモデルなら必ず独立に正しい答えを出す、とは限りません。同じ誤った仕様や、説明の抜けた要約を渡せば、同じ見落としをする可能性があります。ここでは特定のモデル間で誤りの割合を測った話ではなく、検証の組み方の問題として考えています。

単純な架空例を使います。要求は「入力に10%を加える」。100なら答えは110です。実装が8%加算をして108を返したとき、その108をそのままテストの期待値へ写せば、テストは合格します。税制などの実際の制度を表す例ではありません。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/review-oracle-wide-light.svg" aria-label="正しい期待値は、要求から作るを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/review-oracle-wide-light.svg" width="680" height="352" alt="架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/review-oracle-wide-dark.svg" aria-label="正しい期待値は、要求から作るを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/review-oracle-wide-dark.svg" width="680" height="352" alt="架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/review-oracle-narrow-light.svg" aria-label="正しい期待値は、要求から作るを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/review-oracle-narrow-light.svg" width="280" height="528" alt="架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/review-oracle-narrow-dark.svg" aria-label="正しい期待値は、要求から作るを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/review-oracle-narrow-dark.svg" width="280" height="528" alt="架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。" loading="lazy" decoding="async" /></a>
</div>
</figure>

確かめたいのは実装同士の一致ではなく、要求との一致です。期待値は、要求から別に計算して110と決める必要があります。実際の金額計算なら、端数処理や数値型も決めます。現行の出力を固定するテストには別の価値がありますが、それだけで要求が正しいと証明はできません。

テストの正解をどう得るかは、[テストオラクルの問題](https://philmcminn.com/publications/barr2015.pdf)として研究されています。AIを何人に増やすかより、要求、原資料、実物へ戻れる道があるかを見たいと思います。



<span id="独立性を五つの観点で設計する" aria-hidden="true"></span>
<span id="人間とaiに同じ実物を見る経路を用意する" aria-hidden="true"></span>

## 同じ成果物を見て、判断を持ち寄る

実装担当AIには、動くものに加え、変更箇所、テスト、失敗や未確認事項を示してもらいます。レビュー担当AIには、その結論だけでなく原稿や根拠を渡し、要求とのずれや論理の弱点を指摘してもらいます。私は実物を使い、読んで、採用できるかを判断します。

レビュー担当AIのレビューを受ける資料を用意したことと、実際にレビューが済んだことも別です。修正した版が違えば、前の合格をそのまま引き継げません。同じ原稿、同じ画面、同じ変更版について話しているかを確かめます。

意見が食い違ったら、多数決で決めるのではなく、何を根拠にそう判断したかを比べます。要求が曖昧だったのか。画面を見ると分かる問題だったのか。出典の適用範囲を越えていたのか。判断の違いを、次に調べる場所を見つける手掛かりにします。

著者自身も、誤った前提や見落としを持ちます。だから、最終判断を人間に置くだけで十分とは言えません。人が修正を求められ、必要なら判断を止め、詳しい人へ相談できることが必要です。詳しい受入条件や実行時の責任設計は、[既存の評価解説](/evaluation-hitl/code-evaluation-acceptance/)と[責任境界の解説](/evaluation-hitl/responsibility-and-hitl/)へ分けています。



<span id="human-in-the-loopを形式的承認にしない" aria-hidden="true"></span>
<span id="正確さだけでなく必要性まで問い直す" aria-hidden="true"></span>

## 承認係にも、追認係にもしない

人間が判断に参加する仕組みは、Human in the Loopと呼ばれます。ただ、AIの「合格」を見て、人間がボタンを押すだけなら、名前ほどの役割は果たせません。

自動化された推奨を過信して確認を弱める偏りは、Automation Biasと呼ばれます。[NISTのAIリスク管理の説明](https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/)も、人間とAIの役割や認知的な偏りを扱っています。これは、この制作体制が定量的に優れるという証拠ではありません。

私は、AIの総合評価だけで済ませず、自分でも実物を見たいと思います。AIにも、私の結論を肯定するだけでなく、問題や未確認点を挙げてもらいたい。確認する時間や根拠が足りなければ、合格を急ぐより、判断できないと伝える方が誠実です。

人間をAIの承認係にしない。AIを人間の追認係にもしない。両方が間違えることを前提に、成果物と根拠を確認し、互いの見落としを補う。私が大切にしたいのは、そういうレビューの関係です。
