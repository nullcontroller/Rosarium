---
title: "人間とAIのレビューを、受入条件から設計する"
summary: "実際の原稿制作で生じた著者とAIの評価の違いから、観点と受入判断を分けて考える。独立した期待値、誤りの相関、V&V、リスクに応じた確認と、著者自身の理解・根拠確認・公開責任を論じる。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: published
public: true
published_at: "2026-12-14"
created_at: "2026-12-08"
last_updated: "2026-12-14"
entry_points: [ai]
tags: [品質保証, HITL, AI評価, レビュー]
---

<figure class="diagram diagram-static editorial-figure portfolio-concept" data-portfolio-concept="review" data-essay-visual="review">
<div class="editorial-wide">
<img class="diagram-light" src="/assets/portfolio-concepts/review-wide-light.svg" width="660" height="256" alt="成果物と独立した根拠を照合し、受入判断へつなぐ概念イラスト。" />
<img class="diagram-dark" src="/assets/portfolio-concepts/review-wide-dark.svg" width="660" height="256" alt="成果物と独立した根拠を照合し、受入判断へつなぐ概念イラスト。" />
</div>
<div class="editorial-narrow">
<img class="diagram-light" src="/assets/portfolio-concepts/review-narrow-light.svg" width="280" height="374" alt="成果物と独立した根拠を照合し、受入判断へつなぐ概念イラスト。" />
<img class="diagram-dark" src="/assets/portfolio-concepts/review-narrow-dark.svg" width="280" height="374" alt="成果物と独立した根拠を照合し、受入判断へつなぐ概念イラスト。" />
</div>
<figcaption>独立した根拠による確認と、利用者の受入判断（概念図）</figcaption></figure>

AIに実装を頼み、別のAIにレビューを頼む。それでも自分で成果物を確認するのは、なぜでしょうか。

「人間とAIでは見るところが違うから」と答えると、こんな疑問が浮かびます。同じ観点をレビューAIに教えれば、人間の確認は要らなくなるのではないか。

私は、観点をそろえることは大切でも、それだけで本人の判断まで再現できるとは限らないと考えています。確認方法は、受入条件の明確さと誤判定の影響に合わせて選びます。

## 同じ観点でも、答えは同じとは限らない

「読みやすいか」「長すぎないか」「親しみやすいか」「専門性が保たれているか」。人間とAIが同じ問いを使っても、どの程度の説明を必要とするか、何を重要と考えるかで答えは変わり得ます。

専門的な説明が丁寧に並んでいる文章を、理解しやすいと評価することも、読む負担が大きいと評価することもあります。「読みやすさ」という観点を共有しただけでは、どちらを重く見るかまで決まっていません。

Rosariumの論考を制作した際にも、レビュー担当AIが品質を評価した一方で、私は実際に読み、「全体的に複雑で長すぎる。そして馴染みも持てない」と判断しました。一度短くした論考も、AIは合格と判断しましたが、私は内容が分かりにくいと感じ、さらに再編集を求めました。

読みやすさは、すでに評価観点に含まれていました。それでも、AIの合格と著者の受入判断は一致しませんでした。この制作では、同じ観点を伝えても、AIの評価と著者が実際に読んだ判断に違いが残りました。

ここから言えるのは、観点を渡しただけで、利用者本人がどう読むかまで確かめたことにはならない、ということです。AIが読みやすさを評価できないと断定する必要もありません。どこで解釈が違ったかを調べ、次の原稿と評価へ反映する方が役立ちます。

<span id="verificationとvalidationを別々に問う" aria-hidden="true"></span>
<span id="正しく動くことと使いたいことは違う" aria-hidden="true"></span>

## 実物を見てから、基準に気づくこともある

成果物を見る前に、自分の望みをすべて言葉にできるとは限りません。実際に読んで初めて、説明の長さや流れに違和感を覚えることがあります。これは、決めておいた基準で採点するだけでなく、基準や要求そのものを見直す場面です。

RosariumでEssayをBookへ再構成したことや、動いていた独自更新ボタンを不要と判断したことも、利用する形や必要性を選び直す判断でした。正しく動くかの確認だけでは、こうした問いは尽くせません。

もちろん、AIも新しい観点を提案したり、「この機能は必要か」と問い直したりできます。人間にだけできる仕事と決めつけるものではありません。ただ、その提案が利用者本人の価値判断と合うかは、別に確かめる必要があります。

仕様に沿って作ったかと、使う目的に合うかを区別して考えると、違いを整理しやすくなります。品質保証でいうVerificationとValidationの問いです。人間が使いやすさだけを見て、正確さはAIへ任せきりにするという分担でもありません。

