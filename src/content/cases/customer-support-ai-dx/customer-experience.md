---
summary: "顧客・QAチャット・生成AI・検索・製品情報文書・CS部の関係を、定型回答、専門判断、根拠不足の三つの説明用シナリオから具体化します。"
layer: publication
title: "04. QAチャットの利用場面とシステムの役割を具体化する"
kind: case
section: cases
status: published
created_at: "2026-09-28"
last_updated: "2026-12-13"
entry_points: [ai, dx]
primaryCategory: business-transformation
secondaryCategories: []
tags: [UX, UI, Natural Language Interface, 顧客体験]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 4
---

<a id="summary-利用者に製品分類や専門用語を理解させず自然な言葉と段階的な追加質問で解決へ導く画面と対話の設計を整理するlayer-publicationtitle-06-自己解決と有人対応をつなぐ顧客体験設計kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-27entry_points-ai-dxprimarycategory-business-transformationsecondarycategories-tags-ux-ui-natural-language-interface-顧客体験published_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-6" aria-hidden="true"></a>

顧客が知りたいのは、内部でどの技術を使っているかより、今の問題をどう解決できるかです。本章では、問い合わせを入力してから自動回答か担当者への引継ぎへ進む場面を示し、QAチャット、生成AI、検索、製品情報文書、CS部の役割を具体化します。以下のシナリオや画面イメージは説明用であり、特定の顧客対応や実画面を再現したものではありません。

<figure class="diagram diagram-static" aria-labelledby="qa-chat-scene-caption"><a href="/diagrams/support-explanation/chat-scene-wide-light.svg" aria-label="顧客が普段の言葉で問い合わせを始めるを拡大表示"><img src="/diagrams/support-explanation/chat-scene-wide-light.svg" width="640" height="320" alt="顧客が普段の言葉で問い合わせを始める。説明用の画面イメージです。実際の製品画面・顧客との会話を再現した画像ではありません。" loading="lazy" decoding="async" /></a><figcaption id="qa-chat-scene-caption"><strong>顧客が普段の言葉で問い合わせを始める</strong><p>説明用の画面イメージです。実際の製品画面・顧客との会話を再現した画像ではありません。</p></figcaption></figure>

## 一つのチャットを、複数の役割で支える

QAチャットは、顧客の入力を受け付け、条件を確認して処理を進める業務の入口です。検索機能は製品情報文書から根拠を取得し、生成AIはその情報を基に追加質問や回答文を生成します。専門判断や根拠不足で自動回答できなければ、CS部が対応を引き継ぎます。

| 登場する主体・機能 | 担うこと | その役割だけでは決めないこと |
| --- | --- | --- |
| 顧客 | 問い合わせと利用状況を伝える | 原因や内部の資料分類を最初から特定する必要はない |
| QAチャット | 条件確認、処理の進行、回答か有人対応への分岐 | 自然な対話だけで回答の適合性を保証しない |
| 検索機能 | 回答に必要な製品情報文書を取得する | 文章の類似度だけで専門判断の要否を決めない |
| 生成AI | 根拠を使った説明文・確認内容を生成する | 根拠がない仕様を推測で確定しない |
| 製品情報文書 | 製品固有の手順・仕様・確認済み情報を提供する | 資料があるだけで、すべての顧客へ案内してよいとはならない |
| CS部 | 個別の影響判断、追加調査、製品担当者への確認、正式な回答 | AIの候補を無条件に承認する役割ではない |

初期構想では、必要な振る舞いとしてこの役割を定めました。対象条件に合う根拠を確実に選ぶ検索方式は、後のPoCで課題を確認してから見直しています。

<figure class="diagram diagram-static" aria-labelledby="qa-system-roles-caption"><a href="/diagrams/support-explanation/system-roles-wide-light.svg" aria-label="顧客・QA・生成AI・検索・製品文書・CS部の関係を拡大表示"><img src="/diagrams/support-explanation/system-roles-wide-light.svg" width="640" height="320" alt="顧客・QA・生成AI・検索・製品文書・CS部の関係。システムの役割と情報交換を示す模式図です。特定製品や実装配置、実際の接続方式を表していません。" loading="lazy" decoding="async" /></a><figcaption id="qa-system-roles-caption"><strong>顧客・QA・生成AI・検索・製品文書・CS部の関係</strong><p>システムの役割と情報交換を示す模式図です。特定製品や実装配置、実際の接続方式を表していません。</p></figcaption></figure>

## 三つの利用場面で、同じ入口から異なる結果へ進む

以下はシステムの振る舞いを説明するためのシナリオです。実際の顧客との会話、特定の問い合わせ、実画面の再現ではありません。

<figure class="diagram diagram-static" aria-labelledby="qa-three-scenarios-caption"><a href="/diagrams/support-explanation/three-scenarios-wide-light.svg" aria-label="根拠の有無と専門判断の要否で、対応を分けるを拡大表示"><img src="/diagrams/support-explanation/three-scenarios-wide-light.svg" width="640" height="320" alt="根拠の有無と専門判断の要否で、対応を分ける。三つの説明用シナリオの比較です。実際に発生した問い合わせや、各分類の発生件数を示す図ではありません。" loading="lazy" decoding="async" /></a><figcaption id="qa-three-scenarios-caption"><strong>根拠の有無と専門判断の要否で、対応を分ける</strong><p>三つの説明用シナリオの比較です。実際に発生した問い合わせや、各分類の発生件数を示す図ではありません。</p></figcaption></figure>

### A：操作方法を自動回答できる場合

顧客が製品の操作方法を尋ねます。QAチャットは対象製品、版数、利用環境を確認し、適合する製品情報文書を探します。取得した手順で回答が完結し、人間による個別の影響判断を必要としなければ、その根拠に基づく回答を生成して顧客へ提示します。

この場面では、製品情報文書が回答の根拠、生成AIが説明文の生成、QAチャットが条件確認と処理の進行を担います。CS部は個々の定型問い合わせへ最初から介在する必要がなくなります。ただし、この業務上の構想が実際に成立するかは、後続のPoCで確認する対象でした。

### B：文書があっても、専門判断が必要な場合

設定変更の手順が文書に存在していても、その変更が顧客の他機器や業務へ影響する場合には、適用可否の判断が必要です。手順を取得できたことだけを自動回答の許可とはせず、QAチャットはCS部へ対応を引き継ぎます。

引継ぎでは、顧客の利用条件、問い合わせ内容、取得した根拠、判断が必要な点を渡します。CS部は、生成された候補をそのまま正式回答にするのではなく、顧客の状況と影響を確認して判断します。既存文書の内容を提示する仕事と、その顧客へ実施してよいかを決める仕事を分けた要件です。

### C：十分な回答根拠が見つからない場合

対象の製品や環境を確認しても、文書から回答を裏付けられない場合があります。このときは、生成AIにもっともらしい説明を続けさせず、自動回答を停止します。

CS部には確認済みの条件、検索・調査した範囲、根拠不足の理由、未解決事項を渡し、必要に応じて製品担当者への確認を続けてもらいます。根拠が見つからないことと、製品にその仕様が存在しないことは同じではありません。分からない内容を仕様として確定しないことが重要です。


## 内部分類を利用者へ押し付けない

新規にQAを設計するとき、「印刷」「ネットワーク」「ドライバ」といったカテゴリや、接続方式、機種名を先に入力させる方式も選択肢になります。

しかし、困っている利用者が、原因や製品分類を理解しているとは限りません。

**顧客が普段使う言葉で問い合わせを始め、不足情報だけを対話で確認する方式を採用します。**
「印刷しても紙が出ない」といった表現を入口にします。
システムは入力済みの情報を読み取り、回答に不足する内容だけを追加質問します。

## 対話で回答に必要な条件を確認する

問い合わせ内容だけでは回答できない場合、対象機種・利用環境・エラー表示などを追加質問します。顧客の回答に応じて次の質問を変え、必要な情報がそろった後に文書検索へ進む方式です。

特定の質問順序や画面部品、会話の保存方式は、公開記事では実装詳細を示しません。

<span id="チャットui自体を価値にしない"></span>

## チャット画面を作ること自体を目的にしない

**設計するのはチャット画面ではなく、回答か専門対応へ迷わず進める業務の入口です。**
利用者がシステム内部の構造を理解しなくても問い合わせを始められ、必要な確認を進め、回答または有人対応へ到達できる流れにします。

顧客が迷わず次へ進めるよう、業務の流れを画面と対話へ落とし込みます。

## 解決できない場合も次の行動を示す

AIが止まったときに「回答できません」だけを返すと、顧客は失敗理由も次の手段も分かりません。
停止理由に応じて、追加情報の確認、公開文書への案内、有人窓口への移行を提示します。

ただし、停止理由を解消できないまま質問を繰り返し、見かけ上だけ会話を続けることは避けます。

機種を選べる場合には選択肢も併用し、自然言語だけへ限定しません。条件が得られない場合の質問終了基準や、入力補助・読み上げの利用しやすさは、利用者による評価で確認する対象です。

回答を表示しただけで自己解決と数えず、解決確認、離脱、再問い合わせを区別します。

有人対応時の受渡し条件は[第05章](/cases/customer-support-ai-dx/human-handoff/)の設計へ接続します。