<span id="担当主体の分離と検証の独立性は異なる" aria-hidden="true"></span>
<span id="100を108にする実装はなぜテストに通るのか" aria-hidden="true"></span>
<span id="別のaiも同じ思い違いをするかもしれない" aria-hidden="true"></span>

## 正解が明確な確認は、任せやすい

要求と合格条件がはっきりしている確認なら、自動テストやAIを使って、人間の作業を減らせる可能性があります。毎回すべてを目視することが、いつも合理的とは限りません。

例えば、架空の計算で「入力に10%を加える」と決めたなら、100の期待値は110です。実装が8%加算で108を返しても、その108を期待値へ写したテストは通ってしまいます。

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

要求から別に求めた110と比べれば、この誤りを確かめられます。この例では丸めを考えず、単純な10%加算を仮定しています。実際の金額計算なら、端数処理や数値型も決めます。現行の出力を固定するテストと、要求への適合を調べるテストの役割も異なります。

正否の基準をどう得るかは、[テストオラクルの問題](https://philmcminn.com/publications/barr2015.pdf)として研究されています。実装担当とレビュー担当を分けても、同じ誤った仕様や欠けた資料だけを使っていれば、同じ問題を見逃す可能性があります。観点の共有だけで、検証の独立性まで保証されるわけではありません。

将来、AIが本人の判断基準、利用状況、選好を十分に把握できれば、個別の人間レビューを減らせる可能性もあります。その範囲は、対象の成果物と本人の受入判断を比較して確かめる必要があります。

判断を再現できることと、決定を任せてよいことも別です。誰にどの権限を委ね、誤判定の影響を誰が引き受けるかは、再現の精度とは分けて決めます。

<span id="独立性を五つの観点で設計する" aria-hidden="true"></span>
<span id="人間とaiに同じ実物を見る経路を用意する" aria-hidden="true"></span>
<span id="human-in-the-loopを形式的承認にしない" aria-hidden="true"></span>
<span id="正確さだけでなく必要性まで問い直す" aria-hidden="true"></span>
<span id="同じ成果物を見て判断を持ち寄る" aria-hidden="true"></span>
<span id="承認係にも追認係にもしない" aria-hidden="true"></span>

## 著者が理解し、公開する内容を確定する

私自身、要件の整理、設計内容の構造化、既存仕様の説明、比較表などにAIを利用している。文章を生成する工程と、成果物として確定する工程は分けている。事実と仕様を根拠へ照合し、AIが補った前提を確かめ、自分の言葉で説明できる内容へ整える。

読みやすく整った文章でも、根拠が正しいことや、著者が内容を理解していることは別に確かめる必要がある。人間が書いた文章にも誤認や前提の欠落は起こるため、作成者の種類だけで受け入れず、主張と根拠、適用条件を確認する。

公開する文章では、著者が何を確かめ、どこまでを主張するかを引き受ける。出典、対象、版、評価条件を、読者が判断できる位置に示し、誤りがあれば訂正する。「AIが作ったので誤りがあるかもしれない」という説明だけで、この仕事を読者へ移すことはできない。

この確認も、すべての文章を同じ強度で精査するという一律の手順にはしない。実務の成果、数値、権限、技術的な制約など、誤りが判断に与える影響の大きい箇所を優先し、必要な根拠を確認する。公開前の著者の理解と採用判断も、成果物の受入条件に含めたい。

## 判断の違いを、次の確認につなげる

レビューでは、同じ観点を使っているかに加え、その観点をどう解釈したか、必要な情報や利用状況を共有できているかを確かめます。そのうえで、判断結果が一致するか、どこまで判断を委任するかを考えます。これらを一度に「同じレビュー」と扱わないことが大切です。

意見が食い違ったら、多数決でも、著者の好みの押し通しでもなく、成果物と根拠へ戻ります。どの説明で読む手が止まったのか。前提知識を多く求めすぎていないか。正確さを保つための注意まで削っていないか。人間もAIも間違えるので、双方の判断を確認します。

レビュー担当AIには原稿と根拠を渡し、実装担当AIの成功報告だけで合格にしない。人間も実物を確認し、AIが合格と述べたからという理由だけで受け入れない。自動化への過信など、人間とAIの役割や偏りは[NISTのAIリスク管理の説明](https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/)でも扱われています。

要求の明確さ、誤判定の影響、本人の主観的な評価がどれだけ重要かによって、人間とAIの確認範囲を変えます。客観的な検査を任せ、判断が曖昧なところや影響の大きいところを人が確認する、といった設計もできます。受入条件には、成果物が満たす内容、独立して確認する根拠、判定できない場合の扱い、承認する人と権限を含めます。

人間をAIの承認係にしない。AIを人間の追認係にもしない。今の技術と要求、リスクに照らして、双方が実物と根拠を確かめ、判断の違いから学べる範囲を設計する。それが、私の考える協働レビューです。
